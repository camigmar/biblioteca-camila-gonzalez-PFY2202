import { http, graphql, HttpResponse, delay } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import { entrenamientos, detallesPorEntrenamiento } from './data.js'
import { handlersBiblioteca } from './handlersBiblioteca.js'

// GraphQL solo en la misma dirección que usa Apollo
const api = graphql.link(urlGraphql)

// Respuestas del backend simulado (REST y GraphQL)
// Todas esperan 700 ms para que se note el estado de carga
export const handlers = [
  // REST: lista de entrenamientos
  http.get('*/api/entrenamientos', async () => {
    await delay(700)
    return HttpResponse.json(entrenamientos)
  }),

  // REST: un entrenamiento, o 404 si no existe
  http.get('*/api/entrenamientos/:id', async ({ params }) => {
    await delay(700)
    const entrenamiento = entrenamientos.find((e) => e.id === params.id)
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(entrenamiento)
  }),

  // GraphQL: ejercicios y calorías de un entrenamiento
  api.query('GetDetalleEntrenamiento', async ({ variables }) => {
    await delay(700)
    const { id } = variables
    const detalle = detallesPorEntrenamiento[id]
    if (!detalle) {
      // El código NOT_FOUND le dice a la app que no existe
      return HttpResponse.json({
        errors: [{ message: 'Entrenamiento no encontrado', extensions: { code: 'NOT_FOUND' } }],
      })
    }
    // __typename lo pide Apollo para guardar cada objeto en su caché
    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          __typename: 'DetalleEntrenamiento',
          id,
          caloriasQuemadas: detalle.caloriasQuemadas,
          ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
        },
      },
    })
  }),

  // Handlers de la biblioteca (libros, usuarios y préstamos)
  ...handlersBiblioteca,
]
