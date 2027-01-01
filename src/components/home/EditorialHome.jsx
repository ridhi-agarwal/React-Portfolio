import { Link } from 'react-router'
import { about, featuredWork, SHOW_PLAYGROUND, site, yearsOf } from '../../lib/content'
import Fill from '../Fill'
import PageContainer from '../layout/PageContainer'
import ResumeLink from '../layout/ResumeLink'
import WorkCard from './WorkCard'

const SECTION = 'mt-section'

// Wraps site.highlight in a highlighter.
function PositioningLine() {
  const [before, after] = site.positioningLine.split(site.highlight)
  return <>{before}<span className="highlight">{site.highlight}</span>{after}</>
}

function EditorialHome() {
  return (
    <PageContainer>
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <p className="label text-secondary"><Fill>{site.availability}</Fill></p>
        <h1 className="mt-5 max-w-[24ch] text-display-lg leading-[1.15]">{site.name} — <PositioningLine /></h1>
        <p className="mt-6 max-w-measure text-secondary">{site.shortBio}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#work" className="btn btn-primary">View work</Link>
          <ResumeLink className="btn btn-secondary">Résumé</ResumeLink>
          <Link to="/#contact" className="btn btn-secondary">Contact</Link>
        </div>
      </section>

      <section id="work" data-section="work" tabIndex={-1} aria-labelledby="work-title" className="outline-none">
        <h2 id="work-title">Selected work</h2>
        <div className="mt-8 grid gap-6">
          {featuredWork.map((project, i) => <WorkCard key={project.slug} project={project} eager={i === 0} />)}
        </div>
      </section>

      <section data-section="about" aria-labelledby="about-title" className={SECTION}>
        <h2 id="about-title">A bit about me</h2>
        <p className="mt-4 max-w-measure text-secondary">{about.intro[0]}</p>
        <Link to="/about" className="link mt-3 inline-flex min-h-11 items-center font-semibold">More about me&nbsp;→</Link>
      </section>

      <section data-section="experience" aria-labelledby="experience-title" className={SECTION}>
        <h2 id="experience-title">Experience</h2>
        <ul role="list" className="mt-6">
          {about.experience.slice(0, 3).map((job) => (
            <li key={job.company + job.start} className="grid gap-x-6 border-b border-subtle py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_8rem]">
              <span className="font-semibold">{job.role}</span>
              <span>{job.company}</span>
              <span className="text-secondary tabular-nums md:text-right">{yearsOf(job)}</span>
            </li>
          ))}
        </ul>
        <ResumeLink className="link mt-4 inline-flex min-h-11 items-center font-semibold">See my full résumé</ResumeLink>
      </section>

      {SHOW_PLAYGROUND && <p data-section="playground" className={`${SECTION} text-lead`}>I also experiment in the <Link to="/playground" className="link">Test Kitchen</Link>.</p>}
    </PageContainer>
  )
}

export default EditorialHome
