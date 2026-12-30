// Configuración de la aplicación. Cada valor se puede cambiar con una variable de entorno (.env).
const ONE_HOUR_MS = 60 * 60 * 1000

export function positiveNumber(value, fallback) {
  const number = Number(value)
  return number > 0 ? number : fallback
}

// Cantidad por defecto y cantidades que puede elegir el usuario. Con una sola opción no hay selector.
export function pageSizes(value, list = '12,24,48') {
  const size = Math.floor(positiveNumber(value, 24))
  const allowed = list
    .split(',')
    .map(Number)
    .filter((option) => Number.isInteger(option) && option > 0)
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
