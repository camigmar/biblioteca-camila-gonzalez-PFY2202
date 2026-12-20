import { screen } from '@testing-library/react'
import { renderApp } from './test/renderApp.jsx'

describe('Rutas de la app', () => {
  test('el inicio muestra el título y lleva a los entrenamientos', async () => {
    const usuario = renderApp('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Entrena a tu ritmo' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
  })

  test('el menú lleva a Entrenamientos y de vuelta al Inicio', async () => {
    const usuario = renderApp('/')
    const enlace = screen.getByRole('link', { name: 'Entrenamientos' })

    await usuario.click(enlace)

    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
    expect(enlace).toHaveAttribute('aria-current', 'page')

    await usuario.click(screen.getByRole('link', { name: 'Inicio' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrena a tu ritmo' })).toBeInTheDocument()
  })

  test('el nombre del sitio lleva al inicio', async () => {
    const usuario = renderApp('/entrenamientos')

    await usuario.click(screen.getByRole('link', { name: 'Lecturas para Todos' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrena a tu ritmo' })).toBeInTheDocument()
  })

  test('una ruta que no existe muestra NotFound y lleva a los entrenamientos', async () => {
    const usuario = renderApp('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()

    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()
  })
})
