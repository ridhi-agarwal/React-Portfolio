import { useRef } from 'react'
import Fill from '../../components/Fill'
import { about } from '../../lib/content'
import { breakpoints } from '../../lib/tokens'
import { useScrollMotion } from '../useScrollMotion'

const jobs = [...about.experience].reverse() // a journey starts at the beginning
const onLeft = (i) => i % 2 === 0

function start(motion, area) {
  const wide = window.matchMedia(`(min-width: ${breakpoints.md}px)`).matches
  const stops = [
    motion.followLine(area.querySelector('[data-line]'), [...area.querySelectorAll('[data-dot]')]),
    // Each card comes from its own side. On phones they are all on one side, so all come from the left.
    motion.reveal([...area.querySelectorAll('[data-role]')], { from: (i) => ({ x: !wide || onLeft(i) ? -16 : 16 }) }),
  ]
  return () => stops.forEach((stop) => stop?.())
}

// Experience as a timeline. The line runs down the left on phones, and down the middle from tablets up.
function Journey() {
  const area = useRef(null)
  useScrollMotion(area, start)

  return (
    <div ref={area} className="relative mt-10">
      <div aria-hidden="true" className="absolute inset-y-0 left-[9px] w-0.5 bg-divider md:left-1/2 md:-translate-x-1/2">
        <div data-line className="size-full origin-top bg-accent" />
      </div>
      <ol role="list" className="grid gap-8 md:gap-10">
        {jobs.map(({ company, role, start: from, end, oneLiner }, i) => (
          <li key={company + from} className="relative pl-10 md:grid md:grid-cols-2 md:gap-x-24 md:pl-0">
            <span aria-hidden="true" className="absolute top-7 left-0 size-5 rounded-control border-2 border-strong bg-canvas p-[3px] md:left-1/2 md:-translate-x-1/2">
              <span data-dot className="block size-full rounded-control bg-accent-fill" />
            </span>
            <div data-role className={`card card-body ${onLeft(i) ? '' : 'md:col-start-2'}`}>
              <p className="label text-secondary">{from} – {end}</p>
              <h3 className="mt-3">{role}</h3>
              <p className="mt-1 font-semibold">{company}</p>
              <p className="mt-3 text-secondary"><Fill>{oneLiner}</Fill></p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Journey
