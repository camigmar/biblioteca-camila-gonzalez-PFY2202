import { useQuery } from '@apollo/client'
import { Link, useParams } from 'react-router'
import Boton from '../components/Boton.jsx'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import Etiqueta from '../components/Etiqueta.jsx'
import MensajeError from '../components/MensajeError.jsx'
import PortadaLibro from '../components/PortadaLibro.jsx'
import Tarjeta from '../components/Tarjeta.jsx'
import { GET_PRESTATARIOS_LIBRO } from '../graphql/queries.js'
import { useLibro } from '../hooks/useLibro.js'
import { formatearFecha } from '../utils/fechas.js'

// Pasa el error de Apollo a un mensaje en español (nunca el texto de Apollo)
function mensajeErrorPrestamos(error) {
  // Sin statusCode es que no hubo respuesta del servidor
  if (error.networkError && !error.networkError.statusCode) {
    return 'No pudimos conectarnos con el servidor. Revisa tu conexión.'
  }
  return 'No pudimos cargar los préstamos de este libro. Intenta de nuevo.'
}

// Datos principales: portada a la izquierda y título, autor, género e ISBN a la derecha
function EncabezadoLibro({ libro }) {
  return (
    <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end">
      {/* Decorativa: el título y el autor ya se leen al lado */}
      <PortadaLibro libro={libro} tamano="grande" decorativa />
      <div>
        <h1 className="text-[2.2rem] sm:text-[3rem]">{libro.titulo}</h1>
        <p className="mt-2 text-[var(--texto-suave)] sm:text-lg">{libro.autor}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Etiqueta>{libro.genero}</Etiqueta>
          <span className="text-sm text-[var(--texto-suave)]">ISBN {libro.isbn}</span>
        </div>
      </div>
    </div>
  )
}

// Bloques con la cantidad de copias
function Copias({ libro }) {
  const bloques = [
    { texto: 'Totales', numero: libro.copiasTotales },
    { texto: 'Prestadas', numero: libro.copiasPrestadas },
    { texto: 'Disponibles', numero: libro.copiasDisponibles },
  ]

  return (
    <section aria-labelledby="titulo-copias">
      <h2 id="titulo-copias" className="text-[1.6rem] sm:text-[2rem]">
        Copias
      </h2>
      <dl className="m-0 mt-5 grid grid-cols-3 gap-3 sm:gap-5">
        {bloques.map(({ texto, numero }) => (
          <Tarjeta key={texto} className="flex flex-col-reverse p-4 text-center sm:p-6">
            <dt className="text-sm text-[var(--texto-suave)]">{texto}</dt>
            <dd className="m-0 text-4xl font-bold">{numero}</dd>
          </Tarjeta>
        ))}
      </dl>
    </section>
  )
}

// Préstamos activos del libro (GraphQL), con su propia carga y error
function QuienTieneLasCopias({ id }) {
  // notifyOnNetworkStatusChange hace que "loading" vuelva a true al reintentar
  const { data, loading, error, refetch } = useQuery(GET_PRESTATARIOS_LIBRO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  })
  const prestamos = data?.prestatariosLibro

  function reintentar() {
    // Si vuelve a fallar, el error ya se muestra; aquí se ignora
    refetch().catch(() => {})
  }

  return (
    <section aria-labelledby="titulo-prestamos" className="mt-12">
      <h2 id="titulo-prestamos" className="text-[1.6rem] sm:text-[2rem]">
        Quién tiene las copias
      </h2>

      {loading ? (
        <Cargando mensaje="Cargando préstamos…" />
      ) : error ? (
        <MensajeError
          titulo="No pudimos cargar los préstamos"
          mensaje={mensajeErrorPrestamos(error)}
          onReintentar={reintentar}
        />
      ) : prestamos?.length === 0 ? (
        <p className="mt-4 text-[var(--texto-suave)]">Todas las copias están disponibles.</p>
      ) : (
        prestamos && (
          <ul className="m-0 mt-5 grid list-none gap-4 p-0 md:grid-cols-2">
            {prestamos.map((prestamo) => (
              <li key={prestamo.id}>
                <Tarjeta className="p-5">
                  <h3 className="text-lg">{prestamo.usuario.nombre}</h3>
                  <p className="mt-2 text-sm text-[var(--texto-suave)]">
                    Prestado el {formatearFecha(prestamo.fechaPrestamo)}
                  </p>
                  <p className="text-sm font-semibold">
                    Devolución: {formatearFecha(prestamo.fechaDevolucion)}
                  </p>
                </Tarjeta>
              </li>
            ))}
          </ul>
        )
      )}
    </section>
  )
}

// Detalle de un libro: datos por REST y préstamos activos por GraphQL
function DetalleLibro() {
  const { id } = useParams()
  const { datos: libro, cargando, error, reintentar } = useLibro(id)

  // Si el libro no existe no se muestran los préstamos
  const noExiste = error?.estado === 404

  return (
    <>
      {/* Franja clara con los datos del libro (REST) */}
      <div className="rounded-b-[var(--radio-grande)] border-b border-solid border-[var(--borde)] bg-[var(--superficie)] pt-4 pb-12 sm:pb-16">
        <Contenedor>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 rounded-full font-semibold text-[var(--acento-hover)] no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)]"
          >
            <span aria-hidden="true">←</span> Volver al catálogo
          </Link>

          {cargando && <Cargando mensaje="Cargando libro…" />}

          {error && (
            <MensajeError
              titulo={noExiste ? 'Libro no encontrado' : 'No pudimos cargar el libro'}
              mensaje={error.message}
              onReintentar={noExiste ? undefined : reintentar}
            >
              {noExiste && <Boton to="/catalogo">Volver al catálogo</Boton>}
            </MensajeError>
          )}

          {libro && <EncabezadoLibro libro={libro} />}
        </Contenedor>
      </div>

      {!noExiste && (
        <Contenedor className="pt-10 sm:pt-12">
          {libro && <Copias libro={libro} />}
          <QuienTieneLasCopias id={id} />
        </Contenedor>
      )}
    </>
  )
}

export default DetalleLibro
