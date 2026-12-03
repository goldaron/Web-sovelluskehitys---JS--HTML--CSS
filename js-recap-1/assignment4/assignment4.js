'use strict';

// 1. Pyydetään käyttäjältä kurssiarvioinnin pistemäärä
const scoreInput = prompt('Syötä kurssiarvioinnin pistemäärä (0-100):');

// 2. Muunnetaan syöte liukuluvuksi tai kokonaisluvuksi
const score = parseFloat(scoreInput);

const target = document.getElementById('target');

// 3. Tarkistetaan, että pisteet ovat numero ja välillä 0-100
if (!isNaN(score) && score >= 0 && score <= 100) {
  let grade;

  // 4. Määritetään arvosana annettujen rajojen mukaan
  if (score <= 39) {
    grade = 0;
  } else if (score <= 51) {
    grade = 1;
  } else if (score <= 63) {
    grade = 2;
  } else if (score <= 75) {
    grade = 3;
  } else if (score <= 87) {
    grade = 4;
  } else {
    grade = 5;
  }

  // 5. Tulostetaan arvosana HTML-dokumenttiin
  target.innerHTML = `
    <p>Pistemäärä: <strong>${score} / 100</strong></p>
    <p>Saatu arvosana: <strong>${grade}</strong></p>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Syötä kelvollinen pistemäärä väliltä 0 - 100.</p>';
}
