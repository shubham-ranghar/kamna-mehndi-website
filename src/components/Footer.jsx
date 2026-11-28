import { site } from '../config.js'
import { instagramUrl, whatsappLink } from '../lib.js'
import { InstagramIcon, MapPinIcon, WhatsAppIcon } from './ui/Icons.jsx'
import { Paisley } from './ui/PaisleyDivider.jsx'
import Section from './ui/Section.jsx'

const year = new Date().getFullYear()

const iconLink =
  'inline-flex size-12 items-center justify-center rounded-full border border-gold text-ivory ' +
  'transition-colors hover:bg-gold hover:text-maroon-deep motion-reduce:transition-none'

export default function Footer() {
  return (
    // padded={false}: the footer keeps its own, shorter spacing
    <Section
      as="footer"
      tone="maroon"
      padded={false}
      className="on-dark"
      containerClassName="flex flex-col items-center py-10 text-center md:py-16"
      data-hide-fab
    >
        <Paisley className="h-9 w-9 text-gold" />
        <p className="mt-3 font-script text-5xl font-normal">{site.artistName}</p>
        <p className="mt-1 font-heading text-lg tracking-[0.2em] uppercase">Mehndi Artist</p>
        <p className="mt-4 max-w-md text-base">{site.tagline}</p>

        <div className="mt-6 flex gap-4">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="Instagram (opens in a new tab)">
            <InstagramIcon className="size-6" />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="WhatsApp (opens in a new tab)">
            <WhatsAppIcon className="size-6" />
          </a>
        </div>

        <p className="mt-6 flex items-center gap-2 text-base">
          <MapPinIcon className="size-5 shrink-0 text-gold" />
          Serving {site.serviceArea}
        </p>

        <div className="mt-6 h-px w-full max-w-md bg-gold/50 md:mt-8" aria-hidden="true" />
        <p className="mt-4 text-sm md:mt-6">© {year} Kamna Ranghar Mehndi Artist</p>
    </Section>
  )
}
