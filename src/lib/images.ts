/** Resolves `public/` URLs so assets work when the app is hosted under a subpath (`vite` `base`). */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const p = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${p}`;
}

/** Image with optional CDN fallbacks (tried in order on `error`). */
export type RemoteImage = {
  src: string;
  fallbacks?: readonly string[];
};

/** Pexels — embed-friendly; `w` caps bandwidth. */
function px(photoId: number, w: number) {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

/** Unsplash — include `ixlib` for stable CDN behavior in Safari and strict clients. */
function us(photoId: string, w: number) {
  return `https://images.unsplash.com/${photoId}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${w}&q=80`;
}

/* --- Curated: fabric, shirting, and garment context (Pexels primaries + Unsplash fallbacks) --- */

const fabricWeave = {
  src: px(6044198, 1920),
  fallbacks: [us("photo-1558171813-3c8f604c871c", 1920), px(3738088, 1920)],
} as const satisfies RemoteImage;

const fabricRollsAtelier = {
  src: px(6476589, 1920),
  fallbacks: [us("photo-1582719478250-c89cae4dc85b", 1920), px(3738088, 1920)],
} as const satisfies RemoteImage;

/** Shirt / basics — flat lay & retail-appropriate. */
const shirtFlatLay = {
  src: px(1040944, 1600),
  fallbacks: [us("photo-1521572163474-6864f9cf17ab", 1600), px(6311392, 1600)],
} as const satisfies RemoteImage;

const garmentFloor = {
  src: px(6626903, 1600),
  fallbacks: [us("photo-1556909114-f6e7ad7d3136", 1600), px(5708114, 1600)],
} as const satisfies RemoteImage;

const sewingLine = {
  src: px(4483101, 1600),
  fallbacks: [us("photo-1556909114-f6e7ad7d3136", 1600), px(6626903, 1600)],
} as const satisfies RemoteImage;

const yarnSpools = {
  src: px(3738088, 1920),
  fallbacks: [us("photo-1618354691373-d851c5c3a990", 1920), px(6044198, 1920)],
} as const satisfies RemoteImage;

/**
 * Sitewide imagery — use `.src` for `<video poster>` / plain `<img>`; use full object with `SmartImage`.
 */
export const IMG = {
  heroMain: fabricWeave,
  heroSplit: fabricRollsAtelier,
  cardProcess: sewingLine,
  ctaSpools: yarnSpools,
  servicesHero: garmentFloor,
  contactHero: fabricRollsAtelier,
  contactTailor: sewingLine,
  serviceTab: fabricWeave,
  /** Portfolio tiles: weave → atelier → **shirt story** → production partner vibe */
  portfolio: [
    fabricWeave,
    fabricRollsAtelier,
    shirtFlatLay,
    garmentFloor,
  ] as const satisfies readonly RemoteImage[],
} as const;

/**
 * Video: reliable public MP4 first (loads in Safari / strict networks), then textile loop.
 * `commondatastorage` sample is short and widely reachable; Mixkit may 403 outside browsers.
 */
export const VIDEO = {
  hero: "https://assets.mixkit.co/videos/preview/mixkit-sewing-machine-working-close-up-4270-large.mp4",
  heroFallback: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  heroWebm: "",
} as const;

/** Ordered for `<video>` + `onError` retry — **reliable source first**. */
export const HERO_VIDEO_CHAIN = VIDEO.heroWebm
  ? ([
      { src: VIDEO.heroWebm, type: "video/webm" as const },
      { src: VIDEO.heroFallback, type: "video/mp4" as const },
      { src: VIDEO.hero, type: "video/mp4" as const },
    ] as const)
  : ([
      { src: VIDEO.heroFallback, type: "video/mp4" as const },
      { src: VIDEO.hero, type: "video/mp4" as const },
    ] as const);
