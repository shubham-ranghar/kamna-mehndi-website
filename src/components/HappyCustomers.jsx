import { useEffect, useRef, useState } from 'react'
import { happyCustomers } from '../config.js'
import { useCountUp } from '../hooks/useCountUp.js'
import { useInView } from '../hooks/useInView.js'
import { HOVER_DEVICE, useMediaQuery } from '../hooks/useMediaQuery.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { cx } from '../lib.js'
import FadeIn from './ui/FadeIn.jsx'
import { PauseIcon, PlayIcon } from './ui/Icons.jsx'
import Container from './ui/Container.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/** A number that counts up once when it scrolls into view. Labels always take 2 lines' height, so all numbers line up. */
function Stat({ stat, start }) {
  const value = useCountUp(stat.value, { start })
  return (
    <div className="min-w-0 text-center">
      {/* Screen readers hear the final number only, not every step of the animation */}
      <p className="sr-only">
        {stat.value}
        {stat.suffix} {stat.label}
      </p>
      <p aria-hidden="true" className="font-heading text-[clamp(2rem,9vw,3.75rem)] leading-none text-maroon tabular-nums">
        {value}
        {stat.suffix}
      </p>
      <p aria-hidden="true" className="mt-2 min-h-[2.75em] text-sm leading-snug text-balance text-cocoa sm:text-base">
        {stat.label}
      </p>
    </div>
  )
}

function PhotoCard({ photo, snap }) {
  return (
    <figure className={cx('w-40 shrink-0 sm:w-56', snap && 'snap-start')}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width ?? 400}
        height={photo.height ?? 500}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="aspect-4/5 w-full rounded-xl border border-gold/40 object-cover"
      />
    </figure>
  )
}

export default function HappyCustomers() {
  const [statsRef, statsInView] = useInView({ threshold: 0.4 })
  const reducedMotion = usePrefersReducedMotion()
  const hoverDevice = useMediaQuery(HOVER_DEVICE)
  const [userPaused, setUserPaused] = useState(false)
  const [touching, setTouching] = useState(false)
  const resumeTimer = useRef(null)

  useEffect(() => () => clearTimeout(resumeTimer.current), [])

  const onTouchStart = () => {
    clearTimeout(resumeTimer.current)
    setTouching(true)
  }
  const onTouchEnd = () => {
    resumeTimer.current = setTimeout(() => setTouching(false), 3000)
  }

  const { mainStat, smallStats, photos } = happyCustomers
  // Auto-scrolling only on mouse devices without "reduce motion". Phones/tablets get a row you swipe by hand.
  const marquee = hoverDevice && !reducedMotion

  return (
    <Section id="happy-customers" tone="ivory" aria-labelledby="customers-title" contained={false}>
      <Container>
        <SectionHeading id="customers-title" eyebrow={happyCustomers.eyebrow} title={happyCustomers.title} intro={happyCustomers.intro} />

        {/* Counters: one clean row of three */}
        <div
          ref={statsRef}
          className="bg-paisley mx-auto grid max-w-narrow grid-cols-3 gap-2 rounded-2xl border border-gold/50 bg-blush px-3 py-6 sm:gap-6 sm:px-6 md:py-12"
        >
          {[mainStat, ...smallStats].map((stat) => (
            <Stat key={stat.label} stat={stat} start={statsInView} />
          ))}
        </div>
      </Container>

      {/* Photo wall: full width on purpose.
          Mouse devices: auto-scrolling strip (its own box clips the moving row), with a pause button.
          Phones / tablets / "reduce motion": a native row you swipe by hand, snapping to each photo, the next one peeking in. */}
      <FadeIn className="mt-8 md:mt-12">
        <div
          className={cx(
            'group relative',
            marquee ? 'overflow-hidden' : 'no-scrollbar snap-padding snap-x snap-mandatory overflow-x-auto overscroll-x-contain',
            marquee && (userPaused || touching) && 'marquee-paused',
          )}
          onTouchStart={marquee ? onTouchStart : undefined}
          onTouchEnd={marquee ? onTouchEnd : undefined}
          {...(marquee ? {} : { role: 'region', tabIndex: 0, 'aria-label': 'Photos of happy customers, scroll sideways for more' })}
        >
          <div className={cx('flex w-max gap-4 sm:gap-6', marquee ? 'animate-marquee group-hover:[animation-play-state:paused]' : 'px-(--gutter)')}>
            <ul className="flex gap-4 sm:gap-6" aria-label="Photos of happy customers">
              {photos.map((photo) => (
                <li key={photo.src}>
                  <PhotoCard photo={photo} snap={!marquee} />
                </li>
              ))}
            </ul>
            {/* Second copy so the moving loop is seamless. Hidden from screen readers. */}
            {marquee && (
              <ul className="flex gap-4 sm:gap-6" aria-hidden="true">
                {photos.map((photo) => (
                  <li key={photo.src}>
                    <PhotoCard photo={photo} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {marquee && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setUserPaused((value) => !value)}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-maroon px-6 text-maroon transition-colors hover:border-gold hover:bg-gold hover:text-maroon-deep motion-reduce:transition-none"
            >
              {userPaused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
              {userPaused ? 'Play photos' : 'Pause photos'}
            </button>
          </div>
        )}
      </FadeIn>
    </Section>
  )
}
