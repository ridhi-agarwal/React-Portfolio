import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router'
import { useTheme } from '../theme/useTheme'
import { playTransition } from './playTransition'

// Addresses with the same key are one page. In Explore an experiment opens over the grid, so it isn't a new page.
export const pageKeyOf = (pathname, isExplore) =>
  isExplore && pathname.startsWith('/playground') ? '/playground' : pathname

// The location to show on screen. It follows the address bar, with a transition between pages.
// Clicking again part-way through jumps to the end first, so navigation never waits.
export function useRoutedLocation() {
  const location = useLocation()
  const { isExplore, reducedMotion } = useTheme()
  const [shown, setShown] = useState(location)
  const finish = useRef(null)

  const instant = reducedMotion
    || pageKeyOf(location.pathname, isExplore) === pageKeyOf(shown.pathname, isExplore)

  useLayoutEffect(() => {
    if (location === shown) return
    finish.current?.()
    finish.current = null
    if (instant) setShown(location)
    else finish.current = playTransition(() => flushSync(() => setShown(location)), isExplore)
    // Only a new address starts a transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  return instant ? location : shown
}
