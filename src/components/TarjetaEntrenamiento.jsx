import Boton from './Boton.jsx'
import Etiqueta from './Etiqueta.jsx'
import Tarjeta from './Tarjeta.jsx'

// Tarjeta de un entrenamiento para la grilla de Entrenamientos
function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria } = entrenamiento

  return (
    <Tarjeta como="article" className="flex h-full flex-col p-6">
      <Etiqueta className="self-start">{categoria}</Etiqueta>
      <h2 className="mt-4 text-2xl font-medium">{titulo}</h2>
      <p className="mt-1 text-[var(--texto-suave)]">{duracion} minutos</p>

      {/* mt-auto empuja el botón al fondo para que todas las tarjetas queden parejas */}
      <div className="mt-auto pt-6">
        <Boton
          to={`/entrenamientos/${id}`}
          className="w-full"
          aria-label={`Ver detalle de ${titulo}`}
        >
          Ver detalle
        </Boton>
      </div>
    </Tarjeta>
  )
}

export default TarjetaEntrenamiento
