import { Suspense } from 'react'
import Picture from '../Picture'
import Fill from '../Fill'
import ExperimentDate from './ExperimentDate'
import StationIcon from './StationIcon'

// One experiment, live. The page uses an h1 and the modal an h2.
function ExperimentView({ experiment, heading = 'h1', headingId }) {
  const Heading = heading
  const { title, station, oneLiner, date, thumbnail, component: Live, externalUrl } = experiment

  return (
    <>
      <p className="label flex flex-wrap items-center gap-2">
        <StationIcon station={station} />{station}
        <span className="text-secondary">· <ExperimentDate>{date}</ExperimentDate></span>
      </p>
      <Heading id={headingId} className="mt-4 text-display-lg"><Fill>{title}</Fill></Heading>
      <p className="mt-4 max-w-[620px] text-body text-secondary"><Fill>{oneLiner}</Fill></p>
      <div className="mt-10">
        {Live ? (
          <Suspense fallback={<p role="status">Loading the experiment…</p>}><Live /></Suspense>
        ) : (
          <>
            {thumbnail && <Picture image={thumbnail} sizes="(min-width: 1200px) 1136px, 100vw" className="mb-6 h-auto max-w-full rounded-card border border-subtle" />}
            <p className="rounded-card bg-soft p-6">There’s no live version of this one yet.</p>
          </>
        )}
      </div>
      {externalUrl && <a href={externalUrl} className="btn btn-secondary mt-6">Open it in full</a>}
    </>
  )
}

export default ExperimentView
