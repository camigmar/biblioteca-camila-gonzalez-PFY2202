import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { obtenerLibros } from '../api/librosApi.js'

// Regla del caso: se muestran como máximo 10 libros por género
export const MAXIMO_POR_GENERO = 10

const estadoInicial = {
  items: [],
  // 'inactivo' | 'cargando' | 'listo' | 'error'
  estado: 'inactivo',
  error: null,
  generoActivo: 'Todos',
}

// Pide los libros al backend simulado
export const cargarLibros = createAsyncThunk(
  'libros/cargarLibros',
  (_, { signal }) => obtenerLibros(signal),
  {
    // No vuelve a pedir si ya los tiene o si ya los está pidiendo
    // Con 'inactivo' o 'error' sí pide (así se puede reintentar)
    condition: (_, { getState }) => {
      const { estado } = getState().libros
      return estado !== 'listo' && estado !== 'cargando'
    },
  },
)

const librosSlice = createSlice({
  name: 'libros',
  initialState: estadoInicial,
  reducers: {
    // Cambia el género del filtro
    seleccionarGenero(state, action) {
      state.generoActivo = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarLibros.pending, (state) => {
        state.estado = 'cargando'
        state.error = null
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        state.estado = 'listo'
        state.items = action.payload
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        state.estado = 'error'
        // Se guarda solo el mensaje del error
        state.error = action.error.message
      })
  },
})

export const { seleccionarGenero } = librosSlice.actions
export default librosSlice.reducer

// Selectores simples
export const selectLibros = (state) => state.libros.items
export const selectEstadoLibros = (state) => state.libros.estado
export const selectErrorLibros = (state) => state.libros.error
export const selectGeneroActivo = (state) => state.libros.generoActivo

// Géneros sin repetir, en el orden de los datos, con 'Todos' al principio
export const selectGeneros = createSelector([selectLibros], (libros) => [
  'Todos',
  ...new Set(libros.map((l) => l.genero)),
])

// Libros que se muestran: hasta 10 por género
// Con 'Todos' son hasta 10 de cada género; si no, hasta 10 del género activo
export const selectLibrosVisibles = createSelector(
  [selectLibros, selectGeneroActivo],
  (libros, generoActivo) => {
    const cantidadPorGenero = {}
    return libros.filter((libro) => {
      if (generoActivo !== 'Todos' && libro.genero !== generoActivo) return false
      cantidadPorGenero[libro.genero] = (cantidadPorGenero[libro.genero] ?? 0) + 1
      return cantidadPorGenero[libro.genero] <= MAXIMO_POR_GENERO
    })
  },
)

// Total de libros de cada género (sin el máximo de 10), por ejemplo { Novela: 12 }
export const selectConteoPorGenero = createSelector([selectLibros], (libros) => {
  const conteo = {}
  for (const libro of libros) conteo[libro.genero] = (conteo[libro.genero] ?? 0) + 1
  return conteo
})

// Libro destacado del Inicio: el que tiene más copias disponibles
// Si hay empate se queda el primero
export const selectLibroDestacado = createSelector([selectLibros], (libros) =>
  libros.reduce(
    (mejor, libro) =>
      !mejor || libro.copiasDisponibles > mejor.copiasDisponibles ? libro : mejor,
    null,
  ),
)

// Hasta 6 libros con copias disponibles, sin repetir el destacado
export const selectDisponiblesAhora = createSelector(
  [selectLibros, selectLibroDestacado],
  (libros, destacado) =>
    libros.filter((l) => l.copiasDisponibles > 0 && l.id !== destacado?.id).slice(0, 6),
)
