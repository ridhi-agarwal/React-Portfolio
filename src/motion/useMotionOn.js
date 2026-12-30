import { useSyncExternalStore } from 'react'
import { useTheme } from '../theme/useTheme'

let printing = false

function subscribe(notify) {
  const print = (event) => {
    printing = event.type === 'beforeprint'
    notify()
  }
  window.addEventListener('beforeprint', print)
  window.addEventListener('afterprint', print)
  return () => {
    window.removeEventListener('beforeprint', print)
    window.removeEventListener('afterprint', print)
  }
}

// False for reduced motion and for printing. Use this only for motion someone starts themselves.
export function useMotionAllowed() {
  const { reducedMotion } = useTheme()
  const onPaper = useSyncExternalStore(subscribe, () => printing)
  return !reducedMotion && !onPaper
}

// True only in Explore, with reduced motion off. Everything in this folder checks it.
// When it turns false, each effect's clean-up puts its element back in its final state.
// Printing counts as off, so a saved PDF never has missing steps or half-counted numbers.
export function useMotionOn() {
  const allowed = useMotionAllowed()
  const { isExplore } = useTheme()
  return isExplore && allowed
}
