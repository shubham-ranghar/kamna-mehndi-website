import { useCallback, useState } from 'react'
import { cx } from '../../lib.js'

/**
 * An <img> that fades in once it has loaded (.photo-fade in index.css; no fade with
 * "reduce motion" turned on). Put it in a box with a soft background colour so visitors see
 * the photo's shape straight away instead of an empty gap.
 * Takes every normal <img> prop (src, srcSet, sizes, width, height, loading, ...).
 * A photo that fails to load is shown anyway, so its alt text is not hidden.
 */
export default function Photo({ className, onLoad, onError, ...props }) {
  const [loaded, setLoaded] = useState(false)

  // A photo already in the browser's cache can finish before React listens for "load".
  const checkComplete = useCallback((img) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <img
      ref={checkComplete}
      {...props}
      onLoad={(event) => {
        setLoaded(true)
        onLoad?.(event)
      }}
      onError={(event) => {
        setLoaded(true)
        onError?.(event)
      }}
      className={cx('photo-fade', loaded && 'is-loaded', className)}
    />
  )
}
