# Madori: začetna stran (v0.1)

Statična stran brez ogrodja in brez build koraka: HTML, CSS in malo vanilla JavaScripta.

```
index.html          začetna stran
project.html        predloga za podrobnosti projekta (project.html?slug=...)
css/style.css       vsi slogi; barve in tipografska lestvica so na vrhu v :root
js/site.js          skupne funkcije (nalaganje podatkov, placeholderji, razkrivanje slik)
js/main.js          seznam projektov in kontaktni obrazec na začetni strani
js/project.js       stran s podrobnostmi projekta
data/projects.json  VSI projekti (ena datoteka za obe strani)
assets/projects/    slike projektov, ena mapa na projekt
docs/research.md    raziskava 10 strani
docs/design.md      oblikovalska obrazložitev
docs/research-shots posnetki zaslona iz raziskave
```

## Zagon na računalniku

Projekti se nalagajo iz `data/projects.json` z `fetch`, ki ne deluje, če `index.html` samo dvoklikneš (`file://`). Zaženi preprost lokalni strežnik v mapi projekta:

```bash
python3 -m http.server 8000
```

Nato odpri http://localhost:8000. Na pravem gostovanju (Netlify, GitHub Pages, Cloudflare Pages ...) deluje brez dodatnih nastavitev.

## Kako dodati projekt

1. Ustvari mapo `assets/projects/<slug>/`, npr. `assets/projects/vila-bled/`. `slug` piši z malimi črkami, brez šumnikov in presledkov (vezaj namesto presledka).
2. Vanjo daj slike, npr. `cover.jpg`, `01.jpg`, `02.jpg`. Priporočeno: JPG ali WebP, široke okoli 2000 px, do ~400 KB na sliko.
3. V `data/projects.json` dodaj nov zapis (vrstni red v datoteki = vrstni red na strani; številke 01, 02 ... se dodelijo samodejno):

```json
{
  "slug": "vila-bled",
  "title": "Vila ob jezeru",
  "location": "Bled",
  "type": "both",
  "year": 2026,
  "status": "planned",
  "cover": "assets/projects/vila-bled/cover.jpg",
  "coverAlt": "Render vile z jezerske strani ob mraku",
  "description": "Prvi odstavek opisa.\n\nDrugi odstavek (prazna vrstica, zapisana kot \\n\\n, začne nov odstavek).",
  "gallery": [
    { "src": "assets/projects/vila-bled/01.jpg", "alt": "Dnevni prostor s pogledom na jezero", "caption": "Dnevni prostor" },
    { "src": "assets/projects/vila-bled/02.jpg", "alt": "Kopalnica v kamnu", "caption": "" }
  ]
}
```

Polja:

| Polje | Vrednosti |
|---|---|
| `type` | `exterior` (zunanjost), `interior` (notranjost), `both` (oboje) |
| `status` | `built` (zgrajeno), `planned` (v načrtu) |
| `cover`, `gallery[].src` | pot do slike; prazen niz `""` pokaže placeholder |
| `alt` / `coverAlt` | kratek opis slike za bralnike zaslona in iskalnike (vedno izpolni) |
| `example` | `true` doda oznako "Primer" in opozorilo, da so fotografije ilustrativne; pri pravih projektih polje izbriši |
| `gallery[].size` | neobvezno: `full`, `left` ali `right`; preglasi samodejni ritem galerije |
| `gallery[].ratio` | neobvezno: razmerje izreza, npr. `"4 / 5"` za pokončne slike |

Galerija se izriše v ritmu: ena slika čez celo širino, nato par (širša levo, ožja pokončna desno), nato spet čez celo širino. Pokončne slike so zato najboljše na 3., 6. ... mestu.

Če pot do slike ni pravilna, se namesto pokvarjene slike pokaže placeholder, zato ob dodajanju preveri, da se render res prikaže.

## Kar je še začasno

- **Glavna slika v heroju** (`assets/hero.jpg`) in **slike vseh 5 projektov** so fotografije z Unsplasha (licenca Unsplash, komercialna raba dovoljena), ne naši renderji. Zato imajo oznako "Ilustrativni prikaz" oziroma "Primer". Seznam virov je v `assets/CREDITS.md`.
- **Projekti** v `data/projects.json` so izmišljeni primeri (`"example": true`). Ko dodaš prave, izbriši primere in opombo pod naslovom "Izbrani projekti" v `index.html`.
- **E-poštni naslov** `info@madori.si` (v `index.html` in `js/site.js`, konstanta `CONTACT_EMAIL`). Ne vem, ali ta domena obstaja ali je prosta.
- **Wordmark** "madori" (navaden tekst v glavi obeh strani).
- **"Ogled v brskalniku"** v razdelku Tehnologija: preveri, da je pregledovalnik res pripravljen za stranke.

## Kontaktni obrazec

Zaledja ni. Obrazec pošilja polja `name`, `email`, `message` (in skrito polje `_gotcha` proti spamu). Za povezavo z zunanjo storitvijo (npr. Formspree, Basin, Getform) vpiši njen URL v atribut `action` obrazca v `index.html`:

```html
<form class="contact-form" id="contact-form" action="https://formspree.io/f/TVOJ-ID" method="POST" novalidate>
```

`js/main.js` ga nato pošlje s `fetch` (brez ponovnega nalaganja strani) in pokaže potrditev. Dokler je `action` prazen, obrazec obiskovalcu pove, naj piše na e-poštni naslov.

## Pisave, barve, gibanje

- Pisava Hanken Grotesk se nalaga z Google Fonts (povezava v `<head>` obeh HTML datotek).
- Stran je narejena samo za računalnik (širina 1280 px). V ožjem oknu jo `js/site.js` sorazmerno pomanjša, postavitve za telefon ni.
- **Vrh strani** (`js/hero.js`): oblak točk je narisan v kodi in ni pravi lidar, kartica katastra je izmišljen primer. Oboje zamenjaj s pravim modelom.
- Barve in velikosti pisave spreminjaš na vrhu `css/style.css` (`:root`).
- Razkrivanje slik ob pomikanju se samodejno izklopi, če ima obiskovalec v sistemu vklopljeno zmanjšano gibanje.
