// Datos de ejemplo del backend simulado (MSW)

// Lista de entrenamientos (REST). La duración está en minutos
export const entrenamientos = [
  { id: '1', titulo: 'Trote suave', duracion: 30, categoria: 'cardio' },
  { id: '2', titulo: 'Fuerza tren superior', duracion: 45, categoria: 'fuerza' },
  { id: '3', titulo: 'Yoga para principiantes', duracion: 40, categoria: 'flexibilidad' },
  { id: '4', titulo: 'HIIT express', duracion: 20, categoria: 'cardio' },
  { id: '5', titulo: 'Piernas y glúteos', duracion: 50, categoria: 'fuerza' },
  { id: '6', titulo: 'Estiramiento completo', duracion: 25, categoria: 'flexibilidad' },
]

// Detalle de cada entrenamiento (GraphQL): ejercicios y calorías quemadas
// Los ids de los ejercicios no se repiten para que la caché de Apollo no los mezcle
export const detallesPorEntrenamiento = {
  1: {
    caloriasQuemadas: 280,
    ejercicios: [
      { id: 'e1-1', nombre: 'Calentamiento caminando', repeticiones: 1 },
      { id: 'e1-2', nombre: 'Trote continuo', repeticiones: 1 },
      { id: 'e1-3', nombre: 'Skipping', repeticiones: 20 },
    ],
  },
  2: {
    caloriasQuemadas: 320,
    ejercicios: [
      { id: 'e2-1', nombre: 'Flexiones de brazos', repeticiones: 15 },
      { id: 'e2-2', nombre: 'Press de hombros', repeticiones: 12 },
      { id: 'e2-3', nombre: 'Remo con mancuerna', repeticiones: 12 },
      { id: 'e2-4', nombre: 'Fondos en banco', repeticiones: 10 },
    ],
  },
  3: {
    caloriasQuemadas: 150,
    ejercicios: [
      { id: 'e3-1', nombre: 'Saludo al sol', repeticiones: 5 },
      { id: 'e3-2', nombre: 'Postura del perro boca abajo', repeticiones: 3 },
      { id: 'e3-3', nombre: 'Postura del guerrero', repeticiones: 4 },
    ],
  },
  4: {
    caloriasQuemadas: 300,
    ejercicios: [
      { id: 'e4-1', nombre: 'Burpees', repeticiones: 10 },
      { id: 'e4-2', nombre: 'Jumping jacks', repeticiones: 30 },
      { id: 'e4-3', nombre: 'Escaladores', repeticiones: 20 },
      { id: 'e4-4', nombre: 'Sentadillas con salto', repeticiones: 15 },
    ],
  },
  5: {
    caloriasQuemadas: 380,
    ejercicios: [
      { id: 'e5-1', nombre: 'Sentadillas', repeticiones: 15 },
      { id: 'e5-2', nombre: 'Estocadas', repeticiones: 12 },
      { id: 'e5-3', nombre: 'Puente de glúteos', repeticiones: 20 },
    ],
  },
  6: {
    caloriasQuemadas: 90,
    ejercicios: [
      { id: 'e6-1', nombre: 'Estiramiento de cuádriceps', repeticiones: 2 },
      { id: 'e6-2', nombre: 'Estiramiento de isquiotibiales', repeticiones: 2 },
      { id: 'e6-3', nombre: 'Rotación de cuello', repeticiones: 10 },
    ],
  },
}
