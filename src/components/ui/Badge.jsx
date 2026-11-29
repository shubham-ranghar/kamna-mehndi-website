import { cx } from '../../lib.js'

const tones = {
  leaf: 'bg-leaf text-ivory',
  soft: 'border border-leaf/40 bg-ivory text-leaf',
  // Deep maroon on gold: 5.2:1 contrast
  gold: 'bg-gold text-maroon-deep',
}

/** Small rounded label, e.g. "Most popular" on a price card or "Sample review". */
export default function Badge({ tone = 'leaf', className, children }) {
  return (
    <span className={cx('inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm leading-snug', tones[tone], className)}>
      {children}
    </span>
  )
}
