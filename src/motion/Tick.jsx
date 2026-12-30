import { useLayoutEffect, useRef } from 'react'
import { useTheme } from '../theme/useTheme'
import { useEffects } from './useExplore'

// A box that gets ticked as it scrolls past. Explore only.
function Tick() {
  const { isExplore } = useTheme()
  const effects = useEffects()
  const mark = useRef(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    if (!effects || done.current) return
    return effects.popTick(mark.current, () => { done.current = true })
  }, [effects])

  if (!isExplore) return null
  return (
    <span aria-hidden="true" className="mt-0.5 ml-auto grid size-5 shrink-0 place-items-center rounded border border-strong">
      <svg ref={mark} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-secondary">
        <path d="M2 7.5 5.5 11 12 3.5" />
      </svg>
    </span>
  )
}

export default Tick
