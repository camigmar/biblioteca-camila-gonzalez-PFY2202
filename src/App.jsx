import { Routes, Route } from 'react-router'
import Home from './pages/Home.jsx'
import Entrenamientos from './pages/Entrenamientos.jsx'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento.jsx'
import NotFound from './pages/NotFound.jsx'
import Layout from './layouts/Layout.jsx'

function App() {
  return (
    // Rutas de la app, todas dentro del Layout
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/entrenamientos" element={<Entrenamientos />} />
        <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
