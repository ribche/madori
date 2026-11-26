# Raziskava: spletne strani arhitekturnih in vizualizacijskih studiev

Datum: 26. 11. 2026

## Metoda

- Strani sem odprl v pravem brskalniku (Chromium, vgrajen brskalnik v aplikaciji Claude) z emuliranim oknom **1440 × 900** (namizje) in **390 × 844** (mobilno). Za vsako stran sem naredil posnetke vrha strani in vsaj enega razdelka nižje.
- Poleg posnetkov sem s skripto v strani prebral dejanske izračunane sloge: pisave (`font-family`), velikosti in debelino naslovov, barvo ozadja in besedila, navigacijske povezave in vrstni red naslovov. Številke v tabelah (npr. `42px / 700`) so iz tega branja, ne ocena na oko.
- Posnetki so v `docs/research-shots/` (ime datoteke = številka strani, širina, del strani).
- **Omejitve, ki jih moraš poznati:**
  - Namizni posnetki so pomanjšani (podokno brskalnika je ožje od 1440px), zato so slike manjše, postavitev pa je prava.
  - `zoomvp.com` (dunajski vizualizacijski studio) se v 50 s ni naložil, `plomp.com` pa je zdaj parkirana domena. Obe sem izločil in ju nadomestil z drugima.
  - Brick Visual ima nalagalnik (preloader) in video, ki se v 10 s nista prikazala; posnetek kaže samo črn zaslon z logotipom. Strukturo strani sem zato prebral iz besedila strani.
  - Obnašanja ob prehodu z miško nisem sistematično preverjal na vsaki strani; kjer ga nisem videl, piše "ni preverjeno".

Pregledane strani (10):

| # | Studio | Država | Vrsta |
|---|---|---|---|
| 1 | LUX-A arhitekturni biro (lux-a.com) | Slovenija | arhitektura |
| 2 | OFIS arhitekti (ofis.si) | Slovenija | arhitektura |
| 3 | dekleva gregorič architects (dekleva-gregoric.com) | Slovenija | arhitektura |
| 4 | Sadar+Vuga (sadarvuga.com) | Slovenija | arhitektura |
| 5 | querkraft (querkraft.at) | Avstrija | arhitektura |
| 6 | Delugan Meissl / DMAA (dmaa.at) | Avstrija | arhitektura |
| 7 | MIR (mir.no) | Norveška | vizualizacija |
| 8 | Snøhetta (snohetta.com) | Norveška | arhitektura, krajina, notranjost |
| 9 | Brick Visual (brickvisual.com) | Madžarska / mednarodno | vizualizacija |
| 10 | Binyan Studios (binyanstudios.com) | mednarodno | vizualizacija, nepremičninski marketing |

---

## 1. Tabele po straneh

### 1. LUX-A (lux-a.com)

