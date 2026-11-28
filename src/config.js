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
  tagline: 'Bridal & Occasion Mehndi, Crafted with Love',

  // PLACEHOLDER: your website address after publishing (no "/" at the end).
  // Used for WhatsApp / Google link previews.
  url: 'https://kamna-ranghar-mehndi.netlify.app',

  // PLACEHOLDER: phone number exactly as visitors should see it.
  phoneDisplay: '+91 98765 43210',
  // PLACEHOLDER: same number for the "Call Now" button: +91 then 10 digits, no spaces.
  phone: '+919876543210',
  // PLACEHOLDER: WhatsApp number: 91 then the 10 digit number. No +, no spaces.
  whatsappNumber: '919876543210',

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
  { label: 'Bridal & Engagement', href: '#bridal-engagement' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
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
  intro: 'I create intricate traditional and modern mehndi with a deep, beautiful stain, for your wedding, your roka and every special day.',
  // Shorter intro shown on phones only (keep it under about 60 characters so it fits on 2 lines).
  introShort: 'I create traditional & modern mehndi with a deep, rich stain.',
  // The three short points shown in the strip below the banner.
  // PLACEHOLDER: "100+" should match your real number of clients.
  trustPoints: ['100+ Happy Clients', 'Bridal Specialist', `Home Service in ${site.serviceArea}`],
}

/* --------------------------------------------------------------------------
 * 6. ABOUT
 * ------------------------------------------------------------------------ */
export const about = {
  eyebrow: 'About Kamna',
  title: 'Namaste, I’m Kamna',
  paragraphs: [
    'I am a mehndi artist with a special love for bridal mehndi. To me, a bride’s hands tell her story, and I put my whole heart into every line, from the first swirl to the last tiny dot.',
    'I create both intricate traditional patterns and clean, modern designs, always using natural, organic henna for a rich, dark and long-lasting stain that looks beautiful in your photos.',
    `Whether it is your wedding, your roka or a family celebration, I would love to be a small part of your happy day. I do mehndi at your home or venue across ${serviceAreaWords}.`,
  ],
  // Small tags shown under the text.
  highlights: ['Natural organic henna', 'Dark, long-lasting stain', 'Traditional & modern designs'],
  // ABOUT PHOTO (portrait, 4:5 shape).
  // It is shown ONLY when it is a different photo from the one at the top of the page.
  // Right now it is the same file as the hero photo, so the About section shows just the
  // text and the 3 tags (seeing the same picture twice in a row looks like a mistake).
  // To show an About photo: put a NEW photo in public/images/about/ and change src below.
  aboutImage: {
    src: '/images/hero/kamna-hero.webp',
    alt: 'Mehndi artist Kamna Ranghar smiling, in a blue suit with a white and gold dupatta',
    width: 752,
    height: 940,
  },
}

/* --------------------------------------------------------------------------
 * 7. BRIDAL & ENGAGEMENT MEHNDI (one photo per mehndi type)
 *
 *    PHOTOS - nothing to type here. Each type shows ONE photo, found by its slug:
 *      1. Kamna's own photo:  src/assets/types/real/<slug>.webp  (or .jpg / .jpeg / .png)
 *      2. if there is none:   src/assets/types/stock/<slug>.webp  (temporary stock photo)
 *      3. if there is none:   a "photo coming soon" picture drawn by the site
 *    So adding Kamna's photo = save it as e.g. src/assets/types/real/arabic.webp. Done.
 *    (Portrait 4:5 photos look best, about 1000 px wide, under 200 KB.)
 *
 *    TYPES - shown in this order.
 *    - show: false hides that type's card (and its big photo view). Its price still shows
 *      in section 9. Set it back to true once Kamna's own photo for that type is in place.
 *    - name / description: change freely (description shows only in the big photo view).
 *    - shortName (optional): a shorter name shown on the card on phones, so it fits one line.
 *      The full name is still used on bigger screens and in the big photo view.
 *    - slug: leave alone - it must match the photo file names above.
 *    - the price under each photo comes from section 9 (PRICING), matched by slug.
 * ------------------------------------------------------------------------ */
