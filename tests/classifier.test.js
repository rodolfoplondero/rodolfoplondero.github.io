import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { renderArticlePages } from '../src/entry-server.jsx'
import { LANGUAGES } from '../src/language'

const source = await readFile('src/article-classifier.js', 'utf8')

const article = (language, html) => ({
  folder: 'one',
  language,
  path: '/articles/one/',
  title: 'A',
  description: 'About',
  date: '2026-01-01',
  updated: null,
  tags: [],
  minutes: 1,
  isDraft: false,
  html,
})

describe.each(LANGUAGES)('classifier markup in $code', ({ code, content }) => {
  it('replaces the comment, with one option selected per question', () => {
    const [, { body }] = renderArticlePages([
      article(code, '<p>A</p><!-- exception-classifier -->'),
    ])
    expect(body).not.toContain('<!--')
    expect(body).toContain(content.articlesUi.classifier.intro)
    expect(body.match(/<fieldset>/g)).toHaveLength(3)
    expect(body.match(/type="radio"/g)).toHaveLength(7)
    expect(body.match(/checked=""/g)).toHaveLength(3)
  })

  it('is left out of the other articles', () => {
    const [, { body }] = renderArticlePages([article(code, '<!-- rpa-calculator -->')])
    expect(body).not.toContain('exception-classifier')
  })
})

// The inlined script, run against a fake page.
describe('article-classifier.js', () => {
  const { outcomes } = LANGUAGES.find(({ code }) => code === 'en').content.articlesUi.classifier

  function open(answers) {
    const shown = {}
    const classifier = {
      hidden: true,
      dataset: { outcomes: JSON.stringify(outcomes) },
      addEventListener() {},
      querySelectorAll: () =>
        Object.entries(answers).flatMap(([name, value]) => [
          { name, value: 'other', checked: false },
          { name, value, checked: true },
        ]),
      querySelector: (selector) => (shown[selector] ??= { textContent: '' }),
    }
    new Function('document', source)({ querySelector: () => classifier })
    return {
      hidden: classifier.hidden,
      title: shown['[data-verdict]'].textContent,
      advice: shown['[data-advice]'].textContent,
      again: shown['[data-result="again"]'].textContent,
      owner: shown['[data-result="owner"]'].textContent,
    }
  }

  it.each([
    ['business', { retry: 'no', others: 'yes' }],
    ['system', { retry: 'yes', others: 'yes' }],
    ['unsure', { retry: 'unsure', others: 'yes' }],
    ['everyItem', { retry: 'no', others: 'no' }],
    ['everyItem', { retry: 'yes', others: 'no' }],
    ['everyItem', { retry: 'unsure', others: 'no' }],
  ])('%s: %o', (name, answers) => {
    const { title, text, saved, again, owner } = outcomes[name]
    expect(open({ ...answers, saved: 'no' })).toEqual({
      hidden: false,
      title,
      advice: text,
      again,
      owner,
    })
    expect(open({ ...answers, saved: 'yes' }).advice).toBe(`${text} ${saved}`)
  })

  it('does nothing on a page without it', () => {
    expect(() => new Function('document', source)({ querySelector: () => null })).not.toThrow()
  })
})
