import { Link } from 'react-router'
import Fill from '../components/Fill'
import CountUp from '../motion/CountUp'
import Illustration from './Illustration'

// One hobby. It links to its station in the playground.
function StationCard({ hobby, id, withStat = false }) {
  const { station, title, text, stat } = hobby
  return (
    <Link id={id} to={`/playground?station=${station}`} className="group flex h-full flex-col card p-5">
      <Illustration name={`station-${station.toLowerCase()}`} className="size-14" />
      <span className="label label-small mt-6 text-secondary">{station}</span>
      <h3 className="mt-1.5 text-title group-hover:underline">{title}</h3>
      <span className="mt-2 text-small text-secondary"><Fill>{text}</Fill></span>
      {withStat && stat && (
        <span className="mt-auto pt-6">
          <span className="block font-heading text-subheading leading-tight font-extrabold text-accent"><CountUp>{stat.value}</CountUp></span>
          <span className="block text-small text-secondary">{stat.label}</span>
        </span>
      )}
    </Link>
  )
}

export default StationCard
