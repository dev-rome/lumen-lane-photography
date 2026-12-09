/**
 * Photo library. All images are from Unsplash (free to use under the
 * Unsplash License) and stand in for the photographer's own work.
 *
 * `src` asks Unsplash for a good-quality JPEG master at the size we need;
 * Astro then fetches it at build time and generates optimized AVIF/WebP
 * versions at several widths. `width`/`height` must match that master so the
 * browser can reserve space (no layout shift).
 *
 * Alt text describes what is actually in each photo.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Build an Unsplash URL. Pass `height` to crop to an exact size (faces kept). */
function unsplash(id: string, width: number, height?: number): string {
  const params = new URLSearchParams({ fm: 'jpg', q: '82', w: String(width) });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
    params.set('crop', 'faces');
  }
  return `https://images.unsplash.com/photo-${id}?${params}`;
}

export const photos = {
  hero: {
    // Original is 5870 × 3913 (3:2).
    src: unsplash('1622610607501-32ac9c927216', 2400),
    alt: 'A family of three stands in a golden meadow at sunset while the young boy points toward the horizon',
    width: 2400,
    height: 1600,
  },
  heroCard: {
    src: unsplash('1654994088609-ffd4c1d2b605', 900, 1125),
    alt: 'A groom rests his head against his bride’s as her veil drifts in the breeze',
    width: 900,
    height: 1125,
  },
} satisfies Record<string, Photo>;
