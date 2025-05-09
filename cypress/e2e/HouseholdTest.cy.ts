import {login} from "./CypressUtil";
import {submitNewItem} from "./CypressUtil";

describe('Should manage storage and items', () => {
  /*
  it('should create new household', () => {
    cy.visit('/')

    cy.contains('.nav-link', 'Logg inn').click()

    cy.get('input[placeholder="Skriv inn e-posten din"]')
      .type('jondoe@example.com')

    cy.get('input[placeholder="Skriv inn passordet ditt"]')
      .type('password')

    cy.contains('button', 'Logg inn').click()

    cy.contains('Husstand og grupper')
      .click()

    cy.contains('Opprett eller bli med')
      .click()

    const householdName = 'Test Husstand';
    const address = 'Odd Brochmanns veg 85';
    const meetingPlace = 'Klostergata 10, 7030 Trondheim';

    cy.get('input[placeholder="Skriv inn husstandens navn"]').type(householdName);
    cy.get('input[placeholder="Skriv inn adressen din"]').type(address);
    cy.get('input[placeholder="Skriv inn møtestedet"]').type(meetingPlace);

    cy.get('.lucide-check-icon', { timeout: 100000 }).should('have.length', 3);

    cy.contains('button','Opprett husstand').click();

    cy.contains('h1', 'Husstand og grupper');
  });


  it('should add new item to household storage', () => {
    login()
    cy.contains('.nav-link', 'Husstand').click()
    cy.contains('jondoe@example.com')
    cy.contains(123455)
    cy.contains('🏠')
    cy.reload()
    cy.contains('h2', 'Beredskapslager').click()
    cy.contains('Rice')
    submitNewItem()
  })

  it('should remove item from household storage', () => {
    login()
    cy.contains('.nav-link', 'Husstand').click()
    cy.contains('h2', 'Beredskapslager', { timeout: 10000 }).click()
    cy.contains('Batteries', { timeout: 10000}).click()
    cy.contains('button', 'Slett').click()
    cy.get('Batteries').should('not.exist')
  });
  */
})


