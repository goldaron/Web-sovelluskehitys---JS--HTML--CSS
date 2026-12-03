'use strict';

// 1. Luodaan hedelmätaulukko ja alustetaan se viidellä arvolla
const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];

// 2. Tulostetaan hedelmätaulukon sisältö konsoliin
console.log('Fruits:', fruits);

// 3. Lasketaan ja tulostetaan hedelmätaulukon pituus konsoliin
console.log('Length of Fruits:', fruits.length);

// 4. Haetaan ja tulostetaan indeksiä 2 vastaava alkio (kolmas hedelmä)
console.log('Element at Index 2:', fruits[2]);

// 5. Haetaan ja tulostetaan viimeinen alkio pituutta (length - 1) hyödyntäen
console.log('Last Element of Fruits:', fruits[fruits.length - 1]);

// 6. Luodaan tyhjä taulukko vihanneksia varten
const vegetables = [];

// 7. Kysytään käyttäjältä kolme vihannesta yksi kerrallaan ja lisätään ne push()-metodilla
for (let i = 1; i <= 3; i++) {
  const veg = prompt(`Anna vihannes ${i}/3:`);
  if (veg && veg.trim() !== '') {
    vegetables.push(veg.trim());
  } else {
    vegetables.push(`Tuntematon ${i}`);
  }
}

// 8. Tulostetaan vihannestaulukon sisältö konsoliin
console.log('Vegetables:', vegetables);

// 9. Lasketaan ja tulostetaan vihannestaulukon pituus konsoliin
console.log('Length of Vegetables:', vegetables.length);

// Esitetään tulokset myös HTML-sivulla helppoa seurantaa varten
const target = document.getElementById('target');
target.innerHTML = `
  <h2>Tulokset (katso myös selaimen konsoli F12):</h2>
  <ul>
    <li><strong>Fruits:</strong> [${fruits.map(f => `"${f}"`).join(', ')}]</li>
    <li><strong>Length of Fruits:</strong> ${fruits.length}</li>
    <li><strong>Element at Index 2:</strong> "${fruits[2]}"</li>
    <li><strong>Last Element of Fruits:</strong> "${fruits[fruits.length - 1]}"</li>
    <li><strong>Vegetables:</strong> [${vegetables.map(v => `"${v}"`).join(', ')}]</li>
    <li><strong>Length of Vegetables:</strong> ${vegetables.length}</li>
  </ul>
`;
