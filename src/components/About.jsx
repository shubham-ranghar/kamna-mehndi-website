import { about, hero } from '../config.js'
import { cx } from '../lib.js'
import Badge from './ui/Badge.jsx'
import FadeIn from './ui/FadeIn.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/**
 * The About photo is shown only when aboutImage is a DIFFERENT file from the hero photo
 * (any of its three hero files: full size, phone size or JPG). Otherwise the section is
 * text + tags only, so visitors don't see the same picture twice in a row.
 */
const heroFiles = [hero.heroImage, hero.heroImageMobile, hero.heroImageFallback]
const image = about.aboutImage
const showPhoto = Boolean(image?.src) && !heroFiles.includes(image.src)

export default function About() {
  return (
    <Section id="about" tone="ivory" aria-labelledby="about-title">
      <div className={cx('grid items-center gap-8 md:gap-12 lg:gap-16', showPhoto && 'md:grid-cols-[5fr_7fr]')}>
        {/* Portrait: 4/5 arch frame with an offset gold outline (the offset stays inside the container padding) */}
        {showPhoto && (
          <FadeIn className="mx-auto w-full max-w-xs min-w-0 sm:max-w-sm md:max-w-none">
            <div className="relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-gold" aria-hidden="true" />
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="relative aspect-4/5 w-full rounded-t-full object-cover"
              />
            </div>
          </FadeIn>
        )}

        {/* Text: narrow column (max 720px); centred on the page when there is no photo */}
        <div className={cx('mx-auto w-full max-w-narrow min-w-0', showPhoto && 'md:mx-0')}>
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} align="left" />
          <FadeIn className="space-y-4 text-base">
            {about.paragraphs.map((text) => (
              <p key={text} className="max-w-[60ch]">
                {text}
              </p>
            ))}
          </FadeIn>
          <FadeIn as="ul" className="mt-6 flex flex-wrap gap-2 md:mt-8" aria-label="Highlights">
            {about.highlights.map((item) => (
              <li key={item}>
                <Badge tone="soft">{item}</Badge>
              </li>
            ))}
          </FadeIn>
        </div>
      </div>
    </Section>
  )
}
