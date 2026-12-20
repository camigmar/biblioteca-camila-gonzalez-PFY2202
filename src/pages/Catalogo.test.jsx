import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// Grupo de un género (sección con su título)
const grupo = (genero) => screen.getByRole('region', { name: genero })

// Chip del filtro
const chip = (genero) =>
  within(screen.getByRole('group', { name: 'Filtrar por género' })).getByRole('button', {
    name: genero,
  })

describe('Página Catálogo', () => {
  test('muestra la carga y luego los chips de Todos y los 5 géneros', async () => {
    renderApp('/catalogo')
    expect(screen.getByRole('heading', { level: 1, name: 'Todos los libros' })).toBeInTheDocument()
    expect(screen.getByText(/hasta 10 libros por género/)).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…')

    const filtro = await screen.findByRole('group', { name: 'Filtrar por género' })
    expect(within(filtro).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Todos',
      'Novela',
      'Fantasía',
      'Ciencia ficción',
      'Historia',
      'Poesía',
    ])
    expect(chip('Todos')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  test('con Todos muestra hasta 10 libros por género', async () => {
    renderApp('/catalogo')
    await screen.findByRole('group', { name: 'Filtrar por género' })

    // Novela tiene 12, pero solo se ven 10
    expect(within(grupo('Novela')).getAllByRole('article')).toHaveLength(10)
    expect(within(grupo('Novela')).getByText('Mostrando 10 de 12 libros')).toBeInTheDocument()
    expect(within(grupo('Poesía')).getAllByRole('article')).toHaveLength(4)
    expect(within(grupo('Poesía')).getByText('Mostrando 4 de 4 libros')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(10 + 6 + 6 + 5 + 4)
  })

  test('el chip Fantasía deja solo los libros de Fantasía', async () => {
    const usuario = renderApp('/catalogo')
    await screen.findByRole('group', { name: 'Filtrar por género' })

    await usuario.click(chip('Fantasía'))

    expect(chip('Fantasía')).toHaveAttribute('aria-pressed', 'true')
    expect(chip('Todos')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getAllByRole('region')).toHaveLength(1)
    expect(within(grupo('Fantasía')).getAllByRole('article')).toHaveLength(6)
    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('region', { name: 'Novela' })).not.toBeInTheDocument()
  })

  test('las tarjetas muestran las copias y enlazan al detalle', async () => {
    renderApp('/catalogo')
    await screen.findByRole('group', { name: 'Filtrar por género' })

    const enlace = screen.getByRole('link', { name: 'Ver detalle de Cien años de soledad' })
    expect(enlace).toHaveAttribute('href', '/catalogo/1')
    const tarjeta = within(enlace.closest('article'))
    expect(tarjeta.getByText('3 prestadas')).toBeInTheDocument()
    expect(tarjeta.getByText('1 disponible')).toBeInTheDocument()
    expect(tarjeta.getByText('ISBN 978-84-376-0494-7')).toBeInTheDocument()

    // El túnel no tiene copias libres
    const tunel = screen.getByRole('link', { name: 'Ver detalle de El túnel' }).closest('article')
    expect(within(tunel).getByText('Sin copias disponibles')).toBeInTheDocument()
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(http.get('*/api/libros', () => new HttpResponse(null, { status: 500 }), { once: true }))
    const usuario = renderApp('/catalogo')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los libros (error 500).',
    )
    expect(screen.queryByRole('group', { name: 'Filtrar por género' })).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…')
    expect(await screen.findByRole('group', { name: 'Filtrar por género' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('el género elegido se mantiene al ir a otra página y volver', async () => {
    const usuario = renderApp('/catalogo')
    await screen.findByRole('group', { name: 'Filtrar por género' })
    await usuario.click(chip('Poesía'))

    // Va al Inicio y vuelve al Catálogo con el menú (mismo store)
    await usuario.click(screen.getByRole('link', { name: 'Inicio' }))
    expect(await screen.findByRole('region', { name: 'Libro destacado' })).toBeInTheDocument()
    await usuario.click(screen.getByRole('link', { name: 'Catálogo' }))

    // Los libros ya estaban en el store: no hay carga y sigue el filtro Poesía
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(chip('Poesía')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByRole('article')).toHaveLength(4)
  })
})
