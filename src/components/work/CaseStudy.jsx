import { Link } from 'react-router'
import { listOf } from '../../lib/content'
import CountUp from '../../motion/CountUp'
import ProgressLine from '../../motion/ProgressLine'
import RiseWords from '../../motion/RiseWords'
import { useMagnetic } from '../../motion/useFollow'
import { useMotionOn } from '../../motion/useMotionOn'
import { useTheme } from '../../theme/useTheme'
import Picture from '../Picture'
import Fill from '../Fill'
import PageContainer from '../layout/PageContainer'
import Opening from './Opening'
import Decisions from './Decisions'
import ProcessStep from './ProcessStep'
import ProjectDetails from './ProjectDetails'

const SHORT = ['Problem', 'What I did', 'Result']

function Hero({ images }) {
  if (images.length === 1) {
    const [image] = images
    return (
      <figure>
        <Picture image={image} eager sizes="(min-width: 1200px) 1136px, 100vw"
          className="aspect-16/7 w-full rounded-panel border border-subtle object-cover object-top" />
      </figure>
    )
  }
  return (
    <figure className="flex aspect-16/7 items-start justify-center gap-[4%] overflow-hidden rounded-panel bg-soft px-[6%] pt-[4%]">
      {images.map((image) => (
        <Picture key={image.src.src} image={image} eager sizes="(min-width: 1200px) 273px, 24vw"
          className="h-auto w-[24%] rounded-media border border-subtle" />
      ))}
    </figure>
  )
}

function CaseStudy({ project, next }) {
  const { skim, setSkim, isExplore } = useTheme()
  const lift = useMotionOn() ? 'transition-transform duration-fast ease-out hover:[transform:translateY(-4px)]' : ''
  const magnetic = useMagnetic()
  const { quote } = project
  const facts = [
    ['My role', project.role],
    ['Timeline', project.timeline],
    ['Year', project.year],
    ['Type', project.category],
  ]

  return (
    <PageContainer as="article" className="pt-12 md:pt-16">
      <header className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          <h1><RiseWords>{project.title}</RiseWords></h1>
          <p className="mt-6 max-w-[620px] text-lead leading-normal text-secondary">{project.oneLiner}</p>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-subtle bg-divider">
          {facts.map(([term, value]) => (
            <div key={term} className="bg-surface px-4 py-4 md:px-5">
              <dt className="label label-small text-secondary">{term}</dt>
              <dd className="mt-1.5 text-body leading-snug font-semibold"><CountUp>{value}</CountUp></dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12 md:mt-14"><Hero images={listOf(project.heroImage)} /></div>

      <section data-section="short" aria-labelledby="short" className="mt-12 strip px-5 py-7 md:mt-14 md:px-8">
        <h2 id="short" className="text-title text-inherit">The short version</h2>
        <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {project.tldr.map((text, i) => (
            <div key={SHORT[i]}>
              <dt className="label">{SHORT[i]}</dt>
              <dd className="mt-1.5 text-body leading-normal"><Fill>{text}</Fill></dd>
            </div>
          ))}
        </dl>
      </section>

      {project.opening && <Opening {...project.opening} />}

      <div className="mt-20 grid gap-16 lg:grid-cols-[300px_minmax(0,1fr)]">
        <ProjectDetails team={project.team} constraints={project.constraints} />
        <section aria-labelledby="process">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-4">
            <h2 id="process">Process</h2>
            {!isExplore && (
              <button type="button" aria-pressed={skim} onClick={() => setSkim(!skim)} className="btn btn-secondary text-small">Skim · 30 sec</button>
            )}
          </div>
          <div className="relative mt-7">
          <ProgressLine />
          <ol role="list" className="grid gap-4">
            {project.process.map((step, i) => (
              <ProcessStep key={step.title} slug={project.slug} number={i + 1} step={step} collapsed={skim} />
            ))}
          </ol>
          </div>
        </section>
      </div>

      <Decisions decisions={project.decisions} />

      <section data-section="impact" aria-labelledby="impact" className="mt-section">
        <h2 id="impact" className="text-display-lg">Impact</h2>
        <dl className="mt-8 grid gap-4 md:grid-cols-3">
          {project.outcomes.map(({ value, label }) => (
            <div key={label} className={`card card-body metric ${lift}`}>
              <dt className="metric-label order-1">{label}</dt>
              <dd className="metric-value md:text-heading lg:text-metric"><span><CountUp>{value}</CountUp></span></dd>
            </div>
          ))}
        </dl>
        {quote && <figure className="mt-6 rounded-card bg-soft px-5 py-7 md:px-8">
          <blockquote className="font-heading text-title leading-snug font-medium">“<Fill>{quote.text}</Fill>”</blockquote>
          <figcaption className="mt-3 text-control font-medium text-secondary"><Fill>{quote.author}</Fill>, <Fill>{quote.role}</Fill></figcaption>
        </figure>}
      </section>

      <section data-section="learnings" aria-labelledby="learnings" className="mt-section grid gap-x-16 gap-y-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <h2 id="learnings">What I learned</h2>
        <ul role="list" className="grid content-start gap-4">
          {project.learnings.map((text) => <li key={text} className="border-b border-subtle pb-4"><Fill>{text}</Fill></li>)}
        </ul>
      </section>

      <Link ref={magnetic} to={`/work/${next.slug}`}
        className="group mt-section flex items-center justify-between gap-4 rounded-panel border-[1.5px] border-strong px-6 py-8 md:px-10">
        <span className="min-w-0 wrap-anywhere">
          <span className="label block text-secondary">Next project</span>
          <span className="mt-1.5 block font-heading text-subheading leading-tight font-extrabold group-hover:underline">{next.title}</span>
        </span>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-accent">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </PageContainer>
  )
}

export default CaseStudy
