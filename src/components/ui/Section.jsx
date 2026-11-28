import { cx } from '../../lib.js'
import Container from './Container.jsx'

const tones = {
  ivory: 'bg-ivory',
  blush: 'bg-blush',
}

/** Top/bottom spacing of every section: 48px mobile, 96px tablet, 112px desktop. */
export const sectionPadding = 'py-12 md:py-24 lg:py-28'

/** Keeps a section's top clear of the sticky navbar when jumped to from the menu. */
export const anchorOffset = 'scroll-mt-(--nav-h)'

/**
 * A full-width band with the site's standard vertical spacing and background.
 * Its content sits in a <Container>. contained={false} lets a child run edge to
 * edge (e.g. the photo wall); wrap the parts that should stay centred in <Container>.
 * as="div" makes a band inside a bigger <section> (e.g. the reviews under the gallery).
 */
export default function Section({ as: Tag = 'section', id, tone = 'ivory', contained = true, className, children, ...rest }) {
  return (
    <Tag id={id} className={cx(sectionPadding, tones[tone], anchorOffset, className)} {...rest}>
      {contained ? <Container>{children}</Container> : children}
    </Tag>
  )
}
