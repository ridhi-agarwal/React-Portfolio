import { useEffect } from 'react'
import { useEffects } from '../motion/useExplore'

// Runs start(scrollMotion) once GSAP has loaded, and its clean-up when motion turns off or the page closes.
// start must be defined outside the component, and gets the element in ref.
export function useScrollMotion(ref, start) {
  const on = Boolean(useEffects())
  useEffect(() => {
    if (!on) return
    let live = true
    let stop
    import('./scrollMotion').then(
      (motion) => { if (live) stop = start(motion, ref.current) },
      () => {}, // Without it, everything is shown and nothing moves.
    )
    return () => {
      live = false
      stop?.()
    }
  }, [on, ref, start])
}
