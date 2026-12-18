import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { entrenamientos } from '../mocks/data.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

describe('Página Entrenamientos', () => {
  test('muestra la carga y después los 6 entrenamientos con su categoría', async () => {
    renderApp('/entrenamientos')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')

    const tarjetas = await screen.findAllByRole('article')
    expect(tarjetas).toHaveLength(6)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    // Cada tarjeta tiene su título, duración, categoría y enlace al detalle
    entrenamientos.forEach(({ id, titulo, duracion, categoria }, i) => {
      const tarjeta = within(tarjetas[i])
      expect(tarjeta.getByRole('heading', { name: titulo })).toBeInTheDocument()
      expect(tarjeta.getByText(`${duracion} minutos`)).toBeInTheDocument()
      expect(tarjeta.getByText(categoria)).toBeInTheDocument()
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
    const usuario = renderApp('/entrenamientos')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los entrenamientos (error 500).',
    )

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')
    expect(await screen.findAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('si no hay conexión muestra un mensaje claro', async () => {
    server.use(http.get('*/api/entrenamientos', () => HttpResponse.error()))
    renderApp('/entrenamientos')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos conectarnos con el servidor. Revisa tu conexión.',
    )
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})
