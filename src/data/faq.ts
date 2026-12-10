/**
 * Frequently asked questions. Facts (travel radius, image counts, delivery
 * times) match src/data/site.ts and src/data/packages.ts.
 */
import { site } from './site';

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'How far in advance should we book?',
    answer:
      'Most couples book 9–14 months ahead for weddings. Portrait and family sessions usually book 3–6 weeks out.',
  },
  {
    question: 'Do you travel?',
    answer: `Yes. I travel anywhere within ${site.travelRadiusMiles} miles of ${site.location.city}, and destination work is quoted individually.`,
  },
  {
    question: 'When will we receive our photos?',
    answer:
      'Portrait and family galleries arrive within 2 weeks. Wedding galleries arrive within 6 weeks, with a sneak peek in 72 hours.',
  },
  {
    question: 'How many photos will we get?',
    answer:
      'Portraits include 40+ images, families 75+, and full weddings 600+. Every image is hand-edited, never batch-filtered.',
  },
  {
    question: 'What should we wear?',
    answer:
      'Soft, solid colors and natural textures photograph beautifully. After booking you’ll get my style guide with outfit ideas.',
  },
];
