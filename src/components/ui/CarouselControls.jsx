import { cx } from '../../lib.js'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons.jsx'

// Plain 48px icon buttons, no circle around the arrow
const arrowButton =
  'inline-flex size-12 shrink-0 items-center justify-center rounded-lg text-maroon ' +
  'transition-colors motion-reduce:transition-none'

// Hover background: the other colour from the band the arrows sit on
const hoverOn = { ivory: 'hover:bg-blush', blush: 'hover:bg-ivory' }

/**
 * Previous / next arrows for a sideways row (see useCarousel), with dots and a "1 / 4"
 * counter between them when showPosition is on. itemName names the items for screen readers
 * ("Previous review"). band = the background colour they sit on ('ivory' or 'blush').
 */
export default function CarouselControls({ count, active, onStep, itemName, showPosition = true, band = 'ivory', className }) {
  const button = cx(arrowButton, hoverOn[band])
  return (
    <div className={cx('flex items-center gap-4', className)}>
      <button type="button" className={button} onClick={() => onStep(-1)} aria-label={`Previous ${itemName}`}>
        <ChevronLeftIcon className="size-6" />
      </button>

      {showPosition && (
        <div className="flex min-w-24 flex-col items-center gap-1.5" aria-hidden="true">
          <span className="flex gap-2">
            {Array.from({ length: count }, (_, index) => (
              <span key={index} className={cx('size-2 rounded-full', index === active ? 'bg-maroon' : 'bg-gold/50')} />
            ))}
          </span>
          <span className="text-sm text-cocoa tabular-nums">
            {active + 1} / {count}
          </span>
        </div>
      )}

      <button type="button" className={button} onClick={() => onStep(1)} aria-label={`Next ${itemName}`}>
        <ChevronRightIcon className="size-6" />
      </button>
    </div>
  )
}
