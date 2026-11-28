import { about, hero } from '../config.js'
import { cx } from '../lib.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/**
 * The About photo is shown only when aboutImage is a DIFFERENT file from the hero photo
 * (any of its three hero files: full size, phone size or JPG). Otherwise the section is
 * text only, so visitors don't see the same picture twice in a row.
 */
const heroFiles = [hero.heroImage, hero.heroImageMobile, hero.heroImageFallback]
const image = about.aboutImage
const showPhoto = Boolean(image?.src) && !heroFiles.includes(image.src)

export default function About() {
  return (
    <Section id="about" tone="ivory" aria-labelledby="about-title">
      <div className={cx('grid items-center gap-8 md:gap-12 lg:gap-16', showPhoto && 'md:grid-cols-[5fr_7fr]')}>
        {/* Portrait: 4/5 frame, rounded top */}
        {showPhoto && (
          <div className="w-full max-w-xs min-w-0 sm:max-w-sm md:max-w-none">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="aspect-4/5 w-full rounded-t-full object-cover"
            />
          </div>
        )}

        {/* Text: narrow column (max 720px), left-aligned */}
        <div className="w-full max-w-narrow min-w-0">
          <SectionHeading id="about-title" title={about.title} />
          <div className="space-y-4 text-base">
            {about.paragraphs.map((text) => (
              <p key={text} className="max-w-[60ch]">
                {text}
              </p>
            ))}
          </div>
          {/* Plain list, no tags */}
          <ul className="mt-6 list-disc space-y-1 pl-5 text-base marker:text-maroon md:mt-8" aria-label="In short">
            {about.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
