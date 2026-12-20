import Boton from './Boton.jsx'
import Etiqueta from './Etiqueta.jsx'
import PortadaLibro from './PortadaLibro.jsx'
import Tarjeta from './Tarjeta.jsx'

// Texto en singular o plural según la cantidad ("1 prestada", "3 prestadas")
function contar(cantidad, singular, plural) {
  return `${cantidad} ${cantidad === 1 ? singular : plural}`
}

// Tarjeta de un libro para la grilla del catálogo
function TarjetaLibro({ libro }) {
  const { id, titulo, autor, isbn, copiasPrestadas, copiasDisponibles } = libro

  return (
    <Tarjeta como="article" className="flex h-full flex-col p-5">
      <div className="flex gap-4">
        {/* Decorativa: el título y el autor ya se leen al lado */}
        <PortadaLibro libro={libro} tamano="pequena" decorativa />
        <div className="min-w-0">
          <h3 className="text-lg leading-snug">{titulo}</h3>
          <p className="mt-1 text-sm text-[var(--texto-suave)]">{autor}</p>
          <p className="mt-1 text-xs text-[var(--texto-suave)]">ISBN {isbn}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Etiqueta>{contar(copiasPrestadas, 'prestada', 'prestadas')}</Etiqueta>
            {copiasDisponibles > 0 ? (
              <Etiqueta>{contar(copiasDisponibles, 'disponible', 'disponibles')}</Etiqueta>
            ) : (
              <Etiqueta variante="error">Sin copias disponibles</Etiqueta>
            )}
          </div>
        </div>
      </div>

      {/* mt-auto empuja el botón al fondo para que las tarjetas queden parejas */}
      <div className="mt-auto pt-5">
        <Boton
          to={`/catalogo/${id}`}
          variante="secundario"
          tamano="chico"
          className="w-full"
          aria-label={`Ver detalle de ${titulo}`}
        >
          Ver detalle
        </Boton>
      </div>
    </Tarjeta>
  )
}

export default TarjetaLibro
