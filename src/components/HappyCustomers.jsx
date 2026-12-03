import { happyCustomers } from '../config.js'
import { imageSizes, photo } from '../images.js'
import { useCarousel } from '../hooks/useCarousel.js'
import { bandTone, cardToneOn } from '../lib.js'
import Card from './ui/Card.jsx'
import CarouselControls from './ui/CarouselControls.jsx'
import Container from './ui/Container.jsx'
import Photo from './ui/Photo.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const tone = bandTone('happy-customers')

/** One number with its label (no counting animation). Labels always take 2 lines' height, so all numbers line up. */
function Stat({ stat }) {
  return (
    <div className="min-w-0 text-center">
      {/* lining-nums: Cormorant's default old-style figures make "100" look like "IOO" */}
      <p className="font-heading text-[clamp(2rem,9vw,3.75rem)] leading-none text-maroon lining-nums tabular-nums">
        {stat.value}
        {stat.suffix}
      </p>
      <p className="mt-2 min-h-[2.75em] text-sm leading-snug text-balance text-cocoa sm:text-base">{stat.label}</p>
    </div>
  )
}

/** One photo of the wall: from src/assets in three sizes (images.js), or from "public" as it is. */
function PhotoCard({ item }) {
  const image = { width: 400, height: 500, ...item, ...photo(item.src) }
  return (
    <figure className="photo-bg w-40 shrink-0 snap-start rounded-xl sm:w-56">
      <Photo
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? imageSizes.customer : undefined}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="aspect-4/5 w-full rounded-xl object-cover"
      />
    </figure>
  )
}

export default function HappyCustomers() {
  const { mainStat, smallStats, photos } = happyCustomers
  const { scrollerRef, step } = useCarousel(photos.length)

  // "Swipe to see more" is only true on touch screens; mouse users get the arrow buttons instead.
  const intro = (
    <>
      {happyCustomers.intro}
      {happyCustomers.swipeHint && <span className="hidden pointer-coarse:inline"> {happyCustomers.swipeHint}</span>}
    </>
  )

  return (
    <Section id="happy-customers" tone={tone} aria-labelledby="customers-title" contained={false}>
      <Container>
        <SectionHeading id="customers-title" title={happyCustomers.title} intro={intro} />

        {/* Numbers: one plain row of three, across the full content width */}
        <Card tone={cardToneOn(tone)} padded={false} className="grid grid-cols-3 gap-2 px-3 py-6 sm:gap-6 sm:px-6 md:py-10">
          {[mainStat, ...smallStats].map((stat) => (
            <Stat key={stat.label} stat={stat} />
          ))}
        </Card>
      </Container>

      {/* Photo wall: full width on purpose, never moves by itself.
          Every screen: a row you swipe (or scroll), snapping to each photo, the next one peeking in.
          Mouse users also get arrow buttons and a thin scrollbar lined up with the content
          (.photo-row in index.css). */}
      <div
        ref={scrollerRef}
        className="photo-row mt-8 snap-x snap-mandatory overflow-x-auto overscroll-x-contain md:mt-12"
        role="region"
        tabIndex={0}
        aria-label="Photos of happy customers, scroll sideways for more"
      >
        <ul className="photo-row-track flex w-max gap-4 sm:gap-6">
          {photos.map((item) => (
            <li key={item.src} data-slide>
              <PhotoCard item={item} />
            </li>
          ))}
        </ul>
      </div>

      {/* Arrows for mouse and trackpad users only (touch screens swipe). The scrollbar shows the position. */}
      <Container className="hidden pointer-fine:block">
        <CarouselControls
          count={photos.length}
          onStep={step}
          itemName="photo"
          showPosition={false}
          band={tone}
          className="mt-3"
        />
      </Container>
    </Section>
  )
}
