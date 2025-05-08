
describe('Should login to existing account and register a new account', () => {
  it('logs in to account', () => {
    cy.visit('/')

    cy.contains('.nav-link', 'Logg inn').click()

    cy.get('input[placeholder="Skriv inn e-posten din"]')
      .type('jondoe@example.com')

    cy.get('input[placeholder="Skriv inn passordet ditt"]')
      .type('password')

    cy.contains('button', 'Logg inn').click()

    cy.url().should('include', '/profile')
  })

  it('registers new account', () => {
    cy.visit('/')
    cy.contains('.nav-link', 'Logg inn').click()

    cy.contains("Registrer deg her").click()

    cy.get('input[placeholder="Skriv inn fornavnet ditt"]')
      .type('Jon')

    cy.get('input[placeholder="Skriv inn etternavnet ditt"]')
      .type('Snow')

    cy.get('input[placeholder="Skriv inn e-posten din"]')
      .type('JonSnow@example.com')

    cy.get('input[placeholder="Skriv inn passordet ditt"]')
      .type('Password#1')

    cy.get('input[placeholder="Gjenta passord for å bekrefte"]')
      .type("Password#1")

    cy.get('input[type="checkbox"]').check()

    cy.contains('Registrer').click()

    cy.get('input[placeholder="Skriv inn koden din"]')
      .type('6dd374d7-198a-40d5-b363-2c999d747169');

    cy.contains('button', 'Verifiser').click();
  })
})
