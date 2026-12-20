import { screen, within } from '@testing-library/react'
import { graphql, HttpResponse } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// GraphQL en la misma dirección que usa la app
const api = graphql.link(urlGraphql)

// Tarjeta del usuario con ese nombre
async function tarjetaDe(nombre) {
  const titulo = await screen.findByRole('heading', { level: 3, name: nombre })
  return within(titulo.closest('article'))
}

describe('Página Usuarios', () => {
  test('muestra la carga y luego las 8 tarjetas de usuarios', async () => {
    renderApp('/usuarios')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Usuarios y libros prestados' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios…')

    expect(await screen.findAllByRole('article')).toHaveLength(8)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  test('Valentina Muñoz tiene un préstamo activo y uno devuelto', async () => {
    renderApp('/usuarios')
    const tarjeta = await tarjetaDe('Valentina Muñoz')

    expect(tarjeta.getByText('valentina.munoz@correo.cl')).toBeInTheDocument()
    expect(tarjeta.getByText('1 préstamo activo · 2 en total')).toBeInTheDocument()

    const [activo, devuelto] = within(
      tarjeta.getByRole('list', { name: 'Préstamos de Valentina Muñoz' }),
    ).getAllByRole('listitem')

    // Primero el activo: La Comunidad del Anillo
    const a = within(activo)
    expect(
      a.getByRole('link', { name: 'El Señor de los Anillos: La Comunidad del Anillo' }),
    ).toBeInTheDocument()
    expect(a.getByText('J. R. R. Tolkien')).toBeInTheDocument()
    expect(a.getByText('ISBN 978-84-450-7179-3')).toBeInTheDocument()
    expect(a.getByText('Prestado el 12 de diciembre de 2026')).toBeInTheDocument()
    expect(a.getByText('Devolución: 26 de diciembre de 2026')).toBeInTheDocument()
    expect(a.getByText('Activo')).toBeInTheDocument()

    // Después el devuelto: Cien años de soledad
    const d = within(devuelto)
    expect(d.getByRole('link', { name: 'Cien años de soledad' })).toBeInTheDocument()
    expect(d.getByText('Gabriel García Márquez')).toBeInTheDocument()
    expect(d.getByText('ISBN 978-84-376-0494-7')).toBeInTheDocument()
    expect(d.getByText('Prestado el 2 de octubre de 2026')).toBeInTheDocument()
    expect(d.getByText('Devuelto el 15 de octubre de 2026')).toBeInTheDocument()
    expect(d.getByText('Devuelto')).toBeInTheDocument()
  })

  test('el título de un libro lleva a su detalle', async () => {
    const usuario = renderApp('/usuarios')
    const tarjeta = await tarjetaDe('Valentina Muñoz')
    const enlace = tarjeta.getByRole('link', { name: 'Cien años de soledad' })
    expect(enlace).toHaveAttribute('href', '/catalogo/1')

    await usuario.click(enlace)

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Cien años de soledad' }),
    ).toBeInTheDocument()
    await screen.findAllByText(/Devolución:/)
  })

  test('un usuario con todo devuelto muestra 0 préstamos activos', async () => {
    renderApp('/usuarios')
    // Javiera Fuentes devolvió sus 2 libros
    const tarjeta = await tarjetaDe('Javiera Fuentes')
    expect(tarjeta.getByText('0 préstamos activos · 2 en total')).toBeInTheDocument()
    expect(tarjeta.queryByText('Activo')).not.toBeInTheDocument()
    expect(tarjeta.getAllByText('Devuelto')).toHaveLength(2)
  })

  test('si GraphQL falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera consulta
    server.use(
      api.query(
        'GetPrestamosUsuarios',
        () => HttpResponse.json({ errors: [{ message: 'Error interno' }] }),
        { once: true },
      ),
    )
    const usuario = renderApp('/usuarios')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar los usuarios. Intenta de nuevo.',
    )

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios…')
    expect(await screen.findAllByRole('article')).toHaveLength(8)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('desde el menú se llega a Usuarios y el enlace queda marcado', async () => {
    const usuario = renderApp('/no-existe')

    await usuario.click(screen.getByRole('link', { name: 'Usuarios' }))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Usuarios y libros prestados' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('aria-current', 'page')
    expect(await screen.findAllByRole('article')).toHaveLength(8)
  })
})
