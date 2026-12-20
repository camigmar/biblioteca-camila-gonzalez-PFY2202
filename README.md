# Lecturas para Todos

Proyecto final de Desarrollo Frontend II (PFY2202) de Duoc UC.

Es una aplicación web para la biblioteca comunitaria "Lecturas para Todos". El caso pide gestionar y visualizar los préstamos de libros: qué libros hay, cuántas copias tiene cada uno, cuántas están prestadas y quién las tiene.

## Enlaces

- Repositorio: https://github.com/camigmar/biblioteca-camila-gonzalez-PFY2202
- Sitio publicado: https://camigmar.github.io/biblioteca-camila-gonzalez-PFY2202/

## Qué hace la app

- **Inicio**: muestra un libro destacado (el que tiene más copias disponibles) y una grilla con otros libros que se pueden pedir ahora.
- **Catálogo**: lista los libros agrupados por género, con un filtro por género. Se muestran como máximo 10 libros por género. Cada libro indica sus copias prestadas y disponibles.
- **Detalle del libro**: muestra los datos del libro, sus copias (totales, prestadas y disponibles) y quién tiene las copias prestadas, con las fechas.
- **Usuarios**: lista a cada usuario con sus libros prestados, la fecha de préstamo y la fecha de devolución (o la fecha en que lo devolvió).

La app solo lista información. No tiene inicio de sesión y no crea, modifica ni elimina datos.

## Tecnologías

- React y Vite
- React Router (rutas)
- Redux Toolkit (estado de los libros y filtro)
- Tailwind CSS (estilos)
- Apollo Client (consultas GraphQL)
- MSW, Mock Service Worker (backend simulado)
- Jest y React Testing Library (pruebas unitarias)
- Cypress (pruebas end-to-end)

## Backend simulado

No hay un servidor real. MSW intercepta las peticiones en el navegador (y en las pruebas) y responde con los datos de `src/mocks/data.js`. Todas las respuestas esperan 700 ms para que se vea el estado de carga.

| Tipo | Endpoint o query | Qué devuelve | Dónde se usa |
| --- | --- | --- | --- |
| REST | `GET /api/libros` | Todos los libros con copias totales, prestadas y disponibles | Inicio y Catálogo (Redux) |
| REST | `GET /api/libros/:id` | Un libro con sus copias, o 404 si no existe | Detalle del libro |
| REST | `GET /api/usuarios` | La lista de usuarios | No la usa ninguna página por ahora |
| GraphQL | `GetPrestamosUsuarios` | Todos los usuarios con sus préstamos y el libro de cada préstamo | Usuarios |
| GraphQL | `GetPrestatariosLibro(id)` | Los préstamos activos de un libro con el usuario y las fechas, o error `NOT_FOUND` | Detalle del libro |

Las copias prestadas y disponibles no se escriben a mano: se calculan con los préstamos activos de cada libro.

## Estado con Redux

El store tiene un solo slice, `libros` (`src/store/librosSlice.js`), que guarda:

- `items`: los libros que llegan de `GET /api/libros`.
- `estado`: el estado de la carga (`inactivo`, `cargando`, `listo` o `error`) y `error`, el mensaje si falló.
- `generoActivo`: el género elegido en el filtro del catálogo (`Todos` al inicio).

El thunk `cargarLibros` pide los libros solo si todavía no están cargados o si la carga anterior falló. Así, al volver al catálogo no se piden de nuevo y el género elegido se mantiene.

Los selectores calculan lo que muestra cada página:

- `selectGeneros`: los géneros sin repetir, con `Todos` primero (para los botones del filtro).
- `selectLibrosVisibles`: los libros del género activo, con un máximo de 10 por género.
- `selectConteoPorGenero`: cuántos libros hay en total en cada género (para el texto "Mostrando 10 de 12 libros").
- `selectLibroDestacado` y `selectDisponiblesAhora`: el libro destacado y la grilla del Inicio.

## Estructura de carpetas

```
src/
├── api/         peticiones REST y cliente de Apollo
├── components/  piezas reutilizables (botones, tarjetas, portadas, menú)
├── graphql/     queries de GraphQL
├── hooks/       hooks para pedir datos por REST
├── layouts/     estructura común de las páginas (menú y pie de página)
├── mocks/       backend simulado con MSW y sus datos
├── pages/       una página por ruta (Inicio, Catálogo, Detalle, Usuarios, NotFound)
├── store/       store de Redux y slice de libros
├── styles/      colores, fuente y estilos generales
├── test/        configuración y ayudas para las pruebas
└── utils/       funciones de apoyo (fechas y mensajes de error)
```

## Cómo correrlo

Requisitos: Node.js 20.19 o superior (se probó con Node.js 22).

```bash
npm install
npm run dev
```

Luego abre http://localhost:5173/biblioteca-camila-gonzalez-PFY2202/ en el navegador. La app usa esa ruta base porque se publica en GitHub Pages dentro de esa carpeta.

## Pruebas

| Comando | Qué hace |
| --- | --- |
| `npm test` | Corre las pruebas unitarias con Jest |
| `npm run test:coverage` | Corre las pruebas unitarias y mide la cobertura (carpeta `coverage`) |
| `npm run e2e` | Levanta la app y corre las pruebas de Cypress |
| `npm run e2e:cobertura` | Igual que `e2e`, pero mide la cobertura de la app |
| `npm run e2e:reporte` | Muestra el resumen de la cobertura E2E (carpeta `coverage-e2e`) |

Cobertura actual:

| Tipo | Statements | Branches | Functions | Lines |
| --- | --- | --- | --- | --- |
| Unitaria (Jest) | 99,01% | 96,32% | 97,93% | 100% |
| End-to-end (Cypress) | 95,85% | 85,32% | 93,81% | 96,07% |

La pauta pide más de 70% de cobertura unitaria y más de 50% de cobertura E2E.

Nota: en la tabla por archivo del reporte E2E, algunos componentes que solo devuelven JSX (por ejemplo `App`, `Layout` o `Footer`) aparecen con 0%, aunque se usan en todas las pruebas. Pasa por cómo istanbul mide el código de React después de transformarlo: para esos archivos no quedan sentencias que contar. No cambian el total.

## Despliegue

El sitio se publica en GitHub Pages con:

```bash
npm run deploy
```

Este comando arma la app (`npm run build`) y sube la carpeta `dist` a la rama `gh-pages`. El build también copia `index.html` como `404.html`, para que las rutas internas (por ejemplo `/catalogo`) carguen bien al entrar directo o al recargar la página.
