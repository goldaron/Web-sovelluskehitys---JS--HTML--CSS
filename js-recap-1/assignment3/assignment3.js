'use strict';

// 1. Pyydetään käyttäjältä kolmion kolmen sivun pituudet
const aInput = prompt('Anna kolmion 1. sivun pituus:');
const bInput = prompt('Anna kolmion 2. sivun pituus:');
const cInput = prompt('Anna kolmion 3. sivun pituus:');

// 2. Muunnetaan syötteet liukuluvuiksi
const a = parseFloat(aInput);
const b = parseFloat(bInput);
const c = parseFloat(cInput);

const target = document.getElementById('target');

// Tarkistetaan, että kaikki sivut ovat positiivisia numeroita
if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0) {
  let triangleType = '';

  // 3. Kolmion luokittelu käyttäen loogisia operaattoreita &&, || ja !
  // Tasasivuinen (equilateral): Kaikki kolme sivua ovat yhtä pitkiä
  if (a === b && b === c) {
    triangleType = 'Tasasivuinen kolmio (equilateral) - Kaikki sivut ovat yhtä pitkiä.';
  }
  // Tasakylkinen (isosceles): Kaksi sivua ovat yhtä pitkiä, mutta EI kaikki kolme
  else if ((a === b || a === c || b === c) && !(a === b && b === c)) {
    triangleType = 'Tasakylkinen kolmio (isosceles) - Kaksi sivua ovat yhtä pitkiä.';
  }
  // Epäsäännöllinen (scalene): Mikään sivuista ei ole yhtä pitkä
  else if (!(a === b || a === c || b === c)) {
    triangleType = 'Epasäännöllinen kolmio (scalene) - Kaikki sivut ovat eripituisia.';
  }

  // 4. Tulostetaan tulos HTML-dokumenttiin
  target.innerHTML = `
    <p>Sivujen pituudet: <strong>a = ${a}, b = ${b}, c = ${c}</strong></p>
    <p>Kolmion tyyppi: <strong>${triangleType}</strong></p>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Kaikkien sivujen tulee olla positiivisia numeroita.</p>';
}
