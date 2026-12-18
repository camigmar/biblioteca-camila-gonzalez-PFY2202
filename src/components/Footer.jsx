import Contenedor from './Contenedor.jsx'

// Pie de página que se ve en todas las páginas
function Footer() {
  return (
    <footer className="mt-16 rounded-t-[var(--radio-grande)] border-t border-solid border-[var(--borde)] bg-[var(--superficie)] py-10 text-[var(--texto-suave)]">
      <Contenedor className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-bold text-[var(--texto)]">
            <span aria-hidden="true">💪 </span>Fit Cami
          </p>
          <p className="text-sm">Entrenamientos de cardio, fuerza y flexibilidad.</p>
        </div>
        <p className="text-xs">© 2026 Fit Cami · Sitio de ejemplo con datos simulados</p>
      </Contenedor>
    </footer>
  )
}

export default Footer
