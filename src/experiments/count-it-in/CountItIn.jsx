import { useId, useState } from 'react'
import { useMotionAllowed } from '../../motion/useMotionOn'
import Dancer from './Dancer'
import PoseOrder from './PoseOrder'
import { POSES } from './poses'
import { useBeat } from './useBeat'

// An 8-count with a pose on 1, 3, 5 and 7.
// With reduced motion on there's no beat to follow, so only the strip of poses is shown.
function CountItIn() {
  const moving = useMotionAllowed()
  const [playing, setPlaying] = useState(false)
  const [bpm, setBpm] = useState(100)
  const [order, setOrder] = useState(Object.keys(POSES))
  const count = useBeat(playing && moving, bpm)
  const tempoId = useId()
  const slot = count === null ? 0 : Math.floor(count / 2)

  if (!moving) {
    return (
      <div className="grid grid-cols-1 gap-5 rounded-card bg-soft p-4 md:p-8">
        <p>Your device asks for less motion, so here are the four poses side by side. You can still change their order.</p>
        <PoseOrder order={order} onChange={setOrder} />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-8 rounded-card bg-soft p-4 md:p-8">
      <div aria-hidden="true" className="mx-auto grid w-full max-w-lg grid-cols-8 gap-1.5 md:gap-3">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} data-lit={count === i} className={`grid aspect-square place-items-center rounded-control border font-label text-small font-medium ${
            count === i ? 'border-accent bg-accent-fill text-accent-on' : 'border-strong text-secondary'
          }`}>{i + 1}</span>
        ))}
      </div>

      <Dancer pose={order[slot]} className="mx-auto h-56 w-auto max-w-full md:h-72" />

      <div className="mx-auto flex w-full max-w-lg flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={() => setPlaying(!playing)} className="btn btn-primary min-w-24">
          {playing ? 'Pause' : 'Play'}
        </button>
        <div className="flex min-w-48 flex-1 items-center gap-3">
          <label htmlFor={tempoId} className="font-semibold">Tempo</label>
          <input id={tempoId} type="range" min="60" max="160" value={bpm} aria-valuetext={`${bpm} beats per minute`}
            onChange={(event) => setBpm(Number(event.target.value))} className="h-11 min-w-0 flex-1 cursor-pointer accent-accent" />
          <span aria-hidden="true" className="label w-17 text-right tabular-nums">{bpm}&nbsp;BPM</span>
        </div>
      </div>

      <div>
        <p className="mb-3 text-secondary">Drag a pose to change the order, or use its arrows.</p>
        <PoseOrder order={order} onChange={setOrder} active={count === null ? undefined : slot} />
      </div>
    </div>
  )
}

export default CountItIn
