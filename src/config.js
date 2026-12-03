/**
 * ==========================================================================
 *  KAMNA RANGHAR - WEBSITE CONTENT
 * ==========================================================================
 *  Every word, number, price and photo on the website comes from this file.
 *  To change something: edit the text between the quotes '...' and save.
 *
 *  Simple rules so nothing breaks:
 *   - Keep the quotes ' ' around text, and the commas at the end of lines.
 *   - If your text contains an apostrophe (like I'm), write it as I\'m
 *     OR wrap the text in double quotes "I'm" (both work).
 *   - Lines starting with // are notes for you. They never show on the site.
 *
 *  Words to look for:
 *   PLACEHOLDER = made-up details. Replace with real ones before sharing.
 *   SAMPLE      = example content. Replace with real content or delete it.
 * ==========================================================================
 */

/* --------------------------------------------------------------------------
 * 1. BASIC DETAILS (name, phone, WhatsApp, Instagram, area)
 * ------------------------------------------------------------------------ */
export const site = {
  brandName: 'Kamna Ranghar - Mehndi Artist',
  artistName: 'Kamna Ranghar',
  // Small line under the name in the menu bar (and in the footer). Sentence case.
  role: 'Mehndi artist',

  // PLACEHOLDER: your website address after publishing (no "/" at the end).
  // Used for WhatsApp / Google link previews.
  url: 'https://kamna-ranghar-mehndi.netlify.app',

  // Phone number exactly as visitors should see it.
  phoneDisplay: '+91 63961 71022',
  // Same number for the "Call Now" button: +91 then 10 digits, no spaces.
  phone: '+916396171022',
  // WhatsApp number: 91 then the 10 digit number. No +, no spaces.
  whatsappNumber: '916396171022',

  // Instagram username WITHOUT the @
  instagramHandle: 'kamna_mhendi_art32',

  // Where Kamna travels to for bookings. Shown in the top strip, About, FAQ,
  // booking section, footer, Google listing and the booking form's Location list.
  // Separate places with " & " (each one becomes a choice in the form).
  serviceArea: 'Rishikesh & Dehradun',

  // Short line under the phone number in the booking section.
  bookingNote:
    'Call or message me on WhatsApp and I will confirm your date.',

  // The message that is pre-typed when someone taps a general WhatsApp button.
  whatsappDefaultMessage:
    'Hello! I visited your website and would like to know more about your mehndi services and availability.',
}

// Built automatically from serviceArea above - no need to edit these two lines.
// 'Rishikesh & Dehradun' -> ['Rishikesh', 'Dehradun'] and 'Rishikesh and Dehradun'
export const serviceAreas = site.serviceArea.split('&').map((place) => place.trim()).filter(Boolean)
const serviceAreaWords = new Intl.ListFormat('en-IN', { type: 'conjunction' }).format(serviceAreas)

/* --------------------------------------------------------------------------
 * 2. GOOGLE / WHATSAPP PREVIEW (SEO)
 *    This is what shows when the link is shared on WhatsApp or found on Google.
 * ------------------------------------------------------------------------ */
export const seo = {
  title: 'Kamna Ranghar | Bridal Mehndi Artist',
  // Keep it under about 160 characters (Google cuts off longer text).
  description: `Bridal & engagement mehndi by Kamna Ranghar, serving ${site.serviceArea}. Traditional and modern designs with natural henna. Home & venue service. Book on WhatsApp.`,
  // Preview picture for WhatsApp/Facebook: 1200 x 630 pixels, JPG under 300KB, in the "public" folder.
  ogImage: '/images/hero/kamna-og.jpg',
  ogImageAlt: 'Kamna Ranghar, bridal mehndi artist',
  themeColor: '#7A2E2E',
  locale: 'en_IN',
}

/* --------------------------------------------------------------------------
 * 3. BUSINESS DETAILS FOR GOOGLE (hidden "LocalBusiness" data)
 * ------------------------------------------------------------------------ */
// The areas served come from serviceArea in section 1. No street address or
// home city is listed on purpose: only the state and country.
// The price range Google sees (e.g. "₹300 - ₹3,100") is worked out from the
// prices in section 9, so there is nothing to type here.
export const business = {
  addressRegion: 'Uttarakhand',
  addressCountry: 'IN',
}

