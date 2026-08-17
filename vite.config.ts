import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || (process.env.GITHUB_ACTIONS ? '/ja/' : '/'),
  server: {
    port: 5173,
    host: true,
    allowedHosts: ['.monkeycode-ai.live'],
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: ['.monkeycode-ai.live'],
  },
})

