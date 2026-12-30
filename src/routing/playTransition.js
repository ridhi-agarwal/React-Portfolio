import { duration } from '../lib/tokens'
import { exploreNow } from '../motion/useExplore'

let current = null // the wipe on screen, if there is one
const FADE = { duration: duration.fast, easing: 'linear' }

/*
  Runs update(), which puts the new page on screen, inside a transition:
  a short fade in Editorial, a wipe in Explore. Returns a function that jumps to the end.
*/
export function playTransition(update, isExplore) {
  const root = document.documentElement
  const wipe = isExplore ? exploreNow()?.wipe : null

  if (document.startViewTransition) {
    const transition = document.startViewTransition(update)
    transition.ready.then(
      () => {
        if (wipe) wipe.moveSnapshots()
        else root.animate({ opacity: [0, 1] }, { ...FADE, pseudoElement: '::view-transition-new(root)' })
      },
      () => {}, // Skipped, for example by a second click. The new page is still shown.
    )
    if (wipe) {
      root.dataset.route = 'wipe'
      transition.finished.finally(() => { if (current === transition) delete root.dataset.route })
      current = transition
    }
    return () => transition.skipTransition()
  }

  if (wipe) return wipe.slidePanel(update)
  update()
  const fade = document.getElementById('main').animate({ opacity: [0, 1] }, FADE)
  return () => fade.cancel()
}
