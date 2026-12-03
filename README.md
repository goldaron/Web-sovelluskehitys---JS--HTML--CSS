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
├── js-recap-2/                  # JavaScript Recap 2: Taulukot ja funktiot
│   ├── assignment1/             # Tehtävä 1: Taulukon perusteet (hedelmät, vihannekset)
│   ├── assignment2/             # Tehtävä 2: Taulukko-operaatiot (push, includes, pop, sort)
│   ├── assignment3/             # Tehtävä 3: Parillisten lukujen etsiminen for...of -silmukalla
│   ├── assignment4/             # Tehtävä 4: sortArray-funktio (nouseva järjestys)
│   ├── assignment5/             # Tehtävä 5: sortArray(numbers, order) nouseva/laskeva
│   └── assignment6/             # Tehtävä 6: Elokuvien arviointisovellus (olioliteraalit)
│
├── js-recap-3/                  # JavaScript Recap 3: BOM & DOM
│   └── dom-assignments/
│       ├── t1/                  # Tehtävä 1: Todo-lista insertAdjacentHTML-metodilla
│       ├── t2/                  # Tehtävä 2: Todo-lista DOM-metodeilla (createElement)
│       ├── t3/                  # Tehtävä 3: BOM-tiedot ja suomenkielinen päiväys/aika
│       ├── t4/                  # Tehtävä 4: Ravintoloiden järjestäminen etäisyyden mukaan
│       └── t5/                  # Tehtävä 5: Ravintolat Leaflet-kartalla
│
├── js-recap-4/                  # JavaScript Recap 4: Event Handling
│   └── event-assignments/
│       ├── t1/                  # Tehtävä 1: Interaktiivinen Todo-lista (päivitys, poisto, lisäysmodaali)
│       └── t2/                  # Tehtävä 2: Ravintolat aakkosjärjestyksessä, korostus ja modaali
│
└── js-recap-5/                  # JavaScript Recap 5: AJAX & Fetch API
    ├── t1/                      # Tehtävä 1: GET-pyyntö (Reqres API)
    ├── t2/                      # Tehtävä 2: POST-pyyntö (Reqres API)
    ├── t3/                      # Tehtävä 3: Virheenkäsittely (try/catch)
    ├── t4/                      # Tehtävä 4: Yleiskäyttöinen fetchData-funktio
    └── t5/                      # Tehtävä 5: Ravintolasovellus ja päivän ruokalista (Metropolia API)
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

### 5. JS Recap 3 - 22 / 22 pistettä.
- **Tehtävä 1 (4p):** Todo-listan kohteiden lisääminen `<ul>`-elementtiin `insertAdjacentHTML`-metodilla (`checked` huomioiden).
- **Tehtävä 2 (4p):** Todo-listan rakentaminen DOM-metodeilla (`document.createElement`, `htmlFor`, `appendChild`).
- **Tehtävä 3 (5p):** Käyttäjän selaimen, käyttöjärjestelmän, näytön mittojen, selaimen käytettävissä olevan tilan sekä suomenkielisen päivämäärän ja kellonajan tulostaminen `#target`-elementtiin BOM-rajapinnan avulla.
- **Tehtävä 4 (5p):** Käyttäjän sijainnin selvittäminen Geolocation API:lla ja ravintoloiden järjestäminen lähimmästä kauimpaan euklidisen etäisyyden perusteella.
- **Tehtävä 5 (4p):** Ravintoloiden esittäminen Leaflet-kartalla markkereina, joiden popup näyttää nimen (`<h3>`) ja osoitteen (`<p>`).

### 6. JS Recap 4 - 24 / 24 pistettä.
- **Tehtävä 1 (12p):** Interaktiivinen Todo-lista:
  - Valintaruudun tilan päivitys `todoList`-taulukkoon ja konsolitulostus (2p).
  - Poistopainike jokaiselle riville, alkion poisto taulukosta sekä DOM:sta `removeChild`-metodilla (4p).
  - "Add Todo Item" -painike, joka avaa `<dialog>`-modaalin uuden tehtävän lisäämiseksi (`completed: false`) (6p).
- **Tehtävä 2 (12p):** Ravintolat aakkosjärjestyksessä, rivin eksklusiivinen `.highlight`-korostus `classList`-rajapinnalla sekä tyylitelty `<dialog>`-modaali ravintolan tarkemmille tiedoille (nimi, osoite, postinumero, kaupunki, puhelinnumero, yritys).

### 7. JS Recap 5 - 24 / 24 pistettä.
- **Tehtävä 1 (2p):** GET-pyyntö `async/await`-syntaksilla ja Fetch API:lla (`https://reqres.in/api/users/1`, `x-api-key`-otsikko).
- **Tehtävä 2 (3p):** POST-pyyntö JSON-datalla (`https://reqres.in/api/users`) ja vastauksen lokitus konsoliin.
- **Tehtävä 3 (4p):** Virheenkäsittely `try/catch`-lohkolla olemattomaan osoitteeseen (`https://reqres.in/api/unknown/23`) tehdyssä pyynnössä.
- **Tehtävä 4 (5p):** Uudelleenkäytettävä `fetchData(url, options)`-apufunktio, joka tarkistaa HTTP-vastauksen tilan, heittää virheen epäonnistuessaan ja palauttaa JSON-lupauksen.
- **Tehtävä 5 (10p):** Ravintolasovelluksen laajentaminen Metropolia Restaurant API:lla: ravintoloiden haku API:sta, klikatun ravintolan päivän ruokalistan haku erillisellä AJAX-kutsulla, tietojen ja ruokalistan esittäminen modaalissa, virheenkäsittely sekä responsiivinen CSS-tyylittely.