| Vidik | Opažanje |
|---|---|
| Navigacija | Logotip levo, 7 vidnih povezav desno, razdeljenih po tipu objekta (Stanovanjske hiše, Notranje oblikovanje, Ostali objekti ▾, Prenove, Reference, Arhitekturne nagrade, Kontakti). Na mobilnem hamburger. |
| Vrstni red razdelkov | Hero render čez celo širino z naslovom v temnem poševnem traku → Storitve (4 kartice s sliko, besedilom in gumbom "Preberi več") → "Vaš življenjski projekt" (fotografija + besedilo) → O ekipi → Reference (3 projekti) → Obrazec za ponudbo → temna noga. |
| Predstavitev projektov | Mreža kartic s sliko, naslovom in gumbom; reference kot trije projekti v vrsti. |
| Tipografija | Ena pisava: **Raleway** (sans). H1 32px/700, H2 38px/700, telo 17px. Brez malih velikih črk. |
| Barve | Bela, skoraj črna (#111), svetlo siva (#EDEDED) za izmenične pasove. Brez poudarne barve. |
| Prazen prostor | Srednje; vsebina v ozkem vsebniku, veliko pasov. |
| Slike | Hero render je močan; v nadaljevanju mešanica renderjev in stock fotografij (družina, sestanek). |
| Gibanje | Ni opaznega (WordPress/Divi tema). |
| Noga in kontakt | Dolg obrazec s soglasjem GDPR, nato temna noga v treh stolpcih: logotip in opis, sedež z naslovom, telefon in e-pošta. |
| Posnetki | `01-lux-a-1440-*.jpg`, `01-lux-a-390-*.jpg` |

### 2. OFIS (ofis.si)

| Vidik | Opažanje |
|---|---|
| Navigacija | Na vstopni strani je ni. Celozaslonska slika je "vrata" v stran. |
| Vrstni red razdelkov | Ena sama celozaslonska fotografija (na namizju in mobilnem druga slika). Višina strani = višina okna. |
| Predstavitev projektov | Ena slika čez cel zaslon, brez besedila. |
| Tipografija | Na vstopni strani ni vidnega besedila. |
| Barve | Določa jih fotografija (tukaj sivi les). |
| Prazen prostor | Ni ga, slika zapolni vse. |
| Slike | Fotografija detajla v visokem kontrastu, brez napisa. |
| Gibanje | Ni opaznega. |
| Noga in kontakt | Na vstopni strani ju ni. |
| Posnetki | `02-ofis-1440.jpg`, `02-ofis-390.jpg` |

### 3. dekleva gregorič architects (dekleva-gregoric.com)

| Vidik | Opažanje |
|---|---|
| Navigacija | Ime studia levo (male črke), desno 4 kratke povezave z malimi velikimi črkami: WORK, STUDIO, NEWS, EN/SI. Filtri po tipu (ALL, HOUSES, HOUSING, PUBLIC ...). Na mobilnem ime centrirano, ikona menija nad njim. |
| Vrstni red razdelkov | Začetna stran **je** mreža projektov. Ni hero besedila. |
| Predstavitev projektov | Enakomerna mreža 3 stolpcev (mobilno 2) kvadratnih fotografij, pod vsako naslov z velikimi črkami in razmikom. 60 slik na strani. Hover: ni preverjeno. |
| Tipografija | **Roboto** 300 (light), 12px telo, naslovi projektov z velikimi črkami in širokim razmikom. Logotip v drugi pisavi. |
| Barve | Bela, skoraj črna (#121212). Brez poudarka. |
| Prazen prostor | Velik zgornji rob, ozki razmiki med slikami. |
| Slike | Arhitekturne fotografije in nekaj renderjev v enakem kvadratnem izrezu. |
| Gibanje | Ni opaznega. |
| Noga in kontakt | Kratka vrstica s copyrightom. Kontakt v ločeni podstrani. |
| Posnetki | `03-dekleva-gregoric-*.jpg` |

### 4. Sadar+Vuga (sadarvuga.com)

| Vidik | Opažanje |
|---|---|
| Navigacija | Logotip (zložen v dve vrstici) levo zgoraj; desno news, about, slo. Levo spodaj fiksen seznam kategorij (Selected, All projects, Living, Work, Culture ...). |
| Vrstni red razdelkov | Navpičen tok projektov: drobna oznaka (ime projekta) nad veliko sliko, ena za drugo. |
| Predstavitev projektov | Seznam, ena velika slika na vrstico, poravnana v sredinski stolpec, naslov v majhni krepki pisavi nad sliko. |
| Tipografija | **Neue Haas Grotesk** Medium, 13px, vse enake velikosti, razen logotipa. |
| Barve | Ozadje je **močno rumeno** (#FFF316), črno besedilo. Edina stran v raziskavi z izrazito barvo. |
| Prazen prostor | Velik med projekti, slike ne segajo do roba. |
| Slike | Fotografije realiziranih stavb, brez napisov na sliki. |
| Gibanje | Ni opaznega. |
| Noga in kontakt | Na začetni strani ni vidne noge; kontakt pod "about". |
| Posnetki | `04-sadar-vuga-*.jpg` |

### 5. querkraft (querkraft.at)

| Vidik | Opažanje |
|---|---|
| Navigacija | Velike povezave v krepki pisavi z malimi črkami levo (info, projekte, news, suche, de/en), logotip desno. Na mobilnem hamburger levo, logotip desno. |
| Vrstni red razdelkov | Drsnik celozaslonskih fotografij projektov z naslovom v spodnjem levem kotu → mreža novic in "community highlights". |
| Predstavitev projektov | Slika čez cel zaslon, belo krepko besedilo neposredno na sliki. Novice kot gosta mreža manjših slik (vključno z logotipi nagrad). |
| Tipografija | **Futura** (Book in Bold), H1 40px, vse z malimi črkami. Zelo prepoznaven glas. |
| Barve | Bela, temno siva (#333). Barve prinašajo slike. |
| Prazen prostor | Majhen; stran je gosta. |
| Slike | Fotografije realiziranih stavb, v novicah plakati in logotipi. |
| Gibanje | Drsnik v heroju. |
| Noga in kontakt | Kontakt v meniju "info". |
| Posnetki | `05-querkraft-*.jpg` |

### 6. Delugan Meissl Associated Architects (dmaa.at)

| Vidik | Opažanje |
|---|---|
| Navigacija | DMAA levo, Work in Office ob njem, Magazine na sredini, desno drobne povezave z velikimi črkami (Instagram, Press, Search). Mobilno: velik logotip in hamburger. |
| Vrstni red razdelkov | Dolg navpičen tok (23.000px) velikih slik projektov z vmesnimi okvirjenimi bloki revije ("AND Magazine"). |
| Predstavitev projektov | Velike slike skoraj čez celo širino, z ozkim robom. Med njimi uredniški bloki v tankem črnem okvirju. |
| Tipografija | **ABC Diatype** + **ABC Diatype Mono** za metapodatke. Drobno telo (10px). Mono za oznake je natančna, "tehnična" podrobnost. |
| Barve | Bela, črna. Tanke črne obrobe. |
| Prazen prostor | Ozki robovi, slike dominirajo. |
| Slike | Renderji (natečajni projekti) in fotografije v istem toku, brez razlikovanja. |
| Gibanje | Ni opaznega. |
| Noga in kontakt | Na dnu dolgega toka; kontakt pod "Office". |
| Posnetki | `06-dmaa-*.jpg` |

### 7. MIR (mir.no), vizualizacijski studio

| Vidik | Opažanje |
|---|---|
| Navigacija | Majhen rdeč ročno napisan logotip levo zgoraj, pod njim navpičen seznam 4 povezav (Work, Archive, Info, Mirseum) v drobni pisavi. Na mobilnem samo ikona menija. |
| Vrstni red razdelkov | En stavek čez sredino praznega zaslona ("Mir means peace. We make renders of architecture and landscapes.") → navpičen tok velikih renderjev. |
| Predstavitev projektov | Renderji skoraj čez celo širino, eden za drugim; ime studia/arhitekta in naslov projekta centrirano na sliki. Slike se naložijo leno (lazy). |
| Tipografija | **Nimbus Sans** (grotesk) 42px/700 za stavek; **Sabon Next** (serif) za del besedil. Edina stran v raziskavi, ki kombinira serif in sans. |
| Barve | Bela, temno siva (#333), rdeč logotip. |
| Prazen prostor | Ogromen na začetku: prvi zaslon je skoraj prazen. |
| Slike | Atmosferski renderji (svetloba, vreme, megla). Delo je jasno glavni junak. |
| Gibanje | Leno nalaganje; ob pomikanju se slike pojavijo z zamikom. |
| Noga in kontakt | Kontakt v "Info". |
| Posnetki | `07-mir-*.jpg` |

### 8. Snøhetta (snohetta.com)

| Vidik | Opažanje |
|---|---|
| Navigacija | Ime levo, "Menu" na sredini, ikona desno. Meni se odpre čez stran (People, Process, Projects, News, About ...). |
| Vrstni red razdelkov | Velik stavek o studiu → izpostavljen projekt → seznam disciplin (Architecture, Landscape ...) kot velike besedilne povezave → novice v vodoravnem drsniku → dogodki v tabeli (naziv, lokacija, datum) → izpostavljeni projekti → kontakt. |
| Predstavitev projektov | Mešano: velika slika, besedilni seznam, vodoravni drsnik kartic. |
| Tipografija | Lastna pisava **Dovre**, light 300. H1 60px, telo 22px (velik). Ena družina, hierarhija samo z velikostjo. |
| Barve | Bela, črna; svetlo siva za sekundarno besedilo. |
| Prazen prostor | Zelo velik. |
| Slike | Fotografije in renderji, pogosto obrezani nenavadno (detajli rok, materialov). |
| Gibanje | Besedilo in slike se ob nalaganju počasi pojavijo (na posnetku so še napol prosojni). |
| Noga in kontakt | Bogata noga s stolpci (General, Disciplines, More), "Get in touch". |
| Posnetki | `08-snohetta-*.jpg` |

### 9. Brick Visual (brickvisual.com), vizualizacijski studio

| Vidik | Opažanje |
|---|---|
| Navigacija | Glede na besedilo strani: storitve po panogah (Architecture, Real Estate, Product & Brand, Media & Entertainment) in podjetje (About, Clients, Team, Awards, Testimonials ...). |
| Vrstni red razdelkov | Nalagalnik z logotipom → "Elevating great ideas" → izbrani projekti (3) → "Beyond Brick" → "Ready to discuss your next project?" → kontakt. |
| Predstavitev projektov | Velike slike/video z naslovom projekta (iz besedila strani; vizualno ni preverjeno, ker se ni naložilo). |
| Tipografija | Lastna **Brick** 42px/700 za naslove, **Work Sans** za telo (12px). |
| Barve | Črno ozadje, belo besedilo. Edina popolnoma temna stran v raziskavi. |
| Prazen prostor | Ni preverjeno. |
| Slike | Ni preverjeno (video). |
| Gibanje | Težko: nalagalnik in video. V 10+ s se na obeh širinah ni prikazalo nič razen logotipa. |
| Noga in kontakt | Dvojni klic k akciji (dva naslova o projektu na dnu). |
| Posnetki | `09-brick-*.jpg` (pokažeta samo nalagalnik) |

### 10. Binyan Studios (binyanstudios.com), vizualizacija za nepremičnine

| Vidik | Opažanje |
|---|---|
| Navigacija | Simetrična: ABOUT levo, tanek logotip BINYAN na sredini, WORK desno. Spustni meniji (Gallery, Case Studies, Digital Experience, Film + Animation ...). |
| Vrstni red razdelkov | Celozaslonski video renderja → en stavek z velikimi črkami na sredini → gumb "Collaborate with us" → temna noga z mesti pisarn. |
| Predstavitev projektov | Na začetni strani le video; projekti v podstraneh. |
| Tipografija | **Futura PT**, velike črke z razmikom za oznake, tanek geometrijski logotip. |
| Barve | Topli toni iz videa (zlata, rjava), temna noga, belo besedilo. |
| Prazen prostor | Hero čez cel zaslon, ni klasičnega praznega prostora. |
| Slike | Luksuzni renderji nepremičnin (večer, sončni zahod). |
| Gibanje | Video v ozadju. |
| Noga in kontakt | Temna, z mesti (Sydney, Melbourne, New York, London, Dubai). Velik piškotni pasic prekrije pol mobilnega zaslona. |
| Posnetki | `10-binyan-*.jpg` |

---

## 2. Kaj imajo skupnega

### Skupna struktura
1. **Delo je začetna stran.** Pri 7 od 10 je prvi zaslon slika projekta ali mreža projektov (OFIS, dekleva gregorič, Sadar+Vuga, querkraft, DMAA, Binyan, LUX-A). Besedila o studiu je malo ali nič.
2. **Kratka navigacija**: 3 do 5 glavnih povezav (Work/Projekti, Studio/O nas, News, Kontakt, jezik). Izjema je LUX-A, ki v glavo stlači 7 kategorij.
3. **Projekti kot navpičen tok ali mreža.** Dva prevladujoča vzorca: (a) enakomerna mreža z naslovom pod sliko (dekleva gregorič, querkraft novice), (b) ena velika slika na vrstico (Sadar+Vuga, DMAA, MIR).
4. **Kontakt je odrinjen** v podstran ali nogo. Pri arhitektih skoraj nihče nima obrazca na začetni strani (LUX-A je izjema).
5. **Vizualizacijski studii** (MIR, Brick, Binyan) imajo en sam jasen stavek, kaj delajo, nato delo. Pri arhitektih stavka pogosto sploh ni.

### Skupen vizualni jezik
1. **Bela + skoraj črna** pri 8 od 10. Poudarne barve skoraj ni; barvo prinašajo slike. Izjemi: rumena Sadar+Vuga, črna Brick.
2. **Grotesk (sans) prevladuje**: Raleway, Roboto, Futura (2x), Neue Haas Grotesk, Diatype, Nimbus Sans, Dovre, Work Sans. Serif uporablja samo MIR (Sabon), pa še to sekundarno.
3. **Velike črke z razmikom** za oznake in naslove projektov (dekleva gregorič, Binyan, DMAA mono oznake).
4. **Tanke črte in okvirji** namesto senc (DMAA, Snøhetta tabela dogodkov). Nobena stran nima mehkih senc ali zaobljenih kartic.
5. **Slike brez okrasja**: ostri vogali, brez filtrov, napis na sliki le pri querkraft, MIR in LUX-A.

### Skupni UX vzorci
1. Hamburger meni na mobilnem (8 od 10), tudi ko so povezave samo 3 do 4.
2. Malo ali nič gibanja; kjer je, je to počasno pojavljanje (Snøhetta, MIR) ali video (Brick, Binyan).
3. Leno nalaganje slik pri dolgih tokovih (MIR, DMAA).
4. Projekt = slika + ime; metapodatki (lokacija, leto, tip) so na začetni strani redko vidni.

### Česa se je dobro izogniti (opaženo)
- **Nalagalnik in video** (Brick): uporabnik 10 s gleda črn zaslon. Za majhen studio brez blagovne znamke to pomeni, da obiskovalec odide.
- **Stock fotografije ljudi** (LUX-A) razredčijo vtis renderjev.
- **Piškotni pasic čez pol zaslona** (Binyan). Če stran ne uporablja sledenja, pasica ne potrebuje.
- **Nobenega stavka o tem, kaj studio dela** (OFIS, dekleva gregorič, Sadar+Vuga). To si lahko privoščijo uveljavljeni arhitekti, nov studio pa ne.

---

## 3. Kje se bom namerno razlikoval

1. **Jasen stavek pred sliko, ne namesto nje.** Kot MIR povem v enem stavku, kaj delamo, a ob veliki sliki, ne na praznem zaslonu. Cilj: v 5 s je jasno "pravi 3D modeli nepremičnin".
2. **Serif kot glavni glas.** Vsi pregledani studii govorijo v groteskih. Madori bo imel uredniški serif za naslove in besedilo ter mono pisavo za metapodatke (številke, lokacije, leta). Mono je izposojen iz DMAA kot natančna podrobnost, serif pa nas loči od vseh.
3. **Topel papir namesto čiste bele.** Paleta ostane zadržana (kot pri 8 od 10), a z rahlo toplim ozadjem in eno temno rjasto poudarno barvo, ki se pojavi samo pri številkah, črtah in fokusu. Ne rumena kot Sadar+Vuga, ne črna kot Brick.
4. **Metapodatki so vidni.** Večina skriva lokacijo, leto in tip. Za agencije in investitorje so prav ti podatki (zunanjost/notranjost, zgrajeno/v načrtu) pomembni, zato jih pokažem pri vsakem projektu v mono pisavi.
5. **Asimetrična uredniška mreža namesto enakomerne mreže.** Projekti niso kvadratki enake velikosti (dekleva gregorič) niti en sam stolpec (Sadar+Vuga), ampak oštevilčeni in izmenično zamaknjeni.
6. **Primerjava kot diagram.** Nihče od pregledanih ne razloži svojega medija. Mi moramo, ker 360° ogled poznajo vsi, pravi 3D model pa ne. Zato preprost diagram tlorisa: fiksne točke kamere proti prostemu modelu.
7. **Brez hamburgerja.** Samo 3 povezave, zato so vidne tudi na mobilnem.
8. **Brez nalagalnika, videa in piškotnega pasica.** Stran se mora prikazati takoj.
9. **Kontakt na začetni strani**, kratek (3 polja), ker je za nov studio vsak stik pomemben. Brez dolgega obrazca kot pri LUX-A.
