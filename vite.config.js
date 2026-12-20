import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import istanbul from 'vite-plugin-istanbul'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // plugin de tailwind para vite
    tailwindcss(),
    // Mide la cobertura de las pruebas E2E
    // Solo se activa con VITE_COVERAGE=true (npm run e2e:cobertura)
    istanbul({
      include: 'src/**',
      exclude: [
        'node_modules',
        'src/mocks/**',
        'src/test/**',
        'src/main.jsx',
        'src/**/*.test.{js,jsx}',
      ],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
  // No recarga la página cuando se escriben los reportes de cobertura
  server: {
    watch: { ignored: ['**/coverage/**', '**/coverage-e2e/**', '**/.nyc_output/**'] },
  },
  // El sitio se publica en GitHub Pages dentro de esta carpeta
  base: '/biblioteca-camila-gonzalez-PFY2202/',
})
