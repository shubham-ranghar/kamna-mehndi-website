import { useCallback, useSyncExternalStore } from 'react'

/** true while the CSS media query matches, e.g. useMediaQuery('(min-width: 48rem)'). */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (callback) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', callback)
      return () => media.removeEventListener('change', callback)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/**
 * Mouse/trackpad devices (desktops, laptops). Phones and tablets (touch) return false.
 * Used to auto-advance carousels only where hover can pause them; touch devices swipe by hand.
 */
export const HOVER_DEVICE = '(hover: hover) and (pointer: fine)'
