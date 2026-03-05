import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Toutes les requêtes qui commencent par /api
      // sont redirigées vers ton backend Node.js
      "/api": "http://localhost:3000"  // ← vérifie que c'est bien le port de ton backend
    }
  }
})