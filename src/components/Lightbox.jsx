import { useEffect, useRef } from 'react'
import { imageSizes } from '../images.js'
import Button from './ui/Button.jsx'
import Photo from './ui/Photo.jsx'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, WhatsAppIcon } from './ui/Icons.jsx'

const SWIPE_DISTANCE = 50 // pixels a finger must travel to count as a swipe

/**
 * Full-screen photo viewer.
 * - Uses the native <dialog> in modal mode (aria-modal): the page behind becomes inert.
 * - Esc closes, Left/Right arrows change photo, Tab stays inside, swipe on phones.
 * - Each image may carry a caption: { title, description, action: { href, label } }.
 * - Only the next photo is preloaded.
 * The parent puts focus back on the card that opened it (onClose).
 */
export default function Lightbox({ images, index, label, onClose, onChange }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const touchStartX = useRef(null)

  const total = images.length
  const image = images[index]
  const show = (next) => onChange((next + total) % total)

  // Open as a modal when mounted and lock page scrolling behind it.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    root.dataset.lightboxOpen = '' // hides the floating WhatsApp button (see .fab in index.css)
    return () => {
      root.style.overflow = previousOverflow
      delete root.dataset.lightboxOpen
      if (dialog.open) dialog.close()
    }
  }, [])

  // Preload only the next photo so "Next" feels instant without downloading them all.
  useEffect(() => {
    if (total < 2) return
    const next = images[(index + 1) % total]
    const preload = new Image()
    preload.decoding = 'async'
    // sizes and srcset first, so the browser preloads the same size the viewer will show
    if (next.srcSet) {
      preload.sizes = imageSizes.lightbox
      preload.srcset = next.srcSet
    }
    preload.src = next.src
  }, [images, index, total])

  // Close button / backdrop / Esc all end up in the dialog's native "close" event.
  const requestClose = () => dialogRef.current?.close()
  const handleClose = () => {
    // Ignore a late "close" event if the dialog is already open again (React dev double-mount).
    if (!dialogRef.current?.open) onClose()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      show(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      show(index - 1)
    } else if (event.key === 'Tab') {
      // Keep keyboard focus inside the lightbox (visible buttons and links only)
      const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href]')].filter(
        (element) => element.getClientRects().length > 0,
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX
  }
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) < SWIPE_DISTANCE) return
    show(distance < 0 ? index + 1 : index - 1)
  }

  // Clicking the dark area around the photo closes the lightbox
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget || event.target.dataset.backdrop !== undefined) requestClose()
  }

  // No display class here: each button adds inline-flex itself (so "hidden sm:inline-flex" really hides it on phones).
  const navButton =
    'size-12 shrink-0 items-center justify-center rounded-full border border-ivory/60 bg-cocoa/60 text-ivory ' +
    'transition-colors hover:border-gold hover:bg-gold hover:text-maroon-deep motion-reduce:transition-none'

  const hasCaption = image.title || image.description || image.action

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-label={`${label} photo viewer`}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      // Near-opaque dark background (96%): nothing of the page shows behind the photo
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-cocoa/96 p-0 text-ivory"
    >
      <div
        data-backdrop
        className="flex h-full flex-col items-center justify-center gap-3 py-3 sm:gap-4 sm:px-6 sm:py-4"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Screen readers hear "Photo 3 of 8, Arabic" whenever the photo changes */}
        <p className="sr-only" aria-live="polite">
          Photo {index + 1} of {total}
          {image.title && `, ${image.title}`}
        </p>

        {/* Top bar. Phones: only the 48px close button (top right). From 640px: counter left, close right. */}
        <div className="flex w-full max-w-5xl items-center justify-end px-3 sm:justify-between sm:px-0" data-backdrop>
          <p className="hidden text-base tabular-nums sm:block" aria-hidden="true">
            {index + 1} / {total}
          </p>
          <button ref={closeButtonRef} type="button" onClick={requestClose} className={`${navButton} inline-flex`} aria-label="Close photo viewer">
            <CloseIcon className="size-6" />
          </button>
        </div>

        <div className="flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center gap-2 sm:gap-4" data-backdrop>
          <button type="button" onClick={() => show(index - 1)} className={`${navButton} hidden sm:inline-flex`} aria-label="Previous photo">
            <ChevronLeftIcon className="size-6" />
          </button>

          {/* Phones: the photo uses the full screen width (whole photo, object-contain) */}
          <figure className="flex h-full min-h-0 w-full flex-1 flex-col items-center justify-center" data-backdrop>
            <div className="flex min-h-0 w-full flex-1 items-center justify-center" data-backdrop>
              <Photo
                key={image.src}
                src={image.src}
                srcSet={image.srcSet}
                sizes={image.srcSet ? imageSizes.lightbox : undefined}
                alt={image.alt}
                width={image.width ?? 800}
                height={image.height ?? 1000}
                decoding="async"
                className="max-h-full min-h-0 w-full object-contain sm:w-auto sm:max-w-full sm:rounded-lg sm:shadow-2xl"
              />
            </div>

            {hasCaption && (
              <figcaption className="mt-3 flex max-w-xl flex-col items-center px-4 text-center sm:mt-4 sm:px-0">
                {image.title && <p className="font-heading text-h3 text-ivory">{image.title}</p>}
                {image.description && <p className="mt-1 text-base text-ivory">{image.description}</p>}
                {image.action && (
                  <Button href={image.action.href} className="mt-4 border border-gold">
                    <WhatsAppIcon className="size-5" />
                    {image.action.label}
                    <span className="sr-only">
                      : {image.title}, on WhatsApp (opens in a new tab)
                    </span>
                  </Button>
                )}
              </figcaption>
            )}
          </figure>

          <button type="button" onClick={() => show(index + 1)} className={`${navButton} hidden sm:inline-flex`} aria-label="Next photo">
            <ChevronRightIcon className="size-6" />
          </button>
        </div>

        {/* Phones: arrows and the "3 / 8" counter under the photo, within easy thumb reach (swiping works too) */}
        <div className="flex items-center gap-6 sm:hidden" data-backdrop>
          <button type="button" onClick={() => show(index - 1)} className={`${navButton} inline-flex`} aria-label="Previous photo">
            <ChevronLeftIcon className="size-6" />
          </button>
          <span className="min-w-16 text-center text-base text-ivory tabular-nums" aria-hidden="true">
            {index + 1} / {total}
          </span>
          <button type="button" onClick={() => show(index + 1)} className={`${navButton} inline-flex`} aria-label="Next photo">
            <ChevronRightIcon className="size-6" />
          </button>
        </div>
      </div>
    </dialog>
  )
}
