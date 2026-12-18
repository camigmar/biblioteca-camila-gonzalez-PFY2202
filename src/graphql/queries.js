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

// Todos los usuarios con sus préstamos y el libro de cada uno
// El nombre "GetPrestamosUsuarios" debe ser igual al del handler de MSW
export const GET_PRESTAMOS_USUARIOS = gql`
  query GetPrestamosUsuarios {
    usuarios {
      id
      nombre
      correo
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        devuelto
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`

// Préstamos activos de un libro, con el usuario que lo tiene
// El nombre "GetPrestatariosLibro" debe ser igual al del handler de MSW
export const GET_PRESTATARIOS_LIBRO = gql`
  query GetPrestatariosLibro($id: ID!) {
    prestatariosLibro(id: $id) {
      id
      fechaPrestamo
      fechaDevolucion
      usuario {
        id
        nombre
      }
    }
  }
`
