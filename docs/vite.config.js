import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerenderMeta from './scripts/prerenderMeta.js'

export default defineConfig({
  base: "/",
  plugins: [react(), prerenderMeta()],
  build: {
    rollupOptions: {
      output: {
        // Keep third-party libraries in their own cached chunks so the app
        // bundle stays under Vite's 500 kB warning limit.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          markdown: ['react-markdown'],
        },
      },
    },
  },
})