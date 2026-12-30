/*
  Makes the browser tab and app icons from src/assets/logo.svg and the token colours, into public/.
  Run "npm run icons:build" after changing the logo or the brand colours.
*/
import fs from 'node:fs'
import sharp from 'sharp'

const ROOT = new URL('../', import.meta.url)
const read = (file) => fs.readFileSync(new URL(file, ROOT), 'utf8')
const { color } = JSON.parse(read('tokens/primitives.json'))
const CHARCOAL = color.neutral['950']
const LIME = color.lime['400']
const SIZE = 512

// The logo file has empty space around the mark, so find where the mark really is.
const logo = read('src/assets/logo.svg')
const [, width, height] = logo.match(/viewBox="0 0 (\S+) (\S+)"/).map(Number)
const SCALE = 8
const { info } = await sharp(Buffer.from(logo), { density: 72 * SCALE }).trim().toBuffer({ resolveWithObject: true })
const box = { x: -info.trimOffsetLeft / SCALE, y: -info.trimOffsetTop / SCALE, width: info.width / SCALE, height: info.height / SCALE }
if (box.x + box.width > width + 1 || box.y + box.height > height + 1) throw new Error('Could not find the mark in logo.svg')

// fill is how much of the icon's height the mark takes up. radius rounds the tile, as a share of its size.
function icon({ fill, radius, adaptive = false }) {
  const scale = (SIZE * fill) / box.height
  const x = SIZE / 2 - (box.x + box.width / 2) * scale
  const y = SIZE / 2 - (box.y + box.height / 2) * scale
  const paths = logo.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '').replaceAll('fill="white"', 'class="mark"').trim()
  // On a dark browser a charcoal tile would disappear, so the colours swap.
  const dark = adaptive ? `@media (prefers-color-scheme: dark) { .tile { fill: ${LIME} } .mark { fill: ${CHARCOAL} } }` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
<style>.tile { fill: ${CHARCOAL} } .mark { fill: ${LIME} } ${dark}</style>
<rect class="tile" width="${SIZE}" height="${SIZE}" rx="${SIZE * radius}" />
<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})">
${paths}
</g>
</svg>
`
}

const save = (file, data) => fs.writeFileSync(new URL(`public/${file}`, ROOT), data)
const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()

const TAB = { fill: 0.86, radius: 0.2 }
save('favicon.svg', icon({ ...TAB, adaptive: true }))
save('favicon.png', await png(icon(TAB), 48)) // browsers that don't take SVG icons
// Phones cut their own corners. Android can also cut a circle, so the mark stays well inside it.
save('apple-touch-icon.png', await png(icon({ fill: 0.66, radius: 0 }), 180))
save('icon-192.png', await png(icon({ fill: 0.7, radius: 0.2 }), 192))
save('icon-512.png', await png(icon({ fill: 0.7, radius: 0.2 }), 512))
save('icon-maskable.png', await png(icon({ fill: 0.56, radius: 0 }), 512))
save('site.webmanifest', `${JSON.stringify({
  name: 'Ridhi Agarwal',
  short_name: 'Ridhi',
  start_url: '/',
  display: 'browser',
  background_color: CHARCOAL,
  theme_color: CHARCOAL,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2)}\n`)
console.log('Icons written to public/')
