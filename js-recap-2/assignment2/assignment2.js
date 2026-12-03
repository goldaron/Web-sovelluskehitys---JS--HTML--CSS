'use strict';

// 1. Luodaan tyhjä taulukko numeroille
const numbers = [];

// 2. Kysytään käyttäjältä viisi numeroa ja lisätään ne taulukkoon push()-metodilla
for (let i = 1; i <= 5; i++) {
  const numInput = prompt(`Syötä numero ${i}/5:`);
  const num = parseFloat(numInput);
  if (!isNaN(num)) {
    numbers.push(num);
  } else {
    numbers.push(0); // Oletusarvo, jos syöte ei ollut numero
  }
}

// 3. Esitetään taulukon alkuperäinen sisältö
console.log('Numbers:', numbers);

// 4. Kysytään etsittävä numero ja tarkistetaan sen löytyminen includes()-metodilla
const searchInput = prompt('Syötä etsittävä numero:');
const searchNum = parseFloat(searchInput);
const isFound = numbers.includes(searchNum);

// 5. Määritetään viesti sen mukaan, löytyikö numero
let searchMessage = '';
if (isFound) {
  searchMessage = `Numero ${searchNum} löytyy taulukosta!`;
} else {
  searchMessage = `Numeroa ${searchNum} ei löytynyt taulukosta.`;
}
console.log(searchMessage);

// 6. Poistetaan taulukon viimeinen numero pop()-metodilla
const removedNumber = numbers.pop();
console.log('Poistettu numero:', removedNumber);

// 7. Esitetään päivitetty taulukko
console.log('Updated Numbers:', numbers);

// 8. Järjestetään taulukko nousevaan numerojärjestykseen vertailufunktiolla (a, b) => a - b
numbers.sort((a, b) => a - b);

// 9. Esitetään järjestetty taulukko
console.log('Sorted Numbers:', numbers);

// Esitetään kaikki vaiheet selkeästi myös HTML-sivulla
const target = document.getElementById('target');
target.innerHTML = `
  <h2>Taulukko-operaatioiden tulokset:</h2>
  <p><strong>Alkuperäinen taulukko:</strong> [${numbers.concat(removedNumber).join(', ')}]</p>
  <p><strong>Etsintätulos (includes):</strong> ${searchMessage}</p>
  <p><strong>Viimeinen numero poistettu (pop):</strong> ${removedNumber}</p>
  <p><strong>Päivitetty taulukko pop()-kutsun jälkeen:</strong> [${numbers.join(', ')}]</p>
  <p><strong>Nousevaan järjestykseen järjestetty taulukko (sort):</strong> [${numbers.join(', ')}]</p>
`;
