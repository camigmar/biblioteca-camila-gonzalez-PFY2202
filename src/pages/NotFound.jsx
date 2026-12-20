import Boton from '../components/Boton.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'

// Página para las rutas que no existen
function NotFound() {
  return (
    <EncabezadoPagina
      antetitulo="Error 404"
      titulo="Esta página no existe"
      descripcion="Revisa la dirección o vuelve al inicio para buscar tu próxima lectura."
    >
      <Boton to="/" className="mt-8">
        Volver al inicio
      </Boton>
    </EncabezadoPagina>
  )
}

export default NotFound
