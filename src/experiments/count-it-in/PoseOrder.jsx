import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { anglesOf, POSES } from './poses'
import StickFigure from './StickFigure'

const MOVE = 'grid size-11 cursor-pointer place-items-center rounded-control border border-strong hover:border-accent hover:text-accent disabled:cursor-default disabled:border-subtle disabled:text-tertiary'

const Arrow = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

// The four poses in order. Drag a figure onto another place, or use the arrow buttons.
function PoseOrder({ order, onChange, active }) {
  const list = useRef(null)
  const drag = useRef(null)
  const [held, setHeld] = useState(null) // { id, over } while dragging
  const [news, setNews] = useState('')

  function move(id, to) {
    const next = order.filter((other) => other !== id)
    next.splice(to, 0, id)
    onChange(next)
    setNews(`${POSES[id].name} is now on count ${to * 2 + 1}`)
  }

  function press(event, id, to, side) {
    const card = event.currentTarget.closest('li')
    flushSync(() => move(id, to))
    // Moving the card drops focus, and at either end one arrow switches off.
    const arrows = card.querySelectorAll('button')
    const same = arrows[side]
    ;(same.disabled ? arrows[1 - side] : same).focus()
  }

  function grab(event, id) {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id,
      card: event.currentTarget.closest('li'),
      x: event.clientX,
      y: event.clientY,
      places: [...list.current.children].map((card) => card.getBoundingClientRect()),
      over: order.indexOf(id),
    }
    setHeld({ id, over: drag.current.over })
  }

  function carry(event) {
    const now = drag.current
    if (!now) return
    now.card.style.transform = `translate(${event.clientX - now.x}px, ${event.clientY - now.y}px)`
    const over = now.places.findIndex((place) =>
      event.clientX >= place.left && event.clientX <= place.right && event.clientY >= place.top && event.clientY <= place.bottom)
    if (over === now.over) return
    now.over = over
    setHeld({ id: now.id, over })
  }

  function release(dropped) {
    const now = drag.current
    if (!now) return
    drag.current = null
    now.card.style.transform = ''
    setHeld(null)
    if (dropped && now.over !== -1 && now.over !== order.indexOf(now.id)) move(now.id, now.over)
  }

  return (
    <>
      <ol ref={list} role="list" aria-label="Your sequence" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {order.map((id, i) => {
          const { name } = POSES[id]
          const target = held && held.id !== id && held.over === i
          return (
            <li key={id} className={`rounded-card border bg-surface p-3 text-center ${held?.id === id ? 'relative z-10 opacity-80' : ''} ${target || active === i ? 'border-accent' : 'border-subtle'} ${target ? 'outline-2 outline-dashed outline-focus' : ''}`}>
              <div
                onPointerDown={(event) => grab(event, id)}
                onPointerMove={carry}
                onPointerUp={() => release(true)}
                onLostPointerCapture={() => release(false)}
                className="cursor-grab touch-none select-none active:cursor-grabbing"
              >
                <p className={`label ${active === i ? 'text-accent' : 'text-secondary'}`}>Count {i * 2 + 1}</p>
                <StickFigure angles={anglesOf(id)} className="mx-auto my-2 h-24 w-full" />
                <p className="font-semibold">{name}</p>
              </div>
              <div className="mt-2 flex justify-center gap-2">
                <button type="button" disabled={i === 0} aria-label={`Move ${name} earlier`} onClick={(event) => press(event, id, i - 1, 0)} className={MOVE}><Arrow d="M10 3 5 8l5 5" /></button>
                <button type="button" disabled={i === order.length - 1} aria-label={`Move ${name} later`} onClick={(event) => press(event, id, i + 1, 1)} className={MOVE}><Arrow d="m6 3 5 5-5 5" /></button>
              </div>
            </li>
          )
        })}
      </ol>
      <p role="status" className="sr-only">{news}</p>
    </>
  )
}

export default PoseOrder
