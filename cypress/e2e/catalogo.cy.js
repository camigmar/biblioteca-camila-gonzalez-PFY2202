// Catálogo con el filtro por género
describe('Catálogo', () => {
  // Chip del filtro por su texto
  const chip = (genero) => cy.get('[aria-label="Filtrar por género"]').contains('button', genero)

  beforeEach(() => {
    cy.visit('catalogo')
    cy.get('[aria-label="Filtrar por género"]').should('be.visible')
  })

  it('con Todos muestra 10 de los 12 libros de Novela', () => {
    chip('Todos').should('have.attr', 'aria-pressed', 'true')
    cy.contains('h2', 'Novela')
      .parent()
      .within(() => {
        cy.contains('Mostrando 10 de 12 libros').should('be.visible')
        cy.get('article').should('have.length', 10)
      })
  })

  it('los chips filtran por género y Todos vuelve a mostrar 31', () => {
    chip('Fantasía').click()
    chip('Fantasía').should('have.attr', 'aria-pressed', 'true')
    cy.get('article').should('have.length', 6)
    cy.get('h2').should('have.length', 1).and('have.text', 'Fantasía')

    chip('Poesía').click()
    cy.get('article').should('have.length', 4)
    cy.contains('Mostrando 4 de 4 libros').should('be.visible')

    // 10 + 6 + 6 + 5 + 4
    chip('Todos').click()
    cy.get('article').should('have.length', 31)
  })
})
