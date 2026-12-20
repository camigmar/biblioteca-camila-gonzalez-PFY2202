import Contenedor from './Contenedor.jsx'
import Logo from './Logo.jsx'

// Pie de página que se ve en todas las páginas
function Footer() {
  return (
    <footer className="mt-16 rounded-t-[var(--radio-grande)] border-t border-solid border-[var(--borde)] bg-[var(--superficie)] py-10 text-[var(--texto-suave)]">
      <Contenedor className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo className="text-lg" />
          <p className="mt-1 text-sm">Biblioteca comunitaria: catálogo de libros y préstamos.</p>
        </div>
        <p className="text-xs">© 2026 Lecturas para Todos · Sitio de ejemplo con datos simulados</p>
      </Contenedor>
    </footer>
  )
}

export default Footer
