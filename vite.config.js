import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // React + Bootstrap + Motion samen zijn iets groter dan de standaardgrens van 500 kB
    chunkSizeWarningLimit: 800,
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5 gebruikt nog oudere SASS-functies (@import, darken(), ...).
        // Deze regels zorgen dat je terminal niet volloopt met waarschuwingen.
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      },
    },
  },
})
