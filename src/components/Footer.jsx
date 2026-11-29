import { footer, site } from '../config.js'
import { instagramUrl, telLink, whatsappLink } from '../lib.js'
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'

const year = new Date().getFullYear()

// Plain text links with a small icon (no circles), 48px tall for easy tapping.
// Hover: the text stays ivory (8.6:1 on maroon; gold text would be only 3.8:1) and the
// gold underline turns into a thicker ivory one.
const footerLink =
  'inline-flex min-h-12 items-center gap-2 text-base text-ivory underline decoration-gold underline-offset-4 ' +
  'hover:decoration-ivory hover:decoration-2'

/** Short footer: name, one line, WhatsApp / Instagram / Call, copyright. Left-aligned. */
export default function Footer() {
  return (
    // padded={false}: the footer keeps its own, shorter spacing
    <Section
      as="footer"
      tone="maroon"
      padded={false}
      className="on-dark"
      containerClassName="py-10 md:py-12"
      data-hide-fab
    >
      <p className="font-script text-4xl font-normal md:text-5xl">{site.artistName}</p>
      <p className="mt-2 max-w-narrow text-base">{footer.line}</p>

      <ul className="mt-4 flex flex-wrap gap-x-6">
        <li>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={footerLink}>
            <WhatsAppIcon className="size-5 shrink-0" />
            WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
            <InstagramIcon className="size-5 shrink-0" />
            Instagram<span className="sr-only"> @{site.instagramHandle} (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={telLink} className={footerLink}>
            <PhoneIcon className="size-5 shrink-0" />
            Call<span className="sr-only"> {site.phoneDisplay}</span>
          </a>
        </li>
      </ul>

      <p className="mt-6 text-sm">© {year} {site.artistName}</p>
    </Section>
  )
}
