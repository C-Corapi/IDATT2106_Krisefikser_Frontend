// https://on.cypress.io/api

describe('My First Test', () => {
  it('visits the app root url', () => {
    cy.visit('/')
    cy.contains('.card-container', 'Før en krisesituasjon').click()
  })
})
