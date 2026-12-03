import { testimonials } from '../config.js'
import { useCarousel } from '../hooks/useCarousel.js'
import { bandTone, cardToneOn } from '../lib.js'
import Badge from './ui/Badge.jsx'
import Card from './ui/Card.jsx'
import CarouselControls from './ui/CarouselControls.jsx'
import { StarIcon } from './ui/Icons.jsx'
import Photo from './ui/Photo.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const tone = bandTone('reviews')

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
 * Bridal reviews row. Sits inside the My Mehndi Designs section, as its own band
 * directly under the mehndi types (the menu's "Reviews" link jumps here).
 * Only on the page when showReviews is true in config.js.
 * Phones: about 12% of the next card peeks in, plus dots and a "1 / 4" counter, so it is
 * clear there is more to swipe. It never moves by itself: swipe, scroll or use the arrows.
 */
export default function Testimonials() {
  const items = testimonials.items
  const { scrollerRef, active, step, onScroll } = useCarousel(items.length)

  return (
    <Section as="div" id="reviews" tone={tone}>
      <SectionHeading id="reviews-title" level={3} title={testimonials.title} />

      <div>
        <div
          ref={scrollerRef}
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
              tone={cardToneOn(tone)}
              key={item.name + index}
              data-slide
              role="group"
              aria-roledescription="slide"
              aria-label={`Review ${index + 1} of ${items.length}`}
              // 85% wide + 16px gap: about 12% of the next card shows on phones
              className="flex min-w-0 shrink-0 basis-[85%] snap-start flex-col md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]"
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
                <span className="photo-bg size-14 shrink-0 rounded-full">
                  <Photo
                    src={item.photo}
                    alt=""
                    width="56"
                    height="56"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square size-14 rounded-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-xl text-maroon">{item.name}</span>
                  <span className="block text-sm text-cocoa">Bride, {item.date}</span>
                </span>
              </figcaption>
            </Card>
          ))}
        </div>

        {/* Controls: previous, dots + "1 / 4", next */}
        <CarouselControls count={items.length} active={active} onStep={step} itemName="review" band={tone} className="mt-3" />
      </div>
    </Section>
  )
}
