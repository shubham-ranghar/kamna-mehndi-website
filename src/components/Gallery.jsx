import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gallery, site } from '../config.js'
import { galleryCategories } from '../galleryImages.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { cx, instagramUrl } from '../lib.js'
import Lightbox from './Lightbox.jsx'
import FadeIn from './ui/FadeIn.jsx'
import { ChevronLeftIcon, ChevronRightIcon, InstagramIcon } from './ui/Icons.jsx'

const EAGER_COUNT = 2 // the first 2 tiles of the visible set load straight away
const FADE_MS = 200 // fade out, swap photos, fade in

const arrowClass =
  'absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-maroon text-ivory ' +
  'shadow-[0_8px_20px_-8px_rgb(59_42_37/0.6)] transition-colors hover:bg-gold hover:text-maroon-deep ' +
  'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-maroon disabled:hover:text-ivory ' +
  'motion-reduce:transition-none lg:inline-flex'

// Phones: one sideways row that fades out at the screen edges (the fade sits in the
// side padding, so the first chip lines up with the page margin and is never faded).
// From 768px: chips wrap onto lines and are centred.
// "relative" (here and on each chip) keeps the hidden screen-reader text (sr-only = position:absolute)
// inside the scrolling row; without it, that text escapes the row and widens the whole page on phones.
const chipRowClass = cx(
  'no-scrollbar relative -mx-(--gutter) flex snap-x snap-proximity scroll-px-(--gutter) gap-2 overflow-x-auto px-(--gutter) py-2',
  '[mask-image:linear-gradient(to_right,transparent,#000_var(--gutter),#000_calc(100%_-_var(--gutter)),transparent)]',
  'md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:[mask-image:none]',
)

/**
 * Category gallery: filter chips + horizontal swipe slider (scroll-snap, no library).
 * - Photos come from src/assets/gallery/<slug>/ (see src/galleryImages.js).
 * - Slides: ~75% of the screen on phones (the next photo peeks in), ~45% tablets, ~30% desktop.
 * - Arrows on desktop, swipe on phones, Left/Right keys when the slider is focused.
 * - Thin progress bar + "3 / 8" counter, updated with requestAnimationFrame.
 * - The lightbox shows only the photos of the chosen category.
 */
