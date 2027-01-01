import { Link } from 'react-router'
import { about, hobbies, yearsOf, SHOW_PLAYGROUND } from '../../lib/content'
import Fill from '../Fill'
import PageContainer from '../layout/PageContainer'
import ResumeLink from '../layout/ResumeLink'
import { PORTRAIT } from '../../lib/imageSizes'
import Picture from '../Picture'
import SkillGroups from './SkillGroups'

const LINK = 'link inline-flex min-h-11 items-center font-semibold'
const hobbyList = new Intl.ListFormat('en-GB').format(hobbies.map(({ title }) => title.toLowerCase()))

// A heading on the left with its content beside it. The whole page lines up on this grid.
function Section({ id, title, children }) {
  return (
    <section data-section={id} aria-labelledby={id} className="mt-section grid gap-x-12 gap-y-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <h2 id={id}>{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Row({ years, title, children }) {
  return (
    <li className="grid gap-x-8 gap-y-1 border-b border-subtle py-6 first:pt-0 last:border-0 last:pb-0 md:grid-cols-[8rem_minmax(0,1fr)]">
      <p className="text-secondary tabular-nums">{years}</p>
      <div>
        <h3 className="text-body leading-snug">{title}</h3>
        <p className="mt-1.5 max-w-measure text-secondary">{children}</p>
      </div>
    </li>
  )
}

// The footer, right below this, is the contact block.
function EditorialAbout() {
  const { intro, photo, whatIDo, experience, education } = about
  return (
    <PageContainer className="pt-12 md:pt-16">
      <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div>
          <h1>About me</h1>
          <div className="prose mt-8">
            {intro.map((text) => <p key={text}><Fill>{text}</Fill></p>)}
          </div>
        </div>
        <Picture image={photo} eager sizes={PORTRAIT} className="aspect-4/5 w-full max-w-sm rounded-card object-cover object-top" />
      </div>

      <Section id="what" title="What I do">
        <ul role="list" className="grid gap-8 md:grid-cols-3">
          {whatIDo.map(({ title, text }) => (
            <li key={title}>
              <h3 className="text-body">{title}</h3>
              <p className="mt-1.5 text-secondary"><Fill>{text}</Fill></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol role="list">
          {experience.map((job) => (
            <Row key={job.company + job.start} years={yearsOf(job)} title={`${job.role}, ${job.company}`}><Fill>{job.oneLiner}</Fill></Row>
          ))}
        </ol>
        <ResumeLink className={`${LINK} mt-6`}>See my full résumé</ResumeLink>
      </Section>

      <Section id="skills" title="Skills"><SkillGroups /></Section>

      <Section id="education" title="Education">
        <ul role="list">
          {education.map(({ school, degree, year }) => <Row key={degree} years={year} title={degree}>{school}</Row>)}
        </ul>
      </Section>

      <Section id="outside" title="Outside work">
        <p className="max-w-measure">I spend my free time on {hobbyList}.</p>
        {SHOW_PLAYGROUND && <Link to="/playground" className={`${LINK} mt-2`}>See what I make for fun in the Test Kitchen&nbsp;→</Link>}
      </Section>
    </PageContainer>
  )
}

export default EditorialAbout
