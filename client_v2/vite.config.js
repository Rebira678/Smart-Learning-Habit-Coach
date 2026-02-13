import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Fix for use-sync-external-store in Windows paths with special chars
      'use-sync-external-store/shim/with-selector': 'use-sync-external-store/shim/with-selector.js',
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
})
