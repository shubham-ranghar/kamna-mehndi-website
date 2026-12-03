import { useCallback, useEffect, useRef, useState } from 'react'
import { mehndiTypes, site } from '../config.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { imageSizes } from '../images.js'
import { typeCards } from '../mehndiTypes.js'
import { bandTone, bookingMessage, cx, instagramUrl, whatsappLink } from '../lib.js'
import Lightbox from './Lightbox.jsx'
import { InstagramIcon } from './ui/Icons.jsx'
import Photo from './ui/Photo.jsx'
import { anchorOffset } from './ui/Section.jsx'

const HIGHLIGHT_MS = 2000

// The gold highlight ring's gap matches the band the cards sit on
const ringOffset = bandTone(mehndiTypes.id) === 'blush' ? 'ring-offset-blush' : 'ring-offset-ivory'

/** The id of a type's card, e.g. "type-arabic". Any link to "#type-arabic" scrolls here and highlights it. */
export const typeCardId = (slug) => `type-${slug}`

// What the lightbox shows for each type: its photo, name, one-line description and a booking button.
const lightboxItems = typeCards.map((type) => ({
  ...type.image,
  title: type.name,
  description: type.description,
  action: { href: whatsappLink(bookingMessage(`*${type.name} mehndi* design`)), label: 'Book this design' },
}))

/**
 * Mehndi types: 8 equal cards, one square photo each (2 columns on phones, 3 on tablets, 4 on desktop).
 * Square tiles keep the hands and fingers of landscape photos in view (object-cover, centred).
 * Tapping a card opens the lightbox on that type; it steps through all 8 in order.
 */
export default function MehndiTypes() {
  const cardRefs = useRef([])
  const openedFrom = useRef(0)
  const highlightTimer = useRef(0)
  const reducedMotion = usePrefersReducedMotion()
  const [openIndex, setOpenIndex] = useState(null)
  const [highlighted, setHighlighted] = useState(null)

  /** Scroll to a type's card and ring it in gold for about 2 seconds. */
  const highlightType = useCallback(
    (slug) => {
      const index = typeCards.findIndex((type) => type.slug === slug)
      const card = cardRefs.current[index]
      if (!card) return false
      card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
      card.focus({ preventScroll: true })
      setHighlighted(slug)
      clearTimeout(highlightTimer.current)
      highlightTimer.current = setTimeout(() => setHighlighted(null), HIGHLIGHT_MS)
      return true
    },
    [reducedMotion],
  )

  // Links anywhere on the page to "#type-<slug>" (and opening the site with that address) use highlightType.
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#type-"]')
      if (link && highlightType(link.getAttribute('href').slice('#type-'.length))) event.preventDefault()
    }
    document.addEventListener('click', onClick)
    if (location.hash.startsWith('#type-')) highlightType(location.hash.slice('#type-'.length))
    return () => {
      document.removeEventListener('click', onClick)
      clearTimeout(highlightTimer.current)
    }
  }, [highlightType])

  const open = (index) => {
    openedFrom.current = index
    setOpenIndex(index)
  }

  /** On close, focus goes back to the card that opened the lightbox. */
  const close = () => {
    setOpenIndex(null)
    cardRefs.current[openedFrom.current]?.focus({ preventScroll: true })
  }

  return (
    <>
      {/* auto-rows-fr: every row is as tall as the tallest, so all 8 cards are the same height */}
      <ul className="grid auto-rows-fr grid-cols-2 gap-x-3 gap-y-5 min-[400px]:gap-x-4 md:grid-cols-3 md:gap-x-6 md:gap-y-8 lg:grid-cols-4">
        {typeCards.map((type, index) => (
          <li key={type.slug} className="flex min-w-0">
            <button
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              id={typeCardId(type.slug)}
              type="button"
              onClick={() => open(index)}
              aria-haspopup="dialog"
              aria-label={`${type.name}${type.price ? `, ${type.price.toLowerCase()}` : ''} - open larger photo`}
              className={cx(
                'group flex w-full cursor-pointer flex-col rounded-2xl text-left',
                'focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-maroon',
                highlighted === type.slug && cx('ring-4 ring-gold ring-offset-4', ringOffset),
                anchorOffset,
              )}
            >
              <span className="photo-bg block overflow-hidden rounded-2xl">
                <Photo
                  src={type.image.src}
                  srcSet={type.image.srcSet}
                  sizes={imageSizes.typeTile}
                  alt={type.image.alt}
                  width={type.image.width}
                  height={type.image.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="aspect-square w-full object-cover object-center"
                />
              </span>
              {/* Phones: 18px, shortName if there is one, so every name fits one line. Tablet up: full name. */}
              <span className="mt-2 block font-heading text-[1.125rem] leading-tight text-balance text-maroon group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4 md:mt-3 md:text-2xl">
                {type.shortName ? (
                  <>
                    <span className="md:hidden">{type.shortName}</span>
                    <span className="hidden md:inline">{type.name}</span>
                  </>
                ) : (
                  type.name
                )}
              </span>
              {type.price && <span className="mt-0.5 block text-sm text-cocoa/80 md:mt-1">{type.price}</span>}
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-6 md:mt-12">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 text-base text-maroon underline decoration-gold underline-offset-4 hover:text-cocoa"
        >
          <InstagramIcon className="size-5" />
          See more work on Instagram
          <span className="sr-only"> (@{site.instagramHandle}, opens in a new tab)</span>
        </a>
      </p>

      {openIndex !== null && (
        <Lightbox images={lightboxItems} index={openIndex} label="Mehndi designs" onChange={setOpenIndex} onClose={close} />
      )}
    </>
  )
}
