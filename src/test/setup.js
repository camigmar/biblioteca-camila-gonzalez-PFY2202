import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'
import { server } from '../mocks/server.js'

// Los findBy esperan hasta 3 segundos, porque el mock demora 700 ms
configure({ asyncUtilTimeout: 3000 })

// Al enviar un formulario, React lo pasa a FormData, pero el de Node no lo acepta
// Como la app no usa esos datos, aquí se ignora el formulario
globalThis.FormData = class extends FormData {
  constructor() {
    super()
  }
}

// Más tiempo por prueba, por si el computador está lento
jest.setTimeout(15000)

// Inicia MSW antes de las pruebas; falla si una petición no tiene handler
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

// Deja los handlers originales después de cada prueba
afterEach(() => server.resetHandlers())

// Apaga MSW al terminar
afterAll(() => server.close())
