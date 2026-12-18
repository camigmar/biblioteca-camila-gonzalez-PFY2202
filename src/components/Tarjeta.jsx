// Contenedor gris oscuro con esquinas muy redondeadas y un borde fino
// "como" elige la etiqueta (div, article, form...) y className agrega clases extra
// El resto de props (onSubmit, role...) pasan directo a la etiqueta
function Tarjeta({ como: Etiqueta = 'div', className = '', children, ...props }) {
  return (
    <Etiqueta
      className={`rounded-[var(--radio)] border border-solid border-[var(--borde)] bg-[var(--superficie)] shadow-[var(--sombra)] ${className}`}
      {...props}
    >
      {children}
    </Etiqueta>
  )
}

export default Tarjeta
