import { crearError, pedir } from './peticiones.js'

// Peticiones REST de libros; MSW responde en estas direcciones
const urlLibros = `${import.meta.env.BASE_URL}api/libros`

// Lista de todos los libros
export async function obtenerLibros(signal) {
  const res = await pedir(urlLibros, signal)
  if (!res.ok) {
    throw crearError(`No se pudieron cargar los libros (error ${res.status}).`, res.status)
  }
  return res.json()
}

// Un libro por su id
export async function obtenerLibro(id, signal) {
  const res = await pedir(`${urlLibros}/${encodeURIComponent(id)}`, signal)
  if (res.status === 404) {
    throw crearError('El libro que buscas no existe.', 404)
  }
  if (!res.ok) {
    throw crearError(`No se pudo cargar el libro (error ${res.status}).`, res.status)
  }
  return res.json()
}
