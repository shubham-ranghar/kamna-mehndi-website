import { useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js'

/**
 * A sideways-scrolling row moved by arrow buttons (it never moves by itself).
 * Put scrollerRef on the element that scrolls and data-slide on each item, then call
 * step(1) / step(-1) from the buttons. "active" (the index of the first visible item)
 * is kept up to date while the visitor scrolls, swipes or uses the buttons.
 */
export function useCarousel(count) {
  const scrollerRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  /** Distance between the start of one item and the next. */
  const itemStep = () => {
    const items = scrollerRef.current?.querySelectorAll('[data-slide]') ?? []
    return items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1
  }

  /** Move one item forward/back; loops around at the ends. */
  const step = (direction) => {
    const scroller = scrollerRef.current
    if (!scroller || count < 2) return
    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    let target = scroller.scrollLeft + direction * itemStep()
    if (direction > 0 && scroller.scrollLeft >= maxScroll - 4) target = 0
    if (direction < 0 && scroller.scrollLeft <= 4) target = maxScroll
    scroller.scrollTo({ left: target, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const onScroll = () => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const atEnd = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 4
    setActive(atEnd ? count - 1 : Math.round(scroller.scrollLeft / itemStep()))
  }

  return { scrollerRef, active, step, onScroll }
}
