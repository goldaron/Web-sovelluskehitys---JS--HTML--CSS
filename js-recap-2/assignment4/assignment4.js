'use strict';

/**
 * Funktio sortArray ottaa parametrina lukutaulukon ja palauttaa
 * uuden taulukon, jossa luvut on järjestetty nousevaan järjestykseen.
 *
 * @param {number[]} numbers - Järjestettävä lukutaulukko
 * @returns {number[]} Uusi järjestetty taulukko
 */
function sortArray(numbers) {
  // Luodaan taulukosta kopio [...numbers] (spread-operaattorilla),
  // jotta alkuperäistä taulukkoa ei muokata (puhdas funktio).
  return [...numbers].sort((a, b) => a - b);
}

// Kovakoodattu esimerkkitaulukko tehtävänannon mukaisesti
const originalNumbers = [42, 7, 19, 3, 88, 12, 1, 55];

// Kutsutaan funktiota
const sortedNumbers = sortArray(originalNumbers);

// Tulostetaan alkuperäinen ja järjestetty taulukko konsoliin
console.log('Alkuperäinen taulukko (Original):', originalNumbers);
console.log('Järjestetty taulukko (Sorted):', sortedNumbers);

// Esitetään tulokset myös HTML-sivulla
const target = document.getElementById('target');
target.innerHTML = `
  <h2>Taulukon järjestäminen (sortArray -funktio):</h2>
  <p><strong>Alkuperäinen taulukko:</strong> [${originalNumbers.join(', ')}]</p>
  <p><strong>Järjestetty taulukko (nouseva):</strong> [${sortedNumbers.join(', ')}]</p>
`;
