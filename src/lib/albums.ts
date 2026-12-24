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

function derivePrefix(slug: string, custom?: string): string {
  if (custom && custom.trim()) return custom.trim().toUpperCase();
  const letters = slug.replace(/[^a-zA-Z]/g, '').toUpperCase();
  return (letters.slice(0, 3) || 'IMG').padEnd(3, 'X');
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

async function readExifNote(globPath: string): Promise<string> {
  try {
    const absPath = path.join(process.cwd(), ...globPath.replace(/^\//, '').split('/'));
    const buffer = await readFile(absPath);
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

export async function getAlbums(): Promise<Album[]> {
  const imageModules = import.meta.glob<ImageMetadata>(
    '/src/assets/trips/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
    { eager: true, import: 'default' }
  );

  const metaModules = import.meta.glob<TripMeta>(
    '/src/assets/trips/*/meta.json',
    { eager: true, import: 'default' }
  );

  const metaMap = new Map<string, TripMeta>();
  for (const [globPath, meta] of Object.entries(metaModules)) {
    const parts = globPath.split('/');
    const slug = parts[parts.length - 2];
    metaMap.set(slug, meta);
  }

  const grouped = new Map<string, { fileName: string; globPath: string; src: ImageMetadata }[]>();
  for (const [globPath, img] of Object.entries(imageModules)) {
    const parts = globPath.split('/');
    const slug = parts[parts.length - 2];
    const fileName = parts[parts.length - 1];
    if (!grouped.has(slug)) grouped.set(slug, []);
    grouped.get(slug)!.push({ fileName, globPath, src: img });
  }

  const rawAlbums: Omit<Album, 'seriesNumber'>[] = [];

  for (const [slug, rawPhotos] of grouped.entries()) {
    if (rawPhotos.length === 0) continue;

    const meta = metaMap.get(slug) ?? {};
    const tripTitle = meta.title ?? slug;
    const tripDate = meta.date ?? '';
    const tripLocation = meta.location ?? '';
    const refPrefix = derivePrefix(slug, meta.refPrefix);

    rawPhotos.sort((a, b) =>
      a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
    );

    const seenRefCodes = new Set<string>();
    const photos: PhotoItem[] = await Promise.all(
      rawPhotos.map(async ({ fileName, globPath, src }, idx) => {
        const plateNumber = String(idx + 1).padStart(2, '0');
        const photoNumber = extractPhotoNumber(fileName, plateNumber);
        const displayTitle = `${refPrefix}${photoNumber}`; // 例如 KYO01183
        const refCode = `ED-${refPrefix}-${photoNumber}`; // 例如 ED-KYO-01183
        const note = await readExifNote(globPath);

        if (seenRefCodes.has(refCode)) {
          console.warn(`[albums] ${slug} 偵測到重複授權編號 ${refCode}（檔案：${fileName}），建議調整檔名編號避免重複。`);
        }
        seenRefCodes.add(refCode);

        return {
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
        };
      })
    );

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

export function getOrientationLabel(orientation: Orientation): string {
  if (orientation === 'landscape') return '橫幅';
  if (orientation === 'portrait') return '直幅';
  return '方形';
}
