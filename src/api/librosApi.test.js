import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { obtenerLibro, obtenerLibros } from './librosApi.js'

describe('librosApi', () => {
  test('obtenerLibros trae la lista con sus copias', async () => {
    const libros = await obtenerLibros()
    expect(libros).toHaveLength(33)
    expect(libros[0]).toEqual(
      expect.objectContaining({
        titulo: 'Cien años de soledad',
        copiasTotales: 4,
        copiasPrestadas: 3,
        copiasDisponibles: 1,
      }),
    )
  })

  test('obtenerLibro trae un libro por su id', async () => {
    const libro = await obtenerLibro('19')
    expect(libro.titulo).toBe('1984')
    expect(libro.autor).toBe('George Orwell')
  })

  test('obtenerLibro avisa con estado 404 si el libro no existe', async () => {
    await expect(obtenerLibro('999')).rejects.toMatchObject({
      message: 'El libro que buscas no existe.',
      estado: 404,
    })
  })

  test('si el servidor falla, el error trae el código', async () => {
    server.use(
      http.get('*/api/libros', () => new HttpResponse(null, { status: 500 })),
      http.get('*/api/libros/:id', () => new HttpResponse(null, { status: 500 })),
    )
    await expect(obtenerLibros()).rejects.toMatchObject({
      message: 'No se pudieron cargar los libros (error 500).',
      estado: 500,
    })
    await expect(obtenerLibro('1')).rejects.toMatchObject({
      message: 'No se pudo cargar el libro (error 500).',
      estado: 500,
    })
  })

  test('si no hay conexión, muestra un mensaje claro', async () => {
    server.use(http.get('*/api/libros', () => HttpResponse.error()))
    await expect(obtenerLibros()).rejects.toThrow(
      'No pudimos conectarnos con el servidor. Revisa tu conexión.',
    )
  })
})
