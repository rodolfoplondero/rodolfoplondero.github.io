// Runs after both Vite builds: turns dist/index.html, which has an empty #root,
// into one complete HTML file per language, and writes the sitemap.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { LANGUAGES, SITE_URL, render, renderHead } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

// Function replacers, so a "$" in the content is never read as a pattern.
function fill(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing that matches ${pattern}`)
  return html.replace(pattern, () => value)
}

for (const { code, path } of LANGUAGES) {
  let html = fill(template, /<html lang="[^"]*">/, `<html lang="${code}">`)
  html = fill(html, /<!--seo:start-->[\s\S]*<!--seo:end-->/, renderHead(code))
  html = fill(html, /<div id="root"><\/div>/, `<div id="root">${render(code)}</div>`)
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, html)
}

const alternates = LANGUAGES.map(
  ({ code, path }) =>
    `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${path}"/>\n`,
).join('')
const urls = LANGUAGES.map(
  ({ path }) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n${alternates}  </url>\n`,
).join('')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`,
)

await rm('dist-ssr', { recursive: true })
