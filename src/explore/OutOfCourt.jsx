import { useEffects } from '../motion/useExplore'
import Illustration from './Illustration'

// The shuttlecock that missed the court, on the 404 page. It bounces once.
function OutOfCourt() {
  const moving = useEffects() ? 'bounce' : ''
  return <Illustration name="shuttlecock-out" moving={moving} className="aspect-16/9 w-full max-w-lg" />
}

export default OutOfCourt
