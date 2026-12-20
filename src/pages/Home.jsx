import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router'
import Boton from '../components/Boton.jsx'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'
import Etiqueta from '../components/Etiqueta.jsx'
import MensajeError from '../components/MensajeError.jsx'
import PortadaLibro from '../components/PortadaLibro.jsx'
import Tarjeta from '../components/Tarjeta.jsx'
import {
  cargarLibros,
  selectDisponiblesAhora,
  selectErrorLibros,
  selectEstadoLibros,
  selectLibroDestacado,
} from '../store/librosSlice.js'

// Tarjeta del libro destacado: portada a la izquierda y datos a la derecha
function LibroDestacado({ libro }) {
  const { id, titulo, autor, genero, copiasDisponibles, copiasTotales } = libro

  return (
    <Tarjeta
      como="section"
      aria-labelledby="titulo-destacado"
      className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
    >
      {/* Decorativa: el título y el autor ya se leen al lado */}
      <PortadaLibro libro={libro} tamano="grande" decorativa className="self-center sm:self-auto" />
      <div className="flex flex-col items-start">
        <h2 id="titulo-destacado" className="text-sm font-semibold tracking-normal text-[var(--acento-hover)]">
          Libro destacado
        </h2>
        <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{titulo}</h3>
        <p className="mt-1 text-[var(--texto-suave)]">{autor}</p>
        <Etiqueta className="mt-4">{genero}</Etiqueta>
        <p className="mt-4">
          Quedan {copiasDisponibles} de {copiasTotales} copias disponibles
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Boton to={`/catalogo/${id}`}>Ver libro</Boton>
          <Boton to="/catalogo" variante="secundario">
            Ver catálogo
          </Boton>
        </div>
      </div>
    </Tarjeta>
  )
}

// Grilla de portadas; cada una lleva al detalle del libro
function GrillaDisponibles({ libros }) {
  return (
    <section aria-labelledby="titulo-disponibles" className="mt-12">
      <h2 id="titulo-disponibles" className="text-[1.6rem] sm:text-[2rem]">
        Disponibles ahora
      </h2>
      {/* 3 columnas en móvil y 6 en pantallas grandes */}
      <ul className="m-0 mt-6 grid list-none grid-cols-3 gap-4 p-0 lg:grid-cols-6">
        {libros.map((libro) => (
          <li key={libro.id}>
            <Link
              to={`/catalogo/${libro.id}`}
              className="block rounded-[6px] text-[var(--texto)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--acento)]"
            >
              <PortadaLibro libro={libro} tamano="completa" decorativa />
              <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{libro.titulo}</p>
              <p className="truncate text-xs text-[var(--texto-suave)]">{libro.autor}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Página de inicio: libro destacado y libros disponibles (Redux)
function Home() {
  const dispatch = useDispatch()
  const estado = useSelector(selectEstadoLibros)
  const error = useSelector(selectErrorLibros)
  const destacado = useSelector(selectLibroDestacado)
  const disponibles = useSelector(selectDisponiblesAhora)

  // Pide los libros al entrar (si ya están cargados, el thunk no vuelve a pedir)
  useEffect(() => {
    dispatch(cargarLibros())
  }, [dispatch])

  return (
    <>
      <EncabezadoPagina
        antetitulo="Biblioteca comunitaria"
        titulo="Encuentra tu próxima lectura"
        descripcion="Revisa el catálogo, mira qué libros están disponibles y pídelos prestados."
      />

      <Contenedor className="pt-10 sm:pt-12">
        {(estado === 'inactivo' || estado === 'cargando') && (
          <Cargando mensaje="Cargando libros…" />
        )}

        {estado === 'error' && (
          <MensajeError
            titulo="No pudimos cargar los libros"
            mensaje={error}
            onReintentar={() => dispatch(cargarLibros())}
          />
        )}

        {estado === 'listo' && destacado && (
          <>
            <LibroDestacado libro={destacado} />
            <GrillaDisponibles libros={disponibles} />
          </>
        )}
      </Contenedor>
    </>
  )
}

export default Home
