import { Link } from 'react-router'

// Clases que comparten todos los botones (forma de píldora y foco rosa)
const clasesBase =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full [font-family:inherit] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)] disabled:cursor-not-allowed'

// Colores de cada variante (incluye el estilo de deshabilitado)
const clasesVariante = {
  // Rosa sólido con texto blanco
  primario:
    'border-0 bg-[var(--acento)] text-[var(--texto-sobre-acento)] hover:bg-[var(--acento-hover)] disabled:bg-[var(--superficie-2)] disabled:text-[var(--texto-suave)] disabled:hover:bg-[var(--superficie-2)]',
  // Fondo rosa tenue con texto rosa (el rosa más oscuro para que se lea bien)
  secundario:
    'border-0 bg-[var(--acento-tenue)] text-[var(--acento-hover)] hover:bg-[#fbd0df] disabled:bg-[var(--superficie-2)] disabled:text-[var(--texto-suave)] disabled:hover:bg-[var(--superficie-2)]',
  // Solo borde, para acciones menos importantes
  contorno:
    'border border-solid border-[var(--borde)] bg-[var(--superficie)] text-[var(--texto)] hover:border-[var(--acento)] hover:text-[var(--acento-hover)] disabled:text-[var(--texto-suave)] disabled:hover:border-[var(--borde)] disabled:hover:text-[var(--texto-suave)]',
}

// Tamaño del botón
const clasesTamano = {
  normal: 'px-7 py-3 text-base font-semibold',
  grande: 'px-10 py-4 text-lg font-semibold',
  chico: 'px-4 py-2 text-sm font-semibold',
}

// Botón reutilizable: si recibe "to" es un enlace, si no es un botón
// variante: 'primario' | 'secundario' | 'contorno'   tamano: 'normal' | 'grande' | 'chico'
// className queda para ubicarlo en la página (márgenes, ancho), no para cambiar su estilo
function Boton({
  to,
  type = 'button',
  variante = 'primario',
  tamano = 'normal',
  className = '',
  children,
  ...props
}) {
  const clases = `${clasesBase} ${clasesVariante[variante]} ${clasesTamano[tamano]} ${className}`

  if (to) {
    return (
      <Link to={to} className={clases} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={clases} {...props}>
      {children}
    </button>
  )
}

export default Boton
