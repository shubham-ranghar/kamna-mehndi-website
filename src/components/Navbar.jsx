import { useEffect, useRef, useState } from 'react'
import { navLinks, site } from '../config.js'
import { whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import Container from './ui/Container.jsx'
import { CloseIcon, MenuIcon } from './ui/Icons.jsx'

export function Logo({ className = '', tone = 'maroon' }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      {/* Smaller up to 360px so logo + Book Now + menu button fit a 320px phone on one line */}
      <span
        className={`font-script text-[1.3rem] whitespace-nowrap min-[361px]:text-[1.6rem] sm:text-[2.1rem] ${tone === 'maroon' ? 'text-maroon' : 'text-ivory'}`}
      >
        {site.artistName}
      </span>
      {/* Subtitle: 14px, hidden on phones narrower than 375px (there is no room for it at 14px) */}
      <span
        className={`hidden pl-1 font-heading text-[0.875rem] tracking-[0.16em] whitespace-nowrap uppercase min-[375px]:block sm:tracking-[0.28em] ${tone === 'maroon' ? 'text-cocoa' : 'text-ivory'}`}
      >
        Mehndi Artist
      </span>
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const close = () => {
    // Unlock scrolling straight away, so a menu link can scroll to its section.
    document.documentElement.style.overflow = ''
    setOpen(false)
  }

  // Esc closes the menu; growing to desktop width closes it too.
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    const root = document.documentElement
    // Lets the floating WhatsApp button hide itself while the menu is open (see .fab in index.css).
    root.dataset.menuOpen = ''
    // Lock page scrolling behind the open menu.
    root.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      delete root.dataset.menuOpen
      root.style.overflow = ''
    }
  }, [open])

  return (
    // Fixed height = --nav-h (64px mobile, 72px desktop); the border is inside that height.
    <header className="sticky top-0 z-40 h-(--nav-h) border-b border-gold/40 bg-ivory/95 backdrop-blur-sm">
      <Container as="nav" aria-label="Main" className="flex h-full items-center justify-between gap-2 sm:gap-4">
        <a href="#home" className="flex min-h-12 shrink-0 items-center rounded" aria-label={`${site.artistName}, Mehndi Artist - back to top`} onClick={close}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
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
        onClick={close}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] bg-cocoa/50 lg:hidden"
      />

      {/* Mobile menu: full-width panel directly under the navbar, scrolls if taller than the screen */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-h))] overflow-y-auto overscroll-contain border-t border-gold/30 bg-ivory shadow-[0_18px_30px_-20px_rgb(59_42_37/0.45)] lg:hidden"
      >
        <Container as="ul" className="py-2">
          {navLinks.map((link) => (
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
