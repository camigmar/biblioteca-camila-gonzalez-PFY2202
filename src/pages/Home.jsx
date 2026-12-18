import Antetitulo from '../components/Antetitulo.jsx'
import Boton from '../components/Boton.jsx'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import MensajeError from '../components/MensajeError.jsx'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx'
import { useEntrenamientos } from '../hooks/useEntrenamientos.js'

// Página de inicio: título arriba y los primeros 3 entrenamientos (REST)
function Home() {
  const { datos: entrenamientos, cargando, error, reintentar } = useEntrenamientos()

  return (
    <>
      <section
        aria-labelledby="titulo-inicio"
        className="rounded-b-[var(--radio-grande)] bg-[var(--superficie)] pb-10 sm:pb-12"
      >
        <Contenedor className="flex flex-col gap-6 pt-4 md:flex-row md:items-end md:justify-between md:pt-8">
          <div>
            <Antetitulo>Es hora de moverse</Antetitulo>
            <h1 id="titulo-inicio" className="mt-3 text-[2.4rem] sm:text-[3.2rem]">
              Entrena <span className="text-[var(--acento)]">a tu ritmo</span>
            </h1>
            <p className="mt-3 max-w-lg text-[var(--texto-suave)] sm:text-lg">
              Elige un entrenamiento de cardio, fuerza o flexibilidad y revisa sus ejercicios.
            </p>
          </div>
          <Boton to="/entrenamientos" className="self-start md:self-auto">
            Ver entrenamientos
          </Boton>
        </Contenedor>
      </section>

      <Contenedor className="pt-10 sm:pt-12">
        <section aria-labelledby="titulo-destacados">
          <h2 id="titulo-destacados" className="text-[1.8rem] sm:text-[2.2rem]">
            Entrenamientos destacados
          </h2>

          {cargando && <Cargando mensaje="Cargando entrenamientos…" />}

          {error && (
            <MensajeError
              titulo="No pudimos cargar los entrenamientos"
              mensaje={error.message}
              onReintentar={reintentar}
            />
          )}

          {entrenamientos && (
            <>
              {/* Grilla: 1 columna en móvil y 3 en escritorio */}
              <ul className="m-0 mt-6 grid list-none gap-6 p-0 md:grid-cols-3">
                {entrenamientos.slice(0, 3).map((entrenamiento) => (
                  <li key={entrenamiento.id}>
                    <TarjetaEntrenamiento entrenamiento={entrenamiento} />
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-center">
                <Boton to="/entrenamientos" variante="contorno">
                  Ver todos los entrenamientos
                </Boton>
              </div>
            </>
          )}
        </section>
      </Contenedor>
    </>
  )
}

export default Home
