import { useLayoutEffect, useRef } from 'react'
import { useEffects } from './useExplore'

// Reveals a step as it scrolls in, once.
export function useStepReveal() {
  const effects = useEffects()
  const step = useRef(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    if (!effects || done.current) return
    return effects.revealStep(step.current, () => { done.current = true })
  }, [effects])

  return step
}
