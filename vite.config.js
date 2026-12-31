import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import path from "path";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),],
  // Allow sharing the dev/preview server through ngrok tunnels.
  // A leading dot allows every subdomain, so new random ngrok URLs work too.
  server: {
    allowedHosts: [".ngrok-free.dev", ".ngrok-free.app"],
  },
  preview: {
    allowedHosts: [".ngrok-free.dev", ".ngrok-free.app"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})