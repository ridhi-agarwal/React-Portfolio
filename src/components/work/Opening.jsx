import { listOf } from '../../lib/content'
import Fill from '../Fill'

// The words that started the project, in the language they were said in.
function Opening({ quote, translation, story }) {
  return (
    <section data-section="opening" aria-labelledby="opening" className="mt-20 grid gap-x-16 gap-y-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <h2 id="opening">How it started</h2>
      <div>
        <blockquote>
          <p lang="hi-Latn" className="font-heading text-subheading leading-tight font-bold text-balance">“{quote}”</p>
          <p className="mt-3 text-lead leading-normal text-secondary">“{translation}”</p>
        </blockquote>
        <div className="prose mt-6">
          {listOf(story).map((text) => <p key={text}><Fill>{text}</Fill></p>)}
        </div>
      </div>
    </section>
  )
}

export default Opening
