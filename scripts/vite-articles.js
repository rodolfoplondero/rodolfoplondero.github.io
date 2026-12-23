import { createReadStream, existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { ARTICLES_DIR, loadArticles } from './articles.js'
import { fillPage, toArticleTemplate } from './html.js'

const ID = 'virtual:articles'

// 1. `virtual:articles` gives the app each article's data without its text, so
//    the articles do not weigh on the home page's bundle.
// 2. The dev server renders the article pages, drafts included. In the build
//    that is the job of scripts/prerender.js.
export default function articlesPlugin() {
  let isDev = false

  return {
    name: 'articles',
    configResolved(config) {
      isDev = config.command === 'serve'
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) return null
      const articles = await loadArticles({ includeDrafts: isDev })
      // eslint-disable-next-line no-unused-vars -- html is what stays out
      return `export default ${JSON.stringify(articles.map(({ html, ...data }) => data))}`
    },
    configureServer(server) {
      const folder = resolve(ARTICLES_DIR)
      server.watcher.add(folder)
      server.watcher.on('all', (_, file) => {
        if (!file.startsWith(folder)) return
        server.moduleGraph.invalidateAll()
        server.ws.send({ type: 'full-reload' })
      })

      server.middlewares.use(async (req, res, next) => {
        const { pathname } = new URL(req.url, 'http://localhost')
        if (!/^\/(pt-br\/)?articles\//.test(pathname)) return next()
        try {
          const asset = resolve(`.${decodeURIComponent(pathname)}`)
          if (
            asset.startsWith(folder) &&
            /\.(png|jpe?g|gif|svg|webp)$/i.test(asset) &&
            existsSync(asset)
          ) {
            if (asset.endsWith('.svg')) res.setHeader('Content-Type', 'image/svg+xml')
            return createReadStream(asset).pipe(res)
          }
          const app = await server.ssrLoadModule('/src/entry-server.jsx')
          const page = app
            .renderArticlePages(await loadArticles({ includeDrafts: true }))
            .find(({ path }) => path === pathname)
          if (!page) return next()
          const template = await toArticleTemplate(
            await readFile('index.html', 'utf8'),
            '<link rel="stylesheet" href="/src/index.css" />',
          )
          res.setHeader('Content-Type', 'text/html')
          res.end(await server.transformIndexHtml(req.url, fillPage(template, page)))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
