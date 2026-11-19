import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // The arena (home page), the classic site and the "frontier" redesign.
      input: { main: 'index.html', classic: 'classic.html', frontier: 'frontier.html' },
    },
  },
})
