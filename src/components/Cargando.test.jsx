import { render, screen } from '@testing-library/react'
import Cargando from './Cargando.jsx'

describe('Cargando', () => {
  test('sin mensaje muestra "Cargando…"', () => {
    render(<Cargando />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…')
  })

  test('muestra el mensaje que recibe', () => {
    render(<Cargando mensaje="Cargando ejercicios…" />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando ejercicios…')
  })
})
