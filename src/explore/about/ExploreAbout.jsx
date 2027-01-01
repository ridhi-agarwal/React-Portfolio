import { useRef } from 'react'
import Fill from '../../components/Fill'
import SkillGroups from '../../components/about/SkillGroups'
import PageContainer from '../../components/layout/PageContainer'
import { about, hobbies, site, SHOW_PLAYGROUND } from '../../lib/content'
import RiseWords from '../../motion/RiseWords'
import { useEffects } from '../../motion/useExplore'
import Illustration from '../Illustration'
import StationCard from '../StationCard'
import { useScrollMotion } from '../useScrollMotion'
import Journey from './Journey'

const TOOLS = ['pencil', 'clipboard', 'wrench'] // beside design, product and build
const [firstName] = site.name.split(' ')

const draw = (motion, list) => motion.drawOutlines([...list.children])
const popIn = (motion, area) => motion.reveal([...area.querySelectorAll('.tag')], { from: { scale: 0.8 }, stagger: 0.04, ease: 'settle' })

// same is the matching section in EditorialAbout, for switching modes part-way down.
function Section({ id, same = id, title, children }) {
  return (
    <PageContainer as="section" data-section={same} aria-labelledby={id} className="mt-section">
      <h2 id={id} className="text-display-lg">{title}</h2>
      {children}
    </PageContainer>
  )
}

// The footer, right below this, is the contact block, with its illustration.
function ExploreAbout() {
  const waving = Boolean(useEffects())
  const table = useRef(null)
  const skills = useRef(null)
  useScrollMotion(table, draw)
  useScrollMotion(skills, popIn)

  return (
    <div data-scroll-motion>
      <PageContainer className="grid items-center gap-x-12 gap-y-6 pt-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:pt-20">
        <Illustration name="me-idle" moving={waving ? 'wave' : ''} className="aspect-[140/156] h-56 justify-self-start md:h-96 md:justify-self-center" />
        <div>
          <h1><RiseWords>{`Hi, I’m ${firstName}.`}</RiseWords></h1>
          <div className="prose mt-8">
            {about.intro.map((text) => <p key={text}><Fill>{text}</Fill></p>)}
          </div>
        </div>
      </PageContainer>

      <Section id="table" same="what" title="What I bring to the table">
        <ul ref={table} role="list" className="mt-10 grid gap-6 md:grid-cols-3">
          {about.whatIDo.map(({ title, text }, i) => (
            <li key={title} className="card card-body">
              <Illustration name={TOOLS[i]} className="size-16" />
              <h3 className="mt-6">{title}</h3>
              <p className="mt-2 text-secondary"><Fill>{text}</Fill></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="stations" same="outside" title={SHOW_PLAYGROUND ? 'My stations' : 'Outside work'}>
        {/* On phones, a row to swipe through. The padding leaves room for focus rings. */}
        <ul role="list" tabIndex={SHOW_PLAYGROUND ? undefined : 0} aria-label="Hobbies" className="-mx-6 mt-8 flex snap-x scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 py-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
          {hobbies.map((hobby) => (
            <li key={hobby.station} className="w-64 shrink-0 snap-start md:w-auto"><StationCard hobby={hobby} withStat /></li>
          ))}
        </ul>
      </Section>

      <Section id="journey" same="experience" title="The journey"><Journey /></Section>

      <Section id="skills" title="Skills">
        <div ref={skills} className="mt-10"><SkillGroups /></div>
      </Section>
    </div>
  )
}

export default ExploreAbout
