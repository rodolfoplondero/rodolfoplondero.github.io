import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { renderArticlePages } from '../src/entry-server.jsx'
import { LANGUAGES } from '../src/language'

const source = await readFile('src/article-calculator.js', 'utf8')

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

describe.each(LANGUAGES)('calculator markup in $code', ({ code, content }) => {
  it('replaces the comment, with every field and result', () => {
    const [, { body }] = renderArticlePages([article(code, '<p>A</p><!-- rpa-calculator -->')])
    expect(body).not.toContain('<!--')
    expect(body).toContain(content.articlesUi.calculator.intro)
    expect(body.match(/<input /g)).toHaveLength(6)
    expect(body.match(/data-result=/g)).toHaveLength(3)
  })

  it('is left out of the other articles', () => {
    const [, { body }] = renderArticlePages([article(code, '<p>A</p>')])
    expect(body).not.toContain('rpa-calculator')
  })
})

// The inlined script, run against a fake page.
describe('article-calculator.js', () => {
  const { content } = LANGUAGES.find(({ code }) => code === 'en')
  const labels = content.articlesUi.calculator

  function open(changes = {}) {
    const element = () => ({ textContent: '' })
    const results = { hours: element(), net: element(), payback: element() }
    const verdict = element()
    const advice = element()
    const inputs = Object.entries(labels.fields).map(([name, { example }]) => {
      const value = name in changes ? changes[name] : example
      const valid = Number.isNaN(value) || (value >= 0 && !(name === 'exceptions' && value > 100))
      return { name, valueAsNumber: value, validity: { valid }, setAttribute() {} }
    })
    const calculator = {
      hidden: true,
      dataset: { labels: JSON.stringify(labels) },
      classList: { toggle() {} },
      addEventListener() {},
      querySelectorAll: () => inputs,
      querySelector: (selector) => {
        if (selector === '[data-verdict]') return verdict
        if (selector === '[data-advice]') return advice
        return results[selector.match(/"(.*)"/)[1]]
      },
    }
    new Function('document', source)({
      documentElement: { lang: 'en' },
      querySelector: () => calculator,
    })
    return {
      hidden: calculator.hidden,
      verdict: verdict.textContent,
      advice: advice.textContent,
      hours: results.hours.textContent,
      net: results.net.textContent,
      payback: results.payback.textContent,
    }
  }

  it('shows the example: 600 items of 5 minutes, 10% of them exceptions', () => {
    // 50 h - 10% = 45 h; 45 × $30 - $300 = $1,050; $9,000 / $1,050 = 8.6 months.
    expect(open()).toEqual({
      hidden: false,
      verdict: 'Automate',
      advice: 'The investment is paid back in 9 months.',
      hours: '45',
      net: '$1,050',
      payback: '9 months',
    })
  })

  it.each([
    ['exactly 12 months', { development: 12600 }, 'Automate', '12 months'],
    ['more than 12 months', { development: 12601 }, 'Wait', '13 months'],
    ['no development cost', { development: 0 }, 'Automate', '1 month'],
    ['maintenance equal to the savings', { maintenance: 1350 }, 'Wait', 'Never pays off'],
    ['no volume', { volume: 0 }, 'Wait', 'Never pays off'],
    ['29% exceptions', { exceptions: 29 }, 'Automate', '12 months'],
    ['30% exceptions', { exceptions: 30 }, 'Consider an agent', '12 months'],
    ['only exceptions', { exceptions: 100 }, 'Consider an agent', 'Never pays off'],
    ['many exceptions in a tiny process', { exceptions: 50, volume: 20 }, 'Wait', 'Never pays off'],
  ])('%s', (_, changes, verdict, payback) => {
    expect(open(changes)).toMatchObject({ verdict, payback })
  })

  it.each([
    ['an empty field', { volume: NaN }],
    ['a negative number', { minutes: -1 }],
    ['more than 100%', { exceptions: 101 }],
  ])('asks for %s to be fixed', (_, changes) => {
    expect(open(changes)).toMatchObject({ verdict: labels.invalid.title, hours: '?', payback: '?' })
  })

  it('does nothing on a page without it', () => {
    expect(() => new Function('document', source)({ querySelector: () => null })).not.toThrow()
  })
})
