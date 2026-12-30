import { useLayoutEffect, useRef } from 'react'
import { useEffects } from './useExplore'

// Brings text in word by word, once.
function RiseWords({ children }) {
  const effects = useEffects()
  const box = useRef(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    if (!effects || done.current) return
    return effects.riseWords([...box.current.children], () => { done.current = true })
  }, [effects])

  return (
    <span ref={box}>
      {children.split(' ').flatMap((word, i) => [
        i > 0 && ' ',
        <span key={i} className="inline-block max-w-full">{word}</span>,
      ])}
    </span>
  )
}

export default RiseWords
