import { cx } from '../../lib.js'
import Container from './Container.jsx'

const tones = {
  ivory: 'bg-ivory',
  blush: 'bg-blush',
  maroon: 'bg-maroon text-ivory',
}

/** Top/bottom spacing of every section: 48px mobile, 96px tablet, 112px desktop. */
export const sectionPadding = 'py-12 md:py-24 lg:py-28'

/** Keeps a section's top clear of the sticky navbar when jumped to from the menu. */
export const anchorOffset = 'scroll-mt-(--nav-h)'

/**
 * A full-width band with the site's standard vertical spacing and background.
 * Its content sits in a <Container> (containerClassName styles that Container).
 * contained={false} lets a child run edge to edge (e.g. the photo wall); wrap the parts
 * that should stay centred in <Container>.
 * padded={false} drops the standard top/bottom spacing, for bands with their own
 * (the hero fills the first screen, the footer is shorter).
 * as="div" makes a band inside a bigger <section> (e.g. the reviews under the gallery);
 * as="footer" makes the page footer.
 */
export default function Section({
  as: Tag = 'section',
  id,
  tone = 'ivory',
  contained = true,
  padded = true,
  className,
  containerClassName,
  children,
  ...rest
}) {
  return (
    <Tag id={id} className={cx(padded && sectionPadding, tones[tone], anchorOffset, className)} {...rest}>
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </Tag>
  )
}
