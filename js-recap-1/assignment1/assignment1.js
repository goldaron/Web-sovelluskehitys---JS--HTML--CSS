'use strict';

// 1. Pyydetään käyttäjältä lämpötila Celsius-asteina prompt-funktiolla
const celsiusInput = prompt('Anna lämpötila Celsius-asteina:');

// 2. Muunnetaan syötetty merkkijono numeroksi (liukuluvuksi)
const celsius = parseFloat(celsiusInput);

// 3. Etsitään HTML-dokumentista kohde-elementti tulosten näyttämistä varten
const target = document.getElementById('target');

// 4. Tarkistetaan, että käyttäjä antoi kelvollisen numeron
if (!isNaN(celsius)) {
  // Lasketaan Fahrenheit kaavalla: F = (C * 9/5) + 32
  const fahrenheit = (celsius * 9 / 5) + 32;

  // Lasketaan Kelvin kaavalla: K = C + 273.15
  const kelvin = celsius + 273.15;

  // 5. Esitetään lasketut lämpötilat HTML-dokumentissa
  target.innerHTML = `
    <p>Syötetty lämpötila: <strong>${celsius} °C</strong></p>
    <p>Lämpötila Fahrenheit-asteina: <strong>${fahrenheit.toFixed(2)} °F</strong></p>
    <p>Lämpötila Kelvin-asteina: <strong>${kelvin.toFixed(2)} K</strong></p>
  `;
} else {
  target.innerHTML = '<p style="color: red;">Virhe: Syötetty arvo ei ollut kelvollinen numero.</p>';
}
