import { useLayoutEffect, useRef } from 'react'
import Fill from '../components/Fill'
import { useEffects } from './useExplore'

const NUMBER = /\d+(?:,\d{3})*(?:\.\d+)?/g
const YEAR = /^(19|20)\d\d$/

// "76,871 → 2,836" at 0.5 becomes "38,436 → 1,418". Years stay as they are.
function partWay(text, progress) {
  return text.replace(NUMBER, (match) => {
    if (YEAR.test(match)) return match
    const decimals = match.split('.')[1]?.length ?? 0
    return (Number(match.replaceAll(',', '')) * progress).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: match.includes(','),
    })
  })
}

// Counts the numbers in a text up from 0 when it comes into view, once.
// Text with a [placeholder], or with no numbers, is shown as it is.
function CountUp({ children: text }) {
  const effects = useEffects()
  const box = useRef(null)
  const done = useRef(false)
  const counts = !text.includes('[') && partWay(text, 0) !== text

  useLayoutEffect(() => {
    if (!effects || !counts || done.current) return
    return effects.countUp(box.current, text, partWay, () => { done.current = true })
  }, [effects, counts, text])

  if (!counts) return <Fill>{text}</Fill>
  return (
    // relative keeps the hidden copy inside rows that scroll sideways, so it can't widen the page.
    <span className="relative">
      <span className="sr-only">{text}</span>
      <span ref={box} aria-hidden="true" className="inline-block tabular-nums">{text}</span>
    </span>
  )
}

export default CountUp
