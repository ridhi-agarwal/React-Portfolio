import { about } from '../../lib/content'
import Fill from '../Fill'

const GROUPS = [['Design', 'design'], ['Product', 'product'], ['Build', 'build']]

// Both versions of the About page use this.
function SkillGroups() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {GROUPS.map(([title, key]) => (
        <div key={key}>
          <h3 className="text-body">{title}</h3>
          <ul role="list" className="mt-3 flex flex-wrap gap-2">
            {about.skills[key].map((skill) => <li key={skill} className="tag"><Fill>{skill}</Fill></li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default SkillGroups
