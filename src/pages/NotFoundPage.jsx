import { Link } from 'react-router'
import PageContainer from '../components/layout/PageContainer'
import { useExplore } from '../motion/useExplore'

function NotFoundPage() {
  const explore = useExplore()
  return (
    <PageContainer className="grid items-center gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-2">
      <div>
        <h1>{explore ? 'Out of court!' : 'This page doesn’t exist'}</h1>
        <p className="mt-6 max-w-measure text-lead text-secondary">The link may have a typo, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/#work" className="btn btn-secondary">See work</Link>
        </div>
      </div>
      {explore && <explore.OutOfCourt />}
    </PageContainer>
  )
}

export default NotFoundPage
