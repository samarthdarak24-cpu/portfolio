import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps the build deployable from any sub-path (GitHub Pages repos).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
