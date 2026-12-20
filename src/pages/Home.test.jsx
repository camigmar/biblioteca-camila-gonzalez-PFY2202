import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { conCopias, libros } from '../mocks/data.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// Lo que se espera según los datos del mock
// Destacado: el primero con más copias disponibles (Martín Rivas, 4 de 4)
const conDisponibles = libros.map(conCopias)
const maximo = Math.max(...conDisponibles.map((l) => l.copiasDisponibles))
const destacado = conDisponibles.find((l) => l.copiasDisponibles === maximo)
// Disponibles: los 6 primeros con copias, sin el destacado
const disponibles = conDisponibles
  .filter((l) => l.copiasDisponibles > 0 && l.id !== destacado.id)
  .slice(0, 6)

describe('Página Home', () => {
  test('muestra el encabezado y la carga mientras pide los libros', async () => {
    renderApp('/')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Encuentra tu próxima lectura' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Biblioteca comunitaria')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…')

    // Al terminar la carga el aviso desaparece
    await screen.findByRole('region', { name: 'Libro destacado' })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  test('muestra el libro con más copias disponibles como destacado', async () => {
    renderApp('/')
    const region = await screen.findByRole('region', { name: 'Libro destacado' })
    const tarjeta = within(region)
    // Sin contar el texto de la portada, que es decorativa
    const sinPortada = { ignore: '[aria-hidden="true"] *' }

    expect(destacado.titulo).toBe('Martín Rivas')
    expect(tarjeta.getByRole('heading', { name: 'Martín Rivas' })).toBeInTheDocument()
    expect(tarjeta.getByText('Alberto Blest Gana', sinPortada)).toBeInTheDocument()
    expect(tarjeta.getByText('Novela')).toBeInTheDocument()
    expect(tarjeta.getByText('Quedan 4 de 4 copias disponibles')).toBeInTheDocument()
    // La portada se muestra con el título adentro
    expect(region.querySelector('[aria-hidden="true"]')).toHaveTextContent('Martín Rivas')
    expect(tarjeta.getByRole('link', { name: 'Ver libro' })).toHaveAttribute('href', '/catalogo/9')
    expect(tarjeta.getByRole('link', { name: 'Ver catálogo' })).toHaveAttribute('href', '/catalogo')
  })

  test('muestra 6 portadas disponibles sin repetir el destacado', async () => {
    renderApp('/')
    const seccion = within(await screen.findByRole('region', { name: 'Disponibles ahora' }))
    const enlaces = seccion.getAllByRole('link')

    expect(enlaces).toHaveLength(6)
    expect(enlaces.map((e) => e.getAttribute('href'))).toEqual(
      disponibles.map((l) => `/catalogo/${l.id}`),
    )
    expect(enlaces.map((e) => e.getAttribute('href'))).not.toContain(`/catalogo/${destacado.id}`)
    // Cada enlace muestra el título y el autor
    expect(enlaces[0]).toHaveTextContent(disponibles[0].titulo)
    expect(enlaces[0]).toHaveTextContent(disponibles[0].autor)
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(http.get('*/api/libros', () => new HttpResponse(null, { status: 500 }), { once: true }))
    const usuario = renderApp('/')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los libros (error 500).',
    )
    expect(screen.queryByRole('region', { name: 'Libro destacado' })).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…')
    expect(await screen.findByRole('region', { name: 'Libro destacado' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
