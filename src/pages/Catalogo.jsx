import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Cargando from '../components/Cargando.jsx'
import Contenedor from '../components/Contenedor.jsx'
import EncabezadoPagina from '../components/EncabezadoPagina.jsx'
import MensajeError from '../components/MensajeError.jsx'
import TarjetaLibro from '../components/TarjetaLibro.jsx'
import {
  MAXIMO_POR_GENERO,
  cargarLibros,
  seleccionarGenero,
  selectConteoPorGenero,
  selectErrorLibros,
  selectEstadoLibros,
  selectGeneroActivo,
  selectGeneros,
  selectLibrosVisibles,
} from '../store/librosSlice.js'

// Clases de los chips del filtro: el activo en rosa, los demás en beige
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)]'
function clasesChip(activo) {
  const base = `shrink-0 cursor-pointer rounded-full border-0 px-4 py-2 text-sm font-semibold whitespace-nowrap [font-family:inherit] transition-colors ${foco}`
  return activo
    ? `${base} bg-[var(--acento)] text-[var(--texto-sobre-acento)]`
    : `${base} bg-[var(--superficie-2)] text-[var(--texto)] hover:bg-[var(--borde)]`
}

// Fila de chips para elegir el género (en móvil hace scroll horizontal)
function FiltroGeneros() {
  const dispatch = useDispatch()
  const generos = useSelector(selectGeneros)
  const generoActivo = useSelector(selectGeneroActivo)

  return (
    <div
      role="group"
      aria-label="Filtrar por género"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2"
    >
      {generos.map((genero) => (
        <button
          key={genero}
          type="button"
          aria-pressed={genero === generoActivo}
          className={clasesChip(genero === generoActivo)}
          onClick={() => dispatch(seleccionarGenero(genero))}
        >
          {genero}
        </button>
      ))}
    </div>
  )
}

// Libros visibles agrupados por género, cada grupo con su título y su grilla
function GruposPorGenero() {
  const generos = useSelector(selectGeneros)
  const visibles = useSelector(selectLibrosVisibles)
  const conteo = useSelector(selectConteoPorGenero)

  // Mismo orden de los chips; solo los géneros que tienen libros visibles
  const grupos = generos
    .filter((genero) => genero !== 'Todos')
    .map((genero) => ({ genero, libros: visibles.filter((l) => l.genero === genero) }))
    .filter((grupo) => grupo.libros.length > 0)

  return grupos.map(({ genero, libros }) => {
    const idTitulo = `genero-${genero.replace(/\s+/g, '-').toLowerCase()}`
    return (
      <section key={genero} aria-labelledby={idTitulo} className="mt-10">
        <h2 id={idTitulo} className="text-[1.6rem] sm:text-[2rem]">
          {genero}
        </h2>
        <p className="mt-1 text-sm text-[var(--texto-suave)]">
          Mostrando {libros.length} de {conteo[genero]} libros
        </p>
        {/* 1 columna en móvil, 2 en pantallas medianas y 3 en grandes */}
        <ul className="m-0 mt-5 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
          {libros.map((libro) => (
            <li key={libro.id}>
              <TarjetaLibro libro={libro} />
            </li>
          ))}
        </ul>
      </section>
    )
  })
}

// Página del catálogo con filtro por género (Redux)
function Catalogo() {
  const dispatch = useDispatch()
  const estado = useSelector(selectEstadoLibros)
  const error = useSelector(selectErrorLibros)

  // Pide los libros al entrar (si ya están cargados, el thunk no vuelve a pedir)
  useEffect(() => {
    dispatch(cargarLibros())
  }, [dispatch])

  return (
    <>
      <EncabezadoPagina
        antetitulo="Catálogo"
        titulo="Todos los libros"
        descripcion={`Elige un género para filtrar. Se muestran hasta ${MAXIMO_POR_GENERO} libros por género.`}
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

        {estado === 'listo' && (
          <>
            <FiltroGeneros />
            <GruposPorGenero />
          </>
        )}
      </Contenedor>
    </>
  )
}

export default Catalogo
