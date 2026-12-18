import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'
import MensajeError from '../components/MensajeError.jsx'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx'
import { useEntrenamientos } from '../hooks/useEntrenamientos.js'

// Lista de entrenamientos (REST)
function Entrenamientos() {
  const { datos: entrenamientos, cargando, error, reintentar } = useEntrenamientos()

  return (
    <>
      <EncabezadoPagina
        antetitulo="Elige tu rutina"
        titulo="Entrenamientos"
        descripcion="Revisa los entrenamientos y mira los ejercicios de cada uno."
      />

      <Contenedor className="pt-10">
        {cargando && <Cargando mensaje="Cargando entrenamientos…" />}

        {error && (
          <MensajeError
            titulo="No pudimos cargar los entrenamientos"
            mensaje={error.message}
            onReintentar={reintentar}
          />
        )}

        {entrenamientos && (
          // Grilla: 1 columna en móvil, 2 en tablet y 3 en escritorio
          <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {entrenamientos.map((entrenamiento) => (
              <li key={entrenamiento.id}>
                <TarjetaEntrenamiento entrenamiento={entrenamiento} />
              </li>
            ))}
          </ul>
        )}
      </Contenedor>
    </>
  )
}

export default Entrenamientos
