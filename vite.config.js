import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    coverage: {
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/test/**', 'src/main.jsx'],
      // Mínimos solo para lo crítico.
      thresholds: {
        'src/cart/cartStore.js': { lines: 90, branches: 90, functions: 90 },
        'src/products/filterProducts.js': { lines: 90, branches: 90, functions: 90 },
        'src/products/pagination.js': { lines: 90, branches: 90, functions: 90 },
        'src/shared/cache.js': { lines: 90, branches: 90, functions: 90 },
        'src/products/normalizeProduct.js': { lines: 90, branches: 90, functions: 90 },
      },
    },
  },
})