export const mehndiTypes = {
  id: 'bridal-engagement',
  eyebrow: 'Weddings • Roka • Sagai • Ring Ceremony',
  title: 'Bridal & Engagement Mehndi',
  intro: 'From the big wedding day to your ring ceremony, I create intricate mehndi designs for every special moment.',

  types: [
    // Kamna's photo for this type: src/assets/types/real/bridal.webp  (which types still need one: README checklist)
    { name: 'Bridal', slug: 'bridal', description: 'I create full bridal mehndi for hands and feet, with little personal touches hidden in the design.' },
    // Kamna's photo for this type: src/assets/types/real/full-hand.webp  (which types still need one: README checklist)
    { name: 'Full Hand', slug: 'full-hand', description: 'I cover the whole hand, front and back, with rich detail for when you want it all.' },
    // Kamna's photo for this type: src/assets/types/real/indian-traditional.webp  (which types still need one: README checklist)
    { name: 'Indian Traditional', slug: 'indian-traditional', description: 'I draw classic paisleys, peacocks and fine jaal work, the timeless mehndi of every Indian wedding.' },
    // Kamna's photo for this type: src/assets/types/real/rajasthani.webp  (which types still need one: README checklist)
    { name: 'Rajasthani', slug: 'rajasthani', description: 'I love bold Rajasthani patterns with figures, jharokhas and beautifully dense detail.' },
    // Kamna's photo for this type: src/assets/types/real/arabic.webp  (which types still need one: README checklist)
    { name: 'Arabic', slug: 'arabic', description: 'I draw flowing Arabic vines and bold flowers with lovely open space, elegant and quick.' },
    // HIDDEN until Kamna's own photo is saved as src/assets/types/real/mandala.webp - then change show to true.
    // (The old stock photo had no confirmed licence and was removed.)
    { name: 'Mandala', slug: 'mandala', show: false, description: 'I build circular mandalas that look balanced and beautiful from the centre outwards.' },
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
  eyebrow: 'Bridal Feedback',
  title: 'Words from My Brides',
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
 *    - badge       optional small green tag on a big card, e.g. 'Most Popular'
 *
 *    pricePrefix is the small text above every price. Change it in this one
 *    place, or set it to '' to show only the price.
 * ------------------------------------------------------------------------ */
export const pricing = {
  eyebrow: 'Packages',
  title: 'Mehndi Pricing',
  intro: 'Simple, honest packages. Every design is made fresh for you, and I am happy to adjust to your needs.',
  currency: '₹',
  pricePrefix: 'Starting from',
  moreTitle: 'More designs',
  note: 'Prices may vary with design complexity and venue location. Travel charges may apply.',
  designs: [
    {
      name: 'Bridal Mehndi',
      price: 3100,
      unit: 'Bridal design',
      description: 'My most detailed work: fine, intricate patterns made for your wedding day.',
      slug: 'bridal',
      featured: true,
      badge: 'Most Popular',
    },
    {
      name: 'Indian Traditional Mehndi',
      price: 3100,
      unit: 'Traditional design',
      description: 'I draw classic paisleys, peacocks and fine jaal work in the timeless Indian style.',
      slug: 'indian-traditional',
      featured: true,
    },
    {
      name: 'Arabic Mehndi',
      price: 300,
      unit: 'both hands',
      description: 'I draw flowing vines and bold flowers with lovely open space.',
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
      description: 'I fill the whole hand with rich, flowing detail.',
      slug: 'full-hand',
      featured: false,
    },
  ],
}

/* --------------------------------------------------------------------------
 * 10. HAPPY CUSTOMERS (numbers + photo wall)
 *     PLACEHOLDER NUMBERS - change to your real numbers.
 * ------------------------------------------------------------------------ */
export const happyCustomers = {
  eyebrow: 'Happy Customers',
  title: 'Shared Smiles',
  intro: 'Every booking is a celebration, and I am so grateful to every bride and family who trusted me.',
  mainStat: { value: 100, suffix: '+', label: 'Happy Customers' },
  smallStats: [
    { value: 60, suffix: '+', label: 'Brides' }, // PLACEHOLDER
    { value: 5, suffix: '+', label: 'Years of Experience' }, // PLACEHOLDER
  ],
  // Real photos of happy customers for the moving photo wall, shown in this order.
  // To add one: save it in public/images/customers/ (portrait 4:5, about 640 x 800,
  // WebP or JPG under 150 KB) and copy a line below with its file name.
  // "alt" = what the photo shows (not shown on the page; read aloud to blind visitors and used by Google).
  photos: [
    { src: '/images/customers/bride-showing-bridal-mehndi.webp', width: 640, height: 800, alt: 'A smiling bride in a blue gown showing her bridal mehndi on both arms' },
    { src: '/images/customers/client-showing-anniversary-mehndi.webp', width: 640, height: 800, alt: 'A smiling client showing her 2nd anniversary mehndi on both palms, sitting with a friend' },
    { src: '/images/customers/bridal-arm-with-groom-name.webp', width: 640, height: 800, alt: "Full-arm bridal mehndi with a palace, peacock, elephants and the groom's name written in Hindi" },
    { src: '/images/customers/bridal-feet-lotus-peacock.webp', width: 640, height: 800, alt: 'Bridal feet mehndi with lotus flowers, leafy vines and peacocks' },
    { src: '/images/customers/palm-peacock-elephant.webp', width: 640, height: 800, alt: 'Palm mehndi with a peacock, lotus flowers and an elephant on the wrist' },
    { src: '/images/customers/client-showing-full-hand-mehndi.webp', width: 640, height: 800, alt: 'A client in a pink top showing full-hand mehndi on both hands, sitting with a friend' },
    { src: '/images/customers/bridal-hand-wedding-date.webp', width: 640, height: 800, alt: 'Dark bridal mehndi on both hands with the wedding date and initials in the design' },
    { src: '/images/customers/full-arm-bridal-mehndi.webp', width: 640, height: 800, alt: 'Full-arm bridal mehndi with bands of fine patterns from the fingers to the elbow' },
    { src: '/images/customers/bridal-feet-elephant.webp', width: 640, height: 800, alt: 'Bridal feet mehndi with lotus flowers, elephants and roses' },
    { src: '/images/customers/anniversary-mehndi-both-palms.webp', width: 640, height: 800, alt: 'Both palms with full mehndi, "2nd Anniversary" and the couple\'s initials in the centre' },
    { src: '/images/customers/today-bride-both-hands.webp', width: 640, height: 800, alt: 'Both hands of a bride with full bridal mehndi, elephants and peacocks' },
    { src: '/images/customers/full-hand-mehndi.webp', width: 640, height: 800, alt: 'A client holding up her hand to show detailed full-hand mehndi' },
    { src: '/images/customers/palm-peacock-elephant-closeup.webp', width: 640, height: 800, alt: 'Close-up of palm mehndi with a peacock, lotus flowers and an elephant' },
  ],
}

/* --------------------------------------------------------------------------
 * 11. FREQUENTLY ASKED QUESTIONS
 *     PLACEHOLDER ANSWERS - check that each answer matches how you work.
 * ------------------------------------------------------------------------ */
export const faq = {
  eyebrow: 'Good to Know',
  title: 'Frequently Asked Questions',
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
      question: 'Can you do mehndi for our wedding guests too?',
      answer:
        'Of course! I offer simple, pretty guest mehndi priced per hand, perfect for your mehndi night or sangeet. Tell me roughly how many guests and I will plan the time needed.',
    },
  ],
}

/* --------------------------------------------------------------------------
 * 12. BOOKING / CONTACT
 * ------------------------------------------------------------------------ */
export const contact = {
  eyebrow: 'Let’s Talk',
  title: 'Book Your Mehndi',
  line: 'For bookings and availability, contact me directly.',
  advanceNote: 'Advance booking recommended for bridal dates, especially in wedding season.',
  // Options in the "Event Type" dropdown of the form.
  eventTypes: ['Bridal', 'Engagement', 'Other'],
  // Options in the "Location" dropdown, built from serviceArea in section 1.
  // Choosing "Other" shows a box to type the area or venue.
  locationOptions: [...serviceAreas, 'Other'],
}
