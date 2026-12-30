import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate } from 'motion'
import primitives from '../../tokens/primitives.json'
import exploreTokens from '../../tokens/semantic.explore.json'
import ModeSwitch from '../components/layout/ModeSwitch'
import { duration, easing, seconds } from '../lib/tokens'
import { useTheme } from '../theme/useTheme'

/* Development only, at /dev/tokens. main.jsx leaves it out of production builds. */

const MODES = ['editorial', 'explore']
const TEXT = 4.5
const EDGE = 3

// [token, what it sits on, minimum contrast]. No minimum means decoration.
const PAIRS = [
  ['color-text-primary', 'color-bg-canvas', TEXT],
  ['color-text-secondary', 'color-bg-canvas', TEXT],
  ['color-text-tertiary', 'color-bg-canvas', TEXT],
  ['color-accent-default', 'color-bg-canvas', TEXT],
  ['color-accent2-default', 'color-bg-canvas', TEXT],
  ['color-accent-on', 'color-accent-fill', TEXT],
  ['color-accent-on', 'color-accent-fill-hover', TEXT],
  ['color-border-strong', 'color-bg-canvas', EDGE],
  ['color-focus-ring', 'color-bg-canvas', EDGE],
  ['color-border-subtle', 'color-bg-canvas'],
  ...['surface', 'raised', 'soft'].flatMap((bg) => [
    ['color-text-primary', `color-bg-${bg}`, TEXT],
    ['color-text-secondary', `color-bg-${bg}`, TEXT],
    ['color-accent-default', `color-bg-${bg}`, TEXT],
    ['color-border-strong', `color-bg-${bg}`, EDGE],
  ]),
  ['color-text-tertiary', 'color-bg-surface', TEXT],
  ['color-text-primary', 'color-accent-soft', TEXT],
  ['color-text-secondary', 'color-accent-soft', TEXT],
  ['color-text-primary', 'color-accent2-soft', TEXT],
  ['color-accent2-default', 'color-accent2-soft', TEXT],
  ['toggle-text', 'toggle-bg', TEXT],
  ['toggle-active-text', 'toggle-active-bg', TEXT],
  ['strip-label', 'strip-bg', TEXT],
]
const ILLUSTRATION = [
  ['ill-ink', 'ill-paper', EDGE],
  ...['paper', 'accent', 'accent2', 'muted'].map((name) => [`ill-${name}`, 'color-bg-canvas', EDGE]),
]

const brush = document.createElement('canvas').getContext('2d', { willReadFrequently: true })

