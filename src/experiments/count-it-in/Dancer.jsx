import { useEffect, useRef, useState } from 'react'
import { anglesOf } from './poses'
import StickFigure from './StickFigure'

const SPEED = 14 // higher is snappier: at 14 a move lands in about a fifth of a second

// Swings from wherever the figure is now into the given pose.
function Dancer({ pose, className }) {
  const [angles, setAngles] = useState(() => anglesOf(pose))
  const now = useRef(angles)

  useEffect(() => {
    const target = anglesOf(pose)
    let last = null
    let frame = requestAnimationFrame(function move(time) {
      const step = last === null ? 0 : 1 - Math.exp((-SPEED * (time - last)) / 1000)
      last = time
      const next = now.current.map((angle, i) => angle + (target[i] - angle) * step)
      const landed = next.every((angle, i) => Math.abs(target[i] - angle) < 0.3)
      now.current = landed ? target : next
      setAngles(now.current)
      if (!landed) frame = requestAnimationFrame(move)
    })
    return () => cancelAnimationFrame(frame)
  }, [pose])

  return <StickFigure angles={angles} className={className} />
}

export default Dancer
