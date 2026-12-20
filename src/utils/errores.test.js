import { mensajeErrorGraphql } from './errores.js'

describe('mensajeErrorGraphql', () => {
  test('sin respuesta del servidor avisa que revise la conexión', () => {
    const error = { networkError: new TypeError('Failed to fetch') }
    expect(mensajeErrorGraphql(error, 'los usuarios')).toBe(
      'No pudimos conectarnos con el servidor. Revisa tu conexión.',
    )
  })

  test('si el servidor respondió con error dice qué no se pudo cargar', () => {
    // Error de GraphQL
    expect(mensajeErrorGraphql({ graphQLErrors: [{ message: 'x' }] }, 'los usuarios')).toBe(
      'No pudimos cargar los usuarios. Intenta de nuevo.',
    )
    // Error HTTP (sí hubo respuesta)
    expect(
      mensajeErrorGraphql({ networkError: { statusCode: 500 } }, 'los préstamos de este libro'),
    ).toBe('No pudimos cargar los préstamos de este libro. Intenta de nuevo.')
  })
})
