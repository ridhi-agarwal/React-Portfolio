import { useRef } from 'react'
import { useSearchParams } from 'react-router'
import { experiments, STATIONS } from '../../lib/content'
import { useReflow } from '../../motion/useReflow'
import ExperimentCard from './ExperimentCard'
import StationIcon from './StationIcon'

function ExperimentGrid() {
  const [params, setParams] = useSearchParams()
  const wanted = params.get('station')
  const station = STATIONS.includes(wanted) ? wanted : null
  const shown = station ? experiments.filter((experiment) => experiment.station === station) : experiments

  const grid = useRef(null)
  const remember = useReflow(grid, station)

  function choose(next) {
    if (next === station) return
    remember()
    // Read the real address: the mode switch may have dropped ?mode= from it since the last navigation.
    const search = new URLSearchParams(window.location.search)
    if (next) search.set('station', next)
    else search.delete('station')
    setParams(search, { replace: true, preventScrollReset: true })
  }

  const chip = (value, name = value) => (
    <button key={name} type="button" aria-pressed={station === value} onClick={() => choose(value)}
      className="chip">
      {value && <StationIcon station={value} />}
      {name}
    </button>
  )

  return (
    <>
      <div role="group" aria-label="Filter by station" className="mt-10 flex flex-wrap gap-2">
        {chip(null, 'All')}
        {STATIONS.map((value) => chip(value))}
      </div>
      <p role="status" className="label mt-6 text-secondary">{shown.length} {shown.length === 1 ? 'experiment' : 'experiments'}</p>

      {shown.length > 0 ? (
        <ul ref={grid} role="list" data-section="experiments" className="mt-4 gap-6 md:columns-2 lg:columns-3">
          {shown.map((experiment) => (
            <li key={experiment.slug} data-key={experiment.slug} className="break-inside-avoid pb-6">
              <ExperimentCard experiment={experiment} search={station ? `?station=${station}` : ''} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-card border border-dashed border-strong px-6 py-14 text-center">
          <p className="font-heading text-title font-bold">
            {station ? `Nothing cooking at the ${station} station yet` : 'Nothing cooking yet'}
          </p>
          {station && <p className="mt-2 text-secondary">Pick another station, or choose All to see everything.</p>}
        </div>
      )}
    </>
  )
}

export default ExperimentGrid
