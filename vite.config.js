import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite builds the site; the Vue plugin lets it read .vue files.
export default defineConfig({
  plugins: [vue()],
})
