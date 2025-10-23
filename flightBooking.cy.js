Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('ResizeObserver loop') ||
    err.message.includes('ResizeObserver loop limit exceeded') ||
    err.message.includes('ResizeObserver loop completed with undelivered notifications')
  ) {
    return false;
  }
});

describe('Agoda Flight Only Booking', () => {
  it('Search and select flight only from Soekarno-Hatta to Changi', () => {
    // Buka Agoda
    cy.visit('https://www.agoda.com/id-id/', {
      onBeforeLoad(win) {
        const origError = win.console.error;
        win.console.error = (...args) => {
          if (args[0]?.includes('ResizeObserver')) return;
          origError(...args);
        };
      },
    });

    // Pastikan tab Pesawat dipilih
    cy.contains('h6', 'Pesawat', { matchCase: false })
  .closest('div')
  .click({ force: true });

cy.wait(4000);

    // Pilih “Hanya penerbangan” (bukan Pesawat + Hotel)
    cy.get('body').then(($body) => {
      if ($body.find('button:contains("Hanya penerbangan")').length) {
        cy.contains('Hanya penerbangan').click({ force: true });
      }
    });

    // Isi bandara asal
    cy.get('input[placeholder*="Berangkat dari"]').click({ force: true }).type('Soekarno-Hatta');
    cy.contains('Soekarno-Hatta International Airport').click({ force: true });

    // Isi bandara tujuan
    cy.get('input[placeholder*="Tujuan"]').click({ force: true }).type('Changi');
    cy.contains('Singapore Changi Airport').click({ force: true });

    // Pilih tanggal keberangkatan
    cy.get('button:contains("Pilih tanggal")').click({ force: true });
    cy.contains('24').click({ force: true }); // tanggal 22
    cy.contains('Okt').click({ force: true }); // pastikan bulan Oktober
    cy.contains('Terapkan').click({ force: true });

    // Pilih 1 dewasa, kelas ekonomi
    cy.get('button:contains("Penumpang")').click({ force: true });
    cy.contains('Dewasa').should('exist');
    cy.contains('Terapkan').click({ force: true });

    cy.get('button:contains("Kelas Kabin")').click({ force: true });
    cy.contains('Ekonomi').click({ force: true });

    // Klik tombol Cari Yuk!
    cy.contains('Cari').click({ force: true });

    // Tunggu hasil penerbangan muncul
    cy.wait(8000);

    // Filter maskapai: Malaysia Airlines
    cy.contains('Malaysia Airlines', { matchCase: false }).click({ force: true });
    cy.wait(3000);

    // Urutkan berdasarkan waktu keberangkatan paling awal
    cy.get('select').select('Waktu keberangkatan paling awal', { force: true });
    cy.wait(2000);

    // Klik penerbangan pertama dan pilih
    cy.get('button:contains("Pilih")').first().click({ force: true });
    cy.wait(5000);

    // Isi data penumpang
    cy.get('input[name="firstName"]').type('Enggar', { force: true });
    cy.get('input[name="lastName"]').type('Frisa', { force: true });
    cy.get('input[name="email"]').type('enggar.efna@gmail.com', { force: true });

    cy.get('select[name="countryOfResidence"]').select('Indonesia', { force: true });
    cy.get('select[name="phoneCode"]').select('+62', { force: true });
    cy.get('input[name="phoneNumber"]').type('085708008993', { force: true });

    // Jenis kelamin
    cy.get('input[value="female"]').check({ force: true });

    // Tanggal lahir
    cy.get('select[name="birthDay"]').select('10', { force: true });
    cy.get('select[name="birthMonth"]').select('Januari', { force: true });
    cy.get('select[name="birthYear"]').select('1992', { force: true });

    // Kewarganegaraan
    cy.get('select[name="nationality"]').select('Indonesia', { force: true });

    // Lanjut ke pembayaran
    cy.contains('Lanjut ke pembayaran', { matchCase: false }).click({ force: true });

    // Tutup popup "Tidak, terima kasih" jika muncul
    cy.get('body').then(($body) => {
      if ($body.find('button:contains("Tidak, terima kasih")').length) {
        cy.contains('Tidak, terima kasih').click({ force: true });
      }
    });

    // Klik link "Tampilkan pilihan lainnya"
    cy.contains('Tampilkan pilihan lainnya', { matchCase: false }).click({ force: true });
  });
});