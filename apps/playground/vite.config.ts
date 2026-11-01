import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@react-material/core': path.resolve(import.meta.dirname, '../../packages/core/src')
    }
  },
  server: {
    port: 9500
  }
})
