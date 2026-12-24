import { readFile } from 'node:fs/promises';
import path from 'node:path';
import exifr from 'exifr';
import type { ImageMetadata } from 'astro';

export type Orientation = 'landscape' | 'portrait' | 'square';

export interface TripMeta {
  refPrefix?: string;
  title?: string;
  date?: string;
  location?: string;
  featured?: boolean;
  description?: string;
}

export interface PhotoItem {
  fileName: string;
  plateNumber: string;
  refCode: string;
  src: ImageMetadata;
  title: string;
  note: string;
  tripSlug: string;
  tripTitle: string;
  tripLocation: string;
  tripDate: string;
  width: number;
  height: number;
  orientation: Orientation;
}

export interface Album {
  slug: string;
  seriesNumber: string;
  refPrefix: string;
  title: string;
  date: string;
  location: string;
  featured: boolean;
  description: string;
  cover: ImageMetadata;
  photos: PhotoItem[];
}

function getOrientation(width: number, height: number): Orientation {
  const ratio = width / Math.max(height, 1);
  if (ratio > 1.08) return 'landscape';
  if (ratio < 0.92) return 'portrait';
  return 'square';
}

function derivePrefix(slug: string, custom?: string, fallback = 'IMG'): string {
  if (custom && custom.trim()) return custom.trim().toUpperCase();
  const letters = slug.replace(/[^a-zA-Z]/g, '').toUpperCase();
  return (letters.slice(0, 3) || fallback).padEnd(3, 'X');
}

function extractPhotoNumber(fileName: string, fallback: string): string {
  const baseName = fileName.replace(/\.[^.]+$/, '');
  // 優先擷取 Sony 格式（DSC01183、_DSC01183、DSC01183-Edit、DSC_1183 等）的數字
  const dscMatch = baseName.match(/DSC[-_]?(\d+)/i);
  if (dscMatch) return dscMatch[1];
  // 其他格式（IMG_0421、01.jpg、2026-10-12_1183.jpg）：取最後一組數字
  const numMatch = baseName.match(/(\d+)(?!.*\d)/);
  if (numMatch) return numMatch[1];
  return fallback;
}

function formatShutter(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '';
  if (sec >= 1) return `${Number(sec.toFixed(1))}s`;
  return `1/${Math.round(1 / sec)}s`;
}

async function readExifNote(buffer: Buffer): Promise<string> {
  try {
    const exif = await exifr.parse(buffer, {
      pick: ['FocalLength', 'FNumber', 'ExposureTime', 'ISO', 'ISOSpeedRatings'],
      gps: false,
    });
    if (!exif || typeof exif !== 'object') return '';

    const parts: string[] = [];
    if (typeof exif.FocalLength === 'number' && Number.isFinite(exif.FocalLength)) {
      parts.push(`${Number(exif.FocalLength.toFixed(1))}mm`);
    }
    if (typeof exif.FNumber === 'number' && Number.isFinite(exif.FNumber)) {
      parts.push(`f/${Number(exif.FNumber.toFixed(1))}`);
    }
    if (typeof exif.ExposureTime === 'number' && Number.isFinite(exif.ExposureTime)) {
      const shutter = formatShutter(exif.ExposureTime);
      if (shutter) parts.push(shutter);
    }
    const rawIso = exif.ISO ?? exif.ISOSpeedRatings;
    const iso = Array.isArray(rawIso) ? rawIso[0] : rawIso;
    if (typeof iso === 'number' && Number.isFinite(iso)) {
      parts.push(`ISO ${iso}`);
    }
    return parts.join(' · ');
  } catch {
    return '';
  }
}

interface BuildOptions {
  rootDir: string;
  imageModules: Record<string, ImageMetadata>;
  metaModules: Record<string, TripMeta>;
  defaultSlug: string;
  defaultTitle: string;
  defaultPrefix: string;
}

