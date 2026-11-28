import { useInView } from '../../hooks/useInView.js'
import { cx } from '../../lib.js'

/** Gently fades and lifts its content in when it scrolls into view (skipped with reduced motion). */
export default function FadeIn({ as: Tag = 'div', className, delay = 0, children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cx(
        'transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
