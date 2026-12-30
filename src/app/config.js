// Configuración de la aplicación. Cada valor se puede cambiar con una variable de entorno (.env).
const ONE_HOUR_MS = 60 * 60 * 1000

export function positiveNumber(value, fallback) {
  const number = Number(value)
  return number > 0 ? number : fallback
}

// «all» significa todos los productos en una sola página.
export const ALL = 'all'

export function toPageSize(value) {
  if (value?.trim() === ALL) return Infinity
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : null
}

// Cantidad por defecto y cantidades que puede elegir el usuario. Con una sola opción no hay selector.
export function pageSizes(value, list = '12,24,48,all') {
  const size = toPageSize(value) ?? Infinity
  const allowed = list.split(',').map(toPageSize).filter(Boolean)
  const options = [...new Set([size, ...allowed])].sort((a, b) => a - b)
  return { size, options }
}

const { size: pageSize, options: pageSizeOptions } = pageSizes(
  import.meta.env.VITE_PAGE_SIZE,
  import.meta.env.VITE_PAGE_SIZE_OPTIONS,
)

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://itx-frontend-test.onrender.com',
  cacheTtlMs: positiveNumber(import.meta.env.VITE_CACHE_TTL_MS, ONE_HOUR_MS),
  pageSize,
  pageSizeOptions,
}
