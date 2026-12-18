import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    // Dirección de la app con npm run dev
    baseUrl: 'http://localhost:5173/biblioteca-camila-gonzalez-PFY2202/',
    specPattern: 'cypress/e2e/**/*.cy.js',
    // No hay comandos propios, así que no se usa archivo de soporte
    supportFile: false,
    // Espera hasta 10 segundos, por si la primera carga es lenta
    defaultCommandTimeout: 10000,
    video: true,
  },
})
