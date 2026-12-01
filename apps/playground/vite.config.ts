import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// PLAYGROUND_BASE is set by the GitHub Pages workflow (site served from /rmikit/)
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
