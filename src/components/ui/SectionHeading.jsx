import { cx } from '../../lib.js'
import FadeIn from './FadeIn.jsx'
import PaisleyDivider from './PaisleyDivider.jsx'

/**
 * The heading block used by every section, always the same structure:
 * small label (optional), 12px, heading, 16px, gold divider, 16px, intro (optional),
 * then 24px (48px from tablet) before the section's content.
 * level={3} makes it a sub-heading inside a section (same look, correct outline for screen readers).
 */
export default function SectionHeading({ id, eyebrow, title, intro, align = 'center', level = 2, className, children }) {
  const centered = align === 'center'
  const Heading = level === 3 ? 'h3' : 'h2'
  return (
    <FadeIn className={cx('mb-6 md:mb-12', centered && 'mx-auto max-w-narrow text-center', className)}>
      {eyebrow && <p className="mb-3 text-sm tracking-[0.18em] text-balance text-leaf uppercase">{eyebrow}</p>}
      <Heading id={id} className="text-h2">
        {title}
      </Heading>
      <PaisleyDivider className={cx('mt-4', !centered && 'justify-start')} />
      {intro && <p className="mt-4 text-base">{intro}</p>}
      {children}
    </FadeIn>
  )
}
