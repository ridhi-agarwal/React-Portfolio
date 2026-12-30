import { useLayoutEffect, useRef } from 'react'
import { useEffects } from './useExplore'

// Slides list items from their old places to their new ones after a filter changes.
// Call the returned function just before the change. Each item needs a data-key.
export function useReflow(list, filter) {
  const effects = useEffects()
  const before = useRef(null)

  useLayoutEffect(() => {
    const old = before.current
    before.current = null
    if (effects && old && list.current) return effects.reflow(list.current, old)
  }, [filter, effects, list])

  return () => {
    if (!effects) return
    before.current = new Map(
      [...(list.current?.children ?? [])].map((item) => [item.dataset.key, item.getBoundingClientRect()]),
    )
  }
}
