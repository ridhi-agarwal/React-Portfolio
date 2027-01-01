// The title, description and sharing details of every page.
// The browser uses this on navigation, and scripts/site-plugin.js writes it into each page's HTML.
import { about, experiments, featuredWork, findExperiment, findWork, SHOW_PLAYGROUND, site, work } from './content'
import { FIRST_THUMBNAIL, PORTRAIT } from './imageSizes'

export const ORIGIN = 'https://ridhiagarwal.cv'
const HOME_TITLE = `${site.name}, product designer`

// Text with a [gap] in it isn't ready to be shared.
const ready = (text) => !text.includes('[')
const plain = (text) => text.replaceAll('\u00A0', ' ')

const page = (path, title, description, more) => ({
  path,
  title: plain(title ? `${title}, ${site.name}` : HOME_TITLE),
  description: plain(description),
  image: '/og/default.png',
  type: 'website',
  noindex: false,
  ...more,
})

export const NOT_FOUND = page('/404', 'This page doesn’t exist', 'There’s nothing at this address.', { noindex: true })

export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [, section, slug, ...rest] = path.split('/')
  if (path === '/') return page(path, '', `${site.positioningLine} ${site.shortBio}`)
  if (path === '/about') return page(path, 'About', `What ${site.name} does, where they’ve worked and what they do for fun.`)
  if (section === 'playground' && !SHOW_PLAYGROUND) return NOT_FOUND
  if (path === '/playground') return page(path, 'The Test Kitchen', `Small design, dance, cooking and data experiments by ${site.name}.`)
  if (rest.length > 0) return NOT_FOUND

  const project = section === 'work' && findWork(slug)
  if (project) return page(path, project.title, project.oneLiner, { image: `/og/${slug}.png`, type: 'article' })

  const experiment = section === 'playground' && findExperiment(slug)
  if (experiment) {
    const done = ready(experiment.title) && ready(experiment.oneLiner)
    return page(path, done ? experiment.title : 'Experiment', done ? experiment.oneLiner : 'An experiment in progress.', { noindex: !done })
  }
  return NOT_FOUND
}

export const allPaths = [
  '/', '/about',
  ...work.map(({ slug }) => `/work/${slug}`),
  ...(SHOW_PLAYGROUND ? ['/playground', ...experiments.map(({ slug }) => `/playground/${slug}`)] : []),
]

// The first big picture on a page in Editorial, if the HTML should ask for it before the code has loaded.
export function firstPicture(path) {
  const [picture, sizes] = { '/': [featuredWork[0].thumbnail, FIRST_THUMBNAIL], '/about': [about.photo, PORTRAIT] }[path] ?? []
  // Several phone screens are small, so they can wait.
  return picture && !Array.isArray(picture) ? { src: picture.src.src, sizes } : null
}

// [tag, attributes] for the page's <head>. The title is separate.
export function headTags({ path, title, description, image, type, noindex }) {
  const url = ORIGIN + (path === '/' ? '/' : path)
  return [
    ['meta', { name: 'description', content: description }],
    noindex ? ['meta', { name: 'robots', content: 'noindex' }] : ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:site_name', content: site.name }],
    ['meta', { property: 'og:type', content: type }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: ORIGIN + image }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: title }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: ORIGIN + image }],
  ]
}
