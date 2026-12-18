import { useParams } from 'react-router'
import { useQuery } from '@apollo/client'
import Boton from '../components/Boton.jsx'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import Etiqueta from '../components/Etiqueta.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { GET_DETALLE_ENTRENAMIENTO } from '../graphql/queries.js'
import { useEntrenamiento } from '../hooks/useEntrenamiento.js'

// Pasa el error de Apollo a un mensaje en español (nunca el texto de Apollo)
function mensajeErrorEjercicios(error) {
  // Sin statusCode es que no hubo respuesta del servidor
  if (error.networkError && !error.networkError.statusCode) {
    return 'No pudimos conectarnos con el servidor. Revisa tu conexión.'
  }
  if (error.graphQLErrors?.some((e) => e.extensions?.code === 'NOT_FOUND')) {
    return 'No encontramos los ejercicios de este entrenamiento.'
  }
  return 'No pudimos cargar los ejercicios de este entrenamiento. Intenta de nuevo.'
}

// Detalle de un entrenamiento: datos por REST y ejercicios por GraphQL
function DetalleEntrenamiento() {
  const { id } = useParams()

  // REST: título, duración y categoría
  const { datos: entrenamiento, cargando, error, reintentar } = useEntrenamiento(id)

  // GraphQL: ejercicios y calorías. notifyOnNetworkStatusChange hace que
  // "loading" vuelva a true al reintentar, así se ve el aviso de carga
  const {
    data,
    loading: cargandoEjercicios,
    error: errorEjercicios,
    refetch,
  } = useQuery(GET_DETALLE_ENTRENAMIENTO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  })

  // Si el entrenamiento no existe no tiene sentido mostrar los ejercicios
  const noExiste = error?.estado === 404
  const ejerciciosNoExisten = errorEjercicios?.graphQLErrors?.some(
    (e) => e.extensions?.code === 'NOT_FOUND',
  )
  const detalle = data?.detalleEntrenamiento

  function reintentarEjercicios() {
    // refetch falla si vuelve a haber error; ese error ya se muestra, así que aquí se ignora
    refetch().catch(() => {})
  }

  return (
    <>
      {/* Encabezado gris oscuro con los datos del entrenamiento (REST) */}
      <div className="rounded-b-[var(--radio-grande)] bg-[var(--superficie)] pt-4 pb-12 sm:pb-16">
        <Contenedor>
          <Boton to="/entrenamientos" variante="contorno" tamano="chico">
            <span aria-hidden="true">←</span> Volver a entrenamientos
          </Boton>

          {cargando && <Cargando mensaje="Cargando entrenamiento…" />}

          {error && (
            <MensajeError
              titulo={noExiste ? 'Entrenamiento no encontrado' : 'No pudimos cargar el entrenamiento'}
              mensaje={error.message}
              onReintentar={noExiste ? undefined : reintentar}
            >
              {noExiste && <Boton to="/entrenamientos">Ver todos los entrenamientos</Boton>}
            </MensajeError>
          )}

          {entrenamiento && (
            <div className="mt-8">
              <Etiqueta variante="acento">{entrenamiento.categoria}</Etiqueta>
              <h1 className="mt-3 text-[2.4rem] sm:text-[3.2rem]">{entrenamiento.titulo}</h1>
              <p className="mt-2 text-[var(--texto-suave)] sm:text-lg">
                {entrenamiento.duracion} minutos
              </p>
            </div>
          )}
        </Contenedor>
      </div>

      {/* Ejercicios y calorías (GraphQL) */}
      {!noExiste && (
        <Contenedor como="section" className="pt-12">
          <h2 className="text-[2rem] sm:text-[2.4rem]">Ejercicios</h2>

          {cargandoEjercicios ? (
            <Cargando mensaje="Cargando ejercicios…" />
          ) : errorEjercicios ? (
            <MensajeError
              titulo="No pudimos cargar los ejercicios"
              mensaje={mensajeErrorEjercicios(errorEjercicios)}
              onReintentar={ejerciciosNoExisten ? undefined : reintentarEjercicios}
            />
          ) : (
            detalle && (
              <>
                {/* Calorías en una píldora lima, como un dato destacado */}
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--acento)] px-5 py-2 text-lg font-semibold text-[var(--texto-sobre-acento)]">
                  <span aria-hidden="true">🔥</span>
                  <span>{detalle.caloriasQuemadas} calorías quemadas</span>
                </p>
                <ul className="mt-6 flex list-none flex-col gap-3 p-0">
                  {detalle.ejercicios.map((ejercicio) => (
                    <li
                      key={ejercicio.id}
                      className="flex items-center justify-between gap-4 rounded-[var(--radio)] border border-solid border-[var(--borde)] bg-[var(--superficie)] px-5 py-4"
                    >
                      <span>{ejercicio.nombre}</span>
                      <span className="shrink-0 font-semibold text-[var(--acento)]">
                        {ejercicio.repeticiones}{' '}
                        {ejercicio.repeticiones === 1 ? 'repetición' : 'repeticiones'}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )
          )}
        </Contenedor>
      )}
    </>
  )
}

export default DetalleEntrenamiento
