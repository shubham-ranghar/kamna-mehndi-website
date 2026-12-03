/**
 * Every photo in src/assets is made in three widths when the site is built (vite-imagetools),
 * as WebP at quality 75, so each phone or computer downloads only the size it needs.
 * A photo smaller than a width is never blown up: that width is skipped.
 *
 *   Mehndi types and the About photo:  400, 700 and 1000 px wide  (tiles are 170-270 px on screen,
 *                                      the full-screen viewer needs the 1000 px one)
 *   Happy customers photo wall:        320, 480 and 640 px wide   (cards are 160-224 px on screen)
 *
 * import.meta.glob (Vite): patterns and options must be written out as plain text, so the
 * widths are repeated in each query below. "as=meta:..." gives { src, width, height } per width.
 */
const typePhotos = import.meta.glob(
  [
    './assets/types/**/*.webp',
    './assets/types/**/*.jpg',
    './assets/types/**/*.jpeg',
    './assets/types/**/*.png',
  ],
  {
    eager: true,
    query: '?w=400;700;1000&format=webp&quality=75&as=meta:src;width;height',
    import: 'default',
    caseSensitive: false,
  },
)

const customerPhotos = import.meta.glob(
  ['./assets/customers/*.webp', './assets/customers/*.jpg', './assets/customers/*.jpeg', './assets/customers/*.png'],
  {
    eager: true,
    query: '?w=320;480;640&format=webp&quality=75&as=meta:src;width;height',
    import: 'default',
    caseSensitive: false,
  },
)

/**
 * The sizes of one photo -> what an <img> needs:
 * { src (middle size, for browsers without srcset), srcSet, width, height (largest size, for its shape) }
 */
function toResponsive(sizes) {
  const list = (Array.isArray(sizes) ? sizes : [sizes])
    .filter((size, index, all) => all.findIndex((other) => other.width === size.width) === index)
    .sort((a, b) => a.width - b.width)
  const largest = list.at(-1)
  return {
    src: list[Math.floor((list.length - 1) / 2)].src,
    srcSet: list.map((size) => `${size.src} ${size.width}w`).join(', '),
    width: largest.width,
    height: largest.height,
  }
}

const toMap = (files) => Object.fromEntries(Object.entries(files).map(([path, sizes]) => [path, toResponsive(sizes)]))

/** { './assets/types/real/arabic.webp': { src, srcSet, width, height }, ... } */
export const typeImages = toMap(typePhotos)
const customerImages = toMap(customerPhotos)

/**
 * A photo path as written in config.js -> { src, srcSet?, width?, height? }.
 * 'src/assets/...' paths get their resized versions; anything else (a file in "public",
 * e.g. '/images/about/me.jpg') is used as it is. An empty path gives null.
 */
export function photo(path) {
  if (!path) return null
  if (!path.startsWith('src/assets/')) return { src: path }
  const key = `./${path.slice('src/'.length)}`
  return typeImages[key] ?? customerImages[key] ?? null
}

/**
 * "sizes" = how wide each photo is shown, so the browser can choose a file from srcSet.
 * They follow the layout in the components named below (Container: 16/24/32 px side padding).
 */
export const imageSizes = {
  // MehndiTypes.jsx grid: 2 columns (gap 12-16px), 3 from 768px (gap 24px), 4 from 1024px, max 1200px wide
  typeTile: '(min-width: 75rem) 266px, (min-width: 64rem) calc(25vw - 34px), (min-width: 48rem) calc(33.3vw - 32px), calc(50vw - 24px)',
  // About.jsx: full width up to max-w-sm (384px)
  about: '(min-width: 26rem) 384px, calc(100vw - 32px)',
  // HappyCustomers.jsx: w-40 (160px), sm:w-56 (224px)
  customer: '(min-width: 40rem) 224px, 160px',
  // Lightbox.jsx: full width on phones; from 640px the photo's height limits it (about 4/5 of the screen height)
  lightbox: '(min-width: 40rem) 70vh, 100vw',
}
