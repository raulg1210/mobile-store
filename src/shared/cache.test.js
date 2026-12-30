import { describe, expect, it, vi } from 'vitest'
import { createCache } from './cache'

const TTL = 1000

function setup(options = {}) {
  let time = 0
  const cache = createCache({ ttlMs: TTL, now: () => time, ...options })
  return { cache, advance: (ms) => (time += ms) }
}

describe('caché', () => {
  it('pide el dato la primera vez y reutiliza la copia mientras no caduca', async () => {
    const { cache, advance } = setup()
    const load = vi.fn().mockResolvedValue('dato')

    await expect(cache.getOrLoad('k', load)).resolves.toBe('dato')
    advance(TTL - 1)
    await expect(cache.getOrLoad('k', load)).resolves.toBe('dato')

    expect(load).toHaveBeenCalledTimes(1)
  })

  it('vuelve a pedir el dato al caducar', async () => {
    const { cache, advance } = setup()
    const load = vi.fn().mockResolvedValueOnce('viejo').mockResolvedValueOnce('nuevo')

    await cache.getOrLoad('k', load)
    advance(TTL)

    await expect(cache.getOrLoad('k', load)).resolves.toBe('nuevo')
  })

  it('conserva la copia entre recargas de la página', async () => {
    const load = vi.fn().mockResolvedValue('dato')
    await setup().cache.getOrLoad('k', load)

    await setup().cache.getOrLoad('k', load)

    expect(load).toHaveBeenCalledTimes(1)
  })

  it('no sirve un dato caducado aunque falle la recarga', async () => {
    const { cache, advance } = setup()
    await cache.getOrLoad('k', async () => 'viejo')
    advance(TTL)

    await expect(cache.getOrLoad('k', () => Promise.reject(new Error('caído')))).rejects.toThrow(
      'caído',
    )
  })

  it('no guarda los errores', async () => {
    const { cache } = setup()
    await expect(cache.getOrLoad('k', () => Promise.reject(new Error()))).rejects.toThrow()

    await expect(cache.getOrLoad('k', async () => 'dato')).resolves.toBe('dato')
  })

  it('comparte una sola petición entre llamadas simultáneas', async () => {
    const { cache } = setup()
    const load = vi.fn().mockResolvedValue('dato')

    await Promise.all([cache.getOrLoad('k', load), cache.getOrLoad('k', load)])

    expect(load).toHaveBeenCalledTimes(1)
  })

  it.each(['no es json', 'null', '{"value":"sin fecha"}'])(
    'ignora una copia estropeada: %s',
    async (raw) => {
      localStorage.setItem('mobile-store:cache:k', raw)

      await expect(setup().cache.getOrLoad('k', async () => 'dato')).resolves.toBe('dato')
    },
  )

  it('funciona si el almacenamiento falla al leer y al escribir', async () => {
    const fail = () => {
      throw new Error('QuotaExceededError')
    }
    const { cache } = setup({ getStorage: () => ({ getItem: fail, setItem: fail }) })

    await expect(cache.getOrLoad('k', async () => 'dato')).resolves.toBe('dato')
  })

  it('funciona si el navegador bloquea el acceso al almacenamiento', async () => {
    const { cache } = setup({
      getStorage: () => {
        throw new Error('SecurityError')
      },
    })

    await expect(cache.getOrLoad('k', async () => 'dato')).resolves.toBe('dato')
  })
})
