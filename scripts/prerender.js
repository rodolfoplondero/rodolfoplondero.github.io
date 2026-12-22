// Runs after both Vite builds: turns dist/index.html, which has an empty #root,
// into one complete HTML file per page and language, and writes the sitemap.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { LANGUAGES, SITE_URL, render, renderArticlePages, renderHomeHead } from '../dist-ssr/entry-server.js'
import { ARTICLES_DIR, loadArticles } from './articles.js'
import { fill, fillPage } from './html.js'

const template = await readFile('dist/index.html', 'utf8')
// Article pages are plain HTML: they keep the styles and drop the app.
const articleTemplate = fill(template, /<script type="module"[^>]*><\/script>/, '')

async function writePage(source, page) {
  await mkdir(`dist${page.path}`, { recursive: true })
  await writeFile(`dist${page.path}index.html`, fillPage(source, page))
}

const homePages = LANGUAGES.map(({ code, path }) => ({
  code,
  path,
  head: renderHomeHead(code),
  body: render(code),
  alternates: LANGUAGES,
}))
for (const page of homePages) await writePage(template, page)

const articles = await loadArticles()
const articlePages = renderArticlePages(articles)
for (const page of articlePages) await writePage(articleTemplate, page)

for (const folder of new Set(articles.map((article) => article.folder))) {
  await cp(`${ARTICLES_DIR}/${folder}`, `dist/articles/${folder}`, {
    recursive: true,
    filter: (file) => !file.endsWith('.md'),
  })
}

const urls = [...homePages, ...articlePages]
  .map(({ path, lastModified, alternates }) =>
    [
      '  <url>',
      `    <loc>${SITE_URL}${path}</loc>`,
      ...(lastModified ? [`    <lastmod>${lastModified}</lastmod>`] : []),
      ...alternates.map(
        (other) =>
          `    <xhtml:link rel="alternate" hreflang="${other.code}" href="${SITE_URL}${other.path}"/>`,
      ),
      '  </url>\n',
    ].join('\n'),
  )
  .join('')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`,
)

await rm('dist-ssr', { recursive: true })
