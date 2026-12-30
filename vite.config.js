import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import { sitePlugin } from './scripts/site-plugin.js'

// Image widths to make at build time. Use them as import shot from './shot.png?wide',
// then show the result with src/components/Picture.jsx.
const IMAGE_SIZES = {
  wide: '480;800;1200;1800',
  phone: '240;400',
}

function imageDirectives(url) {
  const size = Object.keys(IMAGE_SIZES).find((name) => url.searchParams.has(name))
  if (!size) return new URLSearchParams()
  return new URLSearchParams({ w: IMAGE_SIZES[size], withoutEnlargement: 'true', format: 'webp', as: 'img' })
}

const images = () => imagetools({ defaultDirectives: imageDirectives })

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), images(), sitePlugin({ images })],
})
