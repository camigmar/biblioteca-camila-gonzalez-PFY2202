import { Routes, Route } from 'react-router'
import Catalogo from './pages/Catalogo.jsx'
import DetalleLibro from './pages/DetalleLibro.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Usuarios from './pages/Usuarios.jsx'
import Layout from './layouts/Layout.jsx'

function App() {
  return (
    // Rutas de la app, todas dentro del Layout
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/catalogo/:id" element={<DetalleLibro />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
