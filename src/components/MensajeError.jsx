import Boton from './Boton.jsx'

// Caja de error con un botón para reintentar
// role="alert" hace que los lectores de pantalla lo anuncien de inmediato
// onReintentar es opcional (sin él no se muestra el botón) y children agrega más botones
function MensajeError({ titulo = 'Algo salió mal', mensaje, onReintentar, children }) {
  return (
    <div
      role="alert"
      className="mx-auto my-8 max-w-lg rounded-[var(--radio)] border border-solid border-[var(--rojo-borde)] bg-[var(--rojo-fondo)] p-6 text-center"
    >
      {/* Ícono de aviso: un círculo con signo de exclamación */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="mx-auto h-9 w-9 text-[var(--rojo)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
      <p className="mt-2 font-semibold text-[var(--rojo)]">{titulo}</p>
      {mensaje && <p className="mt-1 text-[var(--texto)]">{mensaje}</p>}
      {(onReintentar || children) && (
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {onReintentar && <Boton onClick={onReintentar}>Reintentar</Boton>}
          {children}
        </div>
      )}
    </div>
  )
}

export default MensajeError
