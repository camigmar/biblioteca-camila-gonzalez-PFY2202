import { useCallback } from 'react'
import { obtenerLibro } from '../api/librosApi.js'
import { useConsultaRest } from './useConsultaRest.js'

// Trae un libro por su id (REST)
// Si el libro no existe, error.estado es 404
export function useLibro(id) {
  // useCallback crea una consulta nueva solo cuando cambia el id
  const consulta = useCallback((signal) => obtenerLibro(id, signal), [id])
  return useConsultaRest(consulta)
}
