import { contact, hero, navLinks, pricing, showReviews, site } from './config.js'

/** Menu links that point at a section that is actually on the page (no "Reviews" while reviews are hidden). */
export const menuLinks = navLinks.filter((link) => showReviews || link.href !== '#reviews')

/** e.g. "*Location:* (Rishikesh / Dehradun / Other)" - the visitor keeps the one that applies. */
const locationPromptLine = `*Location:* (${contact.locationOptions.join(' / ')})`

/** Adds a Location line to a pre-typed WhatsApp message so the visitor can fill in their area. */
export const withLocationLine = (message) => `${message}\n\n${locationPromptLine}`

/**
 * The pre-typed booking message used by Pricing and the mehndi types lightbox.
 * bookingMessage('*Bridal Mehndi* package') / bookingMessage('*Arabic mehndi* design')
 */
export const bookingMessage = (what) =>
  withLocationLine(`Hello! I visited your website and would like to book the ${what}. Could you please share your availability and details?`)

/** Builds a WhatsApp link that opens a chat with a pre-typed message. */
export function whatsappLink(message = withLocationLine(site.whatsappDefaultMessage)) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const instagramUrl = `https://www.instagram.com/${site.instagramHandle}/`
export const telLink = `tel:${site.phone}`

/** 11000 -> "11,000" (Indian number format) */
export const formatPrice = (amount) => new Intl.NumberFormat('en-IN').format(amount)

/** 3100 -> "₹3,100" */
export const formatRupees = (amount) => `${pricing.currency}${formatPrice(amount)}`

/** 3100 -> "Starting from ₹3,100", or just "₹3,100" when pricePrefix is empty. */
export const priceWithPrefix = (amount) => [pricing.pricePrefix?.trim(), formatRupees(amount)].filter(Boolean).join(' ')

/** "₹300 - ₹3,100": the lowest and highest price in config, for Google's listing. */
export function priceRange(designs = pricing.designs) {
  const prices = designs.map((design) => design.price).filter(Number.isFinite)
  if (!prices.length) return undefined
  const low = Math.min(...prices)
  const high = Math.max(...prices)
  return low === high ? formatRupees(low) : `${formatRupees(low)} - ${formatRupees(high)}`
}

/** Kamna's first name for the greeting, from artistName in config. */
const artistFirstName = site.artistName.trim().split(/\s+/)[0]

/**
 * The pre-typed WhatsApp message on the Pricing buttons:
 *   Hi Kamna, I'd like to book Arabic Mehndi (₹300).
 *   Event date: ___
 *   Location: ___
 */
export const priceBookingMessage = (design) =>
  [
    `Hi ${artistFirstName}, I'd like to book ${design.name} (${formatRupees(design.price)}).`,
    'Event date: ___',
    'Location: ___',
  ].join('\n')

/** Joins class names, skipping empty ones. */
export const cx = (...classes) => classes.filter(Boolean).join(' ')

/** Hero photo: small and full-size versions, so phones download less. */
export const heroSrcset = `${hero.heroImageMobile} 480w, ${hero.heroImage} ${hero.heroImageWidth}w`
/** How wide the hero photo is shown (matches the layout in Hero.jsx). */
export const heroSizes = '(min-width: 1024px) 416px, (min-width: 768px) 288px, 320px'
