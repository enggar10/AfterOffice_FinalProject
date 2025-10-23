it('Cari produk chair di Amazon lalu pilih produk ke-5', () => {
  cy.viewport(1920, 1080);

  // 1️⃣ Izinkan dan tangani error lintas domain
  Cypress.on('uncaught:exception', (err) => {
    if (
      err.message.includes('Blocked a frame with origin') ||
      err.message.includes('cross-origin') ||
      err.message.includes('Things went bad')
    ) {
      return false; // abaikan error ini
    }
  });

  // 2️⃣ Gunakan cy.origin agar aman dari cross-domain blocking
  cy.origin('https://www.amazon.sg', () => {
    cy.visit('https://www.amazon.sg/s?k=chair', {
      timeout: 60000,
      failOnStatusCode: false,
    });

    // 3️⃣ Tunggu elemen hasil pencarian muncul
    cy.get('div.s-main-slot', { timeout: 40000 }).should('exist');

    // 4️⃣ Urutkan dari harga tertinggi
    cy.get('select#s-result-sort-select', { timeout: 20000 })
      .should('be.visible')
      .select('price-desc-rank', { force: true });

    cy.wait(4000);

    // 5️⃣ Klik produk ke-5 yang bukan iklan
    cy.get('div[data-component-type="s-search-result"]:not(:has(span[aria-label*="Sponsored"]))', {
      timeout: 30000,
    })
      .eq(4)
      .find('h2 a')
      .first()
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // 6️⃣ Verifikasi halaman produk terbuka
    cy.url({ timeout: 20000 }).should('include', '/dp/');
  });
});