import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Served from the site root (https://rmikit.github.io/); PLAYGROUND_BASE can override it
export default defineConfig({
  base: process.env.PLAYGROUND_BASE ?? '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@rmikit/core': path.resolve(import.meta.dirname, '../../packages/core/src')
    }
  },
  server: {
    port: 9500
  }
})
