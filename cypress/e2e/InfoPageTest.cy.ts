// https://on.cypress.io/api

describe('Should visit the main info pages', () => {
  it('visits before page', () => {
    cy.visit('/')
    cy.contains('.card-container', 'Før en krisesituasjon').click()
    cy.contains('h1', 'Før en krise')
  })

  it('visits during page', () => {
    cy.visit('/')
    cy.contains('.card-container', 'Under en krisesituasjon').click()
    cy.contains('h1', 'Under en krise')
  })

  it('visits after page', () => {
    cy.visit('/')
    cy.contains('.card-container', 'Etter en krisesituasjon').click()
    cy.contains('h1', 'Etter en krise')
  })
})
