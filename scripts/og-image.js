// Draws a 1200 × 630 sharing image in the Editorial colours, read from the generated tokens.
import fs from 'node:fs'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'

function tokenReader(root) {
  const css = fs.readFileSync(path.join(root, 'src/styles/tokens.css'), 'utf8')
  // The first definition is Editorial's. Explore's come later in the file.
  return function read(name) {
    const value = css.match(new RegExp(`^\\s*${name}: ([^;]+);`, 'm'))?.[1]
    if (!value) throw new Error(`og-image: there is no token called ${name}`)
    const reference = value.match(/^var\((--[\w-]+)\)$/)
    return reference ? read(reference[1]) : value
  }
}

const div = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } })

export async function drawCard(root, { title, label, name }) {
  const token = tokenReader(root)
  const font = (weight) => ({
    name: 'Inter',
    weight,
    data: fs.readFileSync(path.join(root, `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff2`)),
  })
  const svg = await satori(
    div({
      width: 1200, height: 630, boxSizing: 'border-box', padding: 80, flexDirection: 'column', justifyContent: 'space-between',
      background: token('--color-bg-canvas'), color: token('--color-text-primary'), fontFamily: 'Inter',
    }, [
      div({ fontSize: 32, fontWeight: 500 }, name),
      div({ flexDirection: 'column', alignItems: 'flex-start', width: 1040 }, [
        div({ width: 1040, fontSize: title.length > 24 ? 84 : 112, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }, title.replaceAll('\u00A0', ' ')),
        div({ marginTop: 36, padding: '6px 16px', borderRadius: 6, fontSize: 36, fontWeight: 500, background: token('--color-accent-fill'), color: token('--color-accent-on') }, label),
      ]),
    ]),
    { width: 1200, height: 630, fonts: [500, 800].map(font) },
  )
  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer()
}
