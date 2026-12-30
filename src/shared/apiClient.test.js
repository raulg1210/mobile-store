import { http, HttpResponse } from 'msw/http'
import { describe, expect, it } from 'vitest'
import { config } from '../app/config'
import { server } from '../test/server'
import { ApiError, apiRequest } from './apiClient'

const respond = (resolver) => server.use(http.get(`${config.apiBaseUrl}/x`, resolver))

describe('cliente del API', () => {
  it('devuelve el JSON de la respuesta', async () => {
    respond(() => HttpResponse.json({ ok: true }))

    await expect(apiRequest('/x')).resolves.toEqual({ ok: true })
  })

  it('convierte un error HTTP en ApiError con su código', async () => {
    respond(() => HttpResponse.json({}, { status: 500 }))

    await expect(apiRequest('/x')).rejects.toMatchObject({ name: 'ApiError', status: 500 })
  })

  it('convierte un fallo de red en ApiError', async () => {
    respond(() => HttpResponse.error())

    await expect(apiRequest('/x')).rejects.toBeInstanceOf(ApiError)
  })

  it('convierte una respuesta que no es JSON en ApiError', async () => {
    respond(() => HttpResponse.text('<html>'))

    await expect(apiRequest('/x')).rejects.toBeInstanceOf(ApiError)
  })
})
