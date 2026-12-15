import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub repository name for GitHub Pages:
// https://smozzle.github.io/pesona-website/
export default defineConfig({
  plugins: [react()],
  base: '/pesona-website/',
})
