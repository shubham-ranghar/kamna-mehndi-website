import { about, hero } from '../config.js'
import { bandTone, plainText, textWithLinks } from '../lib.js'
import { LeafIcon, MapPinIcon, SparkleIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/**
 * Photos in src/assets, by final URL. config.js can't import images itself (vite.config.js
 * reads it in Node), so aboutImage.src there is a plain 'src/assets/...' path, resolved here.
 * Same file as a Designs photo = same URL, so the browser downloads it only once.
 */
const assetUrls = import.meta.glob(
  ['../assets/**/*.webp', '../assets/**/*.jpg', '../assets/**/*.jpeg', '../assets/**/*.png'],
  { eager: true, query: '?url', import: 'default' },
)
const resolveSrc = (src) => (src?.startsWith('src/assets/') ? assetUrls[`../${src.slice('src/'.length)}`] : src)

/**
 * The About photo is shown only when aboutImage points to a photo that exists and is a
 * DIFFERENT file from the hero photo (any of its three hero files), so visitors don't see
 * the same picture twice in a row.
 */
const heroFiles = [hero.heroImage, hero.heroImageMobile, hero.heroImageFallback]
const image = { ...about.aboutImage, src: resolveSrc(about.aboutImage?.src) }
const showPhoto = Boolean(image.src) && !heroFiles.includes(image.src)

/** One small gold icon per highlight, in order (see config.js section 6). */
const highlightIcons = [LeafIcon, SparkleIcon, MapPinIcon]

/** A paragraph from config.js, with any [words](#section) turned into links. */
function Paragraph({ text }) {
  return (
    <p className="max-w-[60ch]">
      {textWithLinks(text).map((part, index) =>
        typeof part === 'string' ? (
          part
        ) : (
          <a key={index} href={part.href} className="text-maroon underline decoration-gold underline-offset-4 hover:text-cocoa">
            {part.text}
          </a>
        ),
      )}
    </p>
  )
}

/**
 * Desktop (from 1024px), a row: the photo alone on the left (24rem wide, 4/5, rounded corners
 * and gold border like the hero photo), 64px gap, then heading + paragraphs + highlights on the
 * right, vertically centred against the photo.
 *   Right column spacing: heading 24px, paragraphs 16px apart, 32px, highlights 12px apart.
 * Phones and tablets, one column: heading, paragraphs, photo, highlights.
 *
 * DOM order = reading order (heading, paragraphs, highlights, then the photo), so screen readers
 * and the Tab key (the "my photos" link is the only focusable thing here) follow the text.
 * Below 1024px the text wrapper is display: contents, so its children become items of the one
 * flex column and `order` slots the photo (not focusable) between paragraphs and highlights.
 */
export default function About() {
  return (
    <Section id="about" tone={bandTone('about')} aria-labelledby="about-title">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
        <div className="contents lg:block lg:min-w-0 lg:flex-1">
          <SectionHeading id="about-title" title={about.title} className="order-1 lg:mb-6" />

          <div className="order-2 space-y-4 text-base">
            {about.paragraphs.map((text) => (
              <Paragraph key={plainText(text)} text={text} />
            ))}
          </div>

          <ul className="order-4 mt-6 space-y-3 text-base md:mt-8" aria-label="In short">
            {about.highlights.map((item, index) => {
              const Icon = highlightIcons[index] ?? SparkleIcon
              return (
                <li key={item} className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {showPhoto && (
          <div className="order-3 mt-8 w-full max-w-sm md:mt-12 lg:order-first lg:mt-0 lg:w-sm lg:shrink-0">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              style={image.position ? { objectPosition: image.position } : undefined}
              className="aspect-4/5 w-full rounded-3xl border border-gold/60 object-cover"
            />
          </div>
        )}
      </div>
    </Section>
  )
}
