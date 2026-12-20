// Ícono de libro: tapa rosa, lomo rosa oscuro y páginas crema
export function IconoLibro({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <rect x="6" y="4" width="20" height="24" rx="3" fill="#e11d67" />
      <rect x="11" y="7" width="13" height="18" rx="1.5" fill="#fbf7ee" />
      <path
        d="M14 11h7M14 14.5h7M14 18h5"
        stroke="#e6dac2"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="6" y="4" width="4" height="24" rx="2" fill="#c4135a" />
    </svg>
  )
}

// Logo del sitio: ícono y nombre
// "para Todos" se oculta a la vista en pantallas muy angostas, pero los lectores de pantalla lo leen
function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xl text-[var(--texto)] ${className}`}>
      <IconoLibro className="h-8 w-8 shrink-0" />
      <span>
        <span className="font-bold">Lecturas</span>{' '}
        <span className="font-normal max-[380px]:sr-only">para Todos</span>
      </span>
    </span>
  )
}

export default Logo