export default function Gallery({ ariaLabel = 'Bridal and engagement mehndi gallery' }) {
  const scrollerRef = useRef(null)
  const listRef = useRef(null)
  const progressRef = useRef(null)
  const slideButtons = useRef([])
  const frame = useRef(0)
  const fadeTimer = useRef(0)
  const tappedIndex = useRef(0)
  const reducedMotion = usePrefersReducedMotion()

  const [activeSlug, setActiveSlug] = useState(galleryCategories[0]?.slug) // chip that looks pressed
  const [shownSlug, setShownSlug] = useState(activeSlug) // photos actually in the row
  const [fading, setFading] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)
  const [current, setCurrent] = useState(1)
  const [edges, setEdges] = useState({ atStart: true, atEnd: false })

  const shown = galleryCategories.find((category) => category.slug === shownSlug) ?? galleryCategories[0]
  const images = shown?.images ?? []
  const total = images.length
  const behavior = reducedMotion ? 'auto' : 'smooth'
  const isAll = shown?.slug === 'all'

  /** Reads the scroll position and updates the progress bar, counter and arrows. */
  const measure = useCallback(() => {
    frame.current = 0
    const scroller = scrollerRef.current
    const slides = listRef.current?.children
    if (!scroller || !slides?.length) return

    const right = scroller.scrollLeft + scroller.clientWidth
    const maxScroll = scroller.scrollWidth - scroller.clientWidth

    // The bar shows how much of the row has been seen (set directly: no re-render per frame).
    if (progressRef.current) {
      progressRef.current.style.width = `${Math.min(100, (right / scroller.scrollWidth) * 100)}%`
    }

    // Counter = the last photo that is at least half visible.
    let lastVisible = 1
    for (let i = 0; i < slides.length; i++) {
      if (slides[i].offsetLeft + slides[i].offsetWidth / 2 <= right) lastVisible = i + 1
    }
    setCurrent(lastVisible)

    const atStart = scroller.scrollLeft <= 2
    const atEnd = scroller.scrollLeft >= maxScroll - 2
    setEdges((prev) => (prev.atStart === atStart && prev.atEnd === atEnd ? prev : { atStart, atEnd }))
  }, [])

  const scheduleMeasure = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measure)
  }, [measure])

  // Measure at most once per frame while scrolling, and whenever the slider changes size.
  useEffect(() => {
    const scroller = scrollerRef.current
    scroller.addEventListener('scroll', scheduleMeasure, { passive: true })
    const resizeObserver = new ResizeObserver(scheduleMeasure) // also fires once straight away
    resizeObserver.observe(scroller)
    return () => {
      scroller.removeEventListener('scroll', scheduleMeasure)
      resizeObserver.disconnect()
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [scheduleMeasure])

  // New set of photos: back to the start, forget old tiles, re-measure.
  useLayoutEffect(() => {
    slideButtons.current.length = total
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0
    scheduleMeasure()
  }, [shownSlug, total, scheduleMeasure])

  useEffect(() => () => clearTimeout(fadeTimer.current), [])

  /** Chip pressed: fade the row out, swap the photos, fade back in (instant with reduced motion). */
  const selectCategory = (slug, chip) => {
    chip.scrollIntoView({ behavior, block: 'nearest', inline: 'nearest' }) // keep the chip fully visible on phones
    if (slug === activeSlug) return
    setActiveSlug(slug)
    clearTimeout(fadeTimer.current)
    if (reducedMotion) {
      setShownSlug(slug)
      setFading(false)
      return
    }
    setFading(true)
    fadeTimer.current = setTimeout(() => {
      setShownSlug(slug)
      setFading(false)
    }, FADE_MS)
  }

  const slideStep = () => {
    const slides = listRef.current.children
    return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : scrollerRef.current.clientWidth
  }

  const scrollToSlide = useCallback(
    (index) => {
      const scroller = scrollerRef.current
      const slide = listRef.current?.children[index]
      if (!scroller || !slide) return
      const paddingLeft = parseFloat(getComputedStyle(scroller).paddingLeft) || 0
      scroller.scrollTo({ left: slide.offsetLeft - paddingLeft, behavior })
    },
    [behavior],
  )

  /** Arrow buttons move one "screenful" of photos. */
  const page = (direction) => {
    const step = slideStep()
    const perView = Math.max(1, Math.floor(scrollerRef.current.clientWidth / step))
    scrollerRef.current.scrollBy({ left: direction * perView * step, behavior })
  }

  /** Left/Right keys: move between photos (if a photo is focused) or scroll one photo. */
  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const focusedIndex = slideButtons.current.indexOf(event.target)
    if (focusedIndex === -1) {
      scrollerRef.current.scrollBy({ left: direction * slideStep(), behavior })
      return
    }
    const target = slideButtons.current[Math.min(total - 1, Math.max(0, focusedIndex + direction))]
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior, block: 'nearest', inline: 'nearest' })
  }

  const openLightbox = (index) => {
    tappedIndex.current = index
    setOpenIndex(index)
  }

  /** On close: focus goes back to the tapped photo, and the row moves to the last photo viewed. */
  const closeLightbox = () => {
    const lastViewed = openIndex
    setOpenIndex(null)
    slideButtons.current[tappedIndex.current]?.focus({ preventScroll: true })
    if (lastViewed !== null) scrollToSlide(lastViewed)
  }

  if (!shown) return null

  const activeCategory = galleryCategories.find((category) => category.slug === activeSlug)

  return (
    <FadeIn>
      {/* Filter chips */}
      <div role="group" aria-label="Show photos by style" className={chipRowClass}>
        {galleryCategories.map((category) => {
          const isActive = category.slug === activeSlug
          return (
            <button
              key={category.slug}
              type="button"
              aria-pressed={isActive}
              onClick={(event) => selectCategory(category.slug, event.currentTarget)}
              className={cx(
                'relative inline-flex min-h-12 shrink-0 snap-start items-center gap-1 rounded-full border px-4 text-base whitespace-nowrap',
                'transition-colors motion-reduce:transition-none',
                isActive ? 'border-maroon bg-maroon text-ivory' : 'border-gold bg-ivory text-maroon hover:bg-blush',
              )}
            >
              {category.name}
              <span aria-hidden="true" className={cx('text-sm', isActive ? 'text-ivory/80' : 'text-cocoa/80')}>
                ({category.images.length})
              </span>
              <span className="sr-only">, {category.images.length} photos</span>
            </button>
          )
        })}
      </div>

      {/* One-line description of the chosen style (nothing for "All") */}
      {activeCategory?.description && (
        <p className="mx-auto mt-4 max-w-narrow text-center text-cocoa/80">{activeCategory.description}</p>
      )}

      {/* Tells screen-reader users what changed after pressing a chip */}
      <p className="sr-only" aria-live="polite">
        {`Showing ${total} ${isAll ? '' : `${shown.name} `}photos`}
      </p>

      <div
        className={cx(
          'mt-8 transition-opacity duration-200 ease-out motion-reduce:transition-none',
          fading ? 'opacity-0' : 'opacity-100',
        )}
      >
        <div className="relative">
          <div
            ref={scrollerRef}
            role="region"
            aria-label={ariaLabel}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className={cx(
              // Runs to the container's edges (negative margin = exactly the container padding, so it never
              // overflows the page) and keeps the first/last photo aligned with the text above.
              'no-scrollbar @container relative -mx-(--gutter) snap-x snap-mandatory overflow-x-auto overscroll-x-contain',
              'scroll-px-(--gutter) px-(--gutter) py-1 focus-visible:outline-offset-[-3px]',
            )}
          >
            <ul ref={listRef} className="flex w-max gap-3">
              {images.map((image, index) => (
                <li key={image.src} className="w-[75vw] shrink-0 snap-start sm:w-[45vw] lg:w-[30cqw]">
                  <button
                    ref={(element) => {
                      slideButtons.current[index] = element
                    }}
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-haspopup="dialog"
                    aria-label={`${image.alt} (${index + 1} of ${total}) - open larger photo`}
                    className="group block w-full overflow-hidden rounded-xl border border-gold/40 bg-ivory"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading={index < EAGER_COUNT ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className="aspect-4/5 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Arrows: desktop only (phones and tablets swipe). Disabled at the ends. */}
          <button
            type="button"
            onClick={() => page(-1)}
            disabled={edges.atStart}
            aria-label="Previous photos"
            className={cx(arrowClass, 'left-0 -translate-x-1/2')}
          >
            <ChevronLeftIcon className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => page(1)}
            disabled={edges.atEnd}
            aria-label="Next photos"
            className={cx(arrowClass, 'right-0 translate-x-1/2')}
          >
            <ChevronRightIcon className="size-6" />
          </button>
        </div>

        {/* Progress bar + counter */}
        <div className="mt-6 flex items-center gap-4">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-maroon/10" aria-hidden="true">
            <div ref={progressRef} className="h-full w-0 rounded-full bg-gold" />
          </div>
          <p className="min-w-12 text-right text-sm text-cocoa tabular-nums" aria-hidden="true">
            {current} / {total}
          </p>
        </div>
      </div>

      <p className="mt-4 text-center">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 text-base text-maroon underline decoration-gold underline-offset-4 hover:text-cocoa"
        >
          <InstagramIcon className="size-5" />
          See more work on Instagram
          <span className="sr-only"> (@{site.instagramHandle}, opens in a new tab)</span>
        </a>
      </p>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          label={isAll ? gallery.title : `${shown.name} mehndi`}
          onChange={setOpenIndex}
          onClose={closeLightbox}
        />
      )}
    </FadeIn>
  )
}
