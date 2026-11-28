import { useEffect, useRef, useState } from 'react'
import { cx, whatsappLink } from '../lib.js'
import { WhatsAppIcon } from './ui/Icons.jsx'

const SIZE = 52 // px
const DIRECTION_THRESHOLD = 6 // px of scrolling before "up" or "down" counts
const CLEARANCE = 8 // px of free space it keeps around buttons and links

const TAPPABLE = 'a[href], button, input, select, textarea, label, summary, [role="button"], [tabindex]:not([tabindex="-1"])'

/**
 * Round WhatsApp button fixed to the bottom-right corner (52px, 16px from the edge,
 * above the iPhone home bar - see .fab in index.css). It shows only when ALL of these are true:
 *  - the visitor has scrolled past the hero (the hero has its own big WhatsApp button),
 *  - the visitor's last scroll was UP (scrolling down hides it, so it never gets in the way while reading),
 *  - the spot it sits on is not inside Pricing, Booking/Contact or the footer (marked data-hide-fab),
 *  - nothing tappable (button, link, form field) is under or right next to it.
 * The menu and the photo viewer hide it too (CSS, see .fab in index.css).
 */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  const fabRef = useRef(null)

  useEffect(() => {
    let lastY = window.scrollY
    let scrollingUp = false
    let frame = 0

    /** Is anything tappable, or a "no button here" section, under the button's spot? */
    const spotIsBusy = () => {
      const fab = fabRef.current
      if (!fab) return true
      const box = fab.getBoundingClientRect()
      const left = box.left - CLEARANCE
      const right = box.right + CLEARANCE
      const top = box.top - CLEARANCE
      const bottom = box.bottom + CLEARANCE
      const xs = [left, (left + right) / 2, Math.min(right, window.innerWidth - 1)]
      const ys = [top, (top + bottom) / 2, Math.min(bottom, window.innerHeight - 1)]
      for (const x of xs) {
        for (const y of ys) {
          for (const element of document.elementsFromPoint(x, y)) {
            if (fab.contains(element)) continue
            if (element.closest('[data-hide-fab]')) return true
            if (element.closest(TAPPABLE)) return true
          }
        }
      }
      return false
    }

    const update = () => {
      frame = 0
      const y = window.scrollY
      if (y > lastY + DIRECTION_THRESHOLD) scrollingUp = false
      else if (y < lastY - DIRECTION_THRESHOLD) scrollingUp = true
      if (Math.abs(y - lastY) > DIRECTION_THRESHOLD) lastY = y

      const hero = document.getElementById('home')
      const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : y > window.innerHeight
      setVisible(pastHero && scrollingUp && !spotIsBusy())
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // Content can also move without scrolling (FAQ answers opening, carousels): re-check now and then.
    const timer = setInterval(onScroll, 500)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      clearInterval(timer)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      ref={fabRef}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      inert={!visible}
      aria-hidden={!visible || undefined}
      style={{ width: SIZE, height: SIZE }}
      className={cx(
        // .fab (index.css): 16px from the edges + iPhone safe area; hidden while the lightbox or mobile menu is open.
        'fab fixed z-30 inline-flex items-center justify-center rounded-full border-2 border-gold bg-maroon text-ivory',
        'shadow-[0_10px_25px_-8px_rgb(59_42_37/0.6)] transition duration-300 hover:bg-gold hover:text-maroon-deep',
        'motion-reduce:transition-none',
        // Opacity only (no movement), so its position check always measures the real spot.
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
