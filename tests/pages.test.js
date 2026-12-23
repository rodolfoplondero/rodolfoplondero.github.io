import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { loadArticles } from '../scripts/articles.js'
import { fill, fillPage, toArticleTemplate } from '../scripts/html.js'
import {
  LANGUAGES,
  SITE_URL,
  render,
  renderArticlePages,
  renderHomeHead,
} from '../src/entry-server.jsx'

const template = await readFile('index.html', 'utf8')

describe.each(LANGUAGES)('home page in $code', ({ code, path, content }) => {
  const html = fillPage(template, { code, head: renderHomeHead(code), body: render(code) })

  it('has the sections in the same order as the navbar', () => {
    const ids = [...html.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id)
    expect(ids).toEqual(['top', ...content.sections.map(({ id }) => id)])
  })

  it('declares its language, address and translations', () => {
    expect(html).toContain(`<html lang="${code}">`)
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}${path}" />`)
    for (const other of LANGUAGES) {
      expect(html).toContain(`hreflang="${other.code}" href="${SITE_URL}${other.path}"`)
    }
  })
})

describe('article pages', () => {
  it('render every article, and a list per language, without the app', async () => {
    const articles = await loadArticles({ includeDrafts: true })
    const pages = renderArticlePages(articles)
    const articleTemplate = await toArticleTemplate(template)
    const languages = new Set(articles.map(({ language }) => language))
    expect(pages).toHaveLength(articles.length + languages.size)
    for (const page of pages) {
      const html = fillPage(articleTemplate, page)
      expect(html).toContain(`<link rel="canonical" href="${SITE_URL}${page.path}" />`)
      expect(html).not.toContain('src="/src/main.jsx"')
    }
  })

  it('escape the title and cannot close the structured data script', () => {
    const [, page] = renderArticlePages([
      {
        folder: 'one',
        language: 'en',
        path: '/articles/one/',
        title: 'A </script> & "B"',
        description: 'About',
        date: '2026-01-01',
        updated: null,
        tags: [],
        minutes: 1,
        isDraft: false,
        html: '',
      },
    ])
    expect(page.head).toContain('<title>A &lt;/script&gt; &amp; &quot;B&quot; |')
    const [, data] = page.head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    expect(JSON.parse(data).headline).toBe('A </script> & "B"')
  })
})

describe('fill', () => {
  it('keeps "$" in the content as it is', () => {
    expect(fill('<p></p>', /<p><\/p>/, "$& $1 $'")).toBe("$& $1 $'")
  })

  it('fails when the template lost the marker', () => {
    expect(() => fill('<p></p>', /<div>/, '')).toThrow('<div>')
  })
})

// The inline script in index.html, run against a fake browser.
describe('language redirect', () => {
  const script = template.match(/<script>([\s\S]*?)<\/script>/i)[1]

  function visit(url, stored = {}) {
    const { pathname, search, hash } = new URL(url, SITE_URL)
    let target = null
    const window = {}
    runInNewContext(script, {
      URLSearchParams,
      window,
      localStorage: stored,
      location: { pathname, search, hash, replace: (to) => (target = to) },
      document: { documentElement: { dataset: {}, classList: { add() {} } } },
    })
    return target
  }

  it.each([
    ['/', {}, null],
    ['/', { language: 'pt-BR' }, '/pt-br/'],
    ['/#skills', { language: 'pt-BR' }, '/pt-br/#skills'],
    ['/?lang=pt-BR', {}, '/pt-br/'],
    ['/?lang=en', { language: 'pt-BR' }, null],
    ['/pt-br/', { language: 'en' }, null],
    ['/pt-br/?lang=en', {}, '/'],
    ['/articles/what-is-rpa/', { language: 'pt-BR' }, null],
  ])('%s with %o goes to %s', (url, stored, target) => {
    expect(visit(url, stored)).toBe(target)
  })
})
