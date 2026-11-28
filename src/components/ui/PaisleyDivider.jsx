/**
 * The one decorative motif of the site: a small paisley (mehndi "keri")
 * between two thin gold lines. Purely decorative, hidden from screen readers.
 */
export function Paisley({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 58c-13 0-20-12-14-23 5-9 18-11 24-20 3 9 9 14 9 25 0 10-8 18-19 18z" />
        <path d="M28.5 50c-7 0-10.5-6.5-7-12 2.6-4.4 9-5.6 12.4-10 1.2 5 4.6 7.6 4.6 13.2 0 5-4.3 8.8-10 8.8z" />
        <path d="M38 15c1.5-5 6-8 10.5-6.5 3 1 3.5 5 .5 6" />
        <circle cx="29" cy="42" r="2.2" />
        <path d="M14 22c-2-1-3-3-2.5-5M50 32c2 .5 3.5 2 4 4" />
      </g>
      <g fill="currentColor">
        <circle cx="9" cy="28" r="1.3" />
        <circle cx="56" cy="44" r="1.3" />
      </g>
    </svg>
  )
}

export default function PaisleyDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-linear-to-r from-transparent to-gold sm:w-20" />
      <Paisley className="h-7 w-7" />
      <span className="h-px w-12 bg-linear-to-l from-transparent to-gold sm:w-20" />
    </div>
  )
}
