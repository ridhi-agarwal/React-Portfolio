import PageContainer from '../../components/layout/PageContainer'
import { hobbies, SHOW_PLAYGROUND } from '../../lib/content'
import StationCard from '../StationCard'
import { stationId } from './stationId'

// One card per station. A row to swipe through until all six fit.
function OffTheClock() {
  return (
    <PageContainer as="section" data-section="about" aria-labelledby="clock-title" className="mt-section">
      <h2 id="clock-title" className="text-display-lg">Off the clock</h2>
      {/* Without links inside, the row itself takes focus, so arrow keys can scroll it. The padding leaves room for focus rings, and the negative margin lets cards run to the edge of the screen. */}
      <ul role="list" tabIndex={SHOW_PLAYGROUND ? undefined : 0} aria-label="Hobbies" className="-mx-6 mt-8 flex snap-x scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 py-2 md:-mx-8 md:scroll-px-8 md:px-8 xl:mx-0 xl:scroll-px-0 xl:overflow-visible xl:px-0">
        {hobbies.map((hobby) => (
          <li key={hobby.station} className="w-56 shrink-0 snap-start xl:w-auto xl:min-w-0 xl:flex-1">
            <StationCard id={stationId(hobby.station)} hobby={hobby} />
          </li>
        ))}
      </ul>
    </PageContainer>
  )
}

export default OffTheClock
