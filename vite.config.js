import inertia from '@inertiajs/vite'
import react from '@vitejs/plugin-react'
import laravel from 'laravel-vite-plugin'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.tsx'],
      // app.tsx appelle createInertiaApp() : le plugin Inertia en dérive aussi le bundle SSR.
      ssr: 'resources/js/app.tsx',
      refresh: true,
    }),
    react(),
    inertia(),
  ],
  server: {
    watch: {
      ignored: ['**/storage/framework/views/**'],
    },
  },
})
