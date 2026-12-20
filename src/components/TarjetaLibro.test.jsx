import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { conCopias, libros } from '../mocks/data.js'
import TarjetaLibro from './TarjetaLibro.jsx'

// Muestra la tarjeta del libro con ese id, con sus copias calculadas
function renderTarjeta(id) {
  const libro = conCopias(libros.find((l) => l.id === id))
  render(
    <MemoryRouter>
      <TarjetaLibro libro={libro} />
    </MemoryRouter>,
  )
}

// Sin contar el texto de la portada, que es decorativa
const sinPortada = { ignore: '[aria-hidden="true"] *' }

describe('TarjetaLibro', () => {
  test('muestra los datos y las copias de Cien años de soledad', () => {
    renderTarjeta('1')
    expect(screen.getByRole('article')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Cien años de soledad' })).toBeInTheDocument()
    expect(screen.getByText('Gabriel García Márquez', sinPortada)).toBeInTheDocument()
    expect(screen.getByText('ISBN 978-84-376-0494-7')).toBeInTheDocument()
    expect(screen.getByText('3 prestadas')).toBeInTheDocument()
    expect(screen.getByText('1 disponible')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Ver detalle de Cien años de soledad' }),
    ).toHaveAttribute('href', '/catalogo/1')
  })

  test('si no quedan copias dice "Sin copias disponibles"', () => {
    // El túnel tiene 1 copia y está prestada
    renderTarjeta('8')
    expect(screen.getByText('1 prestada')).toBeInTheDocument()
    expect(screen.getByText('Sin copias disponibles')).toBeInTheDocument()
    expect(screen.queryByText(/\d disponibles?$/)).not.toBeInTheDocument()
  })

  test('con varias copias libres usa el plural', () => {
    // Martín Rivas: 4 copias y ninguna prestada
    renderTarjeta('9')
    expect(screen.getByText('0 prestadas')).toBeInTheDocument()
    expect(screen.getByText('4 disponibles')).toBeInTheDocument()
  })
})
