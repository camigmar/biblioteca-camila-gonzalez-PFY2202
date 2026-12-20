import { screen } from '@testing-library/react'
import { renderApp } from './test/renderApp.jsx'

// Título del Inicio
const tituloInicio = { level: 1, name: 'Encuentra tu próxima lectura' }

describe('Rutas de la app', () => {
  test('"/" muestra el Inicio con el menú y el footer', async () => {
    renderApp('/')
    expect(screen.getByRole('heading', tituloInicio)).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Lecturas para Todos')
    // Espera a que termine la carga para no dejar peticiones pendientes
    expect(await screen.findByRole('region', { name: 'Libro destacado' })).toBeInTheDocument()
  })

  test('una ruta que no existe muestra NotFound y el botón vuelve al inicio', async () => {
    const usuario = renderApp('/no-existe')
    expect(screen.getByRole('heading', { level: 1, name: 'Esta página no existe' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Volver al inicio' }))

    expect(screen.getByRole('heading', tituloInicio)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    await screen.findByRole('region', { name: 'Libro destacado' })
  })

  test('el logo lleva al inicio', async () => {
    const usuario = renderApp('/no-existe')

    await usuario.click(screen.getByRole('link', { name: 'Lecturas para Todos' }))

    expect(screen.getByRole('heading', tituloInicio)).toBeInTheDocument()
    await screen.findByRole('region', { name: 'Libro destacado' })
  })
})
