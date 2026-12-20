import { render, screen } from '@testing-library/react'
import Logo from './Logo.jsx'

describe('Logo', () => {
  test('muestra el nombre del sitio', () => {
    const { container } = render(<Logo />)
    expect(screen.getByText('Lecturas')).toBeInTheDocument()
    expect(screen.getByText('para Todos')).toBeInTheDocument()
    expect(container).toHaveTextContent('Lecturas para Todos')
    // El ícono es decorativo
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
