import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5175, host: true },
  build: {
    outDir: 'dist',
    // The landing page is one route; a single chunk beats a waterfall of
    // tiny ones on first paint. Only the heavy animation lib is split out.
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
})
