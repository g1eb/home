import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on g1eb.com, g1eb.github.io and any /repo/ path.
export default defineConfig({
  base: './',
  plugins: [react()],
})
