import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths, so the build works at any URL (GitHub Pages, Netlify, ...).
  base: './',
  plugins: [react(), tailwindcss()],
  build: { target: 'esnext' },
})
