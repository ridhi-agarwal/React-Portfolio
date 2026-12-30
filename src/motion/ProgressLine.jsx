import { useEffect, useRef } from 'react'
import { useTheme } from '../theme/useTheme'
import { useEffects } from './useExplore'

// A line beside the steps that fills as they scroll past.
// With motion off it's simply full. Its parent must be position: relative.
function ProgressLine() {
  const { isExplore } = useTheme()
  const effects = useEffects()
  const line = useRef(null)

  useEffect(() => effects?.fillLine(line.current, line.current.parentElement), [effects])

  if (!isExplore) return null
  return (
    <div aria-hidden="true" className="absolute inset-y-0 -left-[13px] w-0.5 rounded-control bg-divider md:-left-4 lg:-left-8">
      <div ref={line} className="size-full origin-top rounded-control bg-accent" />
    </div>
  )
}

export default ProgressLine
