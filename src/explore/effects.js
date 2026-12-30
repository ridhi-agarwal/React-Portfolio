// The animations themselves. Each one takes elements and returns a function that stops it
// and puts everything back in its finished state. The hooks in src/motion decide when they run.
import { animate, inView, scroll, springValue, stagger } from 'motion'
import { easing, seconds } from '../lib/tokens'

const OUT = easing.out.bezier
const SLOW = { duration: seconds.slow, ease: OUT }
// Everything above the screen counts as seen, so a jump down the page leaves nothing hidden behind it.
const PASSED = '1000000px'

// Words come in one after another.
export function riseWords(words, onDone) {
  words.forEach((word) => { word.style.opacity = 0 })
  let rise
  // Two frames in, the first paint is out of the way and no movement gets skipped.
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => {
      rise = animate(words, { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0px)'] }, { ...SLOW, delay: stagger(0.06) })
      rise.then(onDone)
    })
  })
  return () => {
    cancelAnimationFrame(frame)
    rise?.cancel()
    words.forEach((word) => word.removeAttribute('style'))
  }
}

// Counts from 0 when el comes into view. partWay(text, progress) gives the text part of the way there.
export function countUp(el, text, partWay, onDone) {
  const { width, bottom } = el.getBoundingClientRect()
  if (bottom < 0) return undefined
  el.style.minWidth = `${width}px` // keeps the space steady while digits change
  el.textContent = partWay(text, 0)
  let count
  const stop = inView(el, () => {
    count = animate(0, 1, {
      duration: seconds.transition,
      ease: OUT,
      onUpdate: (progress) => { el.textContent = partWay(text, progress) },
      onComplete: () => {
        onDone()
        el.textContent = text
      },
    })
  }, { amount: 0.6, margin: `${PASSED} 0px 0px 0px` })
  return () => {
    stop()
    count?.stop()
    el.textContent = text
    el.style.minWidth = ''
  }
}

// Fills as its parent scrolls past, and never empties again.
export function fillLine(el, target) {
  let furthest = 0
  el.style.transform = 'scaleY(0)'
  const stop = scroll((progress) => {
    furthest = Math.max(furthest, progress)
    el.style.transform = `scaleY(${furthest})`
  }, { target, offset: ['start 0.7', 'end 0.7'] })
  return () => {
    stop()
    el.style.transform = ''
  }
}

// A tick lands in its box as it scrolls past.
export function popTick(el, onDone) {
  el.style.opacity = 0
  let pop
  const stop = inView(el.parentElement, () => {
    pop = animate(
      el,
      { opacity: [0, 1], transform: ['scale(0.4) rotate(-20deg)', 'scale(1.2) rotate(0deg)', 'scale(1) rotate(0deg)'] },
      { ...SLOW, delay: seconds.instant },
    )
    pop.then(onDone)
  }, { margin: `${PASSED} 0px -25% 0px` })
  return () => {
    stop()
    pop?.cancel()
    el.removeAttribute('style')
  }
}

// The [data-number] slides in from the left, then every [data-card] part fades and rises.
export function revealStep(el, onDone) {
  // Already on screen or passed: don't make something disappear while it's being read.
  if (el.getBoundingClientRect().top < window.innerHeight) return undefined
  const number = el.querySelector('[data-number]')
  const card = [...el.querySelectorAll('[data-card]')]
  const parts = [number, ...card]
  parts.forEach((part) => { part.style.opacity = 0 })
  let running = []
  const stop = inView(el, () => {
    running = [
      animate(number, { opacity: [0, 1], transform: ['translateX(-32px)', 'translateX(0px)'] }, SLOW),
      animate(card, { opacity: [0, 1], transform: ['translateY(32px)', 'translateY(0px)'] }, { ...SLOW, delay: seconds.instant }),
    ]
    running[1].then(onDone)
  }, { margin: `${PASSED} 0px -12% 0px` })
  return () => {
    stop()
    running.forEach((animation) => animation.cancel())
    parts.forEach((part) => part.removeAttribute('style'))
  }
}

// Slides list items from their old places to their new ones. old maps each data-key to where it was.
export function reflow(list, old) {
  // Measure everything first, then move it.
  const items = [...list.children]
  const places = items.map((item) => item.getBoundingClientRect())
  const running = items.flatMap((item, i) => {
    const from = old.get(item.dataset.key)
    if (!from) return animate(item, { opacity: [0, 1], transform: ['scale(0.96)', 'scale(1)'] }, SLOW)
    const x = from.left - places[i].left
    const y = from.top - places[i].top
    if (!x && !y) return []
    return animate(item, { transform: [`translate(${x}px, ${y}px)`, 'translate(0px, 0px)'] }, SLOW)
  })
  return () => running.forEach((animation) => animation.cancel())
}

const SPRING = { stiffness: 220, damping: 30 }

// Moves el with the cursor while it's hovered. toTransform gets x and y inside a circle of radius 1.
export function follow(el, toTransform) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
  let box = null
  const x = springValue(0, SPRING)
  const y = springValue(0, SPRING)
  const draw = () => { el.style.transform = toTransform(x.get(), y.get()) }
  const stopDrawing = [x.on('change', draw), y.on('change', draw)]

  const enter = () => { box = el.getBoundingClientRect() } // measured once per hover
  const move = (event) => {
    if (!box) enter()
    // -1 to 1 from the centre to each edge, then kept inside the circle.
    const toX = ((event.clientX - box.left) / box.width) * 2 - 1
    const toY = ((event.clientY - box.top) / box.height) * 2 - 1
    const reach = Math.max(1, Math.hypot(toX, toY))
    x.set(toX / reach)
    y.set(toY / reach)
  }
  const leave = () => {
    box = null
    x.set(0)
    y.set(0)
  }

  el.addEventListener('pointerenter', enter)
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', leave)
  return () => {
    el.removeEventListener('pointerenter', enter)
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', leave)
    stopDrawing.forEach((stop) => stop())
    x.destroy()
    y.destroy()
    el.style.transform = ''
  }
}
