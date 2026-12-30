import { useEffect } from 'react'
import { listOf } from '../../lib/content'
import { track } from '../../lib/track'
import { useStepReveal } from '../../motion/useStepReveal'
import { useTheme } from '../../theme/useTheme'
import Fill from '../Fill'
import Picture from '../Picture'
import BeforeAfter from './BeforeAfter'

const WIDE = '(min-width: 1200px) 730px, 90vw'

// Reports the first time a step comes into view, in Explore only.
function usePhaseReached(step, slug, phase) {
  const { isExplore } = useTheme()
  useEffect(() => {
    if (!isExplore) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      track('phase_reached', { slug, phase })
      observer.disconnect()
    }, { rootMargin: '0px 0px -40% 0px' })
    observer.observe(step.current)
    return () => observer.disconnect()
  }, [step, isExplore, slug, phase])
}

function ProcessStep({ slug, number, step, collapsed }) {
  const { title, summary, detail, media } = step
  const images = listOf(media)
  const reveal = useStepReveal()
  usePhaseReached(reveal, slug, title)
  const phones = images.length > 0 && images.every(({ src }) => src && src.h > src.w)

  return (
    <li ref={reveal} data-section={`step-${number}`} className="relative isolate grid gap-x-6 gap-y-3 p-5 md:grid-cols-[3.5rem_minmax(0,1fr)] md:p-7">
      {/* The card is its own layer, so the number can arrive just before it. */}
      <span data-card aria-hidden="true" className="absolute inset-0 -z-10 rounded-card card" />
      <span data-number aria-hidden="true" className="font-heading text-heading leading-none font-extrabold text-accent">
        {String(number).padStart(2, '0')}
      </span>
      <div data-card className="min-w-0">
        <h3 className="text-title leading-tight font-bold">{title}</h3>
        <p className="mt-1.5 text-secondary"><Fill>{summary}</Fill></p>

        <div className="collapsible" data-collapsed={collapsed}>
          {/* The extra width leaves room for focus rings, which would be cut off at the sides. */}
          <div className="-mx-1 px-1">
            <div className="prose pt-3.5">
              {listOf(detail).map((part) => (part.title ? (
                <div key={part.title}>
                  <h4 className="font-bold"><Fill>{part.title}</Fill></h4>
                  <p className="mt-1"><Fill>{part.text}</Fill></p>
                </div>
              ) : <p key={part}><Fill>{part}</Fill></p>))}
            </div>

            {images.length > 0 && (
              <div className={`mt-5 grid ${images.some(({ before }) => before) ? 'gap-10' : 'gap-4'} ${phones ? 'grid-cols-2 md:grid-cols-4' : ''}`}>
                {images.map((image) => (image.before ? (
                  <BeforeAfter key={image.after.src.src} {...image} sizes={WIDE} />
                ) : (
                  <figure key={image.src.src}>
                    <Picture
                      image={image}
                      sizes={phones ? '(min-width: 1200px) 180px, (min-width: 768px) 20vw, 45vw' : WIDE}
                      className="h-auto w-full rounded-media border border-subtle"
                    />
                    {image.caption && <figcaption className="mt-2 text-small text-secondary">{image.caption}</figcaption>}
                  </figure>
                )))}
              </div>
            )}

          </div>
        </div>
      </div>
    </li>
  )
}

export default ProcessStep
