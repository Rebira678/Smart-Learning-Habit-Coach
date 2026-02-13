import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Ensure `use-sync-external-store` is pre-bundled to avoid CJS/ESM interop runtime errors
    include: ['use-sync-external-store'],
    exclude: ['framer-motion', 'three', 'lucide-react', '@react-three/fiber', '@react-three/drei'],
  },
})
