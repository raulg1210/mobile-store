import { describe, expect, it } from 'vitest'
import { paginate } from './pagination'

const items = Array.from({ length: 30 }, (_, index) => index + 1)

describe('paginación', () => {
  it('devuelve los elementos de la página pedida', () => {
    expect(paginate(items, 2, 12)).toMatchObject({ page: 2, pageCount: 3 })
    expect(paginate(items, 3, 12).items).toEqual([25, 26, 27, 28, 29, 30])
  })

  it.each([
    [null, 1],
    ['abc', 1],
    ['0', 1],
    ['-2', 1],
    ['1.5', 1],
    ['99', 3],
  ])('corrige una página no válida: %j → %i', (requested, expected) => {
    expect(paginate(items, requested, 12).page).toBe(expected)
  })

  it('con «todos» deja una sola página', () => {
    expect(paginate(items, 3, Infinity)).toEqual({ items, page: 1, pageCount: 1 })
  })

  it('tiene una página aunque no haya elementos', () => {
    expect(paginate([], 1, 12)).toEqual({ items: [], page: 1, pageCount: 1 })
  })
})
