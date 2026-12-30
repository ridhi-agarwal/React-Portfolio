import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { exploreNow, loadExplore } from '../motion/useExplore'
import { track } from '../lib/track'
import { keepPlace } from './keepPlace'
import { revealFrom } from './revealFrom'
import { ThemeContext } from './useTheme'

// These keys must match public/mode-init.js.
const MODE_KEY = 'portfolio-mode'
const SKIM_KEY = 'portfolio-skim'
const MOTION_KEY = 'portfolio-motion'

const calmQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const systemMotion = () => (calmQuery.matches ? 'reduced' : 'full')

function load(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, String(value))
  } catch {
    // Storage is blocked or full: the choice still lasts for this visit.
  }
}

// Once someone picks a mode, ?mode= in the address must not override it on refresh.
function dropModeFromUrl() {
  const url = new URL(window.location.href)
  if (!url.searchParams.has('mode')) return
  url.searchParams.delete('mode')
  window.history.replaceState(window.history.state, '', url)
}

export function ThemeProvider({ children }) {
  // mode-init.js has already settled the mode, so start from what it chose.
  const [mode, setModeState] = useState(() => document.documentElement.dataset.mode)
  const [savedSkim, setSavedSkim] = useState(() => load(SKIM_KEY) === 'true')
  const [system, setSystem] = useState(systemMotion)
  const [ownMotion, setOwnMotion] = useState(() => {
    const saved = load(MOTION_KEY)
    return saved === 'full' || saved === 'reduced' ? saved : null
  })

  const isExplore = mode === 'explore'
  const skim = savedSkim && !isExplore
  // The visitor's own switch wins over the system setting.
  const motion = ownMotion ?? system

  useEffect(() => {
    const update = () => setSystem(systemMotion())
    calmQuery.addEventListener('change', update)
    return () => calmQuery.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (isExplore) loadExplore()
  }, [isExplore])

  useLayoutEffect(() => {
    Object.assign(document.documentElement.dataset, { mode, motion, skim: String(skim) })
  }, [mode, motion, skim])

  const value = useMemo(() => ({
    mode,
    motion,
    isExplore,
    reducedMotion: motion === 'reduced',
    skim,
    // origin is the element the reveal grows from, usually the button pressed.
    async setMode(next, origin) {
      if (next === mode || (next !== 'editorial' && next !== 'explore')) return
      save(MODE_KEY, next)
      dropModeFromUrl()
      // Usually ready, because reaching for the button fetches it. If not, wait a moment so Explore arrives complete.
      if (next === 'explore' && !exploreNow()) await Promise.race([loadExplore(), new Promise((resolve) => setTimeout(resolve, 1000))])
      track('mode_switched', { to: next })
      const returnToPlace = keepPlace()
      revealFrom(origin, () => {
        flushSync(() => setModeState(next))
        returnToPlace()
      })
    },
    setMotion(next) {
      if (next !== 'full' && next !== 'reduced') return
      save(MOTION_KEY, next)
      setOwnMotion(next)
    },
    setSkim(next) {
      if (isExplore) return
      save(SKIM_KEY, next)
      setSavedSkim(next)
    },
  }), [mode, motion, isExplore, skim])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
