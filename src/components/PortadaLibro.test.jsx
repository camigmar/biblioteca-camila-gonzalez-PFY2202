import { render, screen } from '@testing-library/react'
import { colorNeutro, coloresPorGenero } from './coloresPortada.js'
import PortadaLibro from './PortadaLibro.jsx'

// Libro de ejemplo con el género indicado
function libro(genero) {
  return { id: '1', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero }
}

describe('PortadaLibro', () => {
  test('muestra el título y el autor', () => {
    render(<PortadaLibro libro={libro('Novela')} />)
    expect(
      screen.getByRole('img', { name: 'Portada de Cien años de soledad, de Gabriel García Márquez' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument()
  })

  test('el color depende del género', () => {
    const { rerender } = render(<PortadaLibro libro={libro('Novela')} />)
    expect(screen.getByRole('img')).toHaveStyle({ backgroundColor: '#1d3557' })

    rerender(<PortadaLibro libro={libro('Historia')} />)
    expect(screen.getByRole('img')).toHaveStyle({ backgroundColor: '#c8892b' })
    // En Historia el texto es oscuro
    expect(screen.getByText('Cien años de soledad')).toHaveStyle({ color: '#1f1a17' })

    rerender(<PortadaLibro libro={libro('Poesía')} />)
    expect(screen.getByRole('img')).toHaveStyle({ backgroundColor: '#2b2b2b' })
  })

  test('cada género tiene un color distinto', () => {
    const fondos = Object.values(coloresPorGenero).map((c) => c.fondo)
    expect(new Set(fondos).size).toBe(fondos.length)
  })

  test('un género desconocido usa el color neutro', () => {
    render(<PortadaLibro libro={libro('Cocina')} tamano="grande" />)
    expect(screen.getByRole('img')).toHaveStyle({ backgroundColor: colorNeutro.fondo })
  })
})
