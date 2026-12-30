import { listOf } from '../../lib/content'
import Picture from '../Picture'

// A 16:10 frame around a project's thumbnail: one screenshot, or phone screens side by side.
function Thumbnail({ project, sizes, eager, className = '' }) {
  const images = listOf(project.thumbnail)
  const phones = images.length > 1
  return (
    <div className={`aspect-16/10 overflow-hidden rounded-card bg-soft ${className}`}>
      <div className={`size-full duration-base ease-out motion-full:transition-transform motion-full:group-hover:scale-[1.02] ${phones ? 'flex items-start justify-center gap-[4%] px-[8%] pt-[6%]' : ''}`}>
        {images.map((image) => (
          <Picture key={image.src.src} image={image} eager={eager} sizes={phones ? '(min-width: 768px) 170px, 25vw' : sizes}
            className={phones ? 'h-auto w-[28%] rounded-media border border-subtle' : 'size-full object-cover object-left-top'} />
        ))}
      </div>
    </div>
  )
}

export default Thumbnail
