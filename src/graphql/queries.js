import { gql } from '@apollo/client'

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
