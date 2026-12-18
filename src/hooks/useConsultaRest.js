import { useEffect, useState } from 'react'

// Hook genérico para pedir datos por REST
// "consulta" recibe la señal para cancelar y devuelve una promesa con los datos
// Si cambia "consulta" (por ejemplo, otro id), se vuelve a pedir
// Devuelve los datos, si está cargando, el error y una función para reintentar
export function useConsultaRest(consulta) {
  // Al cambiar este número el efecto vuelve a pedir los datos
  const [intento, setIntento] = useState(0)
  // Guarda la respuesta junto con la consulta y el intento que la pidieron
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    // Permite cancelar la petición si cambia la consulta o se sale de la página
    const controlador = new AbortController()

    consulta(controlador.signal)
      .then((datos) => setResultado({ consulta, intento, datos, error: null }))
      .catch((error) => {
        // Cancelar no es un error real, se ignora
        if (error.name === 'AbortError') return
        setResultado({ consulta, intento, datos: null, error })
      })

    return () => controlador.abort()
  }, [consulta, intento])

  // Si la respuesta es de otra consulta u otro intento, todavía está cargando
  // (así no se ve un momento lo anterior)
  const vigente = resultado?.consulta === consulta && resultado.intento === intento

  return {
    datos: vigente ? resultado.datos : null,
    cargando: !vigente,
    error: vigente ? resultado.error : null,
    reintentar: () => setIntento((n) => n + 1),
  }
}
