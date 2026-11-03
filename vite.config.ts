import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // The current site and the "frontier" redesign, side by side.
      input: { main: 'index.html', frontier: 'frontier.html' },
    },
  },
})
