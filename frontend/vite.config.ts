import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom', 'three'],
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@react-three') || id.includes('three-stdlib')) {
              return 'r3f-vendor'
            }
            if (
              id.includes('node_modules/three') ||
              id.includes('node_modules\\three')
            ) {
              return 'three-core'
            }
            if (id.includes('gsap') || id.includes('framer-motion')) {
              return 'motion-vendor'
            }
            if (id.includes('react-router')) {
              return 'router-vendor'
            }
          }
        },
      },
    },
  },
})
