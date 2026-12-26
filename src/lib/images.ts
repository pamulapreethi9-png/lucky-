import photos from './photos.json';

export type PhotoKey = keyof typeof photos;
export const PHOTOS = photos;

type Photo = { alt: string; id?: string; local?: boolean };
const BASE = import.meta.env.BASE_URL;

/** Your own food photos live in public/photos/<key>.webp (transparent background). */
export const isLocal = (key: PhotoKey) => Boolean((photos[key] as Photo).local);
export const localUrl = (key: PhotoKey) => `${BASE}photos/${key}.webp`;
export const unsplash = (key: PhotoKey, w: number) =>
  `https://images.unsplash.com/photo-${(photos[key] as Photo).id}?auto=format&fit=max&q=78&w=${w}`;
