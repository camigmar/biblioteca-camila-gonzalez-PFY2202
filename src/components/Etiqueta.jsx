// Píldora chica con un texto corto (por ejemplo la categoría)
// variante: 'tenue' (texto lima sobre fondo oscuro) | 'acento' (fondo lima, texto oscuro)
const clasesVariante = {
  tenue: 'bg-[var(--acento-tenue)] text-[var(--acento)]',
  acento: 'bg-[var(--acento)] text-[var(--texto-sobre-acento)]',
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
