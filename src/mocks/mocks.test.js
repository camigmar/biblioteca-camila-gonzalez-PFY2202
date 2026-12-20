import { urlGraphql } from '../api/apolloClient.js'

// Dirección base de la API REST, la misma que usa la app
const urlApi = `${import.meta.env.BASE_URL}api`

// Envía una consulta GraphQL por POST y devuelve el JSON
async function consultar(query, variables) {
  const res = await fetch(urlGraphql, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  return res.json()
}

describe('REST de la biblioteca', () => {
  test('GET /api/libros trae los libros con sus copias', async () => {
    const res = await fetch(`${urlApi}/libros`)
    expect(res.status).toBe(200)
    const libros = await res.json()

    expect(libros).toHaveLength(33)
    // Novela tiene más de 10 libros para probar el máximo
    expect(libros.filter((l) => l.genero === 'Novela').length).toBeGreaterThan(10)
    // Disponibles = totales - prestadas, y nunca negativas
    for (const libro of libros) {
      expect(libro.copiasDisponibles).toBe(libro.copiasTotales - libro.copiasPrestadas)
      expect(libro.copiasDisponibles).toBeGreaterThanOrEqual(0)
    }
    // Algún libro tiene varias copias prestadas a la vez
    expect(libros.some((l) => l.copiasPrestadas > 1)).toBe(true)
  })

  test('GET /api/libros/:id trae un libro', async () => {
    const res = await fetch(`${urlApi}/libros/1`)
    expect(res.status).toBe(200)
    const libro = await res.json()

    expect(libro.titulo).toBe('Cien años de soledad')
    expect(libro.copiasTotales).toBe(4)
    expect(libro.copiasPrestadas).toBe(3)
    expect(libro.copiasDisponibles).toBe(1)
  })

  test('GET /api/libros/:id responde 404 si el libro no existe', async () => {
    const res = await fetch(`${urlApi}/libros/999`)
    expect(res.status).toBe(404)
    expect(await res.json()).toEqual({ mensaje: 'Libro no encontrado' })
  })

  test('GET /api/usuarios trae los usuarios', async () => {
    const res = await fetch(`${urlApi}/usuarios`)
    expect(res.status).toBe(200)
    const usuarios = await res.json()

    expect(usuarios).toHaveLength(8)
    expect(usuarios[0]).toEqual(
      expect.objectContaining({ id: expect.any(String), nombre: expect.any(String), correo: expect.any(String) }),
    )
  })
})

describe('GraphQL de la biblioteca', () => {
  test('GetPrestamosUsuarios trae los usuarios con sus préstamos y libros', async () => {
    const { data } = await consultar(`
      query GetPrestamosUsuarios {
        usuarios { id nombre prestamos { id fechaPrestamo fechaDevolucion devuelto libro { id titulo autor isbn } } }
      }
    `)

    expect(data.usuarios).toHaveLength(8)
    const prestamos = data.usuarios.flatMap((u) => u.prestamos)
    expect(prestamos).toHaveLength(16)
    // Hay préstamos activos y devueltos
    expect(prestamos.some((p) => p.devuelto)).toBe(true)
    expect(prestamos.some((p) => !p.devuelto)).toBe(true)
    expect(prestamos[0].__typename).toBe('Prestamo')
    expect(prestamos[0].libro).toEqual(
      expect.objectContaining({ __typename: 'Libro', titulo: expect.any(String), isbn: expect.any(String) }),
    )
  })

  test('GetPrestatariosLibro trae solo los préstamos activos del libro', async () => {
    const { data } = await consultar(
      `query GetPrestatariosLibro($id: ID!) {
        prestatariosLibro(id: $id) { id fechaPrestamo fechaDevolucion usuario { id nombre } }
      }`,
      { id: '1' },
    )

    // Cien años de soledad tiene 3 copias prestadas ahora
    expect(data.prestatariosLibro).toHaveLength(3)
    expect(data.prestatariosLibro.map((p) => p.usuario.nombre)).toEqual([
      'Benjamín Rojas',
      'Catalina Soto',
      'Matías Contreras',
    ])
  })

  test('GetPrestatariosLibro responde NOT_FOUND si el libro no existe', async () => {
    const respuesta = await consultar(
      `query GetPrestatariosLibro($id: ID!) {
        prestatariosLibro(id: $id) { id usuario { id nombre } }
      }`,
      { id: '999' },
    )

    expect(respuesta.data).toBeUndefined()
    expect(respuesta.errors[0].message).toBe('Libro no encontrado')
    expect(respuesta.errors[0].extensions.code).toBe('NOT_FOUND')
  })
})
