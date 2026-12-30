import { describe, expect, it } from 'vitest'
import { positiveNumber } from './config'

describe('configuración', () => {
  it('acepta un número positivo', () => {
    expect(positiveNumber('5000', 1)).toBe(5000)
  })

  it.each([undefined, '', 'abc', '-1', '0'])('usa el valor por defecto con %j', (value) => {
    expect(positiveNumber(value, 3600000)).toBe(3600000)
  })
})
