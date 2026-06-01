import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Локально: http://localhost:5173/
// GitHub Pages: замените 'biterush' на имя репозитория
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' ? '/biterush/' : '/',
  optimizeDeps: {
    include: ['react-slick', 'slick-carousel', 'react-qr-code', 'leaflet', 'react-leaflet'],
  },
}))
