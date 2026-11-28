import { mehndiTypes, pricing, site } from './config.js'
import { priceWithPrefix } from './lib.js'

/**
 * One photo per mehndi type, matched STRICTLY by file name = the type's slug:
 *   1. Kamna's own photo:  src/assets/types/real/<slug>.webp | .jpg | .jpeg | .png
 *   2. else a temporary stock photo:  src/assets/types/stock/<slug>.webp
 *   3. else that type's OWN drawn placeholder (its own motif and name, never another type's photo).
 * Adding Kamna's photo as real/<slug>.webp automatically replaces the stock photo.
 *
 * import.meta.glob (Vite): patterns must be plain strings, one per file type.
 * `query: '?url'` + `import: 'default'` gives each file's final URL; `eager: true`
 * resolves them at build time (only short URL strings, the photos load when shown).
 */
const realFiles = import.meta.glob(
  ['./assets/types/real/*.webp', './assets/types/real/*.jpg', './assets/types/real/*.jpeg', './assets/types/real/*.png'],
  { eager: true, query: '?url', import: 'default', caseSensitive: false },
)
const stockFiles = import.meta.glob('./assets/types/stock/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
  caseSensitive: false,
})

const PHOTO_FILE = /^(.+)\.(webp|jpe?g|png)$/i

/**
 * { './assets/types/real/arabic.webp': url } -> { arabic: url }
 * The part before the extension must equal the slug exactly. If a slug has several
 * file types, .webp wins, then the others in alphabetical order (always the same result).
 */
function bySlug(files) {
  const rank = (path) => (/\.webp$/i.test(path) ? 0 : 1)
  const map = {}
  const paths = Object.keys(files).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  for (const path of paths) {
    const match = PHOTO_FILE.exec(path.split('/').at(-1))
    if (match) map[match[1]] ??= files[path]
  }
  return map
}

const real = bySlug(realFiles)
const stock = bySlug(stockFiles)

/* ---------- Each type's own "photo coming soon" picture ---------- */

