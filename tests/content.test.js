import { describe, expect, it } from 'vitest'
import en from '../src/content/en'
import ptBR from '../src/content/pt-BR'

// Every path in the content with the type of its value, so a failure names the
// exact entry that one language has and the other lacks.
function shape(value, path = '') {
  if (value === null || typeof value !== 'object') return [`${path}: ${typeof value}`]
  if (Array.isArray(value) && value.length === 0) return [`${path}: empty array`]
  return Object.entries(value).flatMap(([key, child]) => shape(child, `${path}/${key}`))
}

describe('content', () => {
  it('has the same shape in both languages', () => {
    expect(shape(ptBR).sort()).toEqual(shape(en).sort())
  })

  it('keeps the section ids and links the same in both languages', () => {
    const anchors = ({ sections }) => sections.map(({ id, href }) => ({ id, href }))
    expect(anchors(ptBR)).toEqual(anchors(en))
    for (const { id, href } of en.sections) expect(href).toBe(`#${id}`)
  })
})
