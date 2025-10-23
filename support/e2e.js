
// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import "cypress-real-events/support";

// 🔧 Abaikan error lintas domain dari Amazon
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('Blocked a frame with origin') ||
    err.message.includes('cross-origin') ||
    err.message.includes('document') ||
    err.message.includes('Things went bad')
  ) {
    // Kembalikan false untuk mencegah Cypress gagal
    return false;
  }
});

Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('ResizeObserver loop') ||
    err.message.includes('ResizeObserver loop limit exceeded') ||
    err.message.includes('ResizeObserver loop completed with undelivered notifications')
  ) {
    return false; // abaikan error ResizeObserver
  }

  // Uncomment ini jika mau abaikan SEMUA error app
  // return false;
});