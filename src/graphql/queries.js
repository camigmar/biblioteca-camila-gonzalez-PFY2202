import { gql } from '@apollo/client'

// Ejercicios y calorías de un entrenamiento
// El nombre "GetDetalleEntrenamiento" debe ser igual al del handler de MSW
export const GET_DETALLE_ENTRENAMIENTO = gql`
  query GetDetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(id: $id) {
      id
      caloriasQuemadas
      ejercicios {
        id
        nombre
        repeticiones
      }
    }
  }
`
