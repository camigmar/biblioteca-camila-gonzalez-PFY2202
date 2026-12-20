// Página de inicio: libro destacado y portadas disponibles
describe('Inicio', () => {
  beforeEach(() => {
    // Sin "/" al principio para mantener la ruta base del sitio
    cy.visit('')
  })

  it('muestra el libro destacado y 6 portadas disponibles', () => {
    cy.contains('h1', 'Encuentra tu próxima lectura').should('be.visible')

    cy.get('section[aria-labelledby="titulo-destacado"]').within(() => {
      cy.contains('h3', 'Martín Rivas').should('be.visible')
      cy.contains('Quedan 4 de 4 copias disponibles').should('be.visible')
    })

    cy.get('section[aria-labelledby="titulo-disponibles"]').within(() => {
      cy.get('li a').should('have.length', 6)
      // El destacado no se repite en la grilla
      cy.get('a[href$="/catalogo/9"]').should('not.exist')
    })
  })

  it('"Ver libro" lleva al detalle del destacado', () => {
    cy.contains('a', 'Ver libro').click()

    cy.location('pathname').should('match', /\/catalogo\/9$/)
    cy.contains('h1', 'Martín Rivas').should('be.visible')
  })
})
