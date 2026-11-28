import { cx } from '../../lib.js'

/** The one content width of the site: max 1200px, centred, 16/24/32px side padding (--gutter). */
export const containerClass = 'mx-auto w-full max-w-site px-(--gutter)'

export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cx(containerClass, className)} {...rest}>
      {children}
    </Tag>
  )
}
