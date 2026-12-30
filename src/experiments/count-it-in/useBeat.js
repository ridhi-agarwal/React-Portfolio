import { useEffect, useRef, useState } from 'react'

// Counts 0 to 7 in time while playing, or null before the first play.
// It adds up elapsed beats, so changing the tempo never skips or repeats a count.
export function useBeat(playing, bpm) {
  const [count, setCount] = useState(null)
  const beats = useRef(0)
  const tempo = useRef(bpm)
  useEffect(() => { tempo.current = bpm }, [bpm])

  useEffect(() => {
    if (!playing) return
    let last = null
    let frame = requestAnimationFrame(function tick(time) {
      // A long gap means the tab was in the background: carry on from the same beat.
      if (last !== null && time - last < 500) beats.current += ((time - last) * tempo.current) / 60000
      last = time
      setCount(Math.floor(beats.current) % 8)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  return count
}
