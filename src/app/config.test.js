import { describe, expect, it } from 'vitest'
import { pageSizes, positiveNumber } from './config'

describe('configuración', () => {
  it('acepta un número positivo', () => {
    expect(positiveNumber('5000', 1)).toBe(5000)
  })

  it.each([undefined, '', 'abc', '-1', '0'])('usa el valor por defecto con %j', (value) => {
    expect(positiveNumber(value, 3600000)).toBe(3600000)
  })

  it('usa 12, 24 y 48 productos por página, con 24 por defecto', () => {
    expect(pageSizes()).toEqual({ size: 24, options: [12, 24, 48] })
  })

  it('admite las cantidades que indique el desarrollador', () => {
    expect(pageSizes('8', '32, 8, 16')).toEqual({ size: 8, options: [8, 16, 32] })
  })

  it('incluye la cantidad por defecto entre las opciones', () => {
    expect(pageSizes('10', '20,abc,-1,2.5')).toEqual({ size: 10, options: [10, 20] })
  })
})
