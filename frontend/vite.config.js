import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
  // https://vitejs.fr/config/server-options.html#server-hmr
  server: {
    host: "0.0.0.0",
    port: 5173
  }
})
