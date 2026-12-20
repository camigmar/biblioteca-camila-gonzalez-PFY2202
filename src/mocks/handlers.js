import { http, graphql, HttpResponse, delay } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import { libros, usuarios, prestamos, conCopias } from './data.js'

// GraphQL solo en la misma dirección que usa Apollo
const api = graphql.link(urlGraphql)

// Libro con los campos que pide GraphQL
function libroGraphql(libroId) {
  const { id, titulo, autor, isbn } = libros.find((l) => l.id === libroId)
  return { __typename: 'Libro', id, titulo, autor, isbn }
}

// Respuestas del backend simulado de la biblioteca (REST y GraphQL)
// Todas esperan 700 ms para que se note el estado de carga
export const handlers = [
  // REST: lista de libros con sus copias
  http.get('*/api/libros', async () => {
    await delay(700)
    return HttpResponse.json(libros.map(conCopias))
  }),

  // REST: un libro, o 404 si no existe
  http.get('*/api/libros/:id', async ({ params }) => {
    await delay(700)
    const libro = libros.find((l) => l.id === params.id)
    if (!libro) {
      return HttpResponse.json({ mensaje: 'Libro no encontrado' }, { status: 404 })
    }
    return HttpResponse.json(conCopias(libro))
  }),

  // REST: lista de usuarios
  http.get('*/api/usuarios', async () => {
    await delay(700)
    return HttpResponse.json(usuarios)
  }),

  // GraphQL: todos los usuarios con sus préstamos
  api.query('GetPrestamosUsuarios', async () => {
    await delay(700)
    // __typename lo pide Apollo para guardar cada objeto en su caché
    return HttpResponse.json({
      data: {
        usuarios: usuarios.map((u) => ({
          __typename: 'Usuario',
          ...u,
          prestamos: prestamos
            .filter((p) => p.usuarioId === u.id)
            .map((p) => ({
              __typename: 'Prestamo',
              id: p.id,
              fechaPrestamo: p.fechaPrestamo,
              fechaDevolucion: p.fechaDevolucion,
              devuelto: p.devuelto,
              libro: libroGraphql(p.libroId),
            })),
        })),
      },
    })
  }),

  // GraphQL: quiénes tienen prestado un libro ahora
  api.query('GetPrestatariosLibro', async ({ variables }) => {
    await delay(700)
    const { id } = variables
    if (!libros.some((l) => l.id === id)) {
      // El código NOT_FOUND le dice a la app que no existe
      return HttpResponse.json({
        errors: [{ message: 'Libro no encontrado', extensions: { code: 'NOT_FOUND' } }],
      })
    }
    return HttpResponse.json({
      data: {
        prestatariosLibro: prestamos
          .filter((p) => p.libroId === id && !p.devuelto)
          .map((p) => {
            const usuario = usuarios.find((u) => u.id === p.usuarioId)
            return {
              __typename: 'Prestamo',
              id: p.id,
              fechaPrestamo: p.fechaPrestamo,
              fechaDevolucion: p.fechaDevolucion,
              usuario: { __typename: 'Usuario', id: usuario.id, nombre: usuario.nombre },
            }
          }),
      },
    })
  }),
]
