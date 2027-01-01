import { useRef } from 'react'
import { Link } from 'react-router'
import PageContainer from '../../components/layout/PageContainer'
import { site } from '../../lib/content'
import RiseWords from '../../motion/RiseWords'
import Illustration from '../Illustration'
import { stationId } from './stationId'
import { useScrollMotion } from '../useScrollMotion'

// Set it to true to bring back the waving figure and the objects around it.
const SHOW_DRAWING = false

// Each one jumps to its card in "Off the clock". Drift stays within 12px of home.
const OBJECTS = [
  { name: 'pan', label: 'Cooking', station: 'Kitchen', place: 'top-[2%] left-[2%]', drift: ['10px', '-8px', '9s'] },
  { name: 'racket', label: 'Sports', station: 'Court', place: 'top-0 right-[2%]', drift: ['-9px', '9px', '11s'] },
  { name: 'sneakers', label: 'Dance', station: 'Floor', place: 'bottom-[8%] left-0', drift: ['8px', '10px', '8s'] },
  { name: 'compass', label: 'Exploring', station: 'Trail', place: 'right-0 bottom-[12%]', drift: ['-11px', '-7px', '12s'] },
]

const lean = (motion, area) => motion.leanAway(area, [...area.querySelectorAll('[data-lean]')])

function Drawing() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <Illustration name="me-idle" className="breathe absolute inset-x-[22%] bottom-[8%] h-[72%] w-[56%]" />
      {OBJECTS.map(({ name, label, station, place, drift: [x, y, time] }) => (
        <Link key={name} to={`/#${stationId(station)}`} className={`group absolute grid min-h-11 w-24 justify-items-center gap-1 rounded-card ${place}`}>
          <span data-lean className="block">
            <span className="drift block" style={{ '--drift-x': x, '--drift-y': y, '--drift-time': time }}>
              <Illustration name={name} className="size-16 md:size-20" />
            </span>
          </span>
          <span className="label label-small text-secondary group-hover:text-primary group-hover:underline">{label}</span>
        </Link>
      ))}
    </div>
  )
}

function Hero() {
  const area = useRef(null)
  useScrollMotion(area, lean)

  return (
    <section ref={area} className="relative">
      {/* The header is 4rem tall, so the two together fill the screen. */}
      <PageContainer className={`grid min-h-[calc(100svh-4rem)] items-center gap-x-8 gap-y-10 pt-10 pb-28 ${SHOW_DRAWING ? 'md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]' : ''}`}>
        <div>
          <h1><RiseWords>{site.name}</RiseWords></h1>
          <p className="mt-6 max-w-[26ch] text-balance text-title leading-snug text-secondary">{site.positioningLine}</p>
          <p className="mt-4 max-w-[42ch] text-secondary">{site.shortBio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#work" className="btn btn-primary">View work</Link>
            <Link to="/#contact" className="btn btn-secondary">Contact</Link>
          </div>
        </div>
        {SHOW_DRAWING && <Drawing />}
      </PageContainer>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-5 grid justify-items-center gap-2">
        <span className="label label-small text-secondary">Scroll</span>
        <span className="draw-down block h-10 w-px bg-accent" />
      </div>
    </section>
  )
}

export default Hero
