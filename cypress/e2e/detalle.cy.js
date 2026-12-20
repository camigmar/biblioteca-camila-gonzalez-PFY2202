// Detalle de un libro y rutas que no existen
describe('Detalle del libro', () => {
  // Número de un bloque de copias ("Totales", "Prestadas"...)
  const numero = (texto) => cy.contains('dt', texto).next('dd')

  it('desde el catálogo muestra las copias y quién tiene Cien años de soledad', () => {
    cy.visit('catalogo')
    cy.get('a[aria-label="Ver detalle de Cien años de soledad"]').click()

    cy.contains('h1', 'Cien años de soledad').should('be.visible')
    numero('Totales').should('have.text', '4')
    numero('Prestadas').should('have.text', '3')
    numero('Disponibles').should('have.text', '1')

    cy.contains('h2', 'Quién tiene las copias')
      .parent()
      .within(() => {
        cy.get('li').should('have.length', 3)
        cy.get('li')
          .eq(0)
          .should('contain', 'Benjamín Rojas')
          .and('contain', 'Prestado el 1 de diciembre de 2026')
          .and('contain', 'Devolución: 15 de diciembre de 2026')
        cy.get('li').eq(1).should('contain', 'Catalina Soto').and('contain', 'Devolución: 19 de diciembre de 2026')
        cy.get('li').eq(2).should('contain', 'Matías Contreras').and('contain', 'Devolución: 24 de diciembre de 2026')
      })

    cy.contains('a', 'Volver al catálogo').click()
    cy.contains('h1', 'Todos los libros').should('be.visible')
    cy.location('pathname').should('match', /\/catalogo$/)
  })

  it('Martín Rivas no tiene préstamos activos', () => {
    cy.visit('catalogo/9')
    cy.contains('h1', 'Martín Rivas').should('be.visible')
    cy.contains('Todas las copias están disponibles.').should('be.visible')
  })

  it('un libro que no existe muestra el error y permite volver', () => {
    cy.visit('catalogo/999')
    cy.get('[role="alert"]')
      .should('contain', 'Libro no encontrado')
      .and('contain', 'El libro que buscas no existe.')
      .within(() => {
        cy.contains('button', 'Reintentar').should('not.exist')
        cy.contains('a', 'Volver al catálogo').click()
      })
    cy.contains('h1', 'Todos los libros').should('be.visible')
  })

  it('una ruta inventada muestra "Esta página no existe"', () => {
    cy.visit('ruta-inventada')
    cy.contains('h1', 'Esta página no existe').should('be.visible')
    cy.contains('a', 'Volver al inicio').click()
    cy.contains('h1', 'Encuentra tu próxima lectura').should('be.visible')
  })
})
