import { describe, expect, it } from 'vitest'
import { formatDate } from '../src/formatDate'
import { LANGUAGES, languageFromPath } from '../src/language'

describe('languageFromPath', () => {
  it.each([
    ['/', 'en'],
    ['/articles/what-is-rpa/', 'en'],
    ['/pt-br', 'pt-BR'],
    ['/pt-br/', 'pt-BR'],
    ['/pt-br/articles/', 'pt-BR'],
  ])('reads %s as %s', (path, code) => {
    expect(languageFromPath(path)).toBe(code)
  })

  it('agrees with the path of each language', () => {
    for (const { code, path } of LANGUAGES) expect(languageFromPath(path)).toBe(code)
  })
})

describe('formatDate', () => {
  it('writes the date in the language of the page', () => {
    expect(formatDate('2026-12-22', 'en')).toBe('December 22, 2026')
    expect(formatDate('2026-12-22', 'pt-BR')).toBe('22 de dezembro de 2026')
  })
})
