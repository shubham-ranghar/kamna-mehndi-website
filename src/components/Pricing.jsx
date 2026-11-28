import { pricing } from '../config.js'
import { cx, formatRupees, priceBookingMessage, whatsappLink } from '../lib.js'
import { shownTypeSlugs } from '../mehndiTypes.js'
import { typeCardId } from './MehndiTypes.jsx'
import Badge from './ui/Badge.jsx'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import FadeIn from './ui/FadeIn.jsx'
import { StarIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const featured = pricing.designs.filter((design) => design.featured)
const others = pricing.designs.filter((design) => !design.featured)
const prefix = pricing.pricePrefix?.trim()

/**
 * "See designs": scrolls up to this style's photo in the Bridal & Engagement section
 * and rings it in gold (handled by MehndiTypes, which listens for "#type-<slug>" links).
 * The visible link is 32px tall; an invisible ::after layer makes the tap area 44px.
 */
function SeeDesignsLink({ design, className }) {
  // No link when that type's card is hidden (show: false in config), e.g. Mandala until Kamna's photo is added.
  if (!shownTypeSlugs.has(design.slug)) return null
  return (
    <a
      href={`#${typeCardId(design.slug)}`}
      className={cx(
        'relative inline-flex min-h-8 items-center text-sm text-maroon underline decoration-gold underline-offset-4 hover:text-cocoa',
        "after:absolute after:-inset-x-2 after:-inset-y-1.5 after:content-['']",
        className,
      )}
    >
      See designs<span className="sr-only">: {design.name} photos</span>
    </a>
  )
}

/** Small muted prefix ("Starting from") above a price. Nothing at all when pricePrefix is empty. */
function PricePrefix({ className }) {
  return prefix ? <span className={cx('block text-sm text-cocoa/80', className)}>{prefix}</span> : null
}

const bookHref = (design) => whatsappLink(priceBookingMessage(design))

export default function Pricing() {
  return (
    // data-hide-fab: the floating WhatsApp button stays away (this section has its own Book buttons)
    <Section id="pricing" tone="blush" aria-labelledby="pricing-title" data-hide-fab>
      <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.title} intro={pricing.intro} />

      {/* Big cards: stacked on phones, side by side from tablet. Equal height; the button sits at the bottom. */}
      {featured.length > 0 && (
        <ul className="mx-auto grid max-w-4xl items-stretch gap-6 pt-2 md:grid-cols-2 lg:gap-8">
          {featured.map((design, index) => (
            <FadeIn as="li" key={design.slug} delay={(index % 2) * 80} className="flex min-w-0">
              <Card
                as="article"
                featured={Boolean(design.badge)}
                padded={false}
                aria-labelledby={`price-${design.slug}`}
                className="relative flex w-full flex-col p-5 lg:p-8"
              >
                {design.badge && (
                  <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <StarIcon className="size-4" />
                    {design.badge}
                  </Badge>
                )}

                <h3 id={`price-${design.slug}`} className="pt-1 text-h3 md:pt-2">
                  {design.name}
                </h3>
                <SeeDesignsLink design={design} className="self-start" />

                <p className="mt-2 md:mt-4">
                  <PricePrefix />
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-heading text-[2.5rem] leading-tight text-maroon md:text-5xl">{formatRupees(design.price)}</span>
                    {design.unit && <span className="text-sm text-cocoa">{design.unit}</span>}
                  </span>
                </p>
                <p className="mt-2 mb-5 flex-1 border-t border-gold/40 pt-3 text-base md:mt-3 md:mb-8 md:pt-4">{design.description}</p>

                <Button href={bookHref(design)} className="w-full">
                  Book This<span className="sr-only">: {design.name}, on WhatsApp (opens in a new tab)</span>
                </Button>
              </Card>
            </FadeIn>
          ))}
        </ul>
      )}

      {/* "More designs" price list.
          Phones: compact rows (name + unit left, price + Book right, about 64px tall), "Starting from"
          shown once above the list, no description or "See designs" (the photos are just above).
          From tablet: two columns with the description, per-row prefix and "See designs" link. */}
      {others.length > 0 && (
        <FadeIn className="mx-auto mt-8 max-w-4xl md:mt-16">
          <h3 id="more-designs-title" className="mb-3 text-center text-h3 md:mb-8">
            {pricing.moreTitle}
          </h3>
          <Card as="div" padded={false} className="px-4 py-1 md:px-6 md:py-2 lg:px-8 lg:py-4">
            {/* "Starting from" once, lined up above the price column (the Book buttons are 72px + 12px gap) */}
            {prefix && <p className="pt-2 pr-[5.25rem] text-right text-sm text-cocoa/80 md:hidden">{prefix}</p>}
            <ul aria-labelledby="more-designs-title" className="grid md:grid-cols-2 md:gap-x-12">
              {others.map((design) => (
                <li
                  key={design.slug}
                  className={cx(
                    'grid min-h-16 min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-gold/40 py-2.5 md:items-start md:gap-x-4 md:py-4',
                    // No divider under the last row (phones), or under the bottom row of each column (two columns).
                    'last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0',
                  )}
                >
                  <div className="min-w-0">
                    <h4 className="font-body text-base leading-snug font-normal text-maroon md:font-heading md:text-2xl md:leading-tight md:font-semibold">
                      {design.name}
                    </h4>
                    {design.unit && <p className="text-sm leading-snug text-cocoa/80 md:mt-1 md:text-cocoa">{design.unit}</p>}
                  </div>

                  <div className="flex items-center gap-3 md:flex-col md:items-end md:gap-2 md:text-right">
                    <p className="text-right">
                      <PricePrefix className="hidden md:block" />
                      <span className="block text-lg leading-none whitespace-nowrap text-maroon md:font-heading md:text-3xl">
                        {formatRupees(design.price)}
                      </span>
                    </p>
                    <Button href={bookHref(design)} size="sm" className="min-h-11 min-w-18 md:min-h-12 md:min-w-20">
                      Book<span className="sr-only">: {design.name}, on WhatsApp (opens in a new tab)</span>
                    </Button>
                  </div>

                  <div className="col-span-2 mt-2 hidden md:block">
                    <p className="text-sm text-cocoa/80">{design.description}</p>
                    <SeeDesignsLink design={design} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </FadeIn>
      )}

      <p className="mx-auto mt-6 max-w-narrow text-center text-base md:mt-12">{pricing.note}</p>
    </Section>
  )
}
