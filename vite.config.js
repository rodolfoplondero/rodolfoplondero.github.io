import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import articles from './scripts/vite-articles.js'

export default defineConfig({
  plugins: [react(), articles()],
})
