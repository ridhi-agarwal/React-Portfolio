import Fill from '../Fill'

const FORMAT = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function ExperimentDate({ children: date }) {
  if (!/^\d{4}-\d{2}/.test(date)) return <Fill>{date}</Fill>
  return <time dateTime={date}>{FORMAT.format(new Date(date))}</time>
}

export default ExperimentDate
