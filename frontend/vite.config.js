import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Redirige /api/* a tu backend en localhost:8000
      // NO se hace rewrite porque el backend ya usa prefijo /api
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        // Sin rewrite: /api/users/login → http://localhost:8000/api/users/login
      }
    }
  }
})