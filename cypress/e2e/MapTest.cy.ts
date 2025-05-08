
describe('Should Navigate to map and contain markers', () => {
  it('navigates to the map page', () => {
    cy.visit('/')
    cy.contains('.nav-link', 'Kart').click()
    cy.contains('Nøkkelsteder')
    cy.get('.leaflet-marker-icon').should('be.visible')
  })

  it('can zoom in an out', () => {
    cy.visit('/map')
    cy.get('.leaflet-control-zoom-in').click()
    cy.get('.leaflet-control-zoom-out').click()
    cy.get('.leaflet-control-zoom-out').click()
  })
})
