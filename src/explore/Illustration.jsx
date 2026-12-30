/*
  Every illustration in Explore. The drawings are the SVG files in src/assets/svg, by file name.
  To add or replace one, change the file. A name without a file shows a labelled box in its place.
  content/illustrations.md lists every name, where it appears and which groups it needs.
*/
import { useId, useMemo } from 'react'

const files = import.meta.glob('../assets/svg/*.svg', { eager: true, query: '?raw', import: 'default' })
const drawings = Object.fromEntries(Object.entries(files).map(([path, svg]) => [path.split('/').pop().slice(0, -4), svg]))

// The same drawing can be on a page many times, so its ids are made unique. The animations find a group
// by data-part, which keeps the original id.
function prepare(svg, prefix) {
  return svg
    .replace(/^[\s\S]*?(?=<svg)/, '')
    .replace(/\sid="([^"]+)"/g, (_, id) => ` id="${prefix}${id}" data-part="${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}${id})`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefix}${id}"`)
}

// className sets the size. moving adds the drawing's own animation: 'wave' or 'bounce' (see index.css).
function Illustration({ name, className = '', moving = '' }) {
  const id = useId()
  const svg = drawings[name]
  const html = useMemo(() => svg && { __html: prepare(svg, `${id.replace(/\W/g, '')}-`) }, [svg, id])

  // Decoration, so screen readers skip it.
  if (!html) return <span aria-hidden="true" className={`illustration-missing ${className}`}>{name}</span>
  return <span aria-hidden="true" className={`illustration ${moving} ${className}`} dangerouslySetInnerHTML={html} />
}

export default Illustration