// Paints the colours on top of each other and reads back what you actually see.
function paint(...layers) {
  for (const layer of layers) {
    brush.fillStyle = layer
    brush.fillRect(0, 0, 1, 1)
  }
  return [...brush.getImageData(0, 0, 1, 1).data].slice(0, 3)
}
const hex = (rgb) => `#${rgb.map((n) => n.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
function luminance(rgb) {
  const [r, g, b] = rgb.map((n) => n / 255).map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

function Section({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-title">{title}</h2>
      {children}
    </section>
  )
}

function Swatches({ pairs }) {
  const list = useRef(null)
  const [results, setResults] = useState([])

  useLayoutEffect(() => {
    // Reading a colour through an element resolves var() and color-mix().
    const probe = document.createElement('i')
    list.current.append(probe)
    const resolve = (name) => {
      probe.style.color = `var(--${name})`
      return getComputedStyle(probe).color
    }
    const canvas = resolve('color-bg-canvas')
    setResults(pairs.map(([token, on, minimum]) => {
      const under = paint(canvas, resolve(on))
      const top = paint(canvas, resolve(on), resolve(token))
      const ratio = contrast(top, under)
      return { hex: hex(top), ratio, verdict: !minimum ? 'Decoration' : ratio >= minimum ? 'PASS' : 'FAIL' }
    }))
    probe.remove()
  }, [pairs])

  return (
    <ul ref={list} role="list" className="grid gap-2">
      {pairs.map(([token, on, minimum], i) => (
        <li key={token + on} className="flex flex-wrap items-center gap-3 text-small">
          <span className="grid size-11 shrink-0 place-items-center rounded-media border border-subtle" style={{ background: `var(--${on})` }}>
            <span className="size-6 rounded-control" style={{ background: `var(--${token})` }} />
          </span>
          <span className="min-w-40 flex-1"><strong>{token}</strong><br />on {on}</span>
          <span className="w-20 tabular-nums">{results[i]?.hex}</span>
          <span className="w-28 tabular-nums" data-verdict={results[i]?.verdict}>
            {results[i]?.ratio.toFixed(1)} <strong>{results[i]?.verdict}</strong>{minimum && <span className="text-secondary"> /{minimum}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

function MotionBox({ time, curve }) {
  const { reducedMotion } = useTheme()
  const box = useRef(null)
  useEffect(() => {
    if (reducedMotion) return
    const run = animate(box.current, { transform: ['translateX(0px)', 'translateX(96px)'] }, {
      duration: seconds[time], ease: easing[curve].bezier, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.8,
    })
    return () => run.cancel()
  }, [reducedMotion, time, curve])
  return (
    <div>
      <div className="w-32 rounded-media bg-soft p-1"><div ref={box} className="size-6 rounded-small bg-accent" /></div>
      <p className="mt-1 text-caption text-secondary">{time} {duration[time]}ms, {curve}</p>
    </div>
  )
}

const px = (group) => Object.entries(primitives[group]).filter(([name]) => !name.startsWith('$'))

function Panel({ mode }) {
  const explore = mode === 'explore'
  return (
    <div data-mode={mode} className="min-w-0 bg-canvas p-5 font-body text-body leading-relaxed text-primary xl:p-8">
      <p className="text-display-lg font-bold capitalize">{mode}</p>

      <Section title="Colours">
        <Swatches pairs={PAIRS} />
        {explore && <><h3 className="mt-8 mb-3 text-body">Illustration ({Object.keys(exploreTokens.ill).length} tokens)</h3><Swatches pairs={ILLUSTRATION} /></>}
      </Section>

      <Section title="Type">
        {['display-xl', 'display-lg', 'heading', 'subheading', 'title'].map((size) => (
          <p key={size} className="mt-3 overflow-hidden leading-snug whitespace-nowrap" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--weight-heading)', fontSize: `var(--size-${size})`, letterSpacing: 'var(--tracking-heading)' }}>{size}</p>
        ))}
        {['lead', 'body', 'control', 'small', 'caption'].map((size) => <p key={size} style={{ fontSize: `var(--size-${size})` }}>{size}, body font</p>)}
        <p className="label mt-2">Label font</p>
        <div className="prose mt-6 border-l border-strong pl-4">
          <p>This is the prose style. Its lines stop at 66 characters, which is about as far as an eye can travel before it loses its place on the way back.</p>
          <p>Paragraphs sit 16 pixels apart, with a relaxed line height.</p>
        </div>
      </Section>

      <Section title="Spacing">
        {px('space').map(([name, value]) => (
          <div key={name} className="mb-1 flex items-center gap-3 text-caption"><span className="w-8 tabular-nums">{value}</span><span className="h-3 bg-accent" style={{ width: value }} /></div>
        ))}
      </Section>

      <Section title="Radius and shadow">
        <div className="flex flex-wrap gap-4">
          {['small', 'media', 'card', 'panel', 'control'].map((name) => <div key={name} className="grid h-16 w-24 place-items-center border border-strong text-caption" style={{ borderRadius: `var(--radius-${name})` }}>{name}</div>)}
          <div className="grid h-16 w-32 place-items-center rounded-card bg-raised text-caption shadow-raised">{explore ? 'raised, no shadow' : 'shadow.raised'}</div>
        </div>
      </Section>

      <Section title="Motion">
        <div className="flex flex-wrap gap-4">
          {Object.keys(easing).map((curve) => <MotionBox key={curve} time="transition" curve={curve} />)}
          {['instant', 'fast', 'base', 'slow', 'beat'].map((time) => <MotionBox key={time} time={time} curve="out" />)}
        </div>
      </Section>

      <Section title="Components">
        <div className="grid gap-8">
          <div className="flex flex-wrap gap-3">
            {['primary', 'secondary'].flatMap((kind) => [
              <button key={kind} type="button" className={`btn btn-${kind}`}>{kind}</button>,
              <button key={`${kind}-hover`} type="button" data-hover className={`btn btn-${kind}`}>{kind} hover</button>,
              <button key={`${kind}-focus`} type="button" className={`btn btn-${kind} outline-2 outline-offset-2 outline-focus`}>{kind} focus</button>,
            ])}
          </div>
          <div className="toggle w-fit" role="group" aria-label={`Sample toggle, ${mode}`}>
            <button type="button" aria-pressed={!explore}>Editorial</button><button type="button" aria-pressed={explore}>Explore</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="chip" aria-pressed="true">All</button><button type="button" className="chip" aria-pressed="false">Studio</button>
          </div>
          <div className="card card-body"><p className="label">Label</p><h3 className="mt-2">Card title</h3><p className="mt-2 text-secondary">Card text, with <a className="link" href="#sample">a link</a> and <a className="link" data-hover href="#sample">a hovered link</a>.</p></div>
          <div className="grid gap-3">
            {['constraint', 'tradeoff', 'decision', 'alternatives'].map((kind) => <div key={kind} className={`callout callout-${kind}`}><p className="label callout-tag">{kind}</p><p className="mt-1">What was decided, and why.</p></div>)}
          </div>
          <div className="metric"><p className="metric-value"><span>2 → 1</span></p><p className="metric-label">payments when you book two services</p></div>
          <p>Key words get a <span className="highlight">highlight like this</span> in the middle of a sentence.</p>
        </div>
      </Section>
    </div>
  )
}

function DevTokensPage() {
  const { motion, setMotion, reducedMotion } = useTheme()

  useEffect(() => {
    document.title = 'Design tokens'
    const robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  return (
    <main>
      <div className="flex flex-wrap items-center gap-3 p-5">
        <h1 className="mr-auto text-heading">Design tokens</h1>
        <button type="button" aria-pressed={reducedMotion} onClick={() => setMotion(reducedMotion ? 'full' : 'reduced')} className="btn btn-secondary">Reduce motion: {motion}</button>
        <ModeSwitch />
      </div>
      <div className="grid lg:grid-cols-2">{MODES.map((mode) => <Panel key={mode} mode={mode} />)}</div>
    </main>
  )
}

export default DevTokensPage
