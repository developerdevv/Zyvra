import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration — tells Vite to use the React plugin
// so JSX files work properly in the browser
export default defineConfig({
  plugins: [react()],
})
