// Configuración de la aplicación. Cada valor se puede cambiar con una variable de entorno (.env).
const ONE_HOUR_MS = 60 * 60 * 1000

export function positiveNumber(value, fallback) {
  const number = Number(value)
  return number > 0 ? number : fallback
}

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://itx-frontend-test.onrender.com',
  cacheTtlMs: positiveNumber(import.meta.env.VITE_CACHE_TTL_MS, ONE_HOUR_MS),
}
