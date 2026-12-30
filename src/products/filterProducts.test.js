import { describe, expect, it } from 'vitest'
import { filterProducts } from './filterProducts'

const products = [
  { id: '1', brand: 'Acer', model: 'Iconia Talk S' },
  { id: '2', brand: 'Acer', model: 'Liquid Z6' },
  { id: '3', brand: 'alcatel', model: 'Pixi Éclair' },
]

const ids = (query) => filterProducts(products, query).map(({ id }) => id)

describe('búsqueda por marca y modelo', () => {
  it.each(['', '   '])('sin texto (%j) devuelve todo', (query) => {
    expect(ids(query)).toEqual(['1', '2', '3'])
  })

  it.each([
    ['acer', ['1', '2']],
    ['talk', ['1']],
    ['acer iconia', ['1']],
    ['talk   acer', ['1']],
    ['ACER z6', ['2']],
    ['eclair', ['3']],
    ['ALCATEL', ['3']],
    ['ico', ['1']],
    ['acer pixi', []],
  ])('%j encuentra %j', (query, expected) => {
    expect(ids(query)).toEqual(expected)
  })
})
