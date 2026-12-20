// Errores del servidor y reintento, cambiando las respuestas de MSW
// Se parte en una página que no pide datos para poder cambiar MSW antes de la petición
describe('Errores del servidor', () => {
  beforeEach(() => {
    cy.visit('no-existe')
    cy.contains('h1', 'Esta página no existe').should('be.visible')
  })

  it('si /api/libros falla muestra el error y el reintento funciona', () => {
    // Sin { once: true }: StrictMode pide los datos dos veces
    cy.window()
      .its('msw')
      .then(({ worker, http, HttpResponse }) => {
        worker.use(http.get('*/api/libros', () => new HttpResponse(null, { status: 500 })))
      })

    cy.get('nav[aria-label="Principal"]').contains('a', 'Catálogo').click()
    cy.get('[role="alert"]')
      .should('contain', 'No pudimos cargar los libros')
      .and('contain', 'No se pudieron cargar los libros (error 500).')

    // Vuelven las respuestas normales y se reintenta
    cy.window()
      .its('msw')
      .then(({ worker }) => worker.resetHandlers())
    cy.contains('button', 'Reintentar').click()

    cy.get('[aria-label="Filtrar por género"]').should('be.visible')
    cy.get('[role="alert"]').should('not.exist')
  })

  it('si la query de usuarios falla muestra el error y el reintento funciona', () => {
    cy.window()
      .its('msw')
      .then(({ worker, graphql, HttpResponse }) => {
        worker.use(
          graphql.query('GetPrestamosUsuarios', () =>
            HttpResponse.json({ errors: [{ message: 'Error interno' }] }),
          ),
        )
      })

    cy.get('nav[aria-label="Principal"]').contains('a', 'Usuarios').click()
    cy.get('[role="alert"]')
      .should('contain', 'No pudimos cargar los usuarios')
      .and('contain', 'Intenta de nuevo.')

    cy.window()
      .its('msw')
      .then(({ worker }) => worker.resetHandlers())
    cy.contains('button', 'Reintentar').click()

    cy.get('article').should('have.length', 8)
    cy.get('[role="alert"]').should('not.exist')
  })
})
