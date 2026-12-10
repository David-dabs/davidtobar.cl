import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: { '/api': 'http://localhost:3001' },
  },
  build: {
    // three.js is lazy-loaded in its own chunk; it is large by nature.
    chunkSizeWarningLimit: 1000,
  },
})
