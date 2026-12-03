# Web-sovelluskehitys (WSK) - Viikon 1 tehtävät

Tämä repositorio sisältää kurssin **Web-sovelluskehitys** HTML ja Javascript tehtävät.

---

## Hakemistorakenne

```text
wsk-1-2/
├── index.html                   # Päävalikko, josta linkit kaikkiin tehtäviin
├── package.json                 # Projektiasetukset
├── .editorconfig                # Koodaustyylin yhteiset asetukset
├── .prettierrc.json             # Koodin automaattinen muotoilu
├── eslint.config.js             # Linttauksen säännöt
│
├── html-recap/                  # HTML-kertaustehtävä
│   ├── index.html               # Semanttinen HTML5-dokumentti
│   └── kuva.svg                 # Tehtävässä käytetty esimerkkikuva
│
├── css-recap/                   # CSS-kertaustehtävä
│   ├── index.html               # Muotoiltu HTML-sivu
│   ├── style.css                # Ulkoinen tyylitiedosto vaatimuksineen
│   └── kuva.svg                 # Muotoiltu kuva
│
├── js-recap-1/                  # JavaScript Recap 1: Valintarakenteet ja silmukat
│   ├── assignment1/             # Tehtävä 1: Lämpötilamuunnin (Celsius -> Fahrenheit & Kelvin)
│   ├── assignment2/             # Tehtävä 2: 2D-pisteiden välinen euklidinen etäisyys
│   ├── assignment3/             # Tehtävä 3: Kolmion luokittelu (&&, ||, !)
│   ├── assignment4/             # Tehtävä 4: Kurssiarvosanalaskuri (0-5)
│   ├── assignment5/             # Tehtävä 5: Luonnollisten lukujen summa for-silmukalla
│   └── assignment6/             # Tehtävä 6: Kertotaulukko sisäkkäisillä silmukoilla
│
└── js-recap-2/                  # JavaScript Recap 2: Taulukot ja funktiot
    ├── assignment1/             # Tehtävä 1: Taulukon perusteet (hedelmät, vihannekset)
    ├── assignment2/             # Tehtävä 2: Taulukko-operaatiot (push, includes, pop, sort)
    ├── assignment3/             # Tehtävä 3: Parillisten lukujen etsiminen for...of -silmukalla
    ├── assignment4/             # Tehtävä 4: sortArray-funktio (nouseva järjestys)
    ├── assignment5/             # Tehtävä 5: sortArray(numbers, order) nouseva/laskeva
    └── assignment6/             # Tehtävä 6: Elokuvien arviointisovellus (olioliteraalit)
```

---

## Tehtävien vaatimukset ja toteutus

### 1. HTML Recap (`html-recap/`)
- Sisältää otsikon (`<title>`), pääotsikon (`<h1>`), tekstikappaleen (`<p>`), linkin (`<a>`), kuvan (`<img>`), taulukon (`<table>`) ja listan (`<ul>`).
- Validi HTML5-standardin mukainen rakenne.

### 2. CSS Recap (`css-recap/`)
- Ulkoinen tyylitiedosto (`style.css`).
- Ei oletusfonttia (käytössä siisti `Segoe UI / sans-serif`).
- Linkin muokattu väri, alleviivauksen poisto ja selkeä `:hover`-tehoste.
- Kuvan reunus ja pyöristetyt kulmat (`border`, `border-radius`).
- Taulukon vuororivien taustavärit (`tbody tr:nth-child(even)`).
- Listan oletusmerkit poistettu (`list-style-type: none`).

### 3. JS Recap 1  - 20 / 20 pistettä.
- **Tehtävä 1 (2p):** Kysyy lämpötilan Celsius-asteina ja muuntaa sen kaavoilla:
  - F = (C * 9/5) + 32
  - K = C + 273.15
- **Tehtävä 2 (3p):** Kysyy kahden pisteen koordinaatit (x1, y1) ja (x2, y2) sekä laskee euklidisen etäisyyden kaavalla:
  - Distance = √((x2 - x1)^2 + (y2 - y1)^2)
- **Tehtävä 3 (3p):** Kysyy kolmion sivujen pituudet ja luokittelee sen tasasivuiseksi, tasakylkiseksi tai epäsäännölliseksi hyödyntäen `&&`, `||` ja `!` -operaattoreita.
- **Tehtävä 4 (3p):** Kysyy kurssin pistemäärän ja laskee arvosanan asteikolla 0–5.
- **Tehtävä 5 (3p):** Kysyy positiivisen kokonaisluvun ja laskee lukujen summan 1:stä annettuun lukuun `for`-silmukalla.
- **Tehtävä 6 (6p):** Generoi kertotaulukon sisäkkäisillä `for`-silmukoilla HTML-taulukoksi (`<table>`).

### 4. JS Recap 2 - 23 / 23 pistettä.
- **Tehtävä 1 (3p):** Hedelmätaulukko ja vihannestaulukko, taulukon pituus, indeksointi ja `push()`.
- **Tehtävä 2 (3p):** 5 numeron kysyminen ja taulukkoon tallennus, `includes()`, `pop()` ja numeerinen lajittelu `sort()`.
- **Tehtävä 3 (6p):** Numeroiden kysyminen `'done'`-syötteeseen asti ja parillisten lukujen poiminta `for...of` -silmukalla ja jakojäännösoperaattorilla `%`.
- **Tehtävä 4 (2p):** Puhdas `sortArray(numbers)` -funktio, joka palauttaa uuden nousevaan järjestykseen järjestetyn taulukon.
- **Tehtävä 5 (3p):** `sortArray(numbers, order)` -funktio, joka tukee sekä nousevaa (`'asc'`) että laskevaa (`'desc'`) järjestystä.
- **Tehtävä 6 (6p):** Elokuvien arviointisovellus, jossa elokuva kuvataan olioliteraalilla `{ title, rating }`, lajitellaan arvosanan mukaan ja esitetään paras elokuva sekä koko lista.
