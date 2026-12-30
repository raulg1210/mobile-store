import { config } from '../app/config'

export class ApiError extends Error {
  constructor(message, { status, cause } = {}) {
    super(message, { cause })
    this.name = 'ApiError'
    this.status = status
  }
}

// Único punto de la aplicación que habla con el API.
export async function apiRequest(path, options) {
  let response
  try {
    response = await fetch(`${config.apiBaseUrl}${path}`, options)
  } catch (cause) {
    throw new ApiError('No se ha podido conectar con el API', { cause })
  }

  if (!response.ok) {
    throw new ApiError(`El API respondió ${response.status}`, { status: response.status })
  }

  try {
    return await response.json()
  } catch (cause) {
    throw new ApiError('El API devolvió una respuesta no válida', { cause })
  }
}
