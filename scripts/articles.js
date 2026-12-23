// Reads articles/<folder>/<language>.md. Used by the build and the dev server.
import { existsSync, readFileSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import hljs from 'highlight.js/lib/common'
import vbnet from 'highlight.js/lib/languages/vbnet'
import { Marked } from 'marked'

hljs.registerLanguage('vbnet', vbnet)

export const ARTICLES_DIR = 'articles'

// Kept here and not imported from src/language.js, which itself imports the
// article list. The prefixes must match the paths there.
const LANGUAGE_FILES = {
  en: { file: 'en.md', prefix: '/' },
  'pt-BR': { file: 'pt-BR.md', prefix: '/pt-br/' },
}
const REQUIRED = ['title', 'description', 'date']
const WORDS_PER_MINUTE = 200

const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isRelative = (href) => !/^([a-z]+:|\/|#)/i.test(href)

const escapeAttribute = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// ![alt](file "caption") alone in a paragraph. An SVG goes into the page itself,
// so its colors can use the theme's variables; any other image is linked.
function figure({ href, title, text }, folder) {
  const alt = escapeAttribute(text)
  let media = `<img src="${href}" alt="${alt}" loading="lazy">`
  if (isRelative(href)) {
    media = href.endsWith('.svg')
      ? readFileSync(`${ARTICLES_DIR}/${folder}/${href}`, 'utf8')
          .trim()
          .replace('<svg ', () => `<svg role="img" aria-label="${alt}" `)
      : `<img src="/articles/${folder}/${href}" alt="${alt}" loading="lazy">`
  }
  const caption = title ? `<figcaption>${escapeAttribute(title)}</figcaption>` : ''
  return `<figure>${media}${caption}</figure>\n`
}

function toHtml(markdown, folder) {
  const marked = new Marked({
    renderer: {
      paragraph({ tokens }) {
        if (tokens.length === 1 && tokens[0].type === 'image') return figure(tokens[0], folder)
        return `<p>${this.parser.parseInline(tokens)}</p>\n`
      },
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens)
        const id = slugify(text.replace(/<[^>]+>/g, ''))
        return `<h${depth} id="${id}">${text}</h${depth}>\n`
      },
      code({ text, lang }) {
        const known = lang && hljs.getLanguage(lang)
        const html = known
          ? hljs.highlight(text, { language: lang }).value
          : text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
        // Focusable, so a wide block can be scrolled with the keyboard.
        return `<pre tabindex="0"><code>${html}</code></pre>\n`
      },
    },
  })
  return marked.parse(markdown)
}

function parseFile(source, file) {
  const match = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match)
    throw new Error(`${file}: the file must start with a front matter block between "---" lines`)
  const data = {}
  for (const line of match[1].split('\n').filter((l) => l.trim() && !l.startsWith('#'))) {
    const at = line.indexOf(':')
    if (at === -1) throw new Error(`${file}: "${line}" is not "key: value"`)
    data[line.slice(0, at).trim()] = line.slice(at + 1).trim()
  }
  for (const key of REQUIRED) if (!data[key]) throw new Error(`${file}: "${key}" is missing`)
  for (const key of ['date', 'updated']) {
    if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) {
      throw new Error(`${file}: "${key}" must be YYYY-MM-DD`)
    }
  }
  return { data, body: match[2] }
}

// Newest first. Drafts are left out unless asked for.
export async function loadArticles({ includeDrafts = false } = {}) {
  if (!existsSync(ARTICLES_DIR)) return []
  const articles = []
  const entries = await readdir(ARTICLES_DIR, { withFileTypes: true })
  for (const folder of entries.filter((e) => e.isDirectory()).map((e) => e.name)) {
    for (const [language, { file, prefix }] of Object.entries(LANGUAGE_FILES)) {
      const path = `${ARTICLES_DIR}/${folder}/${file}`
      if (!existsSync(path)) continue
      const { data, body } = parseFile(await readFile(path, 'utf8'), path)
      const isDraft = data.draft === 'true'
      if (isDraft && !includeDrafts) continue
      articles.push({
        folder,
        language,
        path: `${prefix}articles/${data.slug || folder}/`,
        title: data.title,
        description: data.description,
        date: data.date,
        updated: data.updated || null,
        tags: (data.tags || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        minutes: Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE)),
        isDraft,
        html: toHtml(body, folder),
      })
    }
  }
  const paths = articles.map((article) => article.path)
  const repeated = paths.find((path, i) => paths.indexOf(path) !== i)
  if (repeated) throw new Error(`Two articles share the address ${repeated}`)
  return articles.sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path))
}
