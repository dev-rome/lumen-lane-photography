/**
 * Portfolio gallery: 12 photos, three per specialty.
 *
 * Masters are the full, uncropped photo (2400px on the long edge for
 * landscape, 1600 × 2400 for portrait). The grid crops them to its tiles;
 * the lightbox shows the whole frame.
 *
 * `shape` sets the tile size in the grid: `tall` spans two rows, `wide` spans
 * two columns. The order is chosen so the 4-column grid fills completely.
 */
import type { Specialty } from './site';
import type { Photo } from './photos';

export interface GalleryItem {
  photo: Photo;
  category: Specialty;
  title: string;
  shape?: 'tall' | 'wide';
}

const src = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?fm=jpg&q=82&w=${width}`;

const landscape = (id: string, height = 1600): Omit<Photo, 'alt'> => ({
  src: src(id, 2400),
  width: 2400,
  height,
});
const portrait = (id: string, height = 2400): Omit<Photo, 'alt'> => ({
  src: src(id, 1600),
  width: 1600,
  height,
});

export const gallery: GalleryItem[] = [
  {
    photo: {
      ...portrait('1502955422409-06e43fd3eff3'),
      alt: 'A bride lifts her flowing veil in the breeze in a grassy field at sunset',
    },
    category: 'Weddings',
    title: 'Meadow vows',
    shape: 'tall',
  },
  {
    photo: {
      ...landscape('1730887764783-44756f8dc874'),
      alt: 'A young woman sits on a wide window sill in soft, cool daylight with the city behind her',
    },
    category: 'Portraits',
    title: 'Window light',
  },
  {
    photo: {
      ...landscape('1561525140-c2a4cc68e4bd'),
      alt: 'Parents hold their baby close in a sunlit field of tall grass',
    },
    category: 'Families',
    title: 'Sunday in the park',
    shape: 'wide',
  },
  {
    photo: {
      ...landscape('1758810409996-583f3bad7d51'),
      alt: 'A man dips his laughing partner on a crowded dance floor washed in red light',
    },
    category: 'Events',
    title: 'After hours',
  },
  {
    photo: {
      ...portrait('1773394187175-e7d70aa9a8d2', 2404),
      alt: 'A woman in round glasses stands in dappled afternoon sunlight against a pale wall',
    },
    category: 'Portraits',
    title: 'Late afternoon',
    shape: 'tall',
  },
  {
    photo: {
      ...portrait('1719953146138-e3d54f36a25c'),
      alt: 'A bride leans into her groom as her long veil drifts against a pale sky',
    },
    category: 'Weddings',
    title: 'Just married',
  },
  {
    photo: {
      ...landscape('1594095405208-9dad61448c7b', 1351),
      alt: 'A father holds his baby while the mother laughs beside them on a hilltop at sunset',
    },
    category: 'Families',
    title: 'Hilltop sunset',
  },
  {
    photo: {
      ...landscape('1714972383523-7c636d2f0e9b'),
      alt: 'Wedding guests cheer and dance together under colorful party lights',
    },
    category: 'Events',
    title: 'Last song',
    shape: 'wide',
  },
  {
    photo: {
      ...portrait('1709108615029-4055f1f7bd80'),
      alt: 'A red-haired woman gazes at the camera through leafy shadows and warm light',
    },
    category: 'Portraits',
    title: 'Copper',
  },
  {
    photo: {
      ...landscape('1529180979161-06b8b6d6f2be'),
      alt: 'Four people hold hands, silhouetted against an orange sunset over the sea',
    },
    category: 'Families',
    title: 'Tide line',
  },
  {
    photo: {
      ...landscape('1652492892191-487055a9b6bd'),
      alt: 'A couple twirls on the dance floor of a rustic barn reception as guests look on',
    },
    category: 'Events',
    title: 'Barn reception',
  },
  {
    photo: {
      ...portrait('1751542813171-c36ecd72ca52'),
      alt: 'A bride glances over her shoulder in a lace-backed gown',
    },
    category: 'Weddings',
    title: 'Final touches',
  },
];
