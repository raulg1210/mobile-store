// Configuración de la aplicación. Cada valor se puede cambiar con una variable de entorno (.env).
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://itx-frontend-test.onrender.com',
}
