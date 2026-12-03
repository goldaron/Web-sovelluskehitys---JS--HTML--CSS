'use strict';

// 2. Pyydetään käyttäjältä arvioitavien elokuvien määrä
const countInput = prompt('Kuinka monta elokuvaa haluat arvioida?');
const count = parseInt(countInput, 10);

// Taulukko elokuvaolioille
const movies = [];

const target = document.getElementById('target');

if (!isNaN(count) && count > 0) {
  // 3. Kerätään silmukassa kunkin elokuvan tiedot (nimi ja arvosana 1-5)
  for (let i = 1; i <= count; i++) {
    const title = prompt(`Anna elokuvan ${i}/${count} nimi:`) || `Elokuva ${i}`;
    let rating = parseFloat(prompt(`Anna arvosana elokuvalle "${title}" (1-5):`));

    // Varmistetaan, että arvosana on kelvollinen luku väliltä 1-5
    if (isNaN(rating) || rating < 1) {
      rating = 1;
    } else if (rating > 5) {
      rating = 5;
    }

    // 1. Käytetään olioliteraalia { title, rating } kuvaamaan kutakin elokuvaa
    const movie = {
      title: title.trim(),
      rating: rating,
    };

    movies.push(movie);
  }

  // 4. Järjestetään elokuvaoliot arvosanan mukaan korkeimmasta matalimpaan (descending)
  movies.sort((a, b) => b.rating - a.rating);

  // 5. Määritetään parhaan arvosanan saanut elokuva (järjestetyn taulukon ensimmäinen alkio)
  const bestMovie = movies[0];

  // 6. Näytetään järjestetty lista ja paras elokuva HTML-dokumentissa
  let listItems = '';
  for (const m of movies) {
    listItems += `<li><strong>${m.title}</strong> - Arvosana: ${m.rating} / 5</li>`;
  }

  target.innerHTML = `
    <h2>Korkeimman arvosanan saanut elokuva:</h2>
    <p style="font-size: 1.2rem; color: #2b6cb0;">
      🏆 <strong>${bestMovie.title}</strong> (${bestMovie.rating} / 5)
    </p>

    <h2>Kaikki arvioidut elokuvat (järjestettynä parhaasta heikoimpaan):</h2>
    <ol>
      ${listItems}
    </ol>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Syötä positiivinen lukumäärä arvioitaville elokuville.</p>';
}
