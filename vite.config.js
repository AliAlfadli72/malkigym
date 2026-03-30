import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Split chunks for better caching on slow connections
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React — cached separately
          'react-core': ['react', 'react-dom', 'react-router-dom'],
          // Animation library — large, separate chunk
          'framer': ['framer-motion'],
          // Icons — load once, kept in cache
          'icons': ['@iconify/react', 'lucide-react'],
        },
      },
    },
    // Smaller chunk warning threshold
    chunkSizeWarningLimit: 600,
    // Source maps off in production = smaller files
    sourcemap: false,
    // Minify CSS
    cssMinify: true,
    // Aggressive tree-shaking
    minify: 'esbuild',
  },
  // Optimise dev server
  server: {
    hmr: { overlay: true },
  },
})
