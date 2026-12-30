import { useTheme } from '../../theme/useTheme'

// Explore only: Editorial has almost no motion to turn down.
function MotionSwitch({ className = '' }) {
  const { isExplore, reducedMotion, setMotion } = useTheme()
  if (!isExplore) return null
  return (
    <button type="button" role="switch" aria-checked={reducedMotion} onClick={() => setMotion(reducedMotion ? 'full' : 'reduced')} className={`switch ${className}`}>
      <span className="switch-track" aria-hidden="true" />
      Reduce motion
    </button>
  )
}

export default MotionSwitch
