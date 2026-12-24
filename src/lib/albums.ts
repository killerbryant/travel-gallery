import type { ImageMetadata } from 'astro';

export interface PhotoCaption {
  title?: string;
  note?: string;
}

export interface TripMeta {
  title?: string;
  date?: string;
  location?: string;
  description?: string;
  cover?: string;
  captions?: Record<string, PhotoCaption>;
}

export interface PhotoItem {
  fileName: string;
  src: ImageMetadata;
  title: string;
  note: string;
  tripSlug: string;
  tripTitle: string;
  tripLocation: string;
  tripDate: string;
  width: number;
  height: number;
}

export interface Album {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  cover: ImageMetadata;
  photos: PhotoItem[];
}

export function getAlbums(): Album[] {
  const imageModules = import.meta.glob<ImageMetadata>(
    '/src/assets/trips/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
    { eager: true, import: 'default' }
  );

  const metaModules = import.meta.glob<TripMeta>(
    '/src/assets/trips/*/meta.json',
    { eager: true, import: 'default' }
  );

  const metaMap = new Map<string, TripMeta>();
  for (const [path, meta] of Object.entries(metaModules)) {
    const parts = path.split('/');
    const slug = parts[parts.length - 2];
    metaMap.set(slug, meta);
  }

  const grouped = new Map<string, { fileName: string; src: ImageMetadata }[]>();
  for (const [path, img] of Object.entries(imageModules)) {
    const parts = path.split('/');
    const slug = parts[parts.length - 2];
    const fileName = parts[parts.length - 1];
    if (!grouped.has(slug)) grouped.set(slug, []);
    grouped.get(slug)!.push({ fileName, src: img });
  }

  const albums: Album[] = [];

  for (const [slug, rawPhotos] of grouped.entries()) {
    if (rawPhotos.length === 0) continue;

    const meta = metaMap.get(slug) ?? {};
    const tripTitle = meta.title ?? slug;
    const tripDate = meta.date ?? '';
    const tripLocation = meta.location ?? '';

    rawPhotos.sort((a, b) =>
      a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
    );

    const photos: PhotoItem[] = rawPhotos.map(({ fileName, src }) => {
      const cap = meta.captions?.[fileName];
      const fallbackTitle = fileName.replace(/\.[^.]+$/, '');
      return {
        fileName,
        src,
        title: cap?.title ?? fallbackTitle,
        note: cap?.note ?? '',
        tripSlug: slug,
        tripTitle,
        tripLocation,
        tripDate,
        width: src.width,
        height: src.height,
      };
    });

    const coverItem = meta.cover
      ? photos.find((p) => p.fileName === meta.cover) ?? photos[0]
      : photos[0];

    albums.push({
      slug,
      title: tripTitle,
      date: tripDate,
      location: tripLocation,
      description: meta.description ?? '',
      cover: coverItem.src,
      photos,
    });
  }

  return albums.sort((a, b) =>
    (b.date || b.slug).localeCompare(a.date || a.slug)
  );
}
