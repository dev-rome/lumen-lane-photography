/**
 * Packages and starting prices. Used by the Packages section and by the
 * offer catalog in the JSON-LD structured data (SEO.astro), so a price
 * changed here updates both.
 */
import type { Specialty } from './site';

export interface Package {
  /** Used for the card heading id and the inquiry form later on. */
  id: string;
  category: Specialty;
  name: string;
  summary: string;
  /** Starting price in US dollars. */
  priceFrom: number;
  includes: string[];
  /** The highlighted "most loved" package. */
  featured?: boolean;
  cta: string;
  /** Added to the button for screen readers so each button name is unique. */
  ctaContext: string;
}

export const packages: Package[] = [
  {
    id: 'portrait',
    category: 'Portraits',
    name: 'Portrait Session',
    summary: 'Solo, couples or headshots.',
    priceFrom: 450,
    includes: [
      '1 hour, one location',
      '40+ edited images',
      'Style & wardrobe guide',
      'Gallery in 2 weeks',
    ],
    cta: 'Inquire',
    ctaContext: 'about a portrait session',
  },
  {
    id: 'wedding',
    category: 'Weddings',
    name: 'The Full Story',
    summary: 'Getting ready to the last dance.',
    priceFrom: 3800,
    includes: [
      '8 hours of coverage',
      'Second photographer',
      '600+ edited images',
      'Engagement session included',
      'Heirloom linen album',
    ],
    featured: true,
    cta: 'Check Availability',
    ctaContext: 'for The Full Story wedding package',
  },
  {
    id: 'family',
    category: 'Families',
    name: 'Family Session',
    summary: 'Newborns to grandparents.',
    priceFrom: 650,
    includes: [
      '90 minutes, at home or outdoors',
      '75+ edited images',
      'Up to 8 people',
      '$100 print credit',
    ],
    cta: 'Inquire',
    ctaContext: 'about a family session',
  },
];

/** Events are quoted by the hour rather than as a package. */
export const eventsHourlyFrom = 350;

export const formatPrice = (usd: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(usd);
