import { useState } from 'react'
import Fill from '../Fill'
import Picture from '../Picture'

const TAG = 'label label-small absolute bottom-3 rounded-control bg-inverse px-3 py-1 text-inverse'

// Two pictures of the same screen, one over the other. Dragging, tapping or the arrow keys move the line between them.
function BeforeAfter({ before, after, sizes }) {
  const [split, setSplit] = useState(50)
  const picture = { sizes, className: 'size-full object-cover object-top' }

  return (
    <figure>
      <div className="compare relative rounded-media has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus"
        style={{ aspectRatio: `${after.src.w} / ${after.src.h}` }}>
        <div className="absolute inset-0 overflow-hidden rounded-media border border-subtle">
          <Picture image={after} {...picture} />
          <span aria-hidden="true" className={`${TAG} right-3`}>After</span>
          {/* Covers the picture and the tag below it, up to the line. */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <Picture image={before} {...picture} />
            <span aria-hidden="true" className={`${TAG} left-3`}>Before</span>
          </div>
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-current text-accent-on" style={{ left: `${split}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-control border-2 border-current bg-accent-fill">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 5-5 5 5 5M13 5l5 5-5 5" /></svg>
          </span>
        </span>
        <input type="range" min="0" max="100" value={split} onChange={(event) => setSplit(Number(event.target.value))}
          aria-label={`Compare before and after: ${after.caption ?? after.alt}`} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </div>
      <figcaption className="mt-3 grid gap-x-6 gap-y-1 text-small text-secondary md:grid-cols-2">
        {[['Before', before], ['After', after]].map(([name, { caption }]) => caption && (
          <span key={name}><strong className="font-semibold text-primary">{name}:</strong> <Fill>{caption}</Fill></span>
        ))}
      </figcaption>
    </figure>
  )
}

export default BeforeAfter
