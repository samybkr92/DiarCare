// lib/media.ts — every image on the landing page, in one place.
//
// `house-*` files are the client's own reference photographs.
// `hero-*` and `chapter-*` files were generated with Higgsfield (Nano Banana Pro, 2K)
// using those photographs as image references, so the architecture stays consistent.

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const MEDIA = {
  hero: {
    src: '/media/hero-residence.webp',
    alt: 'Résidence rouge en terrasses au crépuscule, face à la mer, avec cyprès et piscine ronde',
    width: 2400,
    height: 1340,
  },
  entrance: {
    src: '/media/chapter-entrance.webp',
    alt: 'Grande entrée en arche enduite de rouge, lanternes en bronze et bougainvilliers',
    width: 2400,
    height: 1340,
  },
  roses: {
    src: '/media/chapter-roses.webp',
    alt: 'Maison contemporaine rouge au crépuscule, roses et bassin miroir, fenêtres éclairées',
    width: 2400,
    height: 1340,
  },
  study: {
    src: '/media/chapter-study.webp',
    alt: 'Bureau aux murs rouges, clé en laiton et actes de propriété scellés sur un bureau en noyer',
    width: 2400,
    height: 1340,
  },
  stairs: {
    src: '/media/house-stairs.webp',
    alt: 'Escaliers extérieurs rouges et ombres franches sous le soleil, un cyprès',
    width: 1200,
    height: 1607,
  },
  terraces: {
    src: '/media/house-terraces.webp',
    alt: 'Ensemble résidentiel rouge en terrasses avec escaliers, cyprès et piscine',
    width: 736,
    height: 736,
  },
  archHouse: {
    src: '/media/house-arch.webp',
    alt: 'Façade rouge sous une grande arche, balcon fleuri et portes vitrées en bois',
    width: 736,
    height: 741,
  },
  roseHouse: {
    src: '/media/house-roses.webp',
    alt: 'Maison rouge contemporaine entourée de roses, escalier éclairé et bassin',
    width: 736,
    height: 1307,
  },
} satisfies Record<string, MediaAsset>;

/**
 * Optional Higgsfield hero video. Drop a generated clip at public/media/hero.mp4
 * and set this to '/media/hero.mp4'; the hero image stays as its poster.
 */
export const HERO_VIDEO: string | null = null;
