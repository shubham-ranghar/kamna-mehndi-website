import { cx } from '../../lib.js'

const tones = {
  ivory: 'bg-ivory', // on blush sections
  blush: 'bg-blush/60', // on ivory sections
}

/** Card padding: 24px mobile, 32px desktop. Exported for cards whose padding sits on an inner button (FAQ). */
export const cardPadding = 'p-6 lg:p-8'

/**
 * The one card style: 16px radius, thin gold border, soft shadow.
 * featured = thicker gold border + stronger shadow (the "Most Popular" package).
 * padded={false} when the padding belongs on an inner element.
 */
export default function Card({ as: Tag = 'div', tone = 'ivory', featured = false, padded = true, className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'rounded-2xl',
        tones[tone],
        featured
          ? 'border-2 border-gold shadow-[0_18px_40px_-16px_rgb(122_46_46/0.4)]'
          : 'border border-gold/50 shadow-[0_10px_30px_-14px_rgb(122_46_46/0.25)]',
        padded && cardPadding,
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
