import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  // Sanity's CORS allow-list only includes localhost:5173, so don't silently
  // fall back to another port (that makes the tracks fail to load).
  server: { port: 5173, strictPort: true },
  plugins: [
    react(),
    tailwindcss(),

  ]
})
