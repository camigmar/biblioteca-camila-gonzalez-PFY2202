import { formatearFecha } from './fechas.js'

describe('formatearFecha', () => {
  test('muestra el día, el mes en palabras y el año', () => {
    expect(formatearFecha('2026-12-26')).toBe('26 de diciembre de 2026')
    expect(formatearFecha('2026-10-15')).toBe('15 de octubre de 2026')
  })

  test('no se corre un día en los bordes del mes y del año', () => {
    expect(formatearFecha('2026-11-01')).toBe('1 de noviembre de 2026')
    expect(formatearFecha('2026-12-31')).toBe('31 de diciembre de 2026')
    expect(formatearFecha('2027-01-01')).toBe('1 de enero de 2027')
  })
})
