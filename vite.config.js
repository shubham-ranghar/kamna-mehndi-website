import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'
import { site, seo, business, hero, faq, serviceAreas } from './src/config.js'
import { heroSizes, heroSrcset, priceRange } from './src/lib.js'

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

/**
 * Fills the {{placeholders}} in index.html from src/config.js at build time,
 * so SEO / Open Graph tags and JSON-LD are plain static HTML.
 * (WhatsApp, Facebook and Google read these without running JavaScript.)
 */
function htmlFromConfig() {
  const absolute = (path) => new URL(path, site.url + '/').href
  const values = {
    title: seo.title,
    description: seo.description,
    themeColor: seo.themeColor,
    locale: seo.locale,
    siteName: site.brandName,
    url: site.url + '/',
    ogImage: absolute(seo.ogImage),
    ogImageAlt: seo.ogImageAlt,
    heroImage: hero.heroImage,
    heroSrcset,
    heroSizes,
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': site.url + '/#business',
        name: site.brandName,
        description: seo.description,
        url: site.url + '/',
        image: absolute(seo.ogImage),
        telephone: site.phone,
        // Lowest - highest price from the PRICING section, e.g. "₹300 - ₹3,100"
        priceRange: priceRange(),
        // Service area only: no street address or home city on purpose.
        areaServed: serviceAreas.map((name) => ({
          '@type': 'City',
          name,
          containedInPlace: { '@type': 'State', name: business.addressRegion },
        })),
        address: {
          '@type': 'PostalAddress',
          addressRegion: business.addressRegion,
          addressCountry: business.addressCountry,
        },
        sameAs: [`https://www.instagram.com/${site.instagramHandle}/`],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }

  return {
    name: 'html-from-config',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const filled = html.replace(/\{\{(\w+)\}\}/g, (match, key) =>
          key in values ? escapeHtml(values[key]) : match,
        )
        return {
          html: filled,
          tags: [
            {
              tag: 'script',
              attrs: { type: 'application/ld+json' },
              // "<" is escaped so the JSON can never close the script tag early
              children: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
              injectTo: 'head',
            },
          ],
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // imagetools: makes the smaller copies of the photos in src/assets (see src/images.js)
  plugins: [react(), tailwindcss(), imagetools(), htmlFromConfig()],
})
