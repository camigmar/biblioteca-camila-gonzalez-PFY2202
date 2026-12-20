// Datos de ejemplo de la biblioteca "Lecturas para Todos" (MSW)

// Catálogo de libros. Novela tiene 12 para probar el máximo de 10 por género
export const libros = [
  // Novela
  { id: '1', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-84-376-0494-7', genero: 'Novela', copiasTotales: 4 },
  { id: '2', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-84-01-24250-3', genero: 'Novela', copiasTotales: 2 },
  { id: '3', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', isbn: '978-84-206-5051-2', genero: 'Novela', copiasTotales: 3 },
  { id: '4', titulo: 'Rayuela', autor: 'Julio Cortázar', isbn: '978-84-204-3710-6', genero: 'Novela', copiasTotales: 1 },
  { id: '5', titulo: 'Pedro Páramo', autor: 'Juan Rulfo', isbn: '978-84-376-0249-3', genero: 'Novela', copiasTotales: 2 },
  { id: '6', titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', isbn: '978-84-08-04364-5', genero: 'Novela', copiasTotales: 3 },
  { id: '7', titulo: 'Crónica de una muerte anunciada', autor: 'Gabriel García Márquez', isbn: '978-84-397-0412-6', genero: 'Novela', copiasTotales: 2 },
  { id: '8', titulo: 'El túnel', autor: 'Ernesto Sabato', isbn: '978-84-322-1720-8', genero: 'Novela', copiasTotales: 1 },
  { id: '9', titulo: 'Martín Rivas', autor: 'Alberto Blest Gana', isbn: '978-956-12-1033-4', genero: 'Novela', copiasTotales: 4 },
  { id: '10', titulo: 'La ciudad y los perros', autor: 'Mario Vargas Llosa', isbn: '978-84-204-1235-6', genero: 'Novela', copiasTotales: 2 },
  { id: '11', titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', isbn: '978-84-397-1056-1', genero: 'Novela', copiasTotales: 1 },
  { id: '12', titulo: 'Hijo de ladrón', autor: 'Manuel Rojas', isbn: '978-956-11-1867-8', genero: 'Novela', copiasTotales: 2 },
  // Fantasía
  { id: '13', titulo: 'El Señor de los Anillos: La Comunidad del Anillo', autor: 'J. R. R. Tolkien', isbn: '978-84-450-7179-3', genero: 'Fantasía', copiasTotales: 3 },
  { id: '14', titulo: 'El Hobbit', autor: 'J. R. R. Tolkien', isbn: '978-84-450-7141-0', genero: 'Fantasía', copiasTotales: 2 },
  { id: '15', titulo: 'La historia interminable', autor: 'Michael Ende', isbn: '978-84-204-6471-3', genero: 'Fantasía', copiasTotales: 1 },
  { id: '16', titulo: 'Harry Potter y la piedra filosofal', autor: 'J. K. Rowling', isbn: '978-84-7888-445-2', genero: 'Fantasía', copiasTotales: 4 },
  { id: '17', titulo: 'El león, la bruja y el ropero', autor: 'C. S. Lewis', isbn: '978-84-08-05960-8', genero: 'Fantasía', copiasTotales: 2 },
  { id: '18', titulo: 'El nombre del viento', autor: 'Patrick Rothfuss', isbn: '978-84-01-33781-0', genero: 'Fantasía', copiasTotales: 1 },
  // Ciencia ficción
  { id: '19', titulo: '1984', autor: 'George Orwell', isbn: '978-84-9989-170-2', genero: 'Ciencia ficción', copiasTotales: 3 },
  { id: '20', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '978-84-9759-300-4', genero: 'Ciencia ficción', copiasTotales: 2 },
  { id: '21', titulo: 'Crónicas marcianas', autor: 'Ray Bradbury', isbn: '978-84-450-7468-8', genero: 'Ciencia ficción', copiasTotales: 1 },
  { id: '22', titulo: 'Un mundo feliz', autor: 'Aldous Huxley', isbn: '978-84-9759-313-4', genero: 'Ciencia ficción', copiasTotales: 2 },
  { id: '23', titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-84-9759-682-1', genero: 'Ciencia ficción', copiasTotales: 3 },
  { id: '24', titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-84-9759-317-2', genero: 'Ciencia ficción', copiasTotales: 1 },
  // Historia
  { id: '25', titulo: 'Sapiens: De animales a dioses', autor: 'Yuval Noah Harari', isbn: '978-84-9992-622-0', genero: 'Historia', copiasTotales: 2 },
  { id: '26', titulo: 'Las venas abiertas de América Latina', autor: 'Eduardo Galeano', isbn: '978-84-323-1100-5', genero: 'Historia', copiasTotales: 3 },
  { id: '27', titulo: 'Historia del siglo XX', autor: 'Eric Hobsbawm', isbn: '978-84-7423-801-6', genero: 'Historia', copiasTotales: 1 },
  { id: '28', titulo: 'El diario de Ana Frank', autor: 'Ana Frank', isbn: '978-84-9759-158-1', genero: 'Historia', copiasTotales: 2 },
  { id: '29', titulo: 'Historia de Chile 1808-1994', autor: 'Simon Collier y William F. Sater', isbn: '978-84-8323-002-4', genero: 'Historia', copiasTotales: 1 },
  // Poesía
  { id: '30', titulo: 'Veinte poemas de amor y una canción desesperada', autor: 'Pablo Neruda', isbn: '978-956-12-1311-3', genero: 'Poesía', copiasTotales: 3 },
  { id: '31', titulo: 'Desolación', autor: 'Gabriela Mistral', isbn: '978-956-12-1520-9', genero: 'Poesía', copiasTotales: 2 },
  { id: '32', titulo: 'Poemas y antipoemas', autor: 'Nicanor Parra', isbn: '978-956-11-0842-6', genero: 'Poesía', copiasTotales: 1 },
  { id: '33', titulo: 'Altazor', autor: 'Vicente Huidobro', isbn: '978-956-11-1504-2', genero: 'Poesía', copiasTotales: 2 },
]

// Usuarios de la biblioteca
export const usuarios = [
  { id: '1', nombre: 'Valentina Muñoz', correo: 'valentina.munoz@correo.cl' },
  { id: '2', nombre: 'Benjamín Rojas', correo: 'benjamin.rojas@correo.cl' },
  { id: '3', nombre: 'Catalina Soto', correo: 'catalina.soto@correo.cl' },
  { id: '4', nombre: 'Matías Contreras', correo: 'matias.contreras@correo.cl' },
  { id: '5', nombre: 'Javiera Fuentes', correo: 'javiera.fuentes@correo.cl' },
  { id: '6', nombre: 'Tomás Araya', correo: 'tomas.araya@correo.cl' },
  { id: '7', nombre: 'Antonia Silva', correo: 'antonia.silva@correo.cl' },
  { id: '8', nombre: 'Diego Morales', correo: 'diego.morales@correo.cl' },
]

// Préstamos. Si devuelto es true, fechaDevolucion es cuando se devolvió;
// si es false, es la fecha límite para devolverlo
export const prestamos = [
  { id: '1', usuarioId: '1', libroId: '1', fechaPrestamo: '2026-10-02', fechaDevolucion: '2026-10-15', devuelto: true },
  { id: '2', usuarioId: '2', libroId: '1', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', devuelto: false },
  { id: '3', usuarioId: '3', libroId: '1', fechaPrestamo: '2026-12-05', fechaDevolucion: '2026-12-19', devuelto: false },
  { id: '4', usuarioId: '4', libroId: '1', fechaPrestamo: '2026-12-10', fechaDevolucion: '2026-12-24', devuelto: false },
  { id: '5', usuarioId: '5', libroId: '2', fechaPrestamo: '2026-10-10', fechaDevolucion: '2026-10-22', devuelto: true },
  { id: '6', usuarioId: '6', libroId: '2', fechaPrestamo: '2026-12-08', fechaDevolucion: '2026-12-22', devuelto: false },
  { id: '7', usuarioId: '7', libroId: '13', fechaPrestamo: '2026-11-03', fechaDevolucion: '2026-11-14', devuelto: true },
  { id: '8', usuarioId: '1', libroId: '13', fechaPrestamo: '2026-12-12', fechaDevolucion: '2026-12-26', devuelto: false },
  { id: '9', usuarioId: '8', libroId: '13', fechaPrestamo: '2026-12-14', fechaDevolucion: '2026-12-28', devuelto: false },
  { id: '10', usuarioId: '2', libroId: '19', fechaPrestamo: '2026-10-20', fechaDevolucion: '2026-11-02', devuelto: true },
  { id: '11', usuarioId: '3', libroId: '25', fechaPrestamo: '2026-11-12', fechaDevolucion: '2026-11-24', devuelto: true },
  { id: '12', usuarioId: '4', libroId: '30', fechaPrestamo: '2026-12-11', fechaDevolucion: '2026-12-25', devuelto: false },
  { id: '13', usuarioId: '5', libroId: '23', fechaPrestamo: '2026-11-25', fechaDevolucion: '2026-12-07', devuelto: true },
  { id: '14', usuarioId: '6', libroId: '8', fechaPrestamo: '2026-12-15', fechaDevolucion: '2026-12-29', devuelto: false },
  { id: '15', usuarioId: '7', libroId: '16', fechaPrestamo: '2026-10-28', fechaDevolucion: '2026-11-09', devuelto: true },
  { id: '16', usuarioId: '8', libroId: '31', fechaPrestamo: '2026-12-09', fechaDevolucion: '2026-12-23', devuelto: false },
]

// Agrega al libro las copias prestadas (préstamos activos) y las disponibles
export function conCopias(libro) {
  const copiasPrestadas = prestamos.filter((p) => p.libroId === libro.id && !p.devuelto).length
  return { ...libro, copiasPrestadas, copiasDisponibles: libro.copiasTotales - copiasPrestadas }
}
