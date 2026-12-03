'use strict';

/**
 * 1. Funktio sortArray ottaa kaksi parametria:
 *    - numbers: lukutaulukko
 *    - order: merkkijono, joka määrää järjestyksen ("asc" tai "desc")
 *
 * @param {number[]} numbers - Lukutaulukko
 * @param {'asc'|'desc'} order - 'asc' (nouseva) tai 'desc' (laskeva)
 * @returns {number[]} Uusi järjestetty taulukko
 */
function sortArray(numbers, order) {
  // 4. Luodaan uusi taulukko kopioimalla alkuperäinen [...numbers]
  const copy = [...numbers];

  // 2. Jos order on 'asc', järjestetään nousevaan järjestykseen
  if (order === 'asc') {
    return copy.sort((a, b) => a - b);
  }
  // 3. Jos order on 'desc', järjestetään laskevaan järjestykseen
  else if (order === 'desc') {
    return copy.sort((a, b) => b - a);
  }

  // Jos järjestystä ei tunnisteta, palautetaan kopio sellaisenaan
  return copy;
}

// 5. Testataan funktiota tehtävänannon esimerkkitaulukolla ja eri järjestyksillä
const numbers = [5, 2, 8, 1, 9];

const ascSorted = sortArray(numbers, 'asc');
const descSorted = sortArray(numbers, 'desc');

// Tulostetaan tulokset konsoliin
console.log('Alkuperäinen:', numbers);
console.log('sortArray(numbers, "asc"):', ascSorted); // [1, 2, 5, 8, 9]
console.log('sortArray(numbers, "desc"):', descSorted); // [9, 8, 5, 2, 1]

// Esitetään tulokset HTML-sivulla
const target = document.getElementById('target');
target.innerHTML = `
  <h2>Tulokset:</h2>
  <p><strong>Alkuperäinen taulukko:</strong> [${numbers.join(', ')}]</p>
  <p><strong>Nouseva järjestys ("asc"):</strong> [${ascSorted.join(', ')}]</p>
  <p><strong>Laskeva järjestys ("desc"):</strong> [${descSorted.join(', ')}]</p>
`;
