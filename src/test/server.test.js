import { describe, expect, it } from 'vitest'
import { config } from '../app/config'
import { productList } from './fixtures'

describe('API simulada', () => {
  it('responde al listado sin salir a internet', async () => {
    const response = await fetch(`${config.apiBaseUrl}/api/product`)

    await expect(response.json()).resolves.toEqual(productList)
  })
})
