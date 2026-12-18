// Funciones que comparten las peticiones REST

// Hace la petición y traduce los problemas de red a un mensaje claro
// "signal" permite cancelar la petición (por ejemplo si se sale de la página)
export async function pedir(url, signal) {
  try {
    return await fetch(url, { signal })
  } catch (error) {
    // La cancelación se deja pasar tal cual para que el hook la ignore
    if (error.name === 'AbortError') throw error
    throw new Error('No pudimos conectarnos con el servidor. Revisa tu conexión.', {
      cause: error,
    })
  }
}

// Crea un error con el código HTTP en "estado" (por ejemplo 404)
export function crearError(mensaje, estado) {
  const error = new Error(mensaje)
  error.estado = estado
  return error
}
