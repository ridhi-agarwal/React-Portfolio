import { useEffect } from 'react'
import { headTags, metaFor } from '../lib/meta'

// Keeps the title and sharing details right after a navigation. The build writes the first page's.
export function usePageMeta(pathname) {
  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = meta.title
    document.head.querySelectorAll('[data-page]').forEach((tag) => tag.remove())
    document.head.append(...headTags(meta).map(([name, attributes]) => {
      const tag = document.createElement(name)
      tag.dataset.page = ''
      Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value))
      return tag
    }))
  }, [pathname])
}
