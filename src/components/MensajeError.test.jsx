import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MensajeError from './MensajeError.jsx'

describe('MensajeError', () => {
  test('sin datos muestra el título por defecto y ningún botón', () => {
    render(<MensajeError />)
    const alerta = screen.getByRole('alert')
    expect(alerta).toHaveTextContent('Algo salió mal')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('con onReintentar muestra el botón y lo llama al hacer clic', async () => {
    const usuario = userEvent.setup()
    const onReintentar = jest.fn()
    render(<MensajeError titulo="Error" mensaje="Falló" onReintentar={onReintentar} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Falló')
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(onReintentar).toHaveBeenCalledTimes(1)
  })

  test('muestra los botones extra que recibe en children, sin Reintentar', () => {
    render(
      <MensajeError titulo="Error">
        <button type="button">Volver</button>
      </MensajeError>,
    )
    expect(screen.getByRole('button', { name: 'Volver' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
  })
})
