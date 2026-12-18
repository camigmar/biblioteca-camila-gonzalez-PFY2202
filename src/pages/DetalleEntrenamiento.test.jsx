import { screen, within } from '@testing-library/react'
import { graphql, http, HttpResponse } from 'msw'
import { urlGraphql } from '../api/apolloClient.js'
import { server } from '../mocks/server.js'
import { renderApp } from '../test/renderApp.jsx'

// GraphQL en la misma dirección que usa la app
const api = graphql.link(urlGraphql)

// El entrenamiento 2 es "Fuerza tren superior": 45 minutos, 4 ejercicios y 320 calorías
describe('Datos del entrenamiento (REST)', () => {
  test('muestra la carga y después el título, la duración y la categoría', async () => {
    renderApp('/entrenamientos/2')
    const cargas = screen.getAllByRole('status')
    expect(cargas[0]).toHaveTextContent('Cargando entrenamiento…')
    expect(cargas[1]).toHaveTextContent('Cargando ejercicios…')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' }),
    ).toBeInTheDocument()
    expect(screen.getByText('45 minutos')).toBeInTheDocument()
    expect(screen.getByText('fuerza')).toBeInTheDocument()
    expect(screen.queryByText('Cargando entrenamiento…')).not.toBeInTheDocument()
  })

  test('si el entrenamiento no existe lo avisa y no muestra los ejercicios', async () => {
    const usuario = renderApp('/entrenamientos/99')

    expect(await screen.findByText('Entrenamiento no encontrado')).toBeInTheDocument()
    expect(screen.getByText('El entrenamiento que buscas no existe.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Ejercicios' })).not.toBeInTheDocument()

    // El enlace vuelve a la lista
    await usuario.click(screen.getByRole('link', { name: 'Ver todos los entrenamientos' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
  })

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    // Solo falla la primera petición
    server.use(
      http.get('*/api/entrenamientos/:id', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const usuario = renderApp('/entrenamientos/2')
    expect(await screen.findByText('No pudimos cargar el entrenamiento')).toBeInTheDocument()
    expect(screen.getByText('No se pudo cargar el entrenamiento (error 500).')).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('Ejercicios y calorías (GraphQL)', () => {
  test('muestra los ejercicios con sus repeticiones y las calorías', async () => {
    renderApp('/entrenamientos/2')

    expect(await screen.findByText('320 calorías quemadas')).toBeInTheDocument()
    // Solo la lista de la sección Ejercicios (el menú también tiene una)
    const seccion = screen.getByRole('heading', { name: 'Ejercicios' }).closest('section')
    const ejercicios = within(seccion).getAllByRole('listitem')
    expect(ejercicios).toHaveLength(4)
    expect(ejercicios[0]).toHaveTextContent('Flexiones de brazos')
    expect(ejercicios[0]).toHaveTextContent('15 repeticiones')
    expect(ejercicios[3]).toHaveTextContent('Fondos en banco')
    expect(ejercicios[3]).toHaveTextContent('10 repeticiones')
  })

  test('si GraphQL falla muestra un mensaje en español y permite reintentar', async () => {
    // Solo falla la primera consulta
    server.use(
      api.query(
        'GetDetalleEntrenamiento',
        () => HttpResponse.json({ errors: [{ message: 'Internal error' }] }),
        { once: true },
      ),
    )
    const usuario = renderApp('/entrenamientos/2')
    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar los ejercicios')
    expect(alerta).toHaveTextContent(
      'No pudimos cargar los ejercicios de este entrenamiento. Intenta de nuevo.',
    )
    // Nunca el texto de Apollo
    expect(alerta).not.toHaveTextContent('Internal error')

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(screen.getByText('Cargando ejercicios…')).toBeInTheDocument()
    expect(await screen.findByText('320 calorías quemadas')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('si no hay conexión con GraphQL muestra un mensaje claro', async () => {
    server.use(api.query('GetDetalleEntrenamiento', () => HttpResponse.error()))
    renderApp('/entrenamientos/2')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos conectarnos con el servidor. Revisa tu conexión.',
    )
    // Los datos REST se ven igual
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' }),
    ).toBeInTheDocument()
  })

  test('si GraphQL no encuentra el entrenamiento lo avisa sin reintentar', async () => {
    server.use(
      api.query('GetDetalleEntrenamiento', () =>
        HttpResponse.json({
          errors: [{ message: 'Entrenamiento no encontrado', extensions: { code: 'NOT_FOUND' } }],
        }),
      ),
    )
    renderApp('/entrenamientos/2')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No encontramos los ejercicios de este entrenamiento.',
    )
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
  })

  test('si el reintento de GraphQL vuelve a fallar, sigue mostrando el error', async () => {
    // Falla todas las veces
    server.use(
      api.query('GetDetalleEntrenamiento', () =>
        HttpResponse.json({ errors: [{ message: 'Internal error' }] }),
      ),
    )
    const usuario = renderApp('/entrenamientos/2')
    await screen.findByRole('alert')

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    // Vuelve a cargar y después aparece el mismo error, sin romper la página
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar los ejercicios de este entrenamiento. Intenta de nuevo.',
    )
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument()
  })

  test('usa "repetición" en singular cuando es 1', async () => {
    // El entrenamiento 1 tiene dos ejercicios de 1 repetición
    renderApp('/entrenamientos/1')

    expect(await screen.findAllByText('1 repetición')).toHaveLength(2)
    expect(screen.getByText('20 repeticiones')).toBeInTheDocument()
  })
})
