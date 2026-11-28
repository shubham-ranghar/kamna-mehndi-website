import { useEffect, useRef, useState } from 'react'

/**
 * Tells you when an element scrolls into view.
 * Used for the fade-in animations and to start the counter.
 *
 *   const [ref, inView] = useInView()
 *   <div ref={ref}>...</div>
 *
 * once: true (default) = stays true after the first time it is seen.
 */
export function useInView({ threshold = 0.15, rootMargin = '0px 0px -8% 0px', once = true } = {}) {
  const ref = useRef(null)
  // Old browsers without IntersectionObserver simply show everything.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
