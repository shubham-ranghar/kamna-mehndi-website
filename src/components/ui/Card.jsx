import { cx } from '../../lib.js'

const tones = {
  ivory: 'bg-ivory', // on blush sections
  blush: 'bg-blush/60', // on ivory sections
}

/** Card padding: 24px mobile, 32px desktop. */
export const cardPadding = 'p-6 lg:p-8'

/**
 * The one card style: 16px radius, no shadow.
 * A thin gold border only where it groups content (prices, the enquiry form):
 *   bordered = thin gold border, featured = full-strength gold border (the "Most popular" price).
 * padded={false} when the padding belongs on an inner element.
 */
export default function Card({ as: Tag = 'div', tone = 'ivory', bordered = false, featured = false, padded = true, className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'rounded-2xl',
        tones[tone],
        featured ? 'border border-gold' : bordered && 'border border-gold/50',
        padded && cardPadding,
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
