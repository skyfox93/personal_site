import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the root of skylarsalerno.com (see public/CNAME)
export default defineConfig({
  base: '/',
  plugins: [react()],
  // Listen on all interfaces so the dev/preview server can be opened from
  // other devices on the local network (e.g. a phone at http://<lan-ip>:5173)
  server: { host: true },
  preview: { host: true },
})
