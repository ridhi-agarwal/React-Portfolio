import { useEffect } from 'react'
import { useParams } from 'react-router'
import CaseStudy from '../components/work/CaseStudy'
import { findWork, nextWork } from '../lib/content'
import { track } from '../lib/track'
import NotFoundPage from './NotFoundPage'

function CaseStudyPage() {
  const project = findWork(useParams().slug)

  useEffect(() => {
    if (project) track('case_study_opened', { slug: project.slug, mode: document.documentElement.dataset.mode })
  }, [project])

  if (!project) return <NotFoundPage />
  return <CaseStudy project={project} next={nextWork(project)} />
}

export default CaseStudyPage
