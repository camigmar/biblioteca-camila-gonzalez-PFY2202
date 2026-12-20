import { Outlet } from 'react-router'
import Footer from '../components/Footer.jsx'
import MenuSuperior from '../components/MenuSuperior.jsx'

// Estructura que comparten todas las páginas
function Layout() {
  return (
    // Columna del alto de la pantalla
    // En móvil deja espacio abajo para que la barra del menú no tape el footer
    <div className="flex min-h-screen flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
      {/* Menú de arriba (en móvil, barra de abajo) */}
      <MenuSuperior />

      {/* Aquí se muestra la página actual, ocupa el espacio que sobra */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* El footer queda siempre abajo */}
      <Footer />
    </div>
  )
}

export default Layout
