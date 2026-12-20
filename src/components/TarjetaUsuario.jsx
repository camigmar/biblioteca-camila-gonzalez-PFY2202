import { Link } from 'react-router'
import { formatearFecha } from '../utils/fechas.js'
import Etiqueta from './Etiqueta.jsx'
import Tarjeta from './Tarjeta.jsx'

// Resumen de préstamos: "1 préstamo activo · 2 en total"
function resumen(activos, total) {
  const textoActivos = activos === 1 ? 'préstamo activo' : 'préstamos activos'
  return `${activos} ${textoActivos} · ${total} en total`
}

// Un préstamo: libro con enlace a su detalle, fechas y estado
function Prestamo({ prestamo }) {
  const { libro, fechaPrestamo, fechaDevolucion, devuelto } = prestamo

  return (
    <li className="flex items-start justify-between gap-3 border-t border-solid border-[var(--borde)] py-4">
      <div className="min-w-0">
        <Link
          to={`/catalogo/${libro.id}`}
          className="rounded font-semibold text-[var(--texto)] underline decoration-[var(--borde)] underline-offset-4 hover:text-[var(--acento-hover)] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)]"
        >
          {libro.titulo}
        </Link>
        <p className="mt-1 text-sm text-[var(--texto-suave)]">{libro.autor}</p>
        <p className="text-xs text-[var(--texto-suave)]">ISBN {libro.isbn}</p>
        <p className="mt-2 text-sm">Prestado el {formatearFecha(fechaPrestamo)}</p>
        <p className="text-sm">
          {devuelto
            ? `Devuelto el ${formatearFecha(fechaDevolucion)}`
            : `Devolución: ${formatearFecha(fechaDevolucion)}`}
        </p>
      </div>
      {devuelto ? (
        <Etiqueta className="shrink-0">Devuelto</Etiqueta>
      ) : (
        <Etiqueta variante="acento" className="shrink-0">
          Activo
        </Etiqueta>
      )}
    </li>
  )
}

// Tarjeta de un usuario con la lista de sus préstamos
function TarjetaUsuario({ usuario }) {
  const { nombre, correo, prestamos } = usuario
  // Primero los activos y después los devueltos (sort no cambia el orden dentro de cada grupo)
  const ordenados = [...prestamos].sort((a, b) => Number(a.devuelto) - Number(b.devuelto))
  const activos = prestamos.filter((p) => !p.devuelto).length

  return (
    <Tarjeta como="article" className="h-full p-6">
      <div className="flex items-center gap-4">
        {/* Inicial del nombre (decorativa) */}
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--acento-tenue)] text-xl font-bold text-[var(--acento-hover)]"
        >
          {nombre.charAt(0)}
        </span>
        <div className="min-w-0">
          <h3 className="text-lg">{nombre}</h3>
          <p className="truncate text-sm text-[var(--texto-suave)]">{correo}</p>
        </div>
      </div>

      <p className="mt-4 text-sm font-semibold">{resumen(activos, prestamos.length)}</p>

      {ordenados.length > 0 ? (
        <ul className="m-0 mt-2 list-none p-0" aria-label={`Préstamos de ${nombre}`}>
          {ordenados.map((prestamo) => (
            <Prestamo key={prestamo.id} prestamo={prestamo} />
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-[var(--texto-suave)]">Todavía no tiene préstamos.</p>
      )}
    </Tarjeta>
  )
}

export default TarjetaUsuario
