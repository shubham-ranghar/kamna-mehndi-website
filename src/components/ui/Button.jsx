import { cx } from '../../lib.js'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg tracking-wide font-normal ' +
  'cursor-pointer select-none transition-colors duration-200 motion-reduce:transition-none'

const variants = {
  // Maroon button, ivory text. Hover: gold background, deep maroon text (5.2:1 contrast).
  primary: 'bg-maroon text-ivory hover:bg-gold hover:text-maroon-deep',
  // Thin maroon border, for light backgrounds
  outline: 'border border-maroon text-maroon hover:border-gold hover:bg-gold hover:text-maroon-deep',
  // Thin ivory border, for dark backgrounds (hero photo, footer)
  light: 'border border-ivory text-ivory hover:border-gold hover:bg-gold hover:text-maroon-deep',
}

const sizes = {
  // Small = narrower padding only; the text stays 16px like every button.
  sm: 'px-3 text-base sm:px-4',
  md: 'px-6 text-base',
  lg: 'px-8 text-base',
}

/**
 * One button style for the whole site.
 * With `href` it renders a link (http links open in a new tab), otherwise a <button>.
 */
export default function Button({ href, variant = 'primary', size = 'md', className, children, external, ...rest }) {
  const classes = cx(base, variants[variant], sizes[size], className)

  if (href) {
    const isExternal = external ?? /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
