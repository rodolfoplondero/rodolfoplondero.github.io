import { readFile } from 'node:fs/promises'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadArticles } from '../scripts/articles.js'
import { analytics, comments } from '../src/data.js'
import { renderArticlePages } from '../src/entry-server.jsx'

const configured = {
  goatCounterCode: analytics.goatCounterCode,
  categoryId: comments.categoryId,
}

afterEach(() => {
  analytics.goatCounterCode = configured.goatCounterCode
  comments.categoryId = configured.categoryId
})

async function articlePage(code) {
  const articles = await loadArticles()
  const article = articles.find(({ language }) => language === code)
  return { article, page: renderArticlePages(articles).find(({ path }) => path === article.path) }
}

describe('counter and comments on an article', () => {
  it('leave the page out of the services that are not set up', async () => {
    analytics.goatCounterCode = ''
    comments.categoryId = ''
    const { page } = await articlePage('en')
    expect(page.head).not.toContain('goatcounter')
    expect(page.body).not.toContain('class="giscus"')
  })

  it.each([
    ['en', 'en'],
    ['pt-BR', 'pt'],
  ])('use the address and language of the page in %s', async (code, giscusLanguage) => {
    analytics.goatCounterCode = 'demo'
    comments.categoryId = 'DIC_demo'
    const { article, page } = await articlePage(code)
    expect(page.head).toContain('data-goatcounter="https://demo.goatcounter.com/count"')
    expect(page.body).toContain(`data-count-path="${article.path}"`)
    expect(page.body).toContain(`data-count-path="read${article.path}"`)
    expect(page.body).toContain(`data-lang="${giscusLanguage}"`)
  })
})

// The inlined script, run against a fake page.
describe('article-engagement.js', async () => {
  const source = await readFile('src/article-engagement.js', 'utf8')

  function open({ search = '', visibilityState = 'visible' } = {}) {
    vi.useFakeTimers()
    const count = vi.fn()
    const observers = []
    const element = (dataset) => ({ dataset, hidden: true, textContent: '' })
    const read = element({ countPath: 'read/a/' })
    const found = {
      'script[data-goatcounter]': element({ goatcounter: 'https://demo.goatcounter.com/count' }),
      '[data-read-event]': read,
      '.prose': { lastElementChild: {} },
    }
    const document = {
      title: 'A',
      visibilityState,
      querySelector: (selector) => found[selector] ?? null,
      querySelectorAll: () => [],
    }
    class IntersectionObserver {
      constructor(callback) {
        observers.push(callback)
      }
      observe() {}
      disconnect() {}
    }
    const window = { IntersectionObserver, goatcounter: { count } }
    new Function('window', 'document', 'location', 'IntersectionObserver', source)(
      window,
      document,
      { search },
      IntersectionObserver,
    )
    const reachEnd = () => observers.forEach((callback) => callback([{ isIntersecting: true }]))
    return { count, reachEnd, window }
  }

  afterEach(() => vi.useRealTimers())

  it('counts one read after 30 visible seconds and the end of the text', () => {
    const { count, reachEnd } = open()
    reachEnd()
    vi.advanceTimersByTime(29000)
    expect(count).not.toHaveBeenCalled()
    vi.advanceTimersByTime(60000)
    expect(count).toHaveBeenCalledExactlyOnceWith({ path: 'read/a/', title: 'A', event: true })
  })

  it('does not count a page left open at the top or in a hidden tab', () => {
    const top = open()
    vi.advanceTimersByTime(60000)
    expect(top.count).not.toHaveBeenCalled()
    const hidden = open({ visibilityState: 'hidden' })
    hidden.reachEnd()
    vi.advanceTimersByTime(60000)
    expect(hidden.count).not.toHaveBeenCalled()
  })

  it('sends nothing to GoatCounter while the address holds the giscus session', () => {
    const { count, reachEnd, window } = open({ search: '?giscus=secret' })
    reachEnd()
    vi.advanceTimersByTime(60000)
    expect(count).not.toHaveBeenCalled()
    expect(window.goatcounter.no_onload).toBe(true)
  })
})
