'use strict';

// 1. Pyydetään käyttäjältä positiivinen kokonaisluku
const input = prompt('Anna positiivinen kokonaisluku:');

// 2. Muunnetaan syöte kokonaisluvuksi (kymmenkantainen)
const n = parseInt(input, 10);

const target = document.getElementById('target');

// 3. Tarkistetaan, että syöte on positiivinen kokonaisluku (luonnollinen luku >= 1)
if (!isNaN(n) && n >= 1) {
  let sum = 0;
  const numbersList = [];

  // 4. Lasketaan summa for-silmukalla 1:stä annettuun lukuun n asti
  for (let i = 1; i <= n; i++) {
    sum += i;
    numbersList.push(i);
  }

  // 5. Tulostetaan summa ja laskutoimitus HTML-dokumenttiin
  target.innerHTML = `
    <p>Annettu luku: <strong>${n}</strong></p>
    <p>Laskutoimitus: ${numbersList.join(' + ')}</p>
    <p>Luonnollisten lukujen summa: <strong>${sum}</strong></p>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Syötä positiivinen kokonaisluku (vähintään 1).</p>';
}
