'use strict';

// 1. Pyydetään käyttäjältä positiivinen kokonaisluku prompt-funktiolla
const input = prompt('Anna positiivinen kokonaisluku kertotaulua varten:');

// 2. Muunnetaan käyttäjän syöte merkkijonosta numeroksi
const size = parseInt(input, 10);

const target = document.getElementById('target');

// Tarkistetaan syötteen kelvollisuus
if (!isNaN(size) && size >= 1) {
  // Aloitetaan HTML-taulukon rakentaminen
  let tableHtml = '<table border="1" cellpadding="8" style="border-collapse: collapse; text-align: center;">';

  // 3. Käytetään sisäkkäisiä for-silmukoita kertotaulun luomiseen
  // 4. Ulompi silmukka vastaa taulukon rivejä (1..size)
  for (let row = 1; row <= size; row++) {
    tableHtml += '<tr>';

    // 5. Sisempi silmukka vastaa sarakkeita (1..size)
    for (let col = 1; col <= size; col++) {
      // 6. Lasketaan rivi- ja sarakekohtainen tulo
      const product = row * col;
      // 7. Lisätään tulo taulukon soluun (td)
      tableHtml += `<td>${product}</td>`;
    }

    tableHtml += '</tr>';
  }

  tableHtml += '</table>';

  // Esitetään generoitu taulukko HTML-dokumentissa
  target.innerHTML = `
    <p>Kertotaulu lukuun <strong>${size}</strong> asti (${size} x ${size}):</p>
    ${tableHtml}
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Anna positiivinen kokonaisluku (vähintään 1).</p>';
}
