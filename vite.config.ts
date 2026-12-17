import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Raiz absoluta: o fallback SPA (vercel.json) serve o app em rotas
  // desconhecidas de qualquer profundidade, e assets relativos
  // (./assets/...) quebrariam fora da raiz.
  base: '/',
})
