import { useState } from 'react'
import { Link } from 'react-router'
import { useMotionOn } from '../../motion/useMotionOn'
import { useTilt } from '../../motion/useFollow'
import Picture from '../Picture'
import Fill from '../Fill'
import ExperimentDate from './ExperimentDate'
import StationIcon from './StationIcon'

function ExperimentCard({ experiment, search, heading: Heading = 'h2' }) {
  const { slug, title, station, oneLiner, date, status, thumbnail, previewVideo } = experiment
  const motionOn = useMotionOn()
  const tilt = useTilt()
  const [active, setActive] = useState(false)
  const start = () => setActive(true)
  const stop = () => setActive(false)
  // Without a video, the picture itself moves a little. The class only exists in Explore.
  const micro = motionOn && !previewVideo ? 'micro' : ''

  return (
    <article ref={tilt} onPointerEnter={start} onPointerLeave={stop} onFocus={start} onBlur={stop}
      className="group relative overflow-hidden card has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus">
      <div className="relative overflow-hidden bg-soft">
        {thumbnail ? (
          <Picture image={thumbnail} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className={`h-auto w-full ${micro}`} />
        ) : (
          <div className="grid aspect-4/3 place-items-center text-secondary">
            <StationIcon station={station} className={`size-16 ${micro}`} />
          </div>
        )}
        {motionOn && active && previewVideo && (
          <video src={previewVideo} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover" />
        )}
        {status === 'fresh' && <span className="label absolute top-3 left-3 rounded-control bg-accent-fill px-3 py-1 label-small text-accent-on">Fresh</span>}
      </div>
      <div className="card-body">
        <p className="label flex items-center gap-2"><StationIcon station={station} />{station}</p>
        <Heading className="mt-3 text-title leading-tight font-bold tracking-tight">
          {/* The link covers the whole card. */}
          <Link id={`experiment-${slug}`} to={{ pathname: `/playground/${slug}`, search }} state={{ fromGrid: true }} className="outline-none after:absolute after:inset-0 group-hover:underline">
            <Fill>{title}</Fill>
          </Link>
        </Heading>
        <p className="mt-2 text-secondary"><Fill>{oneLiner}</Fill></p>
        <p className="label mt-4 label-small text-secondary"><ExperimentDate>{date}</ExperimentDate></p>
      </div>
    </article>
  )
}

export default ExperimentCard
