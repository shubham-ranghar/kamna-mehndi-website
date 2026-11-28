import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '../config.js'
import { useInView } from '../hooks/useInView.js'
import { HOVER_DEVICE, useMediaQuery } from '../hooks/useMediaQuery.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { cx } from '../lib.js'
import Badge from './ui/Badge.jsx'
import Card from './ui/Card.jsx'
import FadeIn from './ui/FadeIn.jsx'
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, StarIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const AUTOPLAY_MS = 6000

function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-1 text-gold" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={`size-5 ${i < rating ? '' : 'opacity-25'}`} />
      ))}
    </div>
  )
}

/**
 * Bridal reviews carousel. Sits inside the Bridal & Engagement section, as its
 * own ivory band directly under the mehndi types (the menu's "Reviews" link jumps here).
 * Phones: about 12% of the next card peeks in, plus dots and a "1 / 4" counter, so it is
 * clear there is more to swipe. Touch devices never auto-advance (swipe or arrows only).
 * Mouse devices auto-advance every 6s, pausing on hover, focus or the pause button.
 */
export default function Testimonials() {
  const trackRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const hoverDevice = useMediaQuery(HOVER_DEVICE)
  const [sectionRef, inView] = useInView({ once: false, threshold: 0.25 })
  const [userPaused, setUserPaused] = useState(false) // pause button (mouse devices only)
  const [interacting, setInteracting] = useState(false) // hover or keyboard focus
  const [active, setActive] = useState(0)

  const items = testimonials.items
  const canAutoplay = hoverDevice && !reducedMotion && items.length > 1
  const autoplay = canAutoplay && !userPaused && !interacting && inView

  /** Distance between the start of one card and the next. */
  const cardStep = () => {
    const track = trackRef.current
    return track && track.children.length > 1 ? track.children[1].offsetLeft - track.children[0].offsetLeft : 1
  }

  /** Move one card forward/back; loops around at the ends. */
  const step = useCallback(
    (direction) => {
      const track = trackRef.current
      if (!track || track.children.length < 2) return
      const maxScroll = track.scrollWidth - track.clientWidth
      let target = track.scrollLeft + direction * cardStep()
      if (direction > 0 && track.scrollLeft >= maxScroll - 4) target = 0
      if (direction < 0 && track.scrollLeft <= 4) target = maxScroll
      track.scrollTo({ left: target, behavior: reducedMotion ? 'auto' : 'smooth' })
    },
    [reducedMotion],
  )

  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(() => step(1), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [autoplay, step])

  // Which card is showing: drives the dots and the "1 / 4" counter.
  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4
    setActive(atEnd ? items.length - 1 : Math.round(track.scrollLeft / cardStep()))
  }

  const arrowButton =
    'inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-maroon text-maroon ' +
    'transition-colors hover:border-gold hover:bg-gold hover:text-maroon-deep motion-reduce:transition-none'

  return (
    <Section as="div" id="reviews" tone="ivory">
      <SectionHeading id="reviews-title" level={3} eyebrow={testimonials.eyebrow} title={testimonials.title} />

      <FadeIn>
        <div
          ref={sectionRef}
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocus={() => setInteracting(true)}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setInteracting(false)}
        >
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Bridal reviews, scroll sideways for more"
            tabIndex={0}
            onScroll={onScroll}
            className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-2xl pt-1 pb-4 md:gap-6"
          >
            {items.map((item, index) => (
              <Card
                as="figure"
                tone="blush"
                key={item.name + index}
                role="group"
                aria-roledescription="slide"
                aria-label={`Review ${index + 1} of ${items.length}`}
                padded={false}
                // 85% wide + 16px gap: about 12% of the next card shows on phones
                className="flex min-w-0 shrink-0 basis-[85%] snap-start flex-col p-5 md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)] lg:p-8"
              >
                {/* SAMPLE note: disappears when you delete "sample: true" in config.js */}
                {item.sample && (
                  <p className="mb-3">
                    <Badge tone="soft" className="whitespace-nowrap">
                      Sample review
                    </Badge>
                  </p>
                )}
                <Stars rating={item.rating} />
                <blockquote className="mt-3 flex-1 text-base">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-4">
                  <img
                    src={item.photo}
                    alt=""
                    width="56"
                    height="56"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square size-14 shrink-0 rounded-full border-2 border-gold object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block font-heading text-xl text-maroon">{item.name}</span>
                    <span className="block text-sm text-cocoa">Bride, {item.date}</span>
                  </span>
                </figcaption>
              </Card>
            ))}
          </div>

          {/* Controls: previous, dots + "1 / 4", (pause on mouse devices), next */}
          <div className="mt-3 flex items-center justify-center gap-4">
            <button type="button" className={arrowButton} onClick={() => step(-1)} aria-label="Previous review">
              <ChevronLeftIcon className="size-6" />
            </button>

            <div className="flex min-w-24 flex-col items-center gap-1.5" aria-hidden="true">
              <span className="flex gap-2">
                {items.map((item, index) => (
                  <span
                    key={item.name + index}
                    className={cx(
                      'size-2 rounded-full transition-colors motion-reduce:transition-none',
                      index === active ? 'bg-maroon' : 'bg-gold/50',
                    )}
                  />
                ))}
              </span>
              <span className="text-sm text-cocoa tabular-nums">
                {active + 1} / {items.length}
              </span>
            </div>

            {canAutoplay && (
              <button
                type="button"
                className={arrowButton}
                onClick={() => setUserPaused((value) => !value)}
                aria-label={userPaused ? 'Play automatic scrolling' : 'Pause automatic scrolling'}
              >
                {userPaused ? <PlayIcon className="size-5" /> : <PauseIcon className="size-5" />}
              </button>
            )}
            <button type="button" className={arrowButton} onClick={() => step(1)} aria-label="Next review">
              <ChevronRightIcon className="size-6" />
            </button>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
