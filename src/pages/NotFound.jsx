import Boton from '../components/Boton.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'

// Página para las rutas que no existen
function NotFound() {
  return (
    <EncabezadoPagina
      antetitulo="Error 404"
      titulo="Página no encontrada"
      descripcion="Esta página no existe. Revisa la dirección o vuelve a los entrenamientos."
    >
      <Boton to="/entrenamientos" className="mt-8">
        Ver entrenamientos
      </Boton>
    </EncabezadoPagina>
  )
}

export default NotFound
