// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('restoreCookiesFromFixture', () => {
  cy.task('readSessionCookies').then((cookies) => {
    if (!cookies || cookies.length === 0) {
      cy.log('No session cookies found in fixtures/session.json — jalankan auth_setup.cy.js secara manual dulu');
      return;
    }
    cookies.forEach((c) => {
      // set cookie domain-less; Cypress requires domain to be set via setCookie while on same domain
      cy.setCookie(c.name, c.value, {
        domain: c.domain?.replace(/^\./, ''),
        path: c.path || '/',
        httpOnly: c.httpOnly || false,
        secure: c.secure || false,
        expiry: c.expiry || undefined
      });
    });
    cy.log(`Restored ${cookies.length} cookies`);
  });
});