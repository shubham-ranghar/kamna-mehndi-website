import { contact, hero, mehndiTypes, navLinks, pricing, showReviews, site } from './config.js'

/** Menu links that point at a section that is actually on the page (no "Reviews" while reviews are hidden). */
export const menuLinks = navLinks.filter((link) => showReviews || link.href !== '#reviews')

/** The page's bands, top to bottom, counting only those actually on the page. */
const bandIds = ['home', 'about', mehndiTypes.id, showReviews && 'reviews', 'pricing', 'happy-customers', 'faq', 'contact'].filter(Boolean)

/**
 * Background of a band: blush and ivory take turns over the VISIBLE bands, starting with
 * blush for the hero. So hiding a band (e.g. Reviews) never puts two of the same colour together.
 */
export const bandTone = (id) => (bandIds.indexOf(id) % 2 === 0 ? 'blush' : 'ivory')

/** A card takes the other colour from the band it sits on, so it always stands out. */
export const cardToneOn = (bandColour) => (bandColour === 'blush' ? 'ivory' : 'blush')

/** Mehndi types hidden in config (show: false). Their prices are hidden too. */
const hiddenTypeSlugs = new Set(mehndiTypes.types.filter((type) => type.show === false).map((type) => type.slug))

/** The designs on the price list (and in Google's price range). */
export const shownDesigns = pricing.designs.filter((design) => !hiddenTypeSlugs.has(design.slug))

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
export function priceRange(designs = shownDesigns) {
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

/**
 * Splits config text with [words](#section-id) links into plain strings and { text, href }
 * parts. Only links to a section on this page (#...) count; anything else stays plain text.
 */
export function textWithLinks(text) {
  return text
    .split(/(\[[^\]]+\]\(#[\w-]+\))/)
    .filter(Boolean)
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\((#[\w-]+)\)$/)
      return link ? { text: link[1], href: link[2] } : part
    })
}

/** The config text without its link brackets, e.g. for React keys. */
export const plainText = (text) => textWithLinks(text).map((part) => part.text ?? part).join('')

/** Hero photo: small and full-size versions, so phones download less. */
export const heroSrcset = `${hero.heroImageMobile} 480w, ${hero.heroImage} ${hero.heroImageWidth}w`
/** How wide the hero photo is shown (matches the layout in Hero.jsx). */
export const heroSizes = '(min-width: 1024px) 416px, (min-width: 768px) 288px, 320px'
