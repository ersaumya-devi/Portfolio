import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  extend: {
  animation: {
    "spin-slow": "spin 15s linear infinite",
  },
},
})

