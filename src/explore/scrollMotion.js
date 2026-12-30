// Everything that uses GSAP. It loads by itself, only on the Explore pages that call useScrollMotion.
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { easing, seconds } from '../lib/tokens'

gsap.registerPlugin(ScrollTrigger, CustomEase)
CustomEase.create('out', easing.out.gsap)
CustomEase.create('settle', easing.settle.gsap)

const START = 'top 88%'

const belowScreen = (items) => items.filter((item) => !item.dataset.shown && item.getBoundingClientRect().top > window.innerHeight)

/*
  Items below the screen fade in and move into place as they scroll in, once.
  from is where they start: an object, or a function of (index, item).
  They only start hidden here, so without this code they're simply there.
*/
export function reveal(items, { from = { y: 24 }, stagger = 0.08, ease = 'out' } = {}) {
  const below = belowScreen(items)
  if (below.length === 0) return undefined
  below.forEach((item) => gsap.set(item, { opacity: 0, ...(typeof from === 'function' ? from(items.indexOf(item), item) : from) }))
  const triggers = ScrollTrigger.batch(below, {
    start: START,
    once: true,
    onEnter: (batch) => {
      batch.forEach((item) => { item.dataset.shown = 'true' })
      gsap.to(batch, { opacity: 1, x: 0, y: 0, scale: 1, duration: seconds.slow, ease, stagger, clearProps: 'opacity,transform' })
    },
  })
  return () => {
    triggers.forEach((trigger) => trigger.kill())
    gsap.killTweensOf(below)
    gsap.set(below, { clearProps: 'opacity,transform' })
  }
}

// Draws the "outline" group of the illustration inside each item as it scrolls in, once.
// Unlike reveal(), this includes items already on screen: nobody is reading an icon.
export function drawOutlines(items) {
  const context = gsap.context(() => {
    items.filter((item) => !item.dataset.shown).forEach((item) => {
      const onScreen = item.getBoundingClientRect().top < window.innerHeight
      const shapes = item.querySelectorAll('[data-part="outline"] :is(path, line, polyline, polygon, circle, ellipse, rect)')
      if (shapes.length === 0) return
      // Calls every line 100 long, whatever its real length. Not 1, because GSAP rounds to whole pixels.
      shapes.forEach((shape) => shape.setAttribute('pathLength', '100'))
      // The gap is a little longer than the line, so its round end doesn't show as a dot before it starts.
      gsap.fromTo(shapes, { strokeDasharray: '100 120', strokeDashoffset: 110 }, {
        strokeDashoffset: 0,
        duration: seconds.transition,
        ease: 'out',
        stagger: 0.12,
        delay: onScreen ? seconds.transition : seconds.fast, // on screen already: wait for the page transition
        scrollTrigger: { trigger: item, start: START, once: true },
        onComplete: () => { item.dataset.shown = 'true' },
      })
    })
  })
  return () => context.revert()
}

const PEN = '60%' // how far down the screen the end of the line stays

// A line that follows the scroll down its track, and dots that fill as it passes them.
export function followLine(line, dots) {
  const context = gsap.context(() => {
    gsap.fromTo(line, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: line.parentElement, start: `top ${PEN}`, end: `bottom ${PEN}`, scrub: true },
    })
    dots.forEach((dot) => {
      gsap.fromTo(dot, { opacity: 0, scale: 0.4 }, {
        opacity: 1,
        scale: 1,
        duration: seconds.base,
        ease: 'out',
        scrollTrigger: { trigger: dot.parentElement, start: `center ${PEN}`, toggleActions: 'play none none reverse' },
      })
    })
  })
  return () => context.revert()
}

const REACH = 420 // pixels from an object's centre where the cursor starts to matter
const LEAN = 8

// Objects lean away from the cursor, more the closer it gets. Only with a mouse or trackpad.
export function leanAway(area, objects) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
  const movers = objects.map((object) => ({
    object,
    x: gsap.quickTo(object, 'x', { duration: seconds.slow, ease: 'out' }),
    y: gsap.quickTo(object, 'y', { duration: seconds.slow, ease: 'out' }),
  }))

  const move = (event) => {
    // The parent stays still, so measuring it doesn't chase the movement.
    const places = movers.map(({ object }) => object.parentElement.getBoundingClientRect())
    movers.forEach(({ x, y }, i) => {
      const awayX = places[i].left + places[i].width / 2 - event.clientX
      const awayY = places[i].top + places[i].height / 2 - event.clientY
      const distance = Math.hypot(awayX, awayY) || 1
      const push = LEAN * Math.max(0, 1 - distance / REACH)
      x((awayX / distance) * push)
      y((awayY / distance) * push)
    })
  }
  const leave = () => movers.forEach(({ x, y }) => {
    x(0)
    y(0)
  })

  area.addEventListener('pointermove', move)
  area.addEventListener('pointerleave', leave)
  return () => {
    area.removeEventListener('pointermove', move)
    area.removeEventListener('pointerleave', leave)
    gsap.killTweensOf(objects)
    gsap.set(objects, { clearProps: 'transform' })
  }
}
