import {login} from "./CypressUtil";

describe('Should Navigate to map and contain markers', () => {
  it('should display a marker', () => {
    cy.visit('/')
    cy.contains('.nav-link', 'Kart').click()
    cy.contains('Nøkkelsteder')
    cy.get('.leaflet-control-zoom-out').click()
    cy.contains('.leaflet-marker-icon', '🚒')
      .click()
    cy.contains('h2', 'Test marker', { timeout: 10000 })
  })

  it('can zoom in and out', () => {
    cy.visit('/map')
    cy.get('.leaflet-control-zoom-in').click()
    cy.get('.leaflet-control-zoom-out').click()
    cy.get('.leaflet-control-zoom-out').click()
  })

  it('contains event markers', () => {
    cy.visit('/map')
    cy.get('.leaflet-control-zoom-out').click()
    cy.get('.leaflet-control-zoom-out').click()
    cy.contains('.leaflet-marker-icon', '☢️')
      .click()
    cy.contains('ATOMUHELL')
  })

  it('should display users location', () => {
    login()
    cy.visit('/map')
    cy.get('.leaflet-control-zoom-out').click()
    cy.get('.leaflet-control-zoom-out').click()
    cy.contains('.leaflet-marker-icon', '👤')
      .click()
    cy.contains('Jon Doe')
  });
})
