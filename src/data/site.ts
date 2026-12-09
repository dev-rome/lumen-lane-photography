/**
 * Business details: the single source of truth for names, contact info and
 * claims used across the site (header, footer, SEO meta, JSON-LD schema).
 * Change a detail here and it updates everywhere.
 */
export const site = {
  name: 'Lumen Lane Photography',
  shortName: 'Lumen Lane',
  photographer: 'Ava Lane',
  tagline: 'Honest, timeless photos of the moments that matter',
  description:
    'Warm, natural wedding, portrait, family and event photography by Ava Lane. 10+ years and 300+ weddings, traveling within 100 miles.',

  // Sample location for the demo site (the client said any state is fine).
  location: {
    city: 'Asheville',
    region: 'NC',
    label: 'Asheville, NC',
    // City centre, used for the service area in search results data.
    latitude: 35.5951,
    longitude: -82.5515,
  },
  travelRadiusMiles: 100,

  contact: {
    phoneDisplay: '(555) 987-6543',
    phoneHref: 'tel:+15559876543',
    email: 'hello@lumenlanephoto.com',
    emailHref: 'mailto:hello@lumenlanephoto.com',
  },

  stats: {
    yearsExperience: 10,
    weddings: 300,
  },

  specialties: ['Weddings', 'Portraits', 'Families', 'Events'] as const,

  nav: [
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Packages', href: '#packages' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],

  // Placeholder profiles for the sample site.
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Pinterest', href: 'https://pinterest.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
  ],
} as const;

export type Specialty = (typeof site.specialties)[number];
