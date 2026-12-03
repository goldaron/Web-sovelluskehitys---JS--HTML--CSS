'use strict';

// 1. Pyydetään kahden pisteen koordinaatit (x1, y1) ja (x2, y2) neljällä prompt-kutsulla
const x1Input = prompt('Anna ensimmäisen pisteen X-koordinaatti (x1):');
const y1Input = prompt('Anna ensimmäisen pisteen Y-koordinaatti (y1):');
const x2Input = prompt('Anna toisen pisteen X-koordinaatti (x2):');
const y2Input = prompt('Anna toisen pisteen Y-koordinaatti (y2):');

// 2. Muunnetaan syötteet liukuluvuiksi
const x1 = parseFloat(x1Input);
const y1 = parseFloat(y1Input);
const x2 = parseFloat(x2Input);
const y2 = parseFloat(y2Input);

// Etsitään HTML-dokumentista kohde-elementti
const target = document.getElementById('target');

// 3. Tarkistetaan, että kaikki neljä arvoa ovat kelvollisia numeroita
if (!isNaN(x1) && !isNaN(y1) && !isNaN(x2) && !isNaN(y2)) {
  // 4. Lasketaan euklidinen etäisyys kaavalla: Distance = √((x2 - x1)^2 + (y2 - y1)^2)
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // 5. Esitetään tulos HTML-dokumentissa
  target.innerHTML = `
    <p>Piste 1: <strong>(${x1}, ${y1})</strong></p>
    <p>Piste 2: <strong>(${x2}, ${y2})</strong></p>
    <p>Pisteiden välinen etäisyys: <strong>${distance.toFixed(4)}</strong></p>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Kaikkien annettujen koordinaattien tulee olla numeroita.</p>';
}
