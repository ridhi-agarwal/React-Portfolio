/*
  Vite plugin for everything the pages need that isn't the app itself:
  - checks /content against content/schema.ts, and stops the build if something is missing
  - writes a real HTML file for every page, so link previews and search engines see the right details
  - makes the sharing images, sitemap.xml, robots.txt and 404.html
  - stops the build if Explore-only code gets into the bundle every visitor downloads
*/
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
import { drawCard } from './og-image.js'

const HEAD = /<!--head-->[\s\S]*<!--\/head-->/
const EXPLORE_ONLY = /\/src\/explore\/|\/node_modules\/(motion|motion-dom|motion-utils|framer-motion|gsap|lenis)\//

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function headHtml({ headTags }, meta) {
  const tags = headTags(meta).map(([tag, attributes]) =>
    `<${tag} data-page ${Object.entries(attributes).map(([key, value]) => `${key}="${escape(value)}"`).join(' ')} />`)
  return ['<!--head-->', `<title>${escape(meta.title)}</title>`, ...tags, '<!--/head-->'].join('\n    ')
}

async function problemsIn(server) {
  const schema = await server.ssrLoadModule('/content/schema.ts')
  const read = async (file) => (await server.ssrLoadModule(file)).default
  const folder = (name) => fs.readdirSync(path.join(server.config.root, 'content', name)).filter((file) => file.endsWith('.ts')).map((file) => `/content/${name}/${file}`)
  const work = folder('work')
  const files = [
    ['/content/site.ts', schema.siteSchema],
    ['/content/about.ts', schema.aboutSchema],
    ...work.map((file) => [file, schema.caseStudySchema]),
    ...folder('playground').map((file) => [file, schema.experimentSchema]),
  ]
  const slugOf = (file) => path.posix.basename(file, '.ts')

  const found = await Promise.all(files.map(async ([file, shape]) => {
    const value = await read(file)
    const problems = (shape.safeParse(value).error?.issues ?? []).map(({ path: at, message }) => `${at.join('.') || 'file'}: ${message}`)
    if (value?.slug && value.slug !== slugOf(file)) problems.push(`slug: is "${value.slug}", but the file is called "${slugOf(file)}"`)
    if (value?.next && !work.some((other) => slugOf(other) === value.next)) problems.push(`next: there is no case study called "${value.next}"`)
    return problems.map((problem) => `${file.slice(1)}  ${problem}`)
  }))
  return found.flat()
}

