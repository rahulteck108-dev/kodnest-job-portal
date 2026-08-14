import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all local IPs to allow custom domain
    allowedHosts: ['kodnest-job-portal.localtest.me', 'kodnest-job-portal'],
    port: 3000,
    open: false, // Disabled auto-open since URL is custom
    watch: {
      usePolling: true
    }
  }
})
