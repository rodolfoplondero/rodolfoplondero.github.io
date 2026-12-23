import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { loadArticles } from '../scripts/articles.js'

const article = (fields = {}, body = 'Text.') => {
  const data = { title: 'Title', description: 'About', date: '2026-01-01', ...fields }
  const lines = Object.entries(data)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${value}`)
  return `---\n${lines.join('\n')}\n---\n${body}\n`
}

describe('the articles in the repository', () => {
  it('all parse, drafts included', async () => {
    expect((await loadArticles({ includeDrafts: true })).length).toBeGreaterThan(0)
  })
})

describe('loadArticles', () => {
  const root = process.cwd()
  let folder

  // loadArticles reads "articles" from the current folder.
  beforeEach(async () => {
    folder = await mkdtemp(join(tmpdir(), 'articles-'))
    process.chdir(folder)
  })
  afterEach(async () => {
    process.chdir(root)
    await rm(folder, { recursive: true })
  })

  async function write(files) {
    for (const [name, text] of Object.entries(files)) {
      const path = join(folder, 'articles', name)
      await mkdir(dirname(path), { recursive: true })
      await writeFile(path, text)
    }
  }

  it('returns nothing without an articles folder', async () => {
    expect(await loadArticles()).toEqual([])
  })

  it('builds the address from the folder, the language and the slug', async () => {
    await write({ 'one/en.md': article(), 'one/pt-BR.md': article({ slug: 'um' }) })
    expect((await loadArticles()).map(({ path }) => path).sort()).toEqual([
      '/articles/one/',
      '/pt-br/articles/um/',
    ])
  })

  it('puts the newest article first', async () => {
    await write({
      'old/en.md': article({ date: '2025-01-01' }),
      'new/en.md': article({ date: '2026-01-01' }),
    })
    expect((await loadArticles()).map(({ folder }) => folder)).toEqual(['new', 'old'])
  })

  it('leaves drafts out unless asked for', async () => {
    await write({ 'one/en.md': article({ draft: 'true' }) })
    expect(await loadArticles()).toEqual([])
    expect(await loadArticles({ includeDrafts: true })).toHaveLength(1)
  })

  it('splits the tags', async () => {
    await write({ 'one/en.md': article({ tags: 'UiPath,  RPA, ' }) })
    expect((await loadArticles())[0].tags).toEqual(['UiPath', 'RPA'])
  })

  it.each([
    ['a missing field', article({ title: undefined }), '"title" is missing'],
    ['a malformed date', article({ date: '01/02/2026' }), '"date" must be YYYY-MM-DD'],
    ['no front matter', 'Text.', 'must start with a front matter block'],
  ])('rejects %s and names the file', async (_, text, message) => {
    await write({ 'one/en.md': text })
    await expect(loadArticles()).rejects.toThrow(message)
    await expect(loadArticles()).rejects.toThrow('articles/one/en.md')
  })

  it('rejects two articles with the same address', async () => {
    await write({ 'one/en.md': article({ slug: 'same' }), 'two/en.md': article({ slug: 'same' }) })
    await expect(loadArticles()).rejects.toThrow('/articles/same/')
  })

  it('gives headings an id without accents', async () => {
    await write({ 'one/pt-BR.md': article({}, '## Exceção de negócio') })
    expect((await loadArticles())[0].html).toContain('<h2 id="excecao-de-negocio">')
  })

  it('inlines an SVG with its description and links other images', async () => {
    await write({
      'one/flow.svg': '<svg viewBox="0 0 1 1"></svg>',
      'one/en.md': article({}, '![A "flow"](flow.svg "Caption")\n\n![Photo](photo.png)'),
    })
    const [{ html }] = await loadArticles()
    expect(html).toContain('<svg role="img" aria-label="A &quot;flow&quot;" viewBox="0 0 1 1">')
    expect(html).toContain('<figcaption>Caption</figcaption>')
    expect(html).toContain('src="/articles/one/photo.png"')
  })
})
