import { hero, site } from '../config.js'
import { bandTone, heroSizes, heroSrcset, instagramUrl, whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import { InstagramIcon, WhatsAppIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'

/**
 * Split hero: Kamna's photo in a 4/5 frame beside the text.
 * Phones: photo first, at most 38svh tall, so the name, tagline, short intro and the
 * "Book on WhatsApp" button all fit on the first screen. Text below it.
 * From 768px: text left, photo right. One plain line (trustLine) sits under the buttons.
 * Height: see .hero-height in index.css (a min-height, so nothing is ever cut off).
 */
export default function Hero() {
  return (
    // padded={false}: the hero has its own spacing (it fills the first screen, see .hero-height in index.css)
    <Section
      id="home"
      tone={bandTone('home')}
      padded={false}
      aria-labelledby="hero-title"
      className="hero-height flex items-center"
      containerClassName="grid items-center gap-5 pt-6 pb-10 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16"
    >
      {/* Text (first in reading order; shown under the photo on phones) */}
      <div className="min-w-0 text-center md:text-left">
        <h1 id="hero-title">
          {/* Phones: 44-56px, always one line. Tablet: plain H1 size (narrow column). Desktop: big script size. */}
          <span className="block font-script text-[clamp(2.75rem,12vw,3.5rem)] leading-[1.1] font-normal text-maroon md:text-h1 lg:text-h1-script-wide">
            {site.artistName}
          </span>
          <span className="sr-only"> - Bridal Mehndi Artist</span>
        </h1>
        <p className="mt-2 font-heading text-h3 text-balance text-cocoa md:mt-4">{hero.tagline}</p>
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
            View Prices
          </Button>
        </div>

        {/* Instagram link under the buttons (a link, not a third button, so the buttons still fit one row) */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-12 max-w-full items-center gap-2 text-base hover:text-maroon md:mt-4"
        >
          <InstagramIcon className="size-5 shrink-0 text-maroon" />
          <span className="truncate">@{site.instagramHandle}</span>
          <span className="sr-only"> on Instagram (opens in a new tab)</span>
        </a>

        {hero.trustLine && <p className="mt-4 text-base text-balance text-cocoa md:mt-6">{hero.trustLine}</p>}
      </div>

      {/* Photo: 4/5 frame (same shape as the photo, so her face and hands are never cropped).
          Phones: .hero-photo in index.css (height max 38svh). Loads straight away: it is the first thing visitors see.
          It has the soft photo background but no fade-in, so the most important photo is never held back. */}
      <div className="hero-photo photo-bg order-first mx-auto rounded-3xl md:order-none">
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
            className="aspect-4/5 w-full rounded-3xl border border-gold/60 object-cover object-[50%_15%] md:object-[50%_20%]"
          />
        </picture>
      </div>
    </Section>
  )
}
