import { duration, easing } from '../lib/tokens'

// Runs update() and shows the result as a circle growing out of the origin element.
// Without View Transitions, or with reduced motion on, the change is instant.
export function revealFrom(origin, update) {
  const calm = document.documentElement.dataset.motion === 'reduced'
  if (!document.startViewTransition || calm) {
    update()
    return
  }

  const box = origin?.getBoundingClientRect()
  const x = box ? box.left + box.width / 2 : window.innerWidth / 2
  const y = box ? box.top + box.height / 2 : window.innerHeight / 2
  // Far enough to cover the corner furthest from the origin.
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  document.startViewTransition(update).ready.then(
    () => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: duration.transition,
          easing: easing.standard.css,
          pseudoElement: '::view-transition-new(root)',
        },
      )
    },
    // The browser skipped the animation, for example on a quick second press. The mode has still changed.
    () => {},
  )
}
