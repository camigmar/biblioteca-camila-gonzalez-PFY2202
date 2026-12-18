import { renderHook, waitFor } from '@testing-library/react'
import { useLibro } from './useLibro.js'

describe('useLibro', () => {
  test('carga un libro', async () => {
    const { result } = renderHook(() => useLibro('1'))
    expect(result.current.cargando).toBe(true)

    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.error).toBeNull()
    expect(result.current.datos.titulo).toBe('Cien años de soledad')
  })

  test('devuelve error 404 si el libro no existe', async () => {
    const { result } = renderHook(() => useLibro('999'))

    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toBeNull()
    expect(result.current.error.estado).toBe(404)
    expect(result.current.error.message).toBe('El libro que buscas no existe.')
  })
})
