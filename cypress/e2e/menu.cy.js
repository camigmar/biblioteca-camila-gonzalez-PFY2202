// Navegación con el menú en computador y en móvil
describe('Menú', () => {
  // Enlace del menú principal por su texto
  const enlace = (texto) => cy.get('nav[aria-label="Principal"]').contains('a', texto)

  it('en computador navega a Catálogo, Usuarios e Inicio y marca el activo', () => {
    cy.visit('')
    enlace('Inicio').should('have.attr', 'aria-current', 'page')

    enlace('Catálogo').click()
    cy.contains('h1', 'Todos los libros').should('be.visible')
    enlace('Catálogo').should('have.attr', 'aria-current', 'page')
    enlace('Inicio').should('not.have.attr', 'aria-current')

    enlace('Usuarios').click()
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible')
    enlace('Usuarios').should('have.attr', 'aria-current', 'page')

    enlace('Inicio').click()
    cy.contains('h1', 'Encuentra tu próxima lectura').should('be.visible')
    enlace('Inicio').should('have.attr', 'aria-current', 'page')
  })

  it('en móvil muestra la barra inferior y navega con ella', () => {
    cy.viewport('iphone-x')
    cy.visit('')

    // La lista de enlaces queda fija abajo de la pantalla, con íconos
    cy.get('nav[aria-label="Principal"] ul')
      .should('be.visible')
      .and('have.css', 'position', 'fixed')
      .and('have.css', 'bottom', '0px')
    enlace('Catálogo').find('svg').should('be.visible')

    enlace('Catálogo').click()
    cy.contains('h1', 'Todos los libros').should('be.visible')
    enlace('Catálogo').should('have.attr', 'aria-current', 'page')

    enlace('Usuarios').click()
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible')
    enlace('Usuarios').should('have.attr', 'aria-current', 'page')
  })
})
