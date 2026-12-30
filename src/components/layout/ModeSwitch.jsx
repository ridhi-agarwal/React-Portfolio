import { loadExplore } from '../../motion/useExplore'
import { useTheme } from '../../theme/useTheme'

const OPTIONS = [
  ['editorial', 'Editorial'],
  ['explore', 'Explore'],
]

function ModeSwitch() {
  const { mode, setMode } = useTheme()
  return (
    <div role="group" aria-label="Site mode" className="toggle shrink-0">
      {OPTIONS.map(([value, name]) => (
        <button key={value} type="button" aria-pressed={mode === value}
          onClick={(event) => setMode(value, event.currentTarget)}
          // Reaching for Explore is the cue to fetch its code.
          onPointerEnter={value === 'explore' ? loadExplore : undefined}
          onFocus={value === 'explore' ? loadExplore : undefined}>
          {name}
        </button>
      ))}
    </div>
  )
}

export default ModeSwitch