const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// A different line drawing for every type (drawn around the middle of an 800 x 1000 picture).
const motifs = {
  // two rings and a heart
  bridal:
    '<path d="M400 540C300 470 262 400 300 350c38-46 88-26 100 14 12-40 62-60 100-14 38 50 0 120-100 190z"/>' +
    '<circle cx="372" cy="250" r="34"/><circle cx="428" cy="250" r="34"/>',
  // an open hand
  'full-hand':
    '<path d="M330 600V430c0-18 24-18 24 0v-90c0-20 26-20 26 0v-30c0-20 26-20 26 0v18c0-20 26-20 26 0v40c0-18 24-18 24 0v150c0 60-34 82-70 82h-12c-26 0-44-12-44-40z"/>' +
    '<circle cx="390" cy="480" r="30"/><circle cx="390" cy="480" r="10"/>',
  // a paisley (keri)
  'indian-traditional':
    '<g transform="translate(232 230) scale(5.2)" stroke-width="0.9"><path d="M28 58c-13 0-20-12-14-23 5-9 18-11 24-20 3 9 9 14 9 25 0 10-8 18-19 18z"/>' +
    '<path d="M28.5 50c-7 0-10.5-6.5-7-12 2.6-4.4 9-5.6 12.4-10 1.2 5 4.6 7.6 4.6 13.2 0 5-4.3 8.8-10 8.8z"/>' +
    '<path d="M38 15c1.5-5 6-8 10.5-6.5 3 1 3.5 5 .5 6"/><circle cx="29" cy="42" r="2.2"/></g>',
  // a jharokha window with a small dome
  rajasthani:
    '<path d="M290 600V410q0-110 110-150 110 40 110 150v190"/><path d="M325 600V420q0-80 75-112 75 32 75 112v180"/>' +
    '<path d="M265 600h270M400 260v-34"/><circle cx="400" cy="214" r="12"/><path d="M360 600V470h80v130"/>',
  // a flowing vine with leaves
  arabic:
    '<path d="M250 640c70-90 40-170 130-220s100-130 170-180"/>' +
    '<ellipse cx="318" cy="520" rx="38" ry="16" transform="rotate(-40 318 520)"/>' +
    '<ellipse cx="420" cy="400" rx="38" ry="16" transform="rotate(20 420 400)"/>' +
    '<ellipse cx="500" cy="300" rx="38" ry="16" transform="rotate(-50 500 300)"/><circle cx="552" cy="236" r="18"/>',
  // a mandala
  mandala:
    [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
      .map((angle) => `<ellipse cx="400" cy="320" rx="26" ry="72" transform="rotate(${angle} 400 420)"/>`)
      .join('') + '<circle cx="400" cy="420" r="44"/><circle cx="400" cy="420" r="16"/><circle cx="400" cy="420" r="200" stroke-dasharray="3 14"/>',
  // nested diamonds and straight lines
  'modern-contemporary':
    '<path d="M400 250l150 170-150 170-150-170z"/><path d="M400 310l97 110-97 110-97-110z"/>' +
    '<path d="M250 420h300M400 250v340"/><path d="M220 640h360" stroke-dasharray="40 16"/>',
  // one small flower and a dotted line
  'minimal-simple':
    '<circle cx="400" cy="300" r="16"/>' +
    [0, 72, 144, 216, 288].map((angle) => `<ellipse cx="400" cy="262" rx="12" ry="24" transform="rotate(${angle} 400 300)"/>`).join('') +
    '<path d="M400 350v260" stroke-dasharray="2 20"/>',
}

// Two soft colour pairs per type, so neighbouring placeholders don't look alike.
const tints = [
  ['#F3E3DC', '#E3C58A'],
  ['#F6E9E2', '#D9B77A'],
  ['#F1DED4', '#E8CC95'],
  ['#FBF6EE', '#E9CFB4'],
]

/**
 * Blush/gold SQUARE picture (800 x 800, like the square type tiles) with this type's own
 * motif and its name, as an inline SVG image. The motifs above are drawn around (400, 420),
 * so they are scaled to 80% and moved up to leave room for the name.
 */
function placeholder(type, index) {
  const [from, to] = tints[index % tints.length]
  // A type added later without a drawing gets a simple circle motif, still with its own name.
  const motif = motifs[type.slug] ?? '<circle cx="400" cy="420" r="150"/><circle cx="400" cy="420" r="60"/>'
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">' +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>` +
    '<rect width="800" height="800" fill="url(#g)"/>' +
    '<rect x="40" y="40" width="720" height="720" rx="16" fill="none" stroke="#C9A227" stroke-width="2"/>' +
    '<g transform="translate(400 330) scale(0.8) translate(-400 -420)" fill="none" stroke="#7A2E2E" stroke-opacity=".35" ' +
    `stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${motif}</g>` +
    `<text x="400" y="665" text-anchor="middle" font-family="Georgia, serif" font-size="52" fill="#7A2E2E">${escapeXml(type.name)}</text>` +
    '</svg>'
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** "Starting from ₹300": the price of the design with the same slug in the PRICING section (none if there is no match). */
function fromPrice(slug) {
  const design = pricing.designs.find((item) => item.slug === slug)
  return design ? priceWithPrefix(design.price) : null
}

/**
 * Everything the types grid needs, in config order, leaving out types with show: false.
 * Each entry's image belongs to THAT slug only:
 * [{ name, slug, description, price, image: { src, alt, width, height }, source: 'real' | 'stock' | 'placeholder' }]
 */
export const typeCards = mehndiTypes.types.filter((type) => type.show !== false).map((type, index) => {
  const source = real[type.slug] ? 'real' : stock[type.slug] ? 'stock' : 'placeholder'
  const src = source === 'real' ? real[type.slug] : source === 'stock' ? stock[type.slug] : placeholder(type, index)
  // Alt text is read aloud / used by Google, never shown on the page.
  const alt =
    source === 'real'
      ? `${type.name} mehndi design by ${site.artistName}`
      : source === 'stock'
        ? `${type.name} mehndi design example`
        : `${type.name} mehndi design`
  return {
    ...type,
    source,
    price: fromPrice(type.slug),
    image: {
      src,
      alt,
      // Photos can be any size: cards crop to a square (1:1). These reserve the space while loading.
      width: 1000,
      height: 1000,
    },
  }
})

/** Slugs of the type cards on the page, so other sections only link to cards that exist. */
export const shownTypeSlugs = new Set(typeCards.map((type) => type.slug))
