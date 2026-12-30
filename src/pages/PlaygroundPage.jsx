import { Link, useLocation, useNavigate, useParams } from 'react-router'
import PageContainer from '../components/layout/PageContainer'
import ExperimentGrid from '../components/playground/ExperimentGrid'
import ExperimentView from '../components/playground/ExperimentView'
import { findExperiment } from '../lib/content'
import RiseWords from '../motion/RiseWords'
import { useExplore } from '../motion/useExplore'
import NotFoundPage from './NotFoundPage'

const SPACING = 'pt-12 md:pt-16'

// Serves /playground and /playground/:slug. An open experiment is a modal over the grid
// in Explore, and a page of its own in Editorial.
function PlaygroundPage() {
  const { slug } = useParams()
  const explore = useExplore()
  const navigate = useNavigate()
  const location = useLocation()
  const grid = { pathname: '/playground', search: location.search }

  const experiment = slug && findExperiment(slug)
  if (slug && !experiment) return <NotFoundPage />

  if (experiment && !explore) {
    return (
      <PageContainer as="article" className={SPACING}>
        <Link to={grid} className="mb-6 inline-flex min-h-11 link items-center">Back to the Test Kitchen</Link>
        <ExperimentView experiment={experiment} />
      </PageContainer>
    )
  }

  function close() {
    // Going back keeps the history clean. A shared link has nothing of ours to go back to.
    if (location.state?.fromGrid) navigate(-1)
    else navigate(grid, { replace: true })
  }

  return (
    <PageContainer className={SPACING}>
      <h1><RiseWords>The Test Kitchen</RiseWords></h1>
      <p className="mt-6 max-w-[620px] text-lead leading-normal text-secondary">Where the experiments happen before they become projects.</p>
      <ExperimentGrid />
      {experiment && <explore.ExperimentModal experiment={experiment} onClose={close} />}
    </PageContainer>
  )
}

export default PlaygroundPage
