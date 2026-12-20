// Colores de la portada según el género (siempre los mismos)
// fondo: color de la tapa, lomo: borde izquierdo más oscuro, titulo y autor: color del texto
export const coloresPorGenero = {
  Novela: { fondo: '#1d3557', lomo: '#12233a', titulo: '#f5eddc', autor: '#f5eddc' },
  Fantasía: { fondo: '#7a1f2b', lomo: '#521219', titulo: '#f5eddc', autor: '#f5eddc' },
  'Ciencia ficción': { fondo: '#12343b', lomo: '#0a2126', titulo: '#f5eddc', autor: '#f5eddc' },
  Historia: { fondo: '#c8892b', lomo: '#9a6619', titulo: '#1f1a17', autor: '#1f1a17' },
  // Rosa un poco más claro que el acento para que se lea sobre el negro
  Poesía: { fondo: '#2b2b2b', lomo: '#161616', titulo: '#f25c8f', autor: '#f5eddc' },
}

// Color neutro para un género que no está en la lista
export const colorNeutro = { fondo: '#6b6258', lomo: '#4d463e', titulo: '#fbf7ee', autor: '#fbf7ee' }
