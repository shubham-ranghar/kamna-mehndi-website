import { hero, site } from '../config.js'
import { heroSizes, heroSrcset, whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import Container from './ui/Container.jsx'
import { HeartIcon, HomeIcon, SparkleIcon, WhatsAppIcon } from './ui/Icons.jsx'
import { anchorOffset } from './ui/Section.jsx'

const trustIcons = [HeartIcon, SparkleIcon, HomeIcon]

/**
 * Split hero: Kamna's photo in a 4/5 frame beside the text.
 * Phones: photo first, at most 38svh tall, so the name, tagline, short intro and the
 * "Book on WhatsApp" button all fit on the first screen. Text below it.
 * From 768px: text left, photo right. The trust strip sits directly under the buttons.
 * Height: see .hero-height in index.css (a min-height, so nothing is ever cut off).
 */
export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className={`hero-height flex items-center bg-blush ${anchorOffset}`}>
      <Container className="grid items-center gap-5 pt-6 pb-10 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
        {/* Text (first in reading order; shown under the photo on phones) */}
        <div className="min-w-0 text-center md:text-left">
          <p className="text-sm tracking-[0.3em] text-leaf uppercase">Mehndi Artist</p>
          <h1 id="hero-title" className="mt-1 md:mt-3">
            {/* Phones: 44-56px, always one line. Tablet: plain H1 size (narrow column). Desktop: big script size. */}
            <span className="block font-script text-[clamp(2.75rem,12vw,3.5rem)] leading-[1.1] font-normal text-maroon md:text-h1 lg:text-h1-script-wide">
              {site.artistName}
            </span>
            <span className="sr-only"> - Bridal Mehndi Artist</span>
          </h1>
          {/* text-balance: the two lines are about equal, so "with Love" is never left alone */}
          <p className="mt-2 font-heading text-h3 text-balance text-cocoa md:mt-4">{site.tagline}</p>
          {/* Phones show the short intro (2 lines); tablet and desktop the full one */}
          <p className="mx-auto mt-2 max-w-[60ch] text-base text-balance md:hidden">{hero.introShort ?? hero.intro}</p>
          <p className="mx-auto mt-4 hidden max-w-[60ch] text-base md:mx-0 md:block">{hero.intro}</p>

          {/* Full width and stacked on phones; side by side from 640px; stacked in the narrower tablet column */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center md:mt-8 md:flex-col lg:flex-row lg:justify-start">
            <Button href={whatsappLink()} size="lg" className="whitespace-nowrap">
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
            </Button>
            <Button href="#pricing" variant="outline" size="lg" className="whitespace-nowrap">
              View Pricing
            </Button>
          </div>

          {/* Trust strip: a compact wrapping row (2 lines on most phones). Icon always stays beside its text. */}
          <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 border-t border-gold/50 pt-4 text-sm sm:text-base md:mt-8 md:justify-start md:gap-x-6 md:pt-6">
            {hero.trustPoints.map((point, index) => {
              const Icon = trustIcons[index % trustIcons.length]
              return (
                <li key={point} className="flex min-w-0 items-center gap-1.5 text-left text-cocoa">
                  <Icon className="size-4 shrink-0 text-maroon sm:size-5" />
                  {point}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Photo: 4/5 frame (same shape as the photo, so her face and hands are never cropped).
            Phones: .hero-photo in index.css (height max 38svh). Loads straight away: it is the first thing visitors see. */}
        <div className="hero-photo relative order-first mx-auto md:order-none">
          {/* Faint paisley panel peeking out behind the frame (stays inside the container padding) */}
          <div
            className="bg-paisley absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border border-gold/50 bg-ivory md:translate-x-4 md:translate-y-4"
            aria-hidden="true"
          />
          <picture>
            <source type="image/webp" srcSet={heroSrcset} sizes={heroSizes} />
            <img
              src={hero.heroImageFallback}
              alt={hero.heroImageAlt}
              width={hero.heroImageWidth}
              height={hero.heroImageHeight}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="relative aspect-4/5 w-full rounded-3xl border border-gold object-cover object-[50%_15%] shadow-[0_24px_50px_-20px_rgb(59_42_37/0.45)] md:object-[50%_20%]"
            />
          </picture>
        </div>
      </Container>
    </section>
  )
}
