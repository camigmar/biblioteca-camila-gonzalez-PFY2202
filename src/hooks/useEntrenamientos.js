import { obtenerEntrenamientos } from '../api/entrenamientosApi.js'
import { useConsultaRest } from './useConsultaRest.js'

// Trae la lista de entrenamientos (REST)
export function useEntrenamientos() {
  return useConsultaRest(obtenerEntrenamientos)
}
