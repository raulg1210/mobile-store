import { describe, expect, it } from 'vitest'
import { formatPrice } from './formatPrice'

// Intl separa el número y el símbolo con un espacio especial.
const plain = (value) => formatPrice(value).replace(/\s/g, ' ')

describe('formato del precio', () => {
  it('muestra euros sin decimales sobrantes', () => {
    expect(plain(170)).toBe('170 €')
  })

  it('avisa cuando no hay precio', () => {
    expect(plain(null)).toBe('Precio no disponible')
  })
})
