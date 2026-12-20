// Pasa un error de Apollo (GraphQL) a un mensaje en español, sin mostrar el texto de Apollo
// "que" dice lo que se quería cargar, por ejemplo 'los préstamos de este libro'
export function mensajeErrorGraphql(error, que) {
  // Sin statusCode es que no hubo respuesta del servidor
  if (error.networkError && !error.networkError.statusCode) {
    return 'No pudimos conectarnos con el servidor. Revisa tu conexión.'
  }
  return `No pudimos cargar ${que}. Intenta de nuevo.`
}
