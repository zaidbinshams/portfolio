import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Older than Vite's default, or iPhones before iOS 16.4 miss the phone layout.
    target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    rollupOptions: { input: ['index.html', '404.html'] },
  },
})
