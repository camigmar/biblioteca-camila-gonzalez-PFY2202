import { colorNeutro, coloresPorGenero } from './coloresPortada.js'

// Medidas y letras de cada tamaño
const clasesTamano = {
  pequena: { caja: 'w-20 p-2', titulo: 'text-[0.55rem]', autor: 'text-[0.5rem]', lineas: 'line-clamp-4' },
  media: { caja: 'w-32 p-3', titulo: 'text-[0.75rem]', autor: 'text-[0.6rem]', lineas: 'line-clamp-5' },
  grande: { caja: 'w-48 p-4', titulo: 'text-base', autor: 'text-xs', lineas: 'line-clamp-6' },
  // Ocupa todo el ancho de su celda (para grillas)
  completa: {
    caja: 'w-full p-2 sm:p-3',
    titulo: 'text-[0.65rem] sm:text-xs',
    autor: 'text-[0.55rem] sm:text-[0.65rem]',
    lineas: 'line-clamp-5',
  },
}

// Portada de un libro dibujada con CSS (sin imágenes)
// tamano: 'pequena' | 'media' | 'grande' | 'completa'
// decorativa: true cuando el título ya se lee al lado (por ejemplo dentro de un enlace)
function PortadaLibro({ libro, tamano = 'media', decorativa = false, className = '' }) {
  const { titulo, autor, genero } = libro
  const colores = coloresPorGenero[genero] ?? colorNeutro
  const medidas = clasesTamano[tamano] ?? clasesTamano.media
  // Si es decorativa los lectores de pantalla la saltan; si no, se lee como imagen
  const accesible = decorativa
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': `Portada de ${titulo}, de ${autor}` }

  return (
    <div
      {...accesible}
      className={`flex aspect-[2/3] shrink-0 flex-col justify-between overflow-hidden rounded-[6px] border-l-[6px] border-solid shadow-[0_4px_12px_rgba(92,64,30,0.18)] ${medidas.caja} ${className}`}
      style={{ backgroundColor: colores.fondo, borderLeftColor: colores.lomo }}
    >
      {/* Título arriba; si es muy largo se corta con puntos suspensivos */}
      <p
        className={`font-bold uppercase leading-tight tracking-wide break-words ${medidas.titulo} ${medidas.lineas}`}
        style={{ color: colores.titulo }}
      >
        {titulo}
      </p>
      {/* Autor abajo, en una línea */}
      <p className={`truncate ${medidas.autor}`} style={{ color: colores.autor }}>
        {autor}
      </p>
    </div>
  )
}

export default PortadaLibro
