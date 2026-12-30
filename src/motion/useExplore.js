import { useSyncExternalStore } from 'react'
import { useTheme } from '../theme/useTheme'
import { useMotionOn } from './useMotionOn'

let explore = null
let loading = null
const listeners = new Set()

function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

// Fetches src/explore once. If that fails, the site works without it and the next call tries again.
export function loadExplore() {
  loading ??= import('../explore/index.js').then(
    (module) => {
      explore = module
      listeners.forEach((notify) => notify())
    },
    () => { loading = null },
  )
  return loading
}

export const exploreNow = () => explore

// The Explore-only code, or null in Editorial and until it has loaded.
export function useExplore() {
  const { isExplore } = useTheme()
  const module = useSyncExternalStore(subscribe, exploreNow)
  return isExplore ? module : null
}

/*
  The loader plays the first time someone enters Explore in a browser session.
  'waiting' until it has played, 'leaving' while it fades out, then 'done'.
*/
const LOADER_KEY = 'portfolio-loader-seen'
let loader = 'waiting'
try {
  if (sessionStorage.getItem(LOADER_KEY)) loader = 'done'
} catch {
  // Storage is blocked: it plays again after a refresh.
}

export function setLoader(next) {
  loader = next
  try {
    sessionStorage.setItem(LOADER_KEY, 'true')
  } catch {
    // As above.
  }
  listeners.forEach((notify) => notify())
}

export const useLoader = () => useSyncExternalStore(subscribe, () => loader)

// The Explore-only code, but also null while motion is off or hidden behind the loader. For anything that moves by itself.
export function useEffects() {
  const module = useExplore()
  const waiting = useLoader() === 'waiting'
  return useMotionOn() && !waiting ? module : null
}
