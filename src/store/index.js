import { configureStore } from '@reduxjs/toolkit'
import librosReducer from './librosSlice.js'

// Crea un store nuevo; las pruebas lo usan para empezar siempre de cero
export function crearStore(estadoInicial) {
  return configureStore({
    reducer: { libros: librosReducer },
    preloadedState: estadoInicial,
  })
}

// Store de la app
export const store = crearStore()
