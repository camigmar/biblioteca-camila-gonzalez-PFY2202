import { Link, NavLink } from 'react-router'

// Foco visible en lima para navegar con el teclado
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)]'

// Clases del enlace: el de la página actual va resaltado en lima
function clasesEnlace({ isActive }) {
  const base = `rounded-full px-4 py-2 no-underline transition-colors ${foco}`
  return isActive
    ? `${base} bg-[var(--acento)] font-bold text-[var(--texto-sobre-acento)]`
    : `${base} text-[var(--texto-suave)] hover:bg-[var(--superficie-2)] hover:text-[var(--texto)]`
}

// Menú de arriba: nombre del sitio a la izquierda y enlaces a la derecha
// En móvil los elementos bajan a otra línea (flex-wrap)
function MenuSuperior() {
  return (
    <header className="bg-[var(--superficie)]">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5"
      >
        <Link
          to="/"
          className={`flex items-center gap-2 rounded-full text-xl font-bold text-[var(--texto)] no-underline ${foco}`}
        >
          <span aria-hidden="true">💪</span>
          Fit Cami
        </Link>
        <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
          <li>
            {/* "end" para que Inicio solo se marque en "/" */}
            <NavLink to="/" end className={clasesEnlace}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/entrenamientos" className={clasesEnlace}>
              Entrenamientos
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default MenuSuperior
