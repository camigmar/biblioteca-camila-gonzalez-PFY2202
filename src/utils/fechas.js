// Pasa una fecha 'YYYY-MM-DD' a texto en español de Chile: "26 de diciembre de 2026"
// Se arma con año, mes y día por separado para que la zona horaria no la corra un día
// (new Date('2026-12-26') la toma como UTC y en Chile quedaría el 25)
export function formatearFecha(texto) {
  const [anio, mes, dia] = texto.split('-').map(Number)
  return new Date(anio, mes - 1, dia).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
