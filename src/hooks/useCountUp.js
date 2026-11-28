import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js'

/**
 * Counts from 0 up to `target` once `start` becomes true.
 * With "reduce motion" switched on, it shows the final number straight away.
 */
export function useCountUp(target, { start = false, duration = 1800 } = {}) {
  const reducedMotion = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start || reducedMotion) return
    let frame
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out: slows down near the end
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, reducedMotion, target, duration])

  return reducedMotion ? target : value
}
