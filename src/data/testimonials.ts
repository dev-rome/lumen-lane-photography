/**
 * Client testimonials.
 *
 * SAMPLE CONTENT: this is a demo site, so these quotes are written for it and
 * the section says so on the page. Replace them with real, permitted client
 * reviews before using the design for a live business (the FTC's 2024 rule
 * bans fake or invented testimonials in advertising).
 */
import { photos, type Photo } from './photos';

export interface Testimonial {
  quote: string;
  name: string;
  session: string;
  photo: Photo;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Ava made us forget the camera was there. When the gallery arrived we cried. Every photo felt exactly like the day did.',
    name: 'Emma & James',
    session: 'Wedding',
    photo: photos.testimonialEmmaJames,
  },
  {
    quote:
      'Our kids are not easy to photograph. Ava turned it into a game and we finally have family photos we actually frame.',
    name: 'Daniel Rivera',
    session: 'Family session',
    photo: photos.testimonialRivera,
  },
  {
    quote: 'I hate being photographed. These are the first portraits of me that I genuinely love.',
    name: 'Priya Shah',
    session: 'Portrait session',
    photo: photos.testimonialPriya,
  },
];
