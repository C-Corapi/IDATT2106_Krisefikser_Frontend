
export const login = () => {
  cy.visit('/')

  cy.contains('.nav-link', 'Logg inn').click()

  cy.get('input[placeholder="Skriv inn e-posten din"]')
    .type('jondoe@example.com')

  cy.get('input[placeholder="Skriv inn passordet ditt"]')
    .type('password')

  cy.contains('button', 'Logg inn').click()

  cy.url().should('include', '/profile')
}

export function adminLogin() {
  cy.visit('/')

  cy.contains('.nav-link', 'Logg inn').click()

  cy.get('input[placeholder="Skriv inn e-posten din"]')
    .type('aryastark@example.com')

  cy.get('input[placeholder="Skriv inn passordet ditt"]')
    .type('password')

  cy.contains('button', 'Logg inn').click()

  cy.get('input[placeholder="Skriv inn koden din"]')
    .type('6dd374d7-198a-40d5-b363-2c999d747169');

  cy.contains('button', 'Verifiser').click();

  cy.url().should('include', '/profile')
}

export function submitNewItem() {
  cy.contains('Utstyr').parent().contains('Legg til ny').click();
  cy.get('#item-name').select('Batteries');

  cy.get('#item-amount').type('2');

  cy.get('#item-expiration-date').type('2025-08-02');

  cy.get('button').contains('Create').click();

  cy.contains('h2', 'Legg til ny').should('not.exist');

  cy.contains('Batteries', { timeout: 10000 })
}
