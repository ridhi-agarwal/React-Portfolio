import { latestExperiments, SHOW_PLAYGROUND } from '../../lib/content'
import PageContainer from '../../components/layout/PageContainer'
import ExperimentCard from '../../components/playground/ExperimentCard'
import Hero from './Hero'
import OffTheClock from './OffTheClock'
import SelectedWork from './SelectedWork'

// Set it to true to bring back the hobby cards. The objects in the hero's drawing jump to them.
const SHOW_HOBBIES = false

function ExploreHome() {
  return (
    <div data-scroll-motion>
      <Hero />
      <SelectedWork />
      {SHOW_HOBBIES && <OffTheClock />}
      {SHOW_PLAYGROUND && (
        <PageContainer as="section" data-section="playground" aria-labelledby="fresh-title" className="mt-section">
          <h2 id="fresh-title" className="text-display-lg">Fresh from the Test Kitchen</h2>
          <ul role="list" className="mt-10 grid gap-6 md:grid-cols-3">
            {latestExperiments.map((experiment) => (
              <li key={experiment.slug}><ExperimentCard experiment={experiment} heading="h3" /></li>
            ))}
          </ul>
        </PageContainer>
      )}
    </div>
  )
}

export default ExploreHome
