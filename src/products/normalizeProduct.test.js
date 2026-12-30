import { describe, expect, it } from 'vitest'
import { productDetail, productList } from '../test/fixtures'
import { toProductDetail, toProductSummary } from './normalizeProduct'

describe('limpieza de datos de producto', () => {
  it('convierte el precio en número', () => {
    expect(toProductSummary(productList[0]).price).toBe(170)
  })

  it('marca como desconocido un precio vacío, en lugar de cero', () => {
    expect(toProductSummary(productList[1]).price).toBeNull()
  })

  it('toma la resolución en píxeles y las pulgadas de los campos cruzados del API', () => {
    const detail = toProductDetail(productDetail)

    expect(detail.screenResolution).toContain('720 x 1280 pixels')
    expect(detail.screenSize).toContain('7.0 inches')
  })

  it('corrige los nombres mal escritos', () => {
    const detail = toProductDetail(productDetail)

    expect(detail.dimensions).toBe(productDetail.dimentions)
    expect(detail.secondaryCamera).toBe('2 MP, 720p')
  })

  it.each([
    ['Android 6.0', 'Android 6.0'],
    [['Android 6.0', 'planned upgrade'], 'Android 6.0, planned upgrade'],
    ['', ''],
    [[], ''],
    [undefined, ''],
  ])('unifica texto y listas: %j', (value, expected) => {
    expect(toProductDetail({ ...productDetail, os: value }).os).toBe(expected)
  })

  it('conserva los códigos de color y almacenamiento', () => {
    expect(toProductDetail(productDetail).options).toEqual(productDetail.options)
  })

  it('tolera un producto sin opciones', () => {
    expect(toProductDetail({ ...productDetail, options: undefined }).options).toEqual({
      colors: [],
      storages: [],
    })
  })
})
