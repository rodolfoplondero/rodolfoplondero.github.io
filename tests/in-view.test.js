import { describe, expect, it } from 'vitest'
import { nextInView } from '../src/hooks/useInView'

const entry = (top, intersectionRatio) => ({
  isIntersecting: intersectionRatio > 0,
  intersectionRatio,
  boundingClientRect: { top },
})

describe('nextInView', () => {
  it('shows an element that enters from below once enough of it is visible', () => {
    expect(nextInView(entry(700, 0.05), false)).toBe(false)
    expect(nextInView(entry(500, 0.15), false)).toBe(true)
  })

  it('keeps an element visible while its last part leaves through the top', () => {
    expect(nextInView(entry(-900, 0.1), true)).toBe(true)
    expect(nextInView(entry(-1100, 0), true)).toBe(true)
  })

  it('shows the last part of an element that enters from above', () => {
    expect(nextInView(entry(-1000, 0.01), false)).toBe(true)
  })

  it('hides an element only when it is entirely below the screen', () => {
    expect(nextInView(entry(700, 0.05), true)).toBe(true)
    expect(nextInView(entry(900, 0), true)).toBe(false)
  })
})
