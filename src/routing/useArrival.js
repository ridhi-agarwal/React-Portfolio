import { useEffect, useLayoutEffect, useRef } from 'react'
import { useNavigationType } from 'react-router'

const STORE = 'portfolio-scroll'

// Every page opened from outside the site has the same location.key, so the path is needed too.
const placeOf = ({ key, pathname }) => `${key} ${pathname}`

// True when someone typed the address or followed a link here, rather than refreshing or going back.
const arrivedFresh = () => performance.getEntriesByType('navigation')[0]?.type === 'navigate'

function loadPositions() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE)) ?? {}
  } catch {
    return {}
  }
}

/*
  Puts the visitor in the right place after each navigation. The browser can't do it here,
  because the new page appears a moment after the address changes.
  - a link: the top of the page, with keyboard and screen reader focus there too
  - a link to a section, such as /#work: that section
  - Back, Forward and refresh: where they were
*/
export function useArrival(location, pageKey, main) {
  const type = useNavigationType()
  const positions = useRef(null)
  const last = useRef(null)
  positions.current ??= loadPositions()

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const remember = () => { positions.current[last.current.place] = window.scrollY }
    const store = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(positions.current))
      } catch {
        // Storage is blocked: a refresh starts from the top.
      }
    }
    window.addEventListener('scroll', remember, { passive: true })
    window.addEventListener('pagehide', store)
    return () => {
      window.removeEventListener('scroll', remember)
      window.removeEventListener('pagehide', store)
    }
  }, [])

  useLayoutEffect(() => {
    const from = last.current
    if (from?.key === location.key && from.path === location.pathname) return
    last.current = { key: location.key, path: location.pathname, page: pageKey, place: placeOf(location) }
    const saved = positions.current[placeOf(location)]
    const fresh = !from && arrivedFresh()
    if (type === 'POP' && !fresh && saved !== undefined) {
      window.scrollTo(0, saved)
      return
    }
    const section = location.hash && document.getElementById(location.hash.slice(1))
    if (section) {
      section.scrollIntoView()
      section.focus({ preventScroll: true })
    } else if (from && from.page !== pageKey) {
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
  }, [location, pageKey, main, type])
}
