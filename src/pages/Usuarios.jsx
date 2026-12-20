import { useQuery } from '@apollo/client'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'
import MensajeError from '../components/MensajeError.jsx'
import TarjetaUsuario from '../components/TarjetaUsuario.jsx'
import { GET_PRESTAMOS_USUARIOS } from '../graphql/queries.js'
import { mensajeErrorGraphql } from '../utils/errores.js'

// Página de usuarios con sus préstamos (GraphQL)
function Usuarios() {
  // notifyOnNetworkStatusChange hace que "loading" vuelva a true al reintentar
  const { data, loading, error, refetch } = useQuery(GET_PRESTAMOS_USUARIOS, {
    notifyOnNetworkStatusChange: true,
  })

  function reintentar() {
    // Si vuelve a fallar, el error ya se muestra; aquí se ignora
    refetch().catch(() => {})
  }

  return (
    <>
      <EncabezadoPagina
        antetitulo="Préstamos"
        titulo="Usuarios y libros prestados"
        descripcion="Revisa qué libros tiene cada usuario, cuándo los pidió y cuándo debe devolverlos."
      />

      <Contenedor className="pt-10 sm:pt-12">
        {loading ? (
          <Cargando mensaje="Cargando usuarios…" />
        ) : error ? (
          <MensajeError
            titulo="No pudimos cargar los usuarios"
            mensaje={mensajeErrorGraphql(error, 'los usuarios')}
            onReintentar={reintentar}
          />
        ) : (
          data && (
            // 1 columna en móvil y 2 en pantallas grandes
            <ul className="m-0 grid list-none gap-6 p-0 lg:grid-cols-2">
              {data.usuarios.map((usuario) => (
                <li key={usuario.id}>
                  <TarjetaUsuario usuario={usuario} />
                </li>
              ))}
            </ul>
          )
        )}
      </Contenedor>
    </>
  )
}

export default Usuarios