// images makes the image plugin. The server below needs its own: a shared one would switch the build to dev addresses.
export function sitePlugin({ images }) {
  let config
  let server // reads /content, which imports images and TypeScript
  const meta = () => server.ssrLoadModule('/src/lib/meta.js')
  const pictureFiles = new Map() // the server's address for a picture, to the file it was made from
  const pictureSizes = new Map() // that file, to the sizes the build made of it

  // mode-init.js turns this into a preload in Editorial.
  function pictureTag(plugin, module, url) {
    const picture = module.firstPicture(url)
    const sizes = picture && pictureSizes.get(pictureFiles.get(picture.src))
    if (!sizes) return ''
    const srcset = sizes.replace(/__VITE_ASSET__([\w$]+)__/g, (_, id) => `/${plugin.getFileName(id)}`)
    return `<link rel="editorial-picture" as="image" fetchpriority="high" imagesrcset="${srcset}" imagesizes="${picture.sizes}" />\n    `
  }

  return {
    name: 'portfolio-site',
    configResolved(resolved) { config = resolved },

    async configureServer(dev) {
      server = dev
      const check = async () => {
        const problems = await problemsIn(dev).catch((error) => [error.message])
        if (problems.length === 0) return
        const message = `Content needs fixing:\n${problems.join('\n')}`
        dev.config.logger.error(message)
        dev.ws.send({ type: 'error', err: { message, stack: '' } })
      }
      dev.watcher.on('change', (file) => { if (/[\\/]content[\\/].*\.ts$/.test(file)) check() })
      dev.httpServer?.once('listening', check)
      redirectResume(dev)
    },
    configurePreviewServer: redirectResume,

    async buildStart() {
      if (config.command !== 'build') return
      server = await createServer({
        configFile: false,
        root: config.root,
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true, include: [] },
        plugins: [images(), {
          name: 'portfolio-picture-files',
          transform(code, id) {
            for (const [address] of code.matchAll(/\/@imagetools\/\w+/g)) pictureFiles.set(address, id)
          },
        }],
      })
      const problems = await problemsIn(server)
      if (problems.length > 0) this.error(`Content needs fixing:\n${problems.join('\n')}`)
    },
    async buildEnd(error) {
      if (error && config.command === 'build') await server?.close()
    },

    transform(code, id) {
      const [, sizes] = code.match(/export const srcset="([^"]*__VITE_ASSET__[^"]*)"/) ?? []
      if (sizes) pictureSizes.set(id, sizes)
    },

    transformIndexHtml: {
      order: 'post',
      async handler(html, { bundle, originalUrl }) {
        const module = await meta()
        const url = new URL(originalUrl ?? '/', module.ORIGIN)
        const page = html.replace(HEAD, () => headHtml(module, module.metaFor(url.pathname)))
        if (!bundle) return page
        // mode-init.js turns this on in Explore, so its code arrives early there and never in Editorial.
        const explore = Object.values(bundle).find(({ facadeModuleId }) => facadeModuleId?.endsWith('/src/explore/index.js'))
        return { html: page, tags: [{ tag: 'link', attrs: { rel: 'explore-code', href: `/${explore.fileName}` }, injectTo: 'head-prepend' }] }
      },
    },

    generateBundle(_, bundle) {
      const seen = new Set()
      const visit = (file) => {
        if (seen.has(file) || !bundle[file]?.modules) return
        seen.add(file)
        const leaked = Object.keys(bundle[file].modules).find((id) => EXPLORE_ONLY.test(id.replaceAll('\\', '/')))
        if (leaked) this.error(`Explore-only code is in the main bundle: ${leaked}. Load it through src/explore/index.js.`)
        bundle[file].imports.forEach(visit)
      }
      Object.values(bundle).filter(({ isEntry }) => isEntry).forEach(({ fileName }) => visit(fileName))
    },

    async writeBundle({ dir }) {
      const module = await meta()
      const { work, site } = await server.ssrLoadModule('/src/lib/content.js')
      const write = (file, data) => {
        const target = path.join(dir, file)
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, data)
      }

      const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
      const htmlFor = (page) => home.replace(HEAD, () => pictureTag(this, module, page.path) + headHtml(module, page))
      for (const url of module.allPaths) write(url === '/' ? 'index.html' : `${url.slice(1)}.html`, htmlFor(module.metaFor(url)))
      write('404.html', htmlFor(module.NOT_FOUND))

      const listed = module.allPaths.map(module.metaFor).filter(({ noindex }) => !noindex)
      write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
        listed.map((page) => `  <url><loc>${module.ORIGIN}${page.path}</loc></url>`).join('\n')}\n</urlset>\n`)
      write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${module.ORIGIN}/sitemap.xml\n`)

      const cards = [
        ['default', { title: site.positioningLine, label: 'Product designer', name: site.name }],
        ...work.map(({ slug, title, category }) => [slug, { title, label: category, name: site.name }]),
      ]
      await Promise.all(cards.map(async ([name, card]) => write(`og/${name}.png`, await drawCard(config.root, card))))
      config.logger.info(`Site: ${module.allPaths.length} pages, ${listed.length} in the sitemap, ${cards.length} sharing images`)
    },
    async closeBundle() {
      if (config.command === 'build') await server?.close()
    },
  }
}

// vercel.json does this on the live site.
function redirectResume({ middlewares }) {
  middlewares.use((request, response, next) => {
    if (request.url.split('?')[0] !== '/resume') return next()
    response.writeHead(307, { Location: '/resume.pdf' }).end()
  })
}
