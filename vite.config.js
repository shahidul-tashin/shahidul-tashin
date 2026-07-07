import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: "base" must match your GitHub repository name for GitHub Pages
// to load assets correctly, e.g. if your repo is github.com/you/portfolio
// then base should be '/portfolio/'. If you deploy to a custom domain or
// to a "<username>.github.io" repo (user/organization site), set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
