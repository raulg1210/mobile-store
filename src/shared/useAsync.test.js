import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useAsync } from './useAsync'

const deferred = () => {
  let resolve
  const promise = new Promise((done) => (resolve = done))
  return { load: () => promise, resolve }
}

describe('useAsync', () => {
  it('pasa de cargando a tener los datos', async () => {
    const load = () => Promise.resolve('dato')

    const { result } = renderHook(() => useAsync(load))

    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current).toEqual({ data: 'dato', loading: false }))
  })

  it('expone el error', async () => {
    const error = new Error('caído')
    const load = () => Promise.reject(error)

    const { result } = renderHook(() => useAsync(load))

    await waitFor(() => expect(result.current).toEqual({ error, loading: false }))
  })

  it('descarta la respuesta de una petición ya sustituida', async () => {
    const first = deferred()
    const second = deferred()
    const { result, rerender } = renderHook(({ load }) => useAsync(load), {
      initialProps: { load: first.load },
    })

    rerender({ load: second.load })
    await act(async () => second.resolve('nuevo'))
    await act(async () => first.resolve('viejo'))

    expect(result.current.data).toBe('nuevo')
  })
})
