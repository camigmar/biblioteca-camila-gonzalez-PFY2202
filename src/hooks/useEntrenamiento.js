import { useCallback } from 'react'
import { obtenerEntrenamiento } from '../api/entrenamientosApi.js'
import { useConsultaRest } from './useConsultaRest.js'

// Trae un entrenamiento por su id (REST)
// Si el entrenamiento no existe, error.estado es 404
export function useEntrenamiento(id) {
  // useCallback crea una consulta nueva solo cuando cambia el id
  const consulta = useCallback((signal) => obtenerEntrenamiento(id, signal), [id])
  return useConsultaRest(consulta)
}
