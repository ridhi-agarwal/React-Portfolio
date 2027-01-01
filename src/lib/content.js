// Everything the pages show, read from /content. The shapes are in content/schema.ts.
import about from '../../content/about'
import site from '../../content/site'

// Hides the playground: its pages, every link to it and its place in the sitemap. Set it to true to bring them all back.
export const SHOW_PLAYGROUND = false

const STATUS_ORDER = ['fresh', 'simmering', 'archived']

const load = (files) => Object.values(files)
const work = load(import.meta.glob('/content/work/*.ts', { eager: true, import: 'default' })).sort((a, b) => a.order - b.order)
const experiments = load(import.meta.glob('/content/playground/*.ts', { eager: true, import: 'default' }))
  .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || a.slug.localeCompare(b.slug))

export { about, experiments, site, work }

export const STATIONS = ['Studio', 'Kitchen', 'Court', 'Floor', 'Trail', 'Lab']

// One hobby per station, in the stations' order.
export const hobbies = STATIONS.flatMap((station) => about.hobbies.find((hobby) => hobby.station === station) ?? [])

// "Sep 2025", "Dec 2025" becomes "2025". Anything without a year stays as it is.
export function yearsOf({ start, end }) {
  const [from, to] = [start, end].map((date) => date.match(/\d{4}/)?.[0] ?? date)
  return from === to ? from : `${from} – ${to}`
}

// Some fields hold one thing or a list of them. This always gives a list.
export const listOf = (value) => (value === undefined ? [] : [value].flat())

export const featuredWork = work.filter(({ featured }) => featured)

// Newest first. Entries without a real date yet come last.
const dateOf = ({ date }) => (/^\d{4}/.test(date) ? date : '')
export const latestExperiments = [...experiments].sort((a, b) => dateOf(b).localeCompare(dateOf(a))).slice(0, 3)

export const findWork = (slug) => work.find((item) => item.slug === slug)
export const findExperiment = (slug) => experiments.find((item) => item.slug === slug)

export function nextWork(item) {
  return findWork(item.next) ?? work[(work.indexOf(item) + 1) % work.length]
}
