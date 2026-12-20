import codeCoverageTask from '@cypress/code-coverage/task'
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    // Dirección de la app con npm run dev
    baseUrl: 'http://localhost:5173/biblioteca-camila-gonzalez-PFY2202/',
    specPattern: 'cypress/e2e/**/*.cy.js',
    // Carga el soporte de cobertura (cypress/support/e2e.js)
    supportFile: 'cypress/support/e2e.js',
    // Espera hasta 10 segundos, por si la primera carga es lenta
    defaultCommandTimeout: 10000,
    video: true,
    // Guarda la cobertura que junta cada prueba
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config)
      return config
    },
  },
})
