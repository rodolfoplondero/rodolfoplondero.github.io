import { readFile } from 'node:fs/promises'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadArticles } from '../scripts/articles.js'
import { analytics } from '../src/data.js'
import { renderArticlePages } from '../src/entry-server.jsx'

const { goatCounterCode } = analytics

afterEach(() => {
  analytics.goatCounterCode = goatCounterCode
})

async function articlePage(code) {
  const articles = await loadArticles()
  const article = articles.find(({ language }) => language === code)
  return { article, page: renderArticlePages(articles).find(({ path }) => path === article.path) }
}

describe('counter and rating on an article', () => {
  it('are left out while GoatCounter is not set up', async () => {
    analytics.goatCounterCode = ''
    const { page } = await articlePage('en')
    expect(page.head).not.toContain('goatcounter')
    expect(page.body).not.toContain('article-rating')
  })

  it.each(['en', 'pt-BR'])('use the address of the page in %s', async (code) => {
    analytics.goatCounterCode = 'demo'
    const { article, page } = await articlePage(code)
    expect(page.head).toContain('data-goatcounter="https://demo.goatcounter.com/count"')
    expect(page.body).toContain(`data-count-path="${article.path}"`)
    expect(page.body).toContain(`data-count-path="read${article.path}"`)
    expect(page.body).toContain(`data-path="${article.path}"`)
    expect(page.body.match(/data-stars="/g)).toHaveLength(5)
  })
})

// The inlined script, run against a fake page.
describe('article-engagement.js', async () => {
  const source = await readFile('src/article-engagement.js', 'utf8')

  function fakeElement(dataset = {}) {
    const classes = new Set()
    const attributes = {}
    const listeners = {}
    return {
      dataset,
      attributes,
      classes,
      hidden: true,
      textContent: '',
      classList: { toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)) },
      setAttribute: (name, value) => (attributes[name] = value),
      addEventListener: (name, run) => (listeners[name] = run),
      click: () => listeners.click(),
    }
  }

  function open({
    visibilityState = 'visible',
    filter = false,
    storage = {},
    counts = {},
    withRating = false,
  } = {}) {
    vi.useFakeTimers()
    const count = vi.fn()
    const observers = []
    const buttons = [1, 2, 3, 4, 5].map(() => fakeElement())
    const average = fakeElement()
    const status = fakeElement()
    const rating = {
      ...fakeElement({
        path: '/a/',
        one: '{average} of 5, {count} rating',
        other: '{average} of 5, {count} ratings',
        thanks: 'Rated {stars}',
        failed: 'Failed',
      }),
      querySelectorAll: () => buttons,
      querySelector: (selector) => (selector.endsWith('average') ? average : status),
    }
    const found = {
      'script[data-goatcounter]': fakeElement({
        goatcounter: 'https://demo.goatcounter.com/count',
      }),
      '[data-read-event]': fakeElement({ countPath: 'read/a/' }),
      '.prose': { lastElementChild: {} },
      ...(withRating && { '.article-rating': rating }),
    }
    const document = {
      title: 'A',
      visibilityState,
      documentElement: { lang: 'pt-BR' },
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
    const fetch = async (url) => {
      const path = decodeURIComponent(url.match(/counter\/(.*)\.json$/)[1])
      return { ok: path in counts, json: async () => ({ count: counts[path] }) }
    }
    const localStorage = {
      getItem: (key) => storage[key] ?? null,
      setItem: (key, value) => (storage[key] = String(value)),
    }
    const window = { IntersectionObserver, goatcounter: { count, filter: () => filter } }
    new Function('window', 'document', 'IntersectionObserver', 'fetch', 'localStorage', source)(
      window,
      document,
      IntersectionObserver,
      fetch,
      localStorage,
    )
    const reachEnd = async () => {
      observers.forEach((callback) => callback([{ isIntersecting: true }]))
      await vi.advanceTimersByTimeAsync(0)
    }
    return { count, reachEnd, buttons, average, status, rating, storage }
  }

  afterEach(() => vi.useRealTimers())

  it('counts one read after 30 visible seconds and the end of the text', async () => {
    const { count, reachEnd } = open()
    await reachEnd()
    vi.advanceTimersByTime(29000)
    expect(count).not.toHaveBeenCalled()
    vi.advanceTimersByTime(60000)
    expect(count).toHaveBeenCalledExactlyOnceWith({ path: 'read/a/', title: 'A', event: true })
  })

  it('does not count a page left open at the top or in a hidden tab', async () => {
    const top = open()
    vi.advanceTimersByTime(60000)
    expect(top.count).not.toHaveBeenCalled()
    const hidden = open({ visibilityState: 'hidden' })
    await hidden.reachEnd()
    vi.advanceTimersByTime(60000)
    expect(hidden.count).not.toHaveBeenCalled()
  })

  it('shows the average and adds the vote of the visitor once', async () => {
    const counts = { 'rating-5/a/': '1\u202f000', 'rating-1/a/': '1000' }
    const { count, reachEnd, buttons, average, status, storage } = open({
      withRating: true,
      counts,
    })
    await reachEnd()
    expect(average.textContent).toBe('3,0 of 5, 2000\u00a0ratings')
    buttons[3].click()
    buttons[0].click()
    expect(count).toHaveBeenCalledExactlyOnceWith({
      path: 'rating-4/a/',
      title: 'A',
      event: true,
    })
    expect(average.textContent).toBe('3,0 of 5, 2001\u00a0ratings')
    expect(status.textContent).toBe('Rated 4')
    expect(buttons.map(({ classes }) => classes.has('is-on'))).toEqual([
      true,
      true,
      true,
      true,
      false,
    ])
    expect(storage).toEqual({ 'rating:/a/': '4' })
  })

  it('counts a vote given before the counts arrive', async () => {
    const { reachEnd, buttons, average } = open({ withRating: true })
    const arriving = reachEnd()
    buttons[4].click()
    await arriving
    expect(average.textContent).toBe('5,0 of 5, 1\u00a0rating')
  })

  it('keeps an earlier vote', async () => {
    const { count, buttons, status } = open({
      withRating: true,
      storage: { 'rating:/a/': '2' },
    })
    expect(status.textContent).toBe('Rated 2')
    buttons[4].click()
    expect(count).not.toHaveBeenCalled()
  })

  it('says so when the vote cannot be sent, and lets the visitor try again', () => {
    const { count, buttons, status, storage } = open({ withRating: true, filter: 'frame' })
    buttons[4].click()
    expect(count).not.toHaveBeenCalled()
    expect(status.textContent).toBe('Failed')
    expect(storage).toEqual({})
  })
})
