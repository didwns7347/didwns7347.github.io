import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// username.github.io 루트 사이트 → base는 '/'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
