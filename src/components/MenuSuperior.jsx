import { Link, NavLink } from 'react-router'
import Logo from './Logo.jsx'

// Foco visible en rosa para navegar con el teclado
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)]'

// Íconos del menú (solo se ven en móvil). Usan el color del texto del enlace
const propsIcono = {
  'aria-hidden': true,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-6 w-6 md:hidden',
}

// Casa
function IconoInicio() {
  return (
    <svg {...propsIcono}>
      <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
    </svg>
  )
}

// Libro abierto
function IconoCatalogo() {
  return (
    <svg {...propsIcono}>
      <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
      <path d="M12 6.5v13" />
    </svg>
  )
}

// Dos personas
function IconoUsuarios() {
  return (
    <svg {...propsIcono}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c.5-3 2.8-5 5.5-5s5 2 5.5 5" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M16 14c2.4 0 4 1.7 4.5 4.5" />
    </svg>
  )
}

// Enlaces del menú
const enlaces = [
  { to: '/', texto: 'Inicio', Icono: IconoInicio },
  { to: '/catalogo', texto: 'Catálogo', Icono: IconoCatalogo },
  { to: '/usuarios', texto: 'Usuarios', Icono: IconoUsuarios },
]

// Clases del enlace
// Móvil: ícono arriba y texto abajo; el activo en rosa
// Desde md: píldora en línea; el activo en rosa sólido con texto blanco
function clasesEnlace({ isActive }) {
  const base = `flex flex-col items-center gap-1 rounded-2xl px-2 py-1 text-xs font-semibold no-underline transition-colors md:flex-row md:rounded-full md:px-4 md:py-2 md:text-base ${foco}`
  return isActive
    ? `${base} text-[var(--acento-hover)] md:bg-[var(--acento)] md:text-[var(--texto-sobre-acento)]`
    : `${base} text-[var(--texto-suave)] hover:text-[var(--texto)] md:hover:bg-[var(--superficie-2)]`
}

// Menú: logo a la izquierda y enlaces a la derecha
// En móvil los enlaces pasan a una barra fija abajo de la pantalla
function MenuSuperior() {
  return (
    <header className="bg-[var(--superficie)]">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-[1100px] items-center justify-between gap-6 px-4 py-5"
      >
        <Link to="/" className={`rounded-full no-underline ${foco}`}>
          <Logo />
        </Link>
        <ul className="fixed inset-x-0 bottom-0 z-10 m-0 grid list-none grid-cols-3 rounded-t-[var(--radio)] border-t border-solid border-[var(--borde)] bg-[var(--superficie)] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(92,64,30,0.06)] md:static md:flex md:gap-1 md:rounded-none md:border-0 md:p-0 md:shadow-none">
          {enlaces.map(({ to, texto, Icono }) => (
            <li key={to}>
              {/* "end" para que Inicio solo se marque en "/" */}
              <NavLink to={to} end={to === '/'} className={clasesEnlace}>
                <Icono />
                {texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default MenuSuperior
