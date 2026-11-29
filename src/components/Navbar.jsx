import { useEffect, useRef, useState } from 'react'
import { site } from '../config.js'
import { menuLinks, whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import Container from './ui/Container.jsx'
import { CloseIcon, MenuIcon } from './ui/Icons.jsx'

/**
 * Logo lockup: the script name with "MEHNDI ARTIST" centred under it, both in one colour
 * (maroon on ivory, or tone="ivory" on dark backgrounds).
 */
export function Logo({ className = '', tone = 'maroon' }) {
  const colour = tone === 'maroon' ? 'text-maroon' : 'text-ivory'
  return (
    <span className={`inline-block text-center leading-none ${colour} ${className}`}>
      {/* Smaller up to 360px so logo + Book Now + menu button fit a 320px phone on one line.
          Line height 1.25 = Great Vibes' full height (its swashes reach 1.25em), so the "K" is
          never cut off and the logo's box matches what you see, which keeps it centred. */}
      <span className="block font-script text-[1.3rem] leading-tight font-normal whitespace-nowrap min-[361px]:text-[1.6rem] sm:text-[2.1rem]">
        {site.artistName}
      </span>
      {/* Subtitle: Poppins 500, 12px uppercase, tracked 0.3em. Letter-spacing also adds space after
          the last letter, so an equal padding-left keeps the word optically centred under the name.
          Hidden on phones narrower than 375px (no room for it there). */}
      <span className="hidden pl-(--tracking-caps) font-body text-xs font-medium tracking-caps whitespace-nowrap uppercase min-[375px]:block">
        {site.role}
      </span>
    </span>
  )
}

/** Page parts outside the menu bar (main content, footer, skip link) made unreachable while the menu is open. */
const PAGE_LOCK = 'data-menu-inert'

function unlockPage() {
  document.documentElement.style.overflow = ''
  for (const element of document.querySelectorAll(`[${PAGE_LOCK}]`)) {
    element.inert = false
    element.removeAttribute(PAGE_LOCK)
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const menuButtonRef = useRef(null)
  const close = () => {
    // Unlock the page straight away, so a menu link can scroll to (and focus can reach) its section.
    unlockPage()
    setOpen(false)
  }
  /** Close and put focus back on the menu button (Esc, or a tap on the dimmed backdrop). */
  const closeToButton = () => {
    close()
    menuButtonRef.current?.focus()
  }

  // While the menu is open: focus moves into it and Tab stays inside the menu bar and the menu.
  // Esc closes it; growing to desktop width closes it too.
  useEffect(() => {
    if (!open) return
    const header = headerRef.current
    const root = document.documentElement

    // Everything else on the page is out of reach for keyboard and screen reader users
    // (the floating WhatsApp button hides itself, see .fab in index.css).
    for (const element of header.parentElement.children) {
      if (element === header || element.classList.contains('fab')) continue
      element.inert = true
      element.setAttribute(PAGE_LOCK, '')
    }
    menuRef.current?.querySelector('a')?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        closeToButton()
      } else if (event.key === 'Tab') {
        const focusable = [...header.querySelectorAll('a[href], button')].filter((element) => element.getClientRects().length > 0)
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
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    // Lets the floating WhatsApp button hide itself while the menu is open (see .fab in index.css).
    root.dataset.menuOpen = ''
    // Lock page scrolling behind the open menu.
    root.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      delete root.dataset.menuOpen
      unlockPage()
    }
  }, [open])

  return (
    // Fixed height = --nav-h (64px mobile, 72px desktop); the border is inside that height.
    <header ref={headerRef} className="sticky top-0 z-40 h-(--nav-h) border-b border-gold/40 bg-ivory/95 backdrop-blur-sm">
      <Container as="nav" aria-label="Main" className="flex h-full items-center justify-between gap-2 sm:gap-4">
        <a href="#home" className="flex min-h-12 shrink-0 items-center rounded" aria-label={`${site.artistName}, Mehndi Artist - back to top`} onClick={close}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {menuLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-12 items-center rounded-md px-3 text-base text-cocoa transition-colors hover:text-maroon hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-8"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Button href={whatsappLink()} size="sm">
            Book Now
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </Button>

          {/* Mobile / tablet hamburger */}
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg text-maroon hover:bg-blush lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </Container>

      {/* Dimmed backdrop behind the open menu: tapping it closes the menu */}
      <div
        hidden={!open}
        aria-hidden="true"
        onClick={closeToButton}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] bg-cocoa/50 lg:hidden"
      />

      {/* Mobile menu: full-width panel directly under the navbar, scrolls if taller than the screen */}
      <div
        ref={menuRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-h))] overflow-y-auto overscroll-contain border-t border-gold/30 bg-ivory shadow-[0_18px_30px_-20px_rgb(59_42_37/0.45)] lg:hidden"
      >
        <Container as="ul" className="py-2">
          {menuLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="flex min-h-12 items-center border-b border-blush px-2 font-heading text-xl text-maroon last:border-0 hover:bg-blush"
              >
                {link.label}
              </a>
            </li>
          ))}
        </Container>
      </div>
    </header>
  )
}
