import { screen, within } from '@testing-library/react'
import { graphql, http, HttpResponse } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// GraphQL en la misma dirección que usa la app
const api = graphql.link(urlGraphql)

// Sin contar el texto de la portada, que es decorativa
const sinPortada = { ignore: '[aria-hidden="true"] *' }

// Número que acompaña a un bloque de copias ("Totales", "Prestadas"...)
function numeroDe(texto) {
  const seccion = within(screen.getByRole('region', { name: 'Copias' }))
  return seccion.getByText(texto).nextSibling
}

describe('Detalle del libro', () => {
  test('muestra los datos, las copias y quién tiene La Comunidad del Anillo', async () => {
    renderApp('/catalogo/13')
    // Las dos partes cargan a la vez, cada una con su aviso
    const cargas = screen.getAllByRole('status')
    expect(cargas[0]).toHaveTextContent('Cargando libro…')
    expect(cargas[1]).toHaveTextContent('Cargando préstamos…')

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'El Señor de los Anillos: La Comunidad del Anillo',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('J. R. R. Tolkien', sinPortada)).toBeInTheDocument()
    expect(screen.getByText('Fantasía')).toBeInTheDocument()
    expect(screen.getByText('ISBN 978-84-450-7179-3')).toBeInTheDocument()

    // 3 copias: 2 prestadas y 1 disponible
    expect(numeroDe('Totales')).toHaveTextContent('3')
    expect(numeroDe('Prestadas')).toHaveTextContent('2')
    expect(numeroDe('Disponibles')).toHaveTextContent('1')

    // Préstamos activos (GraphQL) con las fechas en palabras
    const seccion = screen.getByRole('region', { name: 'Quién tiene las copias' })
    const tarjetas = await within(seccion).findAllByRole('listitem')
    expect(tarjetas).toHaveLength(2)
    expect(tarjetas[0]).toHaveTextContent('Valentina Muñoz')
    expect(tarjetas[0]).toHaveTextContent('Prestado el 12 de diciembre de 2026')
    expect(tarjetas[0]).toHaveTextContent('Devolución: 26 de diciembre de 2026')
    expect(tarjetas[1]).toHaveTextContent('Diego Morales')
    expect(tarjetas[1]).toHaveTextContent('Prestado el 14 de diciembre de 2026')
    expect(tarjetas[1]).toHaveTextContent('Devolución: 28 de diciembre de 2026')
  })

  test('si no hay préstamos activos dice que todas las copias están disponibles', async () => {
    renderApp('/catalogo/9')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Martín Rivas' }),
    ).toBeInTheDocument()
    expect(await screen.findByText('Todas las copias están disponibles.')).toBeInTheDocument()
    expect(numeroDe('Disponibles')).toHaveTextContent('4')
  })

  test('si el libro no existe lo avisa y ofrece volver al catálogo', async () => {
    renderApp('/catalogo/999')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('Libro no encontrado')
    expect(alerta).toHaveTextContent('El libro que buscas no existe.')
    expect(within(alerta).getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute(
      'href',
      '/catalogo',
    )
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    // Sin libro no se muestran las copias ni los préstamos
    expect(screen.queryByRole('heading', { name: 'Copias' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Quién tiene las copias' })).not.toBeInTheDocument()
  })

  test('si REST falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(
      http.get('*/api/libros/:id', () => new HttpResponse(null, { status: 500 }), { once: true }),
    )
    const usuario = renderApp('/catalogo/13')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo cargar el libro (error 500).',
    )

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    // Los préstamos pueden estar cargando también, por eso se busca por el texto
    expect(screen.getByText('Cargando libro…')).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'El Señor de los Anillos: La Comunidad del Anillo',
      }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('si GraphQL falla, el resto de la página se ve y se puede reintentar', async () => {
    // Solo falla la primera consulta
    server.use(
      api.query(
        'GetPrestatariosLibro',
        () => HttpResponse.json({ errors: [{ message: 'Error interno' }] }),
        { once: true },
      ),
    )
    const usuario = renderApp('/catalogo/13')

    const seccion = within(screen.getByRole('region', { name: 'Quién tiene las copias' }))
    expect(await seccion.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar los préstamos de este libro. Intenta de nuevo.',
    )
    // Los datos REST se siguen viendo
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'El Señor de los Anillos: La Comunidad del Anillo',
      }),
    ).toBeInTheDocument()
    expect(numeroDe('Totales')).toHaveTextContent('3')

    await usuario.click(seccion.getByRole('button', { name: 'Reintentar' }))

    expect(seccion.getByRole('status')).toHaveTextContent('Cargando préstamos…')
    expect(await seccion.findByText('Valentina Muñoz')).toBeInTheDocument()
    expect(seccion.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('el enlace "Volver al catálogo" lleva al catálogo', async () => {
    const usuario = renderApp('/catalogo/13')
    await screen.findByRole('heading', { level: 1 })

    await usuario.click(screen.getByRole('link', { name: 'Volver al catálogo' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Todos los libros' })).toBeInTheDocument()
    expect(await screen.findByRole('group', { name: 'Filtrar por género' })).toBeInTheDocument()
  })

  test('desde el catálogo se llega al detalle de Cien años de soledad', async () => {
    const usuario = renderApp('/catalogo')

    await usuario.click(
      await screen.findByRole('link', { name: 'Ver detalle de Cien años de soledad' }),
    )

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Cien años de soledad' }),
    ).toBeInTheDocument()
    // El menú sigue marcando Catálogo
    expect(screen.getByRole('link', { name: 'Catálogo' })).toHaveAttribute('aria-current', 'page')
    await screen.findAllByText(/Devolución:/)
  })
})
