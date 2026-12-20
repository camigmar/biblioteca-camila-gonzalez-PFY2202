import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import MenuSuperior from './MenuSuperior.jsx'

// Muestra el menú como si estuviera en la ruta indicada
function renderMenu(ruta) {
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <MenuSuperior />
    </MemoryRouter>,
  )
  return within(screen.getByRole('navigation', { name: 'Principal' }))
}

describe('MenuSuperior', () => {
  test('muestra el logo y los tres enlaces', () => {
    const menu = renderMenu('/')
    expect(menu.getByRole('link', { name: 'Lecturas para Todos' })).toHaveAttribute('href', '/')
    expect(menu.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/')
    expect(menu.getByRole('link', { name: 'Catálogo' })).toHaveAttribute('href', '/catalogo')
    expect(menu.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('href', '/usuarios')
  })

  test('en el inicio marca solo Inicio', () => {
    const menu = renderMenu('/')
    expect(menu.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    expect(menu.getByRole('link', { name: 'Catálogo' })).not.toHaveAttribute('aria-current')
    expect(menu.getByRole('link', { name: 'Usuarios' })).not.toHaveAttribute('aria-current')
  })

  test('en el detalle de un libro marca Catálogo', () => {
    const menu = renderMenu('/catalogo/3')
    expect(menu.getByRole('link', { name: 'Catálogo' })).toHaveAttribute('aria-current', 'page')
    expect(menu.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
  })

  test('en Usuarios marca Usuarios', () => {
    const menu = renderMenu('/usuarios')
    expect(menu.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('aria-current', 'page')
  })
})
