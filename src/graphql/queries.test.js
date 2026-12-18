import { apolloClient } from '../api/apolloClient.js'
import { GET_PRESTAMOS_USUARIOS, GET_PRESTATARIOS_LIBRO } from './queries.js'

// Sin caché para que cada prueba pida al backend simulado
describe('Queries de préstamos', () => {
  test('GetPrestamosUsuarios trae los usuarios con sus préstamos', async () => {
    const { data } = await apolloClient.query({
      query: GET_PRESTAMOS_USUARIOS,
      fetchPolicy: 'no-cache',
    })

    expect(data.usuarios).toHaveLength(8)
    expect(data.usuarios.flatMap((u) => u.prestamos)).toHaveLength(16)
    // Valentina Muñoz tiene un préstamo devuelto y uno activo
    const valentina = data.usuarios[0]
    expect(valentina.nombre).toBe('Valentina Muñoz')
    expect(valentina.prestamos.map((p) => p.devuelto)).toEqual([true, false])
    expect(valentina.prestamos[0].libro).toEqual(
      expect.objectContaining({ titulo: 'Cien años de soledad', isbn: '978-84-376-0494-7' }),
    )
  })

  test('GetPrestatariosLibro trae los préstamos activos de un libro', async () => {
    const { data } = await apolloClient.query({
      query: GET_PRESTATARIOS_LIBRO,
      variables: { id: '13' },
      fetchPolicy: 'no-cache',
    })

    // La Comunidad del Anillo tiene 2 copias prestadas ahora
    expect(data.prestatariosLibro.map((p) => p.usuario.nombre)).toEqual([
      'Valentina Muñoz',
      'Diego Morales',
    ])
    expect(data.prestatariosLibro[0].fechaDevolucion).toBe('2026-12-26')
  })

  test('GetPrestatariosLibro responde NOT_FOUND si el libro no existe', async () => {
    const error = await apolloClient
      .query({ query: GET_PRESTATARIOS_LIBRO, variables: { id: '999' }, fetchPolicy: 'no-cache' })
      .catch((e) => e)

    expect(error.graphQLErrors[0].message).toBe('Libro no encontrado')
    expect(error.graphQLErrors[0].extensions.code).toBe('NOT_FOUND')
  })
})
