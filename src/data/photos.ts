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

/** Where to centre a crop, as fractions of the original (0–1). */
interface Focus {
  x: number;
  y: number;
}

/**
 * Build an Unsplash URL. Pass `height` to crop to an exact size. The crop is
 * centred on faces, or on `focus` when faces aren't the subject (e.g. a
 * portrait photo cropped to a wide frame).
 */
function unsplash(id: string, width: number, height?: number, focus?: Focus): string {
  const params = new URLSearchParams({ fm: 'jpg', q: '82', w: String(width) });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
    if (focus) {
      params.set('crop', 'focalpoint');
      params.set('fp-x', String(focus.x));
      params.set('fp-y', String(focus.y));
    } else {
      params.set('crop', 'faces');
    }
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

  // ---- Featured work (originals are all 2:3 portrait) ----
  featuredBride: {
    src: unsplash('1608245536505-9bab008d00d3', 1400, 1750),
    alt: 'A smiling bride in an off-the-shoulder lace gown holds a bouquet of blush roses beside an arched window',
    width: 1400,
    height: 1750,
  },
  featuredFamily: {
    src: unsplash('1602255680702-c47261041a97', 960, 1280),
    alt: 'A father lifts his young daughter into the dusk sky while her mother hugs him in a field of tall grass',
    width: 960,
    height: 1280,
  },
  featuredDance: {
    // Cropped to a wide frame: raised arm, guests and string lights stay in.
    src: unsplash('1648154164366-d067faecdc51', 1800, 1125, { x: 0.5, y: 0.44 }),
    alt: 'A bride raises her arm on a crowded dance floor as guests dance beneath strings of warm lights',
    width: 1800,
    height: 1125,
  },

  // ---- Inquiry (original is 2:3 portrait; cropped to 6:5, the tallest
  // landscape frame that keeps the couple head to toe) ----
  inquiryCouple: {
    src: unsplash('1715285977619-6d9357168f46', 1500, 1250, { x: 0.48, y: 0.64 }),
    alt: 'A couple stand close in a misty field, she in a green and magenta sari smiling up at him',
    width: 1500,
    height: 1250,
  },

  // ---- Testimonial thumbnails: small square crops from each client's own
  // session photos (the same shoots shown in Featured work and the gallery).
  // Shown at 56px; 224px masters cover 2×–4× screens.
  testimonialEmmaJames: {
    src: unsplash('1608245536505-9bab008d00d3', 224, 224),
    alt: 'Emma on her wedding day',
    width: 224,
    height: 224,
  },
  testimonialRivera: {
    src: unsplash('1602255680702-c47261041a97', 224, 224),
    alt: 'The Rivera family in a field at dusk',
    width: 224,
    height: 224,
  },
  testimonialPriya: {
    src: unsplash('1773394187175-e7d70aa9a8d2', 224, 224),
    alt: 'Priya in afternoon sunlight',
    width: 224,
    height: 224,
  },

  // ---- About (original 1600 × 2191, cropped to 4:5 around the face) ----
  aboutPortrait: {
    src: unsplash('1512813498716-3e640fed3f39', 1600, 2000),
    alt: 'Ava Lane sits cross-legged on the floor of her sunlit studio, holding her camera up to her face',
    width: 1600,
    height: 2000,
  },
} satisfies Record<string, Photo>;
