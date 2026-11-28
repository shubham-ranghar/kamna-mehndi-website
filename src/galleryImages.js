import { gallery, site } from './config.js'

/**
 * Finds every gallery photo automatically: just drop a photo into
 * src/assets/gallery/<category-slug>/ and it is picked up at build time.
 *
 * Vite's import.meta.glob turns each file into its final URL (eager, as URLs).
 * Patterns must be plain text (no variables), so each image type is listed.
 */
const realFiles = import.meta.glob(
  [
    './assets/gallery/*/*.jpg',
    './assets/gallery/*/*.jpeg',
    './assets/gallery/*/*.png',
    './assets/gallery/*/*.webp',
    '!./assets/gallery/_placeholders/**',
  ],
  { eager: true, query: '?url', import: 'default', caseSensitive: false },
)

// "Photo coming soon" pictures, used only for a category with no real photos yet.
// no-inline: kept as separate small files, so they never add weight to the page's JavaScript.
const placeholderFiles = import.meta.glob('./assets/gallery/_placeholders/*/*.svg', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

/** Natural order: 2-photo.jpg comes before 10-photo.jpg */
const naturalOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

/** { './assets/gallery/arabic/01-a.webp': url } -> { arabic: [{ file: '01-a.webp', url }] } */
function groupByFolder(files) {
  const groups = {}
  for (const [path, url] of Object.entries(files)) {
    const parts = path.split('/')
    const folder = parts.at(-2)
    const file = parts.at(-1)
    ;(groups[folder] ??= []).push({ file, url })
  }
  for (const list of Object.values(groups)) list.sort((a, b) => naturalOrder.compare(a.file, b.file))
  return groups
}

const real = groupByFolder(realFiles)
const placeholders = groupByFolder(placeholderFiles)

// Photos can be any size; tiles crop them to 4:5. These attributes reserve
// the space (no layout jump) until the real size is known.
const WIDTH = 1200
const HEIGHT = 1500

const ALL = 'all'

/** One entry per style that has at least one photo (real or placeholder), in config order. */
const styleCategories = gallery.categories
  .filter((category) => category.slug !== ALL)
  .map((category) => {
    const realPhotos = real[category.slug] ?? []
    const usesPlaceholders = realPhotos.length === 0
    const files = usesPlaceholders ? (placeholders[category.slug] ?? []) : realPhotos
    return {
      ...category,
      usesPlaceholders,
      images: files.map(({ file, url }, index) => ({
        src: url,
        alt:
          gallery.altText?.[`${category.slug}/${file}`] ??
          gallery.altText?.[file] ??
          `${category.name} mehndi design by ${site.artistName}, photo ${index + 1}`,
        width: WIDTH,
        height: HEIGHT,
      })),
    }
  })
  .filter((category) => category.images.length > 0)

/**
 * "All": 1st photo of every style, then the 2nd of every style, and so on,
 * capped at gallery.allLimit. A photo copied into two folders shows once.
 * Once any real photo exists, the mix uses real photos only (no placeholders).
 */
function mixAll() {
  const anyReal = styleCategories.some((category) => !category.usesPlaceholders)
  const sources = styleCategories.filter((category) => !anyReal || !category.usesPlaceholders)
  const limit = gallery.allLimit ?? 12
  const seen = new Set()
  const mixed = []
  const longest = Math.max(0, ...sources.map((category) => category.images.length))
  for (let round = 0; round < longest && mixed.length < limit; round++) {
    for (const category of sources) {
      const image = category.images[round]
      if (!image || seen.has(image.src)) continue
      seen.add(image.src)
      mixed.push(image)
      if (mixed.length === limit) break
    }
  }
  return mixed
}

/**
 * Everything the gallery needs, in the order set in config.js:
 * [{ name, slug, description, images: [{ src, alt, width, height }] }]
 * Categories with no photos at all are left out (their button is hidden).
 */
export const galleryCategories = gallery.categories
  .map((category) =>
    category.slug === ALL
      ? { ...category, images: mixAll() }
      : styleCategories.find((style) => style.slug === category.slug),
  )
  .filter((category) => category && category.images.length > 0)
