import { useRef } from 'react'
import { Link } from 'react-router'
import Fill from '../../components/Fill'
import Thumbnail from '../../components/home/Thumbnail'
import PageContainer from '../../components/layout/PageContainer'
import { featuredWork } from '../../lib/content'
import Illustration from '../Illustration'
import { useScrollMotion } from '../useScrollMotion'

const PANTRY = ['tomato', 'coriander', 'garlic', 'potato']
// Where each ingredient lands. Mostly up and inwards, so nothing pushes the page wider.
const FLIGHTS = [['-64px', '-30px', '-50deg'], ['-28px', '-58px', '-20deg'], ['6px', '-52px', '25deg'], ['-72px', '10px', '-80deg']]

// The team's own ingredients first, then a few from the pantry.
const ingredientsOf = ({ team }) => [...new Set([...team.map(({ ingredient }) => ingredient), ...PANTRY])].slice(0, FLIGHTS.length)

const reveal = (motion, list) => motion.reveal([...list.children])

function Dish({ project, lead }) {
  const { slug, title, category, oneLiner, audience, outcomes: [outcome] } = project
  return (
    <article className={`group relative grid h-full content-start gap-7 card card-body duration-base ease-out has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus motion-full:transition-transform motion-full:hover:[transform:translateY(-4px)] ${lead ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-10' : ''}`}>
      <Thumbnail project={project} eager={lead} sizes={lead ? '(min-width: 1200px) 620px, 90vw' : '(min-width: 1200px) 500px, 90vw'} />
      <div>
        <p className="label">{category}</p>
        <h3 className="mt-3 text-subheading">
          <Link to={`/work/${slug}`} className="outline-none after:absolute after:inset-0">{title}</Link>
        </h3>
        <p className="mt-3 text-secondary">{oneLiner}</p>
        <p className="mt-3"><span className="font-semibold">Serves:</span> {audience}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-secondary">
          <strong className="rounded-control bg-accent-fill px-3.5 py-1 text-control font-bold text-accent-on"><Fill>{outcome.value}</Fill></strong>
          <span className="min-w-48 flex-1 text-balance"><Fill>{outcome.label}</Fill></span>
        </p>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-0 right-3">
        {ingredientsOf(project).map((name, i) => {
          const [x, y, turn] = FLIGHTS[i]
          return (
            <span key={name} className="sprinkle absolute top-0 right-0 block opacity-0" style={{ '--fly-x': x, '--fly-y': y, '--fly-turn': turn }}>
              <Illustration name={name} className="size-9" />
            </span>
          )
        })}
      </div>
    </article>
  )
}

// The case studies, as dishes.
function Menu() {
  const list = useRef(null)
  useScrollMotion(list, reveal)

  return (
    <PageContainer as="section" id="work" data-section="work" tabIndex={-1} aria-labelledby="work-title" className="pt-section outline-none">
      <p className="label">Selected work</p>
      <h2 id="work-title" className="mt-3 text-display-lg">Today’s menu</h2>
      <ul ref={list} role="list" className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {featuredWork.map((project, i) => (
          <li key={project.slug} className={i === 0 ? 'lg:col-span-2' : ''}><Dish project={project} lead={i === 0} /></li>
        ))}
      </ul>
    </PageContainer>
  )
}

export default Menu
