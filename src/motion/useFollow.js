import { useEffect, useRef } from 'react'
import { useEffects } from './useExplore'

// Moves an element with the cursor while it's hovered. Only with a mouse or trackpad.
// toTransform must be defined outside the component.
function useFollow(toTransform) {
  const effects = useEffects()
  const ref = useRef(null)
  useEffect(() => {
    if (effects && ref.current) return effects.follow(ref.current, toTransform)
  }, [effects, toTransform])
  return ref
}

// A gentle pull of up to 6px.
const pull = (x, y) => `translate(${x * 6}px, ${y * 6}px)`
export const useMagnetic = () => useFollow(pull)

// A tilt towards the cursor of up to 4 degrees.
const tilt = (x, y) => `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`
export const useTilt = () => useFollow(tilt)
