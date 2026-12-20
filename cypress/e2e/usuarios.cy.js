// Usuarios con sus préstamos
describe('Usuarios', () => {
  // Tarjeta de un usuario por su nombre
  const tarjeta = (nombre) => cy.contains('h3', nombre).parents('article')

  beforeEach(() => {
    cy.visit('usuarios')
  })

  it('muestra las 8 tarjetas de usuarios', () => {
    cy.get('article').should('have.length', 8)
  })

  it('Valentina Muñoz tiene primero el préstamo activo y después el devuelto', () => {
    tarjeta('Valentina Muñoz').within(() => {
      cy.contains('1 préstamo activo · 2 en total').should('be.visible')
      cy.get('li').should('have.length', 2)
      cy.get('li')
        .eq(0)
        .should('contain', 'El Señor de los Anillos: La Comunidad del Anillo')
        .and('contain', 'Activo')
        .and('contain', 'Devolución: 26 de diciembre de 2026')
      cy.get('li')
        .eq(1)
        .should('contain', 'Cien años de soledad')
        .and('contain', 'Devuelto el 15 de octubre de 2026')
    })
  })

  it('el título de un libro lleva a su detalle', () => {
    tarjeta('Valentina Muñoz').contains('a', 'Cien años de soledad').click()
    cy.location('pathname').should('match', /\/catalogo\/1$/)
    cy.contains('h1', 'Cien años de soledad').should('be.visible')
  })
})
