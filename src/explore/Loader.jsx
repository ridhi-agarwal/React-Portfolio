import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { duration, easing } from '../lib/tokens'
import { setLoader } from '../motion/useExplore'
import { useTheme } from '../theme/useTheme'
import Illustration from './Illustration'

const COUNTS = [5, 6, 7, 8]
const STILL_FOR = 600 // how long the last number shows with reduced motion
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const SCREENS = 3 // how far down the page to fetch pictures

// Fetches what the page behind the loader is about to need: its fonts, its first pictures and its scroll code.
function preload() {
  const pictures = [...document.querySelectorAll('main img')].filter((image) => image.getBoundingClientRect().top < window.innerHeight * SCREENS).map((image) => {
    image.loading = 'eager'
    return image.decode().catch(() => {})
  })
  const scrolls = document.querySelector('[data-scroll-motion]')
  return Promise.all([document.fonts.ready, ...pictures, scrolls && import('./scrollMotion').catch(() => {})])
}

/*
  The 5-6-7-8 count-in. It leaves once it has counted and the page is ready, and never later than
  duration['loader-max']. A native modal dialog, so Esc skips it and focus goes back where it was.
*/
function Loader() {
  const { reducedMotion } = useTheme()
  const [calm] = useState(reducedMotion)
  const [beat, setBeat] = useState(calm ? COUNTS.length - 1 : 0)
  const dialog = useRef(null)
  const leaving = useRef(false)

  const leave = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    setLoader('leaving')
    if (calm) {
      setLoader('done')
      return
    }
    const fade = dialog.current.animate({ opacity: [1, 0] }, { duration: duration.base, easing: easing.out.css, fill: 'forwards' })
    fade.onfinish = () => setLoader('done')
  }, [calm])

  useLayoutEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])

  useEffect(() => {
    let live = true
    const finish = () => { if (live) leave() }
    const counting = wait(calm ? STILL_FOR : COUNTS.length * duration.beat)
    if (calm) counting.then(finish)
    else {
      Promise.all([counting, preload()]).then(finish)
      wait(duration['loader-max'] - duration.base).then(finish)
    }
    const ticking = calm ? null : setInterval(() => setBeat((now) => Math.min(now + 1, COUNTS.length - 1)), duration.beat)
    return () => {
      live = false
      clearInterval(ticking)
    }
  }, [calm, leave])

  return (
    <dialog ref={dialog} aria-label="Opening Explore" onCancel={(event) => { event.preventDefault(); leave() }}
      // The browser can close it without asking, for example on a second Esc.
      onClose={() => { if (!dialog.current?.open) setLoader('done') }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-canvas text-primary">
      <div className="grid h-full grid-rows-[1fr_auto] justify-items-center px-6 pt-10 pb-8">
        <div aria-hidden="true" className="grid content-center justify-items-center gap-8">
          <Illustration name="me-dancing" className="h-48 w-48 md:h-64 md:w-64" />
          <p className="loader-count tabular-nums">{COUNTS[beat]}</p>
        </div>
        <button type="button" onClick={leave} className="btn btn-secondary">Skip</button>
      </div>
    </dialog>
  )
}

export default Loader
