import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { entrenamientos } from '../mocks/data.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// Los 3 primeros entrenamientos son los destacados
const destacados = entrenamientos.slice(0, 3)

describe('Página Home', () => {
  test('muestra la carga y después los 3 entrenamientos destacados', async () => {
    renderApp('/')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')

    const tarjetas = await screen.findAllByRole('article')
    expect(tarjetas).toHaveLength(3)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    // Cada tarjeta lleva a su detalle
    destacados.forEach(({ id, titulo }, i) => {
      const tarjeta = within(tarjetas[i])
      expect(tarjeta.getByRole('heading', { name: titulo })).toBeInTheDocument()
      expect(tarjeta.getByRole('link', { name: `Ver detalle de ${titulo}` })).toHaveAttribute(
        'href',
        `/entrenamientos/${id}`,
      )
    })
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(
      http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const usuario = renderApp('/')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los entrenamientos (error 500).',
    )
    expect(
      screen.queryByRole('link', { name: 'Ver todos los entrenamientos' }),
    ).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')
    expect(await screen.findAllByRole('article')).toHaveLength(3)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('el enlace "Ver todos los entrenamientos" lleva a la lista', async () => {
    const usuario = renderApp('/')

    await usuario.click(await screen.findByRole('link', { name: 'Ver todos los entrenamientos' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(6)
  })
})
