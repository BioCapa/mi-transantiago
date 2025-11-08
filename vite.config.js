// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // --- AÑADIR ESTA SECCIÓN ---
  server: {
    proxy: {
      // Si el 'fetch' pide '/api/...', lo redirigimos
      '/api': {
        target: 'https://api.xor.cl', // El servidor de la API
        changeOrigin: true, // Necesario para 'engañar' a la API
        rewrite: (path) => path.replace(/^\/api/, ''), // Quita '/api' de la URL
      },
    },
  },
  // --- FIN DE LA SECCIÓN ---
})