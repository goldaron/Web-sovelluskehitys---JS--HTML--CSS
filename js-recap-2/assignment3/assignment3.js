'use strict';

// 1. Määritellään tyhjä taulukko käyttäjän syöttämiä numeroita varten
const numbers = [];

// 2. Kysytään käyttäjältä numeroita while-silmukassa, kunnes käyttäjä syöttää 'done' tai peruu
while (true) {
  const input = prompt("Syötä luku (tai kirjoita 'done' lopettaaksesi):");

  // Jos käyttäjä painaa Peruuta (null) tai kirjoittaa 'done'
  if (input === null || input.trim().toLowerCase() === 'done') {
    break;
  }

  const num = parseFloat(input);
  if (!isNaN(num)) {
    numbers.push(num);
  } else {
    alert('Syöte ei ollut numero, yritä uudelleen.');
  }
}

// Taulukko parillisten lukujen tallettamiseen
const evenNumbers = [];

// 3. Käytetään for...of -silmukkaa taulukon arvojen läpikäyntiin
for (const num of numbers) {
  // 4. Tarkistetaan jakojäännösoperaattorilla (%), onko luku parillinen
  if (num % 2 === 0) {
    // 5. Jos luku on parillinen, lisätään se parillisten listaan
    evenNumbers.push(num);
  }
}

const target = document.getElementById('target');

// Tulostetaan tulos sivulle: joko parilliset luvut tai "None"
let resultText = '';
if (evenNumbers.length > 0) {
  resultText = evenNumbers.join(', ');
} else {
  resultText = 'None';
}

// 6. Näytetään lopputulos ja ilmoitus ohjelman päättymisestä
target.innerHTML = `
  <h2>Syötetyt luvut:</h2>
  <p>[${numbers.join(', ')}]</p>
  <h2>Parilliset luvut (for...of -silmukalla suodatettu):</h2>
  <p><strong>Even Numbers:</strong> ${resultText}</p>
  <p><em>Ohjelman suoritus on päättynyt.</em></p>
`;
