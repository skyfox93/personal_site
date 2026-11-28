import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the root of skylarsalerno.com (see public/CNAME)
export default defineConfig({
  base: '/',
  plugins: [react()],
})
