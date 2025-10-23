describe('YouTube Gaming Trending Flow', () => {
  beforeEach(() => {
    cy.viewport(1366, 768);
    cy.visit('https://www.youtube.com/');
  });

  it('should open Gaming section and verify a trending video', () => {
    // Klik tombol garis tiga (menu samping)
    cy.get('ytd-app[guide-persistent-and-visible]', { timeout: 20000 }).should('exist');

    // Klik menu "Gaming" di sidebar
    cy.contains('yt-formatted-string.title.style-scope.ytd-guide-entry-renderer', 'Game', { timeout: 20000 })
      .first()
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });

    // Pastikan sudah di halaman Gaming
    cy.url({ timeout: 20000 }).should('include', '/gaming');

 // 5️⃣ Klik tombol "View all" / "Lihat semua" (multi-locale fallback)
cy.get('a', { timeout: 30000 }).then(($links) => {
  // Cek link yang mengandung teks "View all" atau "Lihat semua"
  const found = Cypress._.find($links, (link) =>
    /view all|lihat semua/i.test(link.innerText)
  );

  if (found) {
    cy.wrap(found).scrollIntoView().click({ force: true });
  } else {
    // 🔁 fallback: cari lewat atribut href yang mengarah ke /gaming/trending
    cy.get('a[href*="/gaming/trending"]', { timeout: 20000 })
      .first()
      .scrollIntoView()
      .click({ force: true });
  }
});


    // 6️⃣ Pastikan sudah di halaman trending gaming
cy.url({ timeout: 30000 }).should('include', '/gaming/trending');

// 🔄 Tunggu elemen video muncul (list atau grid)
cy.get('ytd-video-renderer, ytd-grid-video-renderer', { timeout: 40000 })
  .should('exist');

// 7️⃣ Ambil video ke-3 dari salah satu struktur
cy.get('ytd-video-renderer, ytd-grid-video-renderer', { timeout: 20000 })
  .eq(2) // video ke-3
  .within(() => {
    // Ambil title
    cy.get('h3 a#video-title, a#video-title-link')
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const cleanTitle = text.replace(/\s+/g, ' ').trim();
        cy.wrap(cleanTitle).as('videoTitle');
      });

    // Ambil channel name
    cy.get('ytd-channel-name a, #channel-name a')
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const cleanChannel = text.replace(/\s+/g, ' ').trim();
        cy.wrap(cleanChannel).as('channelName');
      });

    // Klik thumbnail
    cy.get('a#thumbnail, a#video-title-link')
      .first()
      .should('be.visible')
      .click({ force: true });
  });

    // 8️⃣ Pastikan masuk ke halaman watch
    cy.url({ timeout: 30000 }).should('include', '/watch');

    // 9️⃣ Verifikasi judul video
    cy.get('@videoTitle').then((title) => {
      cy.get('ytd-watch-metadata h1 yt-formatted-string', { timeout: 30000 })
        .should('be.visible')
        .invoke('text')
        .then((actualTitle) => {
          const cleanActual = actualTitle.replace(/\s+/g, ' ').trim();
          const cleanTitle = title.replace(/\s+/g, ' ').trim();

          cy.log('Expected Title:', cleanTitle);
          cy.log('Actual Title:', cleanActual);

          expect(cleanActual.toLowerCase()).to.include(cleanTitle.toLowerCase());
        });
    });

    // 🔟 Verifikasi nama channel
    cy.get('@channelName').then((channel) => {
      cy.get('ytd-channel-name#channel-name a', { timeout: 30000 })
        .should('be.visible')
        .invoke('text')
        .then((actualChannel) => {
          const cleanActual = actualChannel.replace(/\s+/g, ' ').trim();
          const cleanChannel = channel.replace(/\s+/g, ' ').trim();

          cy.log('Expected Channel:', cleanChannel);
          cy.log('Actual Channel:', cleanActual);

          const isMatch =
            cleanActual.includes(cleanChannel) ||
            cleanChannel.includes(cleanActual);

          expect(isMatch, `Expected "${cleanActual}" to match "${cleanChannel}"`).to.be.true;
        });
    });
  });
});