import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import TarjetaUsuario from './TarjetaUsuario.jsx'

// Arma un préstamo de prueba
function prestamo(id, devuelto, titulo) {
  return {
    id,
    devuelto,
    fechaPrestamo: '2026-11-02',
    fechaDevolucion: '2026-11-16',
    libro: { id: `l${id}`, titulo, autor: 'Autora de prueba', isbn: `978-0-${id}` },
  }
}

function renderTarjeta(prestamos) {
  const usuario = { id: '1', nombre: 'Ana Pérez', correo: 'ana.perez@correo.cl', prestamos }
  render(
    <MemoryRouter>
      <TarjetaUsuario usuario={usuario} />
    </MemoryRouter>,
  )
}

describe('TarjetaUsuario', () => {
  test('muestra el nombre, el correo y la inicial decorativa', () => {
    renderTarjeta([])
    expect(screen.getByRole('heading', { level: 3, name: 'Ana Pérez' })).toBeInTheDocument()
    expect(screen.getByText('ana.perez@correo.cl')).toBeInTheDocument()
    expect(screen.getByText('A')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('0 préstamos activos · 0 en total')).toBeInTheDocument()
    expect(screen.getByText('Todavía no tiene préstamos.')).toBeInTheDocument()
  })

  test('con todos devueltos dice "0 préstamos activos"', () => {
    renderTarjeta([prestamo('1', true, 'Libro uno'), prestamo('2', true, 'Libro dos')])
    expect(screen.getByText('0 préstamos activos · 2 en total')).toBeInTheDocument()
    expect(screen.getAllByText('Devuelto el 16 de noviembre de 2026')).toHaveLength(2)
    expect(screen.queryByText('Activo')).not.toBeInTheDocument()
  })

  test('usa el plural y pone primero los activos', () => {
    renderTarjeta([
      prestamo('1', true, 'Devuelto A'),
      prestamo('2', false, 'Activo B'),
      prestamo('3', true, 'Devuelto C'),
      prestamo('4', false, 'Activo D'),
    ])
    expect(screen.getByText('2 préstamos activos · 4 en total')).toBeInTheDocument()

    const items = within(screen.getByRole('list', { name: 'Préstamos de Ana Pérez' })).getAllByRole(
      'listitem',
    )
    // Activos primero, sin cambiar el orden dentro de cada grupo
    expect(items.map((li) => within(li).getByRole('link').textContent)).toEqual([
      'Activo B',
      'Activo D',
      'Devuelto A',
      'Devuelto C',
    ])
    expect(within(items[0]).getByText('Activo')).toBeInTheDocument()
    expect(within(items[0]).getByText('Devolución: 16 de noviembre de 2026')).toBeInTheDocument()
    expect(within(items[2]).getByText('Devuelto')).toBeInTheDocument()
  })

  test('usa el singular con un préstamo activo', () => {
    renderTarjeta([prestamo('1', false, 'Libro uno')])
    expect(screen.getByText('1 préstamo activo · 1 en total')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Libro uno' })).toHaveAttribute('href', '/catalogo/l1')
  })
})
