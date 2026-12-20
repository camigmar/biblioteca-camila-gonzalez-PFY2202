// Píldora chica con un texto corto (por ejemplo el género)
// variante: 'tenue' (chip beige con texto oscuro) | 'acento' (fondo rosa, texto blanco)
// | 'error' (fondo rojo suave, texto rojo)
const clasesVariante = {
  tenue: 'bg-[var(--superficie-2)] text-[var(--texto)]',
  acento: 'bg-[var(--acento)] text-[var(--texto-sobre-acento)]',
  error: 'bg-[var(--rojo-fondo)] text-[var(--rojo)]',
}

function Etiqueta({ variante = 'tenue', className = '', children }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-[0.8rem] font-semibold ${clasesVariante[variante]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Etiqueta