/* --------------------------------------------------------------------------
 * 4. MENU LINKS (top of the page)
 *    "href" must match a section id. You can rename the "label" freely.
 *    The "Reviews" link only shows when showReviews (section 8) is true.
 * ------------------------------------------------------------------------ */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Designs', href: '#designs' },
  { label: 'Prices', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

/* --------------------------------------------------------------------------
 * 5. TOP BANNER (hero)
 * ------------------------------------------------------------------------ */
export const hero = {
  // YOUR PHOTO at the top of the page. A portrait (4:5 shape) works best.
  // To swap it, put the new files in public/images/hero/ and change these paths:
  //   heroImage         = full size (WebP, about 750-1000 px wide)
  //   heroImageMobile   = small size for phones (WebP, about 480 px wide)
  //   heroImageFallback = JPG for very old browsers
  // Only have one JPG? Put the same path in all three. It still works.
  heroImage: '/images/hero/kamna-hero.webp',
  heroImageMobile: '/images/hero/kamna-hero-480.webp',
  heroImageFallback: '/images/hero/kamna-hero.jpg',
  heroImageAlt: 'Kamna Ranghar, bridal mehndi artist',
  // The full-size photo's real size in pixels (stops the page jumping while it loads).
  heroImageWidth: 752,
  heroImageHeight: 940,
  // Big line under the name.
  tagline: `Bridal and engagement mehndi in ${serviceAreaWords}`,
  intro: 'I use natural henna and come to your home or venue. Bridal mehndi is what I am booked for most.',
  // Shorter intro shown on phones only (keep it under about 60 characters so it fits on 2 lines).
  introShort: 'I use natural henna and come to your home or venue.',
  // One plain line under the buttons. Keep the numbers the same as section 10.
  trustLine: '100+ happy clients so far, 60+ of them brides.',
}

/* --------------------------------------------------------------------------
 * 6. ABOUT
 * ------------------------------------------------------------------------ */
export const about = {
  title: 'Namaste, I’m Kamna',
  paragraphs: [
    'Most of my bookings are brides, so bridal mehndi is the work I know best: hands and feet, front and back, with the fine detail a wedding needs.',
    'I use natural, organic henna. When you scrape it off, the stain is orange, and it turns deep brown over the next day or two.',
    // [my photos](#designs) = the words "my photos" become a link to the Designs
    // section. Keep the square and round brackets exactly like this. Links can only point to a
    // section on this page (# then the section id, e.g. #pricing or #happy-customers).
    'I can put names, a wedding date or initials into your design. In [my photos](#designs) you can see a groom’s name written in Hindi and a wedding date on a bride’s hands.',
  ],
  // A short list under the text, each line with a small gold icon in front of it.
  // The icons go in this order: leaf, sparkle, map pin (any extra lines get a sparkle).
  highlights: ['Natural, organic henna', 'Bridal, engagement and guest mehndi', `At your home or venue in ${serviceAreaWords}`],
  // ABOUT PHOTO (portrait, shown in a 4:5 frame), under the "Namaste" heading on
  // computers and under the text on phones.
  // Right now it is the same file as the "Indian Traditional" photo in section 7, so if
  // you replace that photo, the About photo changes too.
  // src can be a photo in the "public" folder, e.g. '/images/about/my-photo.webp',
  // or one in src/assets, written from "src/", e.g. 'src/assets/types/real/bridal.webp'.
  // When you change it, also update alt (what the photo shows), width and height (its
  // real size in pixels).
  // position = which part stays in view when the photo is trimmed to fit the 4:5 frame:
  // '50% 50%' is the middle, a bigger second number keeps more of the bottom.
  // It must NOT be one of the hero photos at the top of the page: if it is, it is hidden.
  // To show no photo at all, set src to ''.
  aboutImage: {
    src: 'src/assets/types/real/indian-traditional.webp',
    alt: 'Both palms of a bride with Indian traditional bridal mehndi up to the elbows: palace domes, small wedding scenes, peacocks and lotus flowers on the fingers',
    width: 1000,
    height: 1333,
    position: '50% 80%',
  },
}

/* --------------------------------------------------------------------------
 * 7. MY MEHNDI DESIGNS (one photo per mehndi type)
 *
 *    PHOTOS - nothing to type here. Each type shows ONE photo, found by its slug:
 *      1. Kamna's own photo:  src/assets/types/real/<slug>.webp  (or .jpg / .jpeg / .png)
 *      2. if there is none:   src/assets/types/stock/<slug>.webp  (temporary stock photo)
 *      3. if there is none:   a "photo coming soon" picture drawn by the site
 *    So adding Kamna's photo = save it as e.g. src/assets/types/real/arabic.webp. Done.
 *    (Portrait 4:5 photos look best, at least 1000 px wide. Smaller copies for phones are
 *    made automatically when the site is built.)
 *
 *    TYPES - shown in this order.
 *    - show: false hides that type's card (and its big photo view), and its price in
 *      section 9 too. Set it back to true once Kamna's own photo for that type is in place.
 *    - name / description: change freely (description shows only in the big photo view).
 *    - shortName (optional): a shorter name shown on the card on phones, so it fits one line.
 *      The full name is still used on bigger screens and in the big photo view.
 *    - slug: leave alone - it must match the photo file names above.
 *    - the price under each photo comes from section 9 (PRICING), matched by slug.
 * ------------------------------------------------------------------------ */
export const mehndiTypes = {
  // id = the section's address on the page (#designs). The menu link and the About "my photos" link use it.
  id: 'designs',
  title: 'My Mehndi Designs',
  intro: 'I do mehndi for weddings, roka, sagai and ring ceremonies. Tap a photo to see the full design.',

  types: [
    // Kamna's photo for this type: src/assets/types/real/bridal.webp  (which types still need one: README checklist)
    { name: 'Bridal', slug: 'bridal', description: 'I create full bridal mehndi for hands and feet, with little personal touches hidden in the design.' },
    // Kamna's photo for this type: src/assets/types/real/full-hand.webp  (which types still need one: README checklist)
    { name: 'Full Hand', slug: 'full-hand', description: 'I cover the whole hand, front and back, with rich detail for when you want it all.' },
    // Kamna's photo for this type: src/assets/types/real/indian-traditional.webp  (which types still need one: README checklist)
    { name: 'Indian Traditional', slug: 'indian-traditional', description: 'I draw classic paisleys, peacocks and fine jaal work, the mehndi you see at most Indian weddings.' },
    // Kamna's photo for this type: src/assets/types/real/rajasthani.webp  (which types still need one: README checklist)
    { name: 'Rajasthani', slug: 'rajasthani', description: 'I draw bold Rajasthani patterns with figures, jharokhas and dense detail.' },
    // Kamna's photo for this type: src/assets/types/real/arabic.webp  (which types still need one: README checklist)
    { name: 'Arabic', slug: 'arabic', description: 'I draw flowing Arabic vines and bold flowers with open space between them. It is quick to apply.' },
    // Kamna's photo for this type: src/assets/types/real/mandala.webp  (which types still need one: README checklist)
    { name: 'Mandala', slug: 'mandala', description: 'I build round mandalas that grow from the centre outwards.' },
    // Kamna's photo for this type: src/assets/types/real/modern-contemporary.webp  (which types still need one: README checklist)
    { name: 'Modern Contemporary', shortName: 'Modern', slug: 'modern-contemporary', description: 'I design fresh, modern patterns with clean lines for brides who want something different.' },
    // Kamna's photo for this type: src/assets/types/real/minimal-simple.webp  (which types still need one: README checklist)
    { name: 'Minimal & Simple', slug: 'minimal-simple', description: 'I keep it light and graceful for engagements, guests and small celebrations.' },
  ],
}

/* --------------------------------------------------------------------------
 * 8. BRIDAL FEEDBACK (testimonials)
 *    SAMPLE REVIEWS - these are examples only, NOT real customers.
 *    Replace them with real reviews. When a review is real, delete the line
 *    "sample: true," and the "Sample review" note disappears from the site.
 *    Photo: a small square photo (about 200 x 200) in public/images/testimonials
 *
 *    showReviews: false = the whole Reviews section is hidden, and so is the
 *    "Reviews" menu link. The reviews below are kept. Change it to true once
 *    the reviews are real.
 * ------------------------------------------------------------------------ */
export const showReviews = false

export const testimonials = {
  title: 'Reviews from my brides',
  items: [
    {
      sample: true, // SAMPLE - delete this line once the review is real
      name: 'Priya',
      date: 'February 2025',
      rating: 5,
      photo: '/images/testimonials/testimonial-1.svg',
      quote:
        'Kamna made me feel so relaxed on my mehndi day. The design was even more beautiful than I imagined, and the colour came out so dark!',
    },
    {
      sample: true, // SAMPLE
      name: 'Simran',
      date: 'November 2024',
      rating: 5,
      photo: '/images/testimonials/testimonial-2.svg',
      quote:
        'She added our names and a little doli into my design. Everyone at the wedding kept asking who did my mehndi.',
    },
    {
      sample: true, // SAMPLE
      name: 'Neha',
      date: 'December 2024',
      rating: 5,
      photo: '/images/testimonials/testimonial-3.svg',
      quote:
        'Booking was so easy over WhatsApp. She came home for my mehndi, listened to every idea and was patient with every request.',
    },
    {
      sample: true, // SAMPLE
      name: 'Ankita',
      date: 'March 2025',
      rating: 5,
      photo: '/images/testimonials/testimonial-4.svg',
      quote:
        'Fine, neat work and such a sweet nature. My bridal mehndi stayed dark for days and looked lovely in every photo.',
    },
  ],
}

/* --------------------------------------------------------------------------
 * 9. PRICING
 *    Kamna's real prices. They are also used for:
 *      - the price under each photo in section 7 (matched by slug)
 *      - the price range Google sees ("₹300 - ₹3,100"), worked out automatically
 *
 *    Each design:
 *    - name        shown on the card / in the list and in the WhatsApp message
 *    - price       number only (no ₹, no commas). Example: 3100
 *    - unit        small text next to the price, e.g. 'both hands'
 *    - description one short line about the style
 *    - slug        leave alone: it must match a slug in section 7, so the
 *                  "See designs" link jumps to the right photo
 *    - featured    true = big card at the top. false = the "More designs" list
 *    - badge       optional short label in a gold pill on a big card's top corner, e.g. 'Most popular'
 *    A design whose type is hidden in section 7 (show: false) is hidden here too.
 *
 *    pricePrefix is the small text above every price. Change it in this one
 *    place, or set it to '' to show only the price.
 * ------------------------------------------------------------------------ */
export const pricing = {
  title: 'Prices',
  intro: 'Every price here is a starting price. The final price depends on the design and the venue. Travel charges may apply.',
  currency: '₹',
  pricePrefix: 'Starting from',
  moreTitle: 'More designs',
  designs: [
    {
      name: 'Bridal Mehndi',
      price: 3100,
      unit: 'Bridal design',
      description: 'My most detailed work, made for your wedding day.',
      slug: 'bridal',
      featured: true,
      badge: 'Most popular',
    },
    {
      name: 'Indian Traditional Mehndi',
      price: 3100,
      unit: 'Traditional design',
      description: 'I draw classic paisleys, peacocks and fine jaal work.',
      slug: 'indian-traditional',
      featured: true,
    },
    {
      name: 'Arabic Mehndi',
      price: 300,
      unit: 'both hands',
      description: 'I draw flowing vines and bold flowers with open space between them.',
      slug: 'arabic',
      featured: false,
    },
    {
      name: 'Minimal & Simple Mehndi',
      price: 300,
      unit: 'both hands',
      description: 'I keep it light and graceful, with small, clean patterns.',
      slug: 'minimal-simple',
      featured: false,
    },
    {
      name: 'Mandala Mehndi',
      price: 300,
      unit: 'both hands',
      description: 'I build round mandalas that grow from the centre outwards.',
      slug: 'mandala',
      featured: false,
    },
    {
      name: 'Modern Contemporary Mehndi',
      price: 300,
      unit: 'both hands',
      description: 'I design fresh patterns with clean lines and a modern feel.',
      slug: 'modern-contemporary',
      featured: false,
    },
    {
      name: 'Rajasthani Mehndi',
      price: 500,
      unit: 'both hands',
      description: 'I draw bold Rajasthani patterns with figures and dense detail.',
      slug: 'rajasthani',
      featured: false,
    },
    {
      name: 'Full Hand Mehndi',
      price: 600,
      unit: 'full hands',
      description: 'I fill the whole hand with flowing detail.',
      slug: 'full-hand',
      featured: false,
    },
  ],
}

/* --------------------------------------------------------------------------
 * 10. HAPPY CUSTOMERS (numbers + photo wall)
 *     The numbers are shown as they are (no counting animation).
 * ------------------------------------------------------------------------ */
export const happyCustomers = {
  title: 'Happy customers',
  intro: 'Real photos of my clients and their mehndi.',
  // Added after the intro on touch screens only (computers get arrow buttons instead).
  swipeHint: 'Swipe to see more.',
  mainStat: { value: 100, suffix: '+', label: 'Happy Customers' },
  smallStats: [
    { value: 60, suffix: '+', label: 'Brides' },
    { value: 2, suffix: '+', label: 'Years of Experience' },
  ],
  // Real photos of happy customers for the moving photo wall, shown in this order.
  // To add one: save it in src/assets/customers/ (portrait 4:5, at least 640 x 800, WebP or JPG)
  // and copy a line below with its file name. Smaller copies for phones are made automatically
  // when the site is built, so the original can be a normal good-quality photo.
  // "alt" = what the photo shows (not shown on the page; read aloud to blind visitors and used by Google).
  photos: [
    { src: 'src/assets/customers/client-showing-anniversary-mehndi.webp', width: 640, height: 800, alt: 'A smiling client showing her 2nd anniversary mehndi on both palms, sitting with a friend' },
    { src: 'src/assets/customers/bride-showing-bridal-mehndi.webp', width: 640, height: 800, alt: 'A smiling bride in a blue gown showing her bridal mehndi on both arms' },
    { src: 'src/assets/customers/client-showing-sister-of-the-bride-mehndi.webp', width: 640, height: 800, alt: 'A smiling client at a wedding showing her "Sister of the Bride" mehndi on both palms' },
    { src: 'src/assets/customers/sister-of-the-bride-palms.webp', width: 640, height: 800, alt: 'Both palms with "Sister of the Bride" written in a square frame, a lotus diamond and wrist cuffs' },
    { src: 'src/assets/customers/bridal-arm-with-groom-name.webp', width: 640, height: 800, alt: "Full-arm bridal mehndi with a palace, peacock, elephants and the groom's name written in Hindi" },
    { src: 'src/assets/customers/bridal-feet-lotus-peacock.webp', width: 640, height: 800, alt: 'Bridal feet mehndi with lotus flowers, leafy vines and peacocks' },
    { src: 'src/assets/customers/palm-peacock-mehndi.webp', width: 640, height: 800, alt: 'Palm mehndi on both hands with a flowing peacock design and patterned fingers' },
    { src: 'src/assets/customers/palm-peacock-elephant.webp', width: 640, height: 800, alt: 'Palm mehndi with a peacock, lotus flowers and an elephant on the wrist' },
    { src: 'src/assets/customers/client-showing-full-hand-mehndi.webp', width: 640, height: 800, alt: 'A client in a pink top showing full-hand mehndi on both hands, sitting with a friend' },
    { src: 'src/assets/customers/bridal-feet-lotus-shell.webp', width: 640, height: 800, alt: 'Feet mehndi with lotus anklets, a round lotus medallion on each foot and patterned toes' },
    { src: 'src/assets/customers/bridal-hand-wedding-date.webp', width: 640, height: 800, alt: 'Dark bridal mehndi on both hands with the wedding date and initials in the design' },
    { src: 'src/assets/customers/full-arm-bridal-mehndi.webp', width: 640, height: 800, alt: 'Full-arm bridal mehndi with bands of fine patterns from the fingers to the elbow' },
    { src: 'src/assets/customers/sister-of-the-bride-closeup.webp', width: 640, height: 800, alt: 'Close-up of "Sister of the Bride" palm mehndi with fine lattice wrist cuffs' },
    { src: 'src/assets/customers/bridal-feet-elephant.webp', width: 640, height: 800, alt: 'Bridal feet mehndi with lotus flowers, elephants and roses' },
    { src: 'src/assets/customers/anniversary-mehndi-both-palms.webp', width: 640, height: 800, alt: 'Both palms with full mehndi, "2nd Anniversary" and the couple\'s initials in the centre' },
    { src: 'src/assets/customers/palm-peacock-mehndi-both-hands.webp', width: 640, height: 800, alt: 'Both palms side by side with peacock mehndi running from the wrist to the fingers' },
    { src: 'src/assets/customers/today-bride-both-hands.webp', width: 640, height: 800, alt: 'Both hands of a bride with full bridal mehndi, elephants and peacocks' },
    { src: 'src/assets/customers/full-hand-mehndi.webp', width: 640, height: 800, alt: 'A client holding up her hand to show detailed full-hand mehndi' },
    { src: 'src/assets/customers/palm-peacock-elephant-closeup.webp', width: 640, height: 800, alt: 'Close-up of palm mehndi with a peacock, lotus flowers and an elephant' },
  ],
}

/* --------------------------------------------------------------------------
 * 11. FREQUENTLY ASKED QUESTIONS
 *     PLACEHOLDER ANSWERS - check that each answer matches how you work.
 * ------------------------------------------------------------------------ */
export const faq = {
  title: 'Questions brides ask me',
  // Line and WhatsApp button next to the questions (under them on phones).
  askLine: 'Still have a question?',
  askButton: 'WhatsApp me',
  items: [
    {
      question: 'How early should I book my bridal mehndi?',
      answer:
        'I suggest booking 2 to 3 months before your wedding, and even earlier for dates in the wedding season (November to February), as those dates fill up fast.',
    },
    {
      question: 'Do I need to pay an advance?',
      answer:
        'Yes, a small advance confirms your date. I will share the exact amount and payment details on WhatsApp when you book. The rest is paid on the day of your mehndi.',
    },
    {
      question: 'How long does a bridal mehndi session take?',
      answer:
        'A full bridal mehndi usually takes 4 to 6 hours, depending on the design and how far up the arms and legs it goes. Premium designs with portraits can take longer, so plan a relaxed day.',
    },
    {
      question: 'Do you come home or to the venue?',
      answer: `Yes, I come to your home or venue in ${serviceAreaWords}. If your event is outside these areas, message me and I can check. Travel charges may apply.`,
    },
    {
      question: 'How do I get a dark mehndi stain?',
      answer:
        'Keep the mehndi on for at least 6 to 8 hours (overnight is best) and avoid water for 12 hours after removing it. Scrape it off gently instead of washing, and keep your hands warm. The colour deepens over the next 24 to 48 hours.',
    },
    {
      question: 'Can you do mehndi for my wedding guests too?',
      answer:
        'Of course! I offer simple, pretty guest mehndi priced per hand, perfect for your mehndi night or sangeet. Tell me roughly how many guests and I will plan the time needed.',
    },
  ],
}

/* --------------------------------------------------------------------------
 * 12. BOOKING / CONTACT
 * ------------------------------------------------------------------------ */
export const contact = {
  title: 'Book your date',
  line: 'Message me on WhatsApp, call me, or fill in the form below.',
  advanceNote: 'For a bridal date in the wedding season (November to February), please book early.',
  // Options (buttons) for "Event type" in the form.
  eventTypes: ['Bridal', 'Engagement', 'Guest mehndi', 'Other'],
  // Options (buttons) for "Location" in the form, built from serviceArea in section 1.
  // Choosing "Other" shows a box to type the area or venue.
  locationOptions: [...serviceAreas, 'Other'],
}

/* --------------------------------------------------------------------------
 * 13. FOOTER
 * ------------------------------------------------------------------------ */
export const footer = {
  // One line under the name. The WhatsApp, Instagram and Call links come from section 1.
  line: `${site.role}. I come to your home or venue in ${serviceAreaWords}.`,
}
