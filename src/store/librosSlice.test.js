import { http, HttpResponse } from 'msw'
import { libros } from '../mocks/data.js'
import { server } from '../mocks/server.js'
import { crearStore } from './index.js'
import {
  cargarLibros,
  seleccionarGenero,
  selectConteoPorGenero,
  selectDisponiblesAhora,
  selectGeneros,
  selectLibroDestacado,
  selectLibrosVisibles,
} from './librosSlice.js'

// Store con los libros ya cargados y el género indicado
function storeConLibros(generoActivo = 'Todos') {
  return crearStore({
    libros: { items: libros, estado: 'listo', error: null, generoActivo },
  })
}

// Cuenta cuántos libros de cada género hay en la lista
function contarPorGenero(lista) {
  const cuenta = {}
  for (const libro of lista) cuenta[libro.genero] = (cuenta[libro.genero] ?? 0) + 1
  return cuenta
}

describe('librosSlice', () => {
  test('empieza con el estado inicial', () => {
    const store = crearStore()
    expect(store.getState().libros).toEqual({
      items: [],
      estado: 'inactivo',
      error: null,
      generoActivo: 'Todos',
    })
  })

  test('seleccionarGenero cambia el género activo', () => {
    const store = crearStore()
    store.dispatch(seleccionarGenero('Poesía'))
    expect(store.getState().libros.generoActivo).toBe('Poesía')
  })
})

describe('cargarLibros', () => {
  test('pasa por cargando y termina en listo con los 33 libros', async () => {
    const store = crearStore()
    const promesa = store.dispatch(cargarLibros())
    expect(store.getState().libros.estado).toBe('cargando')

    await promesa
    const { estado, items, error } = store.getState().libros
    expect(estado).toBe('listo')
    expect(items).toHaveLength(33)
    expect(error).toBeNull()
  })

  test('si el servidor falla guarda el mensaje y luego se puede reintentar', async () => {
    // Solo falla la primera petición
    server.use(http.get('*/api/libros', () => new HttpResponse(null, { status: 500 }), { once: true }))
    const store = crearStore()

    await store.dispatch(cargarLibros())
    expect(store.getState().libros.estado).toBe('error')
    expect(store.getState().libros.error).toBe('No se pudieron cargar los libros (error 500).')

    // Con estado 'error' sí vuelve a pedir
    await store.dispatch(cargarLibros())
    expect(store.getState().libros.estado).toBe('listo')
    expect(store.getState().libros.error).toBeNull()
    expect(store.getState().libros.items).toHaveLength(33)
  })

  test('si ya está listo no vuelve a pedir', async () => {
    const store = storeConLibros()
    // Cuenta las peticiones que llegan a MSW
    const peticion = jest.fn()
    server.events.on('request:start', peticion)

    const accion = await store.dispatch(cargarLibros())
    server.events.removeListener('request:start', peticion)

    expect(peticion).not.toHaveBeenCalled()
    expect(accion.meta.condition).toBe(true)
    expect(store.getState().libros.estado).toBe('listo')
  })
})

describe('selectores', () => {
  test('selectConteoPorGenero cuenta todos los libros de cada género', () => {
    expect(selectConteoPorGenero(storeConLibros().getState())).toEqual({
      Novela: 12,
      Fantasía: 6,
      'Ciencia ficción': 6,
      Historia: 5,
      Poesía: 4,
    })
    // Sin libros el conteo queda vacío
    expect(selectConteoPorGenero(crearStore().getState())).toEqual({})
  })

  test('selectGeneros pone Todos primero y luego los 5 géneros', () => {
    const store = storeConLibros()
    expect(selectGeneros(store.getState())).toEqual([
      'Todos',
      'Novela',
      'Fantasía',
      'Ciencia ficción',
      'Historia',
      'Poesía',
    ])
  })

  test('con Todos muestra hasta 10 libros de cada género', () => {
    const visibles = selectLibrosVisibles(storeConLibros().getState())
    // Novela tiene 12 libros, pero solo se ven 10
    expect(contarPorGenero(visibles)).toEqual({
      Novela: 10,
      Fantasía: 6,
      'Ciencia ficción': 6,
      Historia: 5,
      Poesía: 4,
    })
    expect(visibles).toHaveLength(10 + 6 + 6 + 5 + 4)
  })

  test('con Novela muestra solo 10', () => {
    const visibles = selectLibrosVisibles(storeConLibros('Novela').getState())
    expect(visibles).toHaveLength(10)
    expect(visibles.every((l) => l.genero === 'Novela')).toBe(true)
  })

  test('con Poesía muestra sus 4 libros', () => {
    const visibles = selectLibrosVisibles(storeConLibros('Poesía').getState())
    expect(visibles).toHaveLength(4)
    expect(visibles.every((l) => l.genero === 'Poesía')).toBe(true)
  })
})

describe('selectores del Inicio', () => {
  // Libros con copias calculadas a mano para la prueba
  const items = [
    { id: 'a', genero: 'Novela', copiasDisponibles: 1 },
    { id: 'b', genero: 'Novela', copiasDisponibles: 3 },
    { id: 'c', genero: 'Poesía', copiasDisponibles: 3 },
    { id: 'd', genero: 'Poesía', copiasDisponibles: 0 },
    { id: 'e', genero: 'Historia', copiasDisponibles: 2 },
  ]
  const estado = { libros: { items, estado: 'listo', error: null, generoActivo: 'Todos' } }

  test('selectLibroDestacado elige el de más copias disponibles (el primero si empatan)', () => {
    expect(selectLibroDestacado(estado).id).toBe('b')
  })

  test('selectDisponiblesAhora deja fuera al destacado y a los sin copias', () => {
    expect(selectDisponiblesAhora(estado).map((l) => l.id)).toEqual(['a', 'c', 'e'])
  })

  test('sin libros no hay destacado', () => {
    const vacio = { libros: { ...estado.libros, items: [] } }
    expect(selectLibroDestacado(vacio)).toBeNull()
    expect(selectDisponiblesAhora(vacio)).toEqual([])
  })
})
