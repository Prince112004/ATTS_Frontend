// vite.config.js

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from "@vitejs/plugin-react"
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  // You do NOT put your theme config here.
  // The tailwindcss() plugin finds your tailwind.config.js automatically.
  plugins: [
    react(),
    svgr(),
    tailwindcss(), 
  ],
})