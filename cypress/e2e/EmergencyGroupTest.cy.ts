import {login, submitNewItem} from "./CypressUtil";

describe('Should manage emergency groups', () => {
  /*
  it('should navigate to emergency groups', () => {
    login()
    cy.url().should('include', '/profile', { timeout: 10000 });
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Test Emergency Group').click();
    cy.contains('Johns Household');
    cy.contains('Transittgata', { timeout: 10000 });
  });

  it('should add item to emergency group storage', () => {
    login()
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Test Emergency Group').click();
    cy.contains('Gå til gruppens beredskapslager').click();
    submitNewItem()
    cy.contains('Batteries', { timeout: 10000 });
  })
*/
  it('should join additional emergency group', () => {
    login()
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Opprett eller bli med i ny beredskapsgruppe').click();
    cy.get('input[placeholder="Skriv inn beredskapsgruppens navn"]').type('Jons test emergency group');
    cy.contains('button', 'Opprett beredskapsgruppe').click();
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Jons test emergency group');
  })

  it('remove additional emergency group', () => {
    login()
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Jons test emergency group').click();
    cy.contains('Forlat beredskapsgruppe').click();
    cy.contains('button', 'Bekreft').click();
    cy.contains('.nav-link', 'Beredskapsgrupper').click();
    cy.contains('Jons test emergency group').should('not.exist');
  })
});
