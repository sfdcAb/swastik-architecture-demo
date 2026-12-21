import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the production build can be served from a GitHub Pages subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  },
})
