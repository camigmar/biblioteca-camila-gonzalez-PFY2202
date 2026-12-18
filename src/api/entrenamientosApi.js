import { crearError, pedir } from './peticiones.js'

// Peticiones REST de entrenamientos; MSW responde en estas direcciones
const urlEntrenamientos = `${import.meta.env.BASE_URL}api/entrenamientos`

// Lista de todos los entrenamientos
export async function obtenerEntrenamientos(signal) {
  const res = await pedir(urlEntrenamientos, signal)
  if (!res.ok) {
    throw crearError(
      `No se pudieron cargar los entrenamientos (error ${res.status}).`,
      res.status,
    )
  }
  return res.json()
}

// Un entrenamiento por su id
export async function obtenerEntrenamiento(id, signal) {
  const res = await pedir(`${urlEntrenamientos}/${encodeURIComponent(id)}`, signal)
  if (res.status === 404) {
    throw crearError('El entrenamiento que buscas no existe.', 404)
  }
  if (!res.ok) {
    throw crearError(`No se pudo cargar el entrenamiento (error ${res.status}).`, res.status)
  }
  return res.json()
}
