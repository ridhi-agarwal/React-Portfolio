import { Link } from 'react-router'
import Fill from '../components/Fill'
import { SHOW_PLAYGROUND } from '../lib/content'
import CountUp from '../motion/CountUp'
import Illustration from './Illustration'

// One hobby. It links to its station in the playground, while there is one.
function StationCard({ hobby, id, withStat = false }) {
  const { station, title, text, stat } = hobby
  const Card = SHOW_PLAYGROUND ? Link : 'div'
  const link = SHOW_PLAYGROUND ? { to: `/playground?station=${station}` } : { tabIndex: -1 }
  return (
    <Card id={id} {...link} className={`flex h-full flex-col card p-5 ${SHOW_PLAYGROUND ? 'group' : ''}`}>
      <Illustration name={`station-${station.toLowerCase()}`} className="size-14" />
      {SHOW_PLAYGROUND && <span className="label label-small mt-6 text-secondary">{station}</span>}
      <h3 className={`${SHOW_PLAYGROUND ? 'mt-1.5' : 'mt-6'} text-title group-hover:underline`}>{title}</h3>
      <span className="mt-2 text-small text-secondary"><Fill>{text}</Fill></span>
      {withStat && stat && (
        <span className="mt-auto pt-6">
          <span className="block font-heading text-subheading leading-tight font-extrabold text-accent"><CountUp>{stat.value}</CountUp></span>
          <span className="block text-small text-secondary">{stat.label}</span>
        </span>
      )}
    </Card>
  )
}

export default StationCard
