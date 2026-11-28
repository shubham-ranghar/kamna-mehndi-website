import { mehndiTypes, showReviews } from '../config.js'
import MehndiTypes from './MehndiTypes.jsx'
import Testimonials from './Testimonials.jsx'
import Section, { anchorOffset } from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/**
 * "Bridal & Engagement Mehndi": the 8 mehndi types (one photo each), with the
 * bridal reviews carousel directly below it in the same section (only when showReviews is true).
 * Two standard bands (blush, then ivory) keep the page's alternating rhythm.
 */
export default function BridalEngagement() {
  const titleId = `${mehndiTypes.id}-title`

  return (
    <section id={mehndiTypes.id} aria-labelledby={titleId} className={anchorOffset}>
      <Section as="div" tone="blush">
        <SectionHeading id={titleId} eyebrow={mehndiTypes.eyebrow} title={mehndiTypes.title} intro={mehndiTypes.intro} />
        <MehndiTypes />
      </Section>

      {/* Hidden while showReviews is false in config.js (the review data is kept) */}
      {showReviews && <Testimonials />}
    </section>
  )
}
