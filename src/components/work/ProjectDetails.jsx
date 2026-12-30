import Tick from '../../motion/Tick'
import Fill from '../Fill'

function Group({ title, items }) {
  return (
    <div>
      <h3 className="label mb-3 text-secondary">{title}</h3>
      <ul role="list" className="grid gap-2.5">
        {items.map((text) => (
          <li key={text} className="flex gap-3 border-b border-dashed border-subtle pb-2.5">
            <span><Fill>{text}</Fill></span>
            <Tick />
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectDetails({ team, constraints }) {
  return (
    <section aria-labelledby="details">
      <h2 id="details">Project details</h2>
      <div className="mt-7 grid gap-7 md:grid-cols-2 lg:grid-cols-1">
        <Group title="Team" items={team.map(({ name, role }) => `${name}, ${role}`)} />
        <Group title="Constraints" items={constraints} />
      </div>
    </section>
  )
}

export default ProjectDetails
