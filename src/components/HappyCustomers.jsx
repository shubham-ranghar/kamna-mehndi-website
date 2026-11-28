import { happyCustomers } from '../config.js'
import Container from './ui/Container.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/** One number with its label (no counting animation). Labels always take 2 lines' height, so all numbers line up. */
function Stat({ stat }) {
  return (
    <div className="min-w-0 text-center">
      <p className="font-heading text-[clamp(2rem,9vw,3.75rem)] leading-none text-maroon tabular-nums">
        {stat.value}
        {stat.suffix}
      </p>
      <p className="mt-2 min-h-[2.75em] text-sm leading-snug text-balance text-cocoa sm:text-base">{stat.label}</p>
    </div>
  )
}

function PhotoCard({ photo }) {
  return (
    <figure className="w-40 shrink-0 snap-start sm:w-56">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width ?? 400}
        height={photo.height ?? 500}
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

  return (
    <Section id="happy-customers" tone="ivory" aria-labelledby="customers-title" contained={false}>
      <Container>
        <SectionHeading id="customers-title" title={happyCustomers.title} intro={happyCustomers.intro} />

        {/* Numbers: one plain row of three */}
        <div className="grid max-w-narrow grid-cols-3 gap-2 rounded-2xl bg-blush px-3 py-6 sm:gap-6 sm:px-6 md:py-10">
          {[mainStat, ...smallStats].map((stat) => (
            <Stat key={stat.label} stat={stat} />
          ))}
        </div>
      </Container>

      {/* Photo wall: full width on purpose, never moves by itself.
          Every screen: a row you swipe (or scroll), snapping to each photo, the next one peeking in.
          Mouse users also get a thin scrollbar to drag (.photo-row in index.css). */}
      <div
        className="photo-row mt-8 snap-x snap-mandatory overflow-x-auto overscroll-x-contain md:mt-12"
        role="region"
        tabIndex={0}
        aria-label="Photos of happy customers, scroll sideways for more"
      >
        <ul className="photo-row-track flex w-max gap-4 sm:gap-6" aria-label="Photos of happy customers">
          {photos.map((photo) => (
            <li key={photo.src}>
              <PhotoCard photo={photo} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
