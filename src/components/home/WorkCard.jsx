import { Link } from 'react-router'
import { FIRST_THUMBNAIL } from '../../lib/imageSizes'
import Fill from '../Fill'
import Thumbnail from './Thumbnail'

// Editorial: one case study. The title's link covers the whole card.
function WorkCard({ project, eager }) {
  const { slug, title, category, oneLiner, outcomes: [outcome] } = project
  return (
    <article className="group relative grid items-center gap-x-10 gap-y-6 card p-4 transition-[border-color] duration-base hover:border-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus md:grid-cols-2 md:p-6">
      <Thumbnail project={project} eager={eager} sizes={FIRST_THUMBNAIL} />
      <div className="px-2 pb-3 md:p-0 md:pr-6">
        <p className="label text-secondary">{category}</p>
        <h3 className="mt-2 text-subheading">
          <Link to={`/work/${slug}`} className="outline-none after:absolute after:inset-0">{title}</Link>
        </h3>
        <p className="mt-3 text-secondary">{oneLiner}</p>
        <p className="mt-6">
          <strong className="font-heading text-title font-extrabold"><span className="highlight"><Fill>{outcome.value}</Fill></span></strong>
          <span className="mt-1.5 block text-control text-balance text-secondary"><Fill>{outcome.label}</Fill></span>
        </p>
      </div>
    </article>
  )
}

export default WorkCard
