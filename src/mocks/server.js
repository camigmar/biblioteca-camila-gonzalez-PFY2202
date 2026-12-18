import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'

// Servidor simulado para las pruebas, con los mismos handlers del navegador
export const server = setupServer(...handlers)
