import { latestExperiments } from '../../lib/content'
import PageContainer from '../../components/layout/PageContainer'
import ExperimentCard from '../../components/playground/ExperimentCard'
import Hero from './Hero'
import Menu from './Menu'
import OffTheClock from './OffTheClock'

function ExploreHome() {
  return (
    <div data-scroll-motion>
      <Hero />
      <Menu />
      <OffTheClock />
      <PageContainer as="section" data-section="playground" aria-labelledby="fresh-title" className="mt-section">
        <h2 id="fresh-title" className="text-display-lg">Fresh from the Test Kitchen</h2>
        <ul role="list" className="mt-10 grid gap-6 md:grid-cols-3">
          {latestExperiments.map((experiment) => (
            <li key={experiment.slug}><ExperimentCard experiment={experiment} heading="h3" /></li>
          ))}
        </ul>
      </PageContainer>
    </div>
  )
}

export default ExploreHome
