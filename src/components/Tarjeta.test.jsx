import { render, screen } from '@testing-library/react'
import Tarjeta from './Tarjeta.jsx'

describe('Tarjeta', () => {
  test('sin "como" es un div', () => {
    render(<Tarjeta>Contenido</Tarjeta>)
    expect(screen.getByText('Contenido').tagName).toBe('DIV')
  })

  test('con "como" usa esa etiqueta y pasa las demás props', () => {
    render(
      <Tarjeta como="section" aria-label="Mi tarjeta" className="p-6">
        Contenido
      </Tarjeta>,
    )
    const tarjeta = screen.getByRole('region', { name: 'Mi tarjeta' })
    expect(tarjeta.tagName).toBe('SECTION')
    expect(tarjeta).toHaveClass('p-6')
  })
})