async function buildAlbums(options: BuildOptions): Promise<Album[]> {
  const { rootDir, imageModules, metaModules, defaultSlug, defaultTitle, defaultPrefix } = options;

  const metaMap = new Map<string, TripMeta>();
  for (const [globPath, meta] of Object.entries(metaModules)) {
    const rel = globPath.replace(rootDir, '').replace(/^\//, '');
    const parts = rel.split('/');
    const slug = parts.length === 1 ? defaultSlug : parts[0];
    metaMap.set(slug, meta);
  }

  const grouped = new Map<string, { fileName: string; globPath: string; src: ImageMetadata }[]>();
  const seenPaths = new Set<string>();

  for (const [globPath, img] of Object.entries(imageModules)) {
    if (seenPaths.has(globPath)) continue;
    seenPaths.add(globPath);

    const rel = globPath.replace(rootDir, '').replace(/^\//, '');
    const parts = rel.split('/');
    const slug = parts.length === 1 ? defaultSlug : parts[0];
    const fileName = parts[parts.length - 1];
    if (!grouped.has(slug)) grouped.set(slug, []);
    grouped.get(slug)!.push({ fileName, globPath, src: img });
  }

  const rawAlbums: Omit<Album, 'seriesNumber'>[] = [];

  for (const [slug, rawPhotos] of grouped.entries()) {
    if (rawPhotos.length === 0) continue;

    const meta = metaMap.get(slug) ?? {};
    const tripTitle = meta.title ?? (slug === defaultSlug ? defaultTitle : slug);
    const tripDate = meta.date ?? '';
    const tripLocation = meta.location ?? '';
    const refPrefix = derivePrefix(
      slug,
      meta.refPrefix ?? (slug === defaultSlug ? defaultPrefix : undefined),
      defaultPrefix
    );

    rawPhotos.sort((a, b) =>
      a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
    );

    const seenRefCodes = new Set<string>();
    const photos: PhotoItem[] = [];

    // 循序以 readFile 讀成 Buffer 再交給 exifr，避免 Node.js v26 FileHandle GC ERR_INVALID_STATE 並節省記憶體
    for (let idx = 0; idx < rawPhotos.length; idx++) {
      const { fileName, globPath, src } = rawPhotos[idx];
      const plateNumber = String(idx + 1).padStart(2, '0');
      const photoNumber = extractPhotoNumber(fileName, plateNumber);
      const displayTitle = `${refPrefix}${photoNumber}`; // 例如 KYO01183 / PRT05101
      const refCode = `ED-${refPrefix}-${photoNumber}`; // 例如 ED-KYO-01183 / ED-PRT-05101

      let note = '';
      try {
        const absPath = path.join(process.cwd(), ...globPath.replace(/^\//, '').split('/'));
        const buffer = await readFile(absPath);
        note = await readExifNote(buffer);
      } catch {
        // 讀取失敗時維持空字串，避免中斷建置
      }

      if (seenRefCodes.has(refCode)) {
        console.warn(`[albums] ${slug} 偵測到重複編號 ${refCode}（檔案：${fileName}），建議調整檔名編號避免重複。`);
      }
      seenRefCodes.add(refCode);

      photos.push({
        fileName,
        plateNumber,
        refCode,
        src,
        title: displayTitle,
        note,
        tripSlug: slug,
        tripTitle,
        tripLocation,
        tripDate,
        width: src.width,
        height: src.height,
        orientation: getOrientation(src.width, src.height),
      });
    }

    rawAlbums.push({
      slug,
      refPrefix,
      title: tripTitle,
      date: tripDate,
      location: tripLocation,
      featured: meta.featured ?? true,
      description: meta.description ?? '',
      cover: photos[0].src,
      photos,
    });
  }

  // 依日期新到舊排序（未填日期則依資料夾名稱排序）
  rawAlbums.sort((a, b) =>
    (b.date || b.slug).localeCompare(a.date || a.slug)
  );

  return rawAlbums.map((item, idx) => ({
    ...item,
    seriesNumber: String(idx + 1).padStart(2, '0'),
  }));
}

export async function getAlbums(): Promise<Album[]> {
  const imageModules = import.meta.glob<ImageMetadata>(
    '/src/assets/trips/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
    { eager: true, import: 'default' }
  );
  const metaModules = import.meta.glob<TripMeta>(
    '/src/assets/trips/*/meta.json',
    { eager: true, import: 'default' }
  );

  return buildAlbums({
    rootDir: '/src/assets/trips/',
    imageModules,
    metaModules,
    defaultSlug: 'trips',
    defaultTitle: '旅拍精選',
    defaultPrefix: 'IMG',
  });
}

export async function getPortraits(): Promise<Album[]> {
  // 同時支援子資料夾系列（src/assets/portraits/<系列>/*.jpg）與直接放在 portraits/ 根層的圖片
  const nestedImages = import.meta.glob<ImageMetadata>(
    '/src/assets/portraits/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
    { eager: true, import: 'default' }
  );
  const rootImages = import.meta.glob<ImageMetadata>(
    '/src/assets/portraits/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
    { eager: true, import: 'default' }
  );
  const nestedMeta = import.meta.glob<TripMeta>(
    '/src/assets/portraits/*/meta.json',
    { eager: true, import: 'default' }
  );
  const rootMeta = import.meta.glob<TripMeta>(
    '/src/assets/portraits/meta.json',
    { eager: true, import: 'default' }
  );

  return buildAlbums({
    rootDir: '/src/assets/portraits/',
    imageModules: { ...nestedImages, ...rootImages },
    metaModules: { ...nestedMeta, ...rootMeta },
    defaultSlug: 'portraits',
    defaultTitle: '人像精選',
    defaultPrefix: 'PRT',
  });
}

export function getOrientationLabel(orientation: Orientation): string {
  if (orientation === 'landscape') return '橫幅';
  if (orientation === 'portrait') return '直幅';
  return '方形';
}
