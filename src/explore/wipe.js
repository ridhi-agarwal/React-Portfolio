// Explore's page transition: an accent-coloured wipe. The illustrated racket toss will replace it.
import { duration, easing } from '../lib/tokens'

const TIMING = { duration: duration.transition, easing: easing.standard.css, fill: 'both' }

// Moves the snapshots of a View Transition. The old page leaves to the right, the colour behind it
// shows (--route-wipe in index.css), then the new page follows.
function moveSnapshots() {
  const root = document.documentElement
  root.animate(
    { clipPath: ['inset(0 0 0 0)', 'inset(0 0 0 100%)', 'inset(0 0 0 100%)'], offset: [0, 0.5, 1] },
    { ...TIMING, pseudoElement: '::view-transition-old(root)' },
  )
  root.animate(
    { clipPath: ['inset(0 100% 0 0)', 'inset(0 100% 0 0)', 'inset(0 0 0 0)'], offset: [0, 0.5, 1] },
    { ...TIMING, pseudoElement: '::view-transition-new(root)' },
  )
}

// For browsers without View Transitions: a panel covers the page, update() runs, and the panel leaves.
function slidePanel(update) {
  const panel = document.createElement('div')
  panel.className = 'pointer-events-none fixed inset-0 z-transition bg-accent-fill'
  panel.setAttribute('aria-hidden', 'true')
  document.body.append(panel)

  let updated = false
  const swap = () => {
    if (updated) return
    updated = true
    update()
  }
  const half = { ...TIMING, duration: duration.transition / 2 }
  let slide = panel.animate({ transform: ['translateX(-100%)', 'none'] }, half)
  slide.onfinish = () => {
    swap()
    slide = panel.animate({ transform: ['none', 'translateX(100%)'] }, half)
    slide.onfinish = () => panel.remove()
  }
  return () => {
    slide.onfinish = null
    slide.cancel()
    panel.remove()
    swap()
  }
}

export const wipe = { moveSnapshots, slidePanel }
