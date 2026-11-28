import { cx } from '../../lib.js'

/**
 * The heading block of a section: heading, then an optional intro, left-aligned on every
 * screen size (max 720px wide), then 24px (48px from tablet) before the section's content.
 * level={3} makes it a sub-heading inside a section (same look, correct outline for screen readers).
 */
export default function SectionHeading({ id, title, intro, level = 2, className, children }) {
  const Heading = level === 3 ? 'h3' : 'h2'
  return (
    <div className={cx('mb-6 max-w-narrow md:mb-12', className)}>
      <Heading id={id} className="text-h2">
        {title}
      </Heading>
      {intro && <p className="mt-3 text-base md:mt-4">{intro}</p>}
      {children}
    </div>
  )
}
