> **Posodobitev 2026-12-02:** videz je zamenjan s postavitvijo 1 (misel zgoraj, drsnik oblak točk / izris, vprašanje spodaj), barvami »papir in grafit« in pisavo Hanken Grotesk. Spodnji opis pisav Newsreader in IBM Plex Mono je zgodovinski.

# Oblikovalska obrazložitev: Madori v0.1

Kratko: renderji so glavni junak, vse ostalo je tiho ozadje. Stran mora v 5 sekundah povedati "pravi 3D modeli nepremičnin" in nato stopiti na stran.

## Pisave

| Vloga | Pisava | Zakaj |
|---|---|---|
| Naslovi in besedilo | **Newsreader** (Google Fonts, variabilna, z optičnimi velikostmi), 300 do 500 in ležeče | Vseh 10 raziskanih studiev govori v groteskih (Raleway, Roboto, Futura, Diatype ...). Uredniški serif nas takoj loči in deluje mirno, "knjižno", kar ustreza zadržanemu videzu. Optične velikosti pomenijo, da je velik naslov tanek in eleganten, drobno besedilo pa robustno. Podpira č, š, ž. |
| Metapodatki, oznake, navigacija, številke | **IBM Plex Mono** 400/500 | Mono pisava daje občutek tehnične risbe in natančnosti (izposojeno kot ideja iz DMAA, ki uporablja Diatype Mono). Številke projektov (01, 02, 03), lokacije, leta in statusi so poravnani in berljivi. Uporabljam jo samo v malih velikostih z velikimi črkami in razmikom. |

Izogibam se Inter in sistemskim pisavam (prepoved iz naloge). Nalagata se samo dve družini, z `display=swap`, da besedilo ni nikoli nevidno.

**Tipografska lestvica** (fluidna, `clamp()`), v `css/style.css` kot `--step--1` do `--step-5`. Razmerje med koraki je približno 1,25 na mobilnem in 1,33 na namizju. Hero naslov je največji element na strani; vsi ostali naslovi so opazno manjši, da hierarhija ni sporna.

## Paleta

| Žeton | Vrednost | Uporaba | Kontrast na papirju |
|---|---|---|---|
| `--paper` | `#F3F0EA` | ozadje | |
| `--ink` | `#1C1B19` | besedilo, črte | 15,1 : 1 |
| `--muted` | `#5C5850` | sekundarno besedilo | 6,2 : 1 |
| `--accent` | `#8A3A1E` (temna rja) | številke projektov, podčrtaji ob prehodu, fokusni obroč | 6,8 : 1 |
| `--rule` | `#CEC8BC` | tanke ločilne črte (samo okras) | |
| `--placeholder` | `#E3DED4` | prazna slikovna polja | |

Dve barvi plus nevtralne. Topel papir namesto čiste bele zato, ker večina raziskanih strani uporablja čisto belo (#FFF). Rjasta poudarna barva spominja na opeko in cortenovo jeklo, je daleč od "AI" vijolično-modrih prelivov in se pojavi le na nekaj mestih. Kontrasti so izračunani s formulo WCAG (skripta pri preverjanju), vsi besedilni pari presegajo AA (4,5 : 1).

## Mreža

- 12 stolpcev, razmik `clamp(16px, 2vw, 28px)`, zunanji rob `clamp(16px, 4vw, 56px)`, največja širina 1440px.
- **Hero:** besedilo zavzame stolpce 1 do 5, slika 6 do 12 in sega do desnega roba okna (brez roba). Ni centriranega naslova z dvema gumboma.
- **Projekti:** oštevilčen seznam, ki izmenjuje širino in zamik: 01 je širok (8 stolpcev), 02 ožji in zamaknjen desno, 03 spet levo. Metapodatki v mono pisavi so ob sliki, ne pod njo, ko je prostor.
- **Primerjava:** dva diagrama drug ob drugem, pod njima tabela s tankimi črtami. Ne kartice z ikonami.
- **Za koga:** trije vrstni zapisi kot kazalo v knjigi: številka in naziv levo, odstavek desno, ločeni s tanko črto.
- Na mobilnem vse pade v en stolpec, a ohrani številke in mono oznake, zato ritem ostane.

## Podrobnosti

- Tanke črte (1px, `--rule` ali `--ink`) namesto senc. Vogali so ostri povsod; nobenih mehkih senc, nobenega glassmorphisma.
- Oznake z velikimi črkami in razmikom (`letter-spacing: .08em`) v mono pisavi.
- Placeholder polja so namerno videti kot polja na tehnični risbi: nevtralna ploskev, oznaka "Placeholder" in opis, kaj tja sodi, ter tanki koti za obrez. Hero placeholder ima preprosto aksonometrično črtno risbo hiše, da tudi brez renderja takoj sporoča "3D model".
- Wordmark: "MADORI" v IBM Plex Mono 500 z velikim razmikom med črkami, bel na temni glavi, kot oznaka v glavi tehnične risbe. Začasen, enostavno zamenljiv.

## Gibanje

Samo dvoje, oboje tiho:

1. **Razkrivanje slik ob pomiku**: slikovno polje se odpre od spodaj navzgor (`clip-path`, 900 ms, enkrat). Utemeljitev: posnema dvig zavese ali razkritje makete in usmeri pogled na delo. Ne premika postavitve (brez skokov) in se zgodi le enkrat.
2. **Hover na projektu**: slika se v svojem izrezu poveča za 3 %, naslov dobi rjasto podčrtanje. Utemeljitev: jasno pokaže, da je element klikljiv, ne da bi karkoli skakalo.

Ob `prefers-reduced-motion: reduce` je vse gibanje izklopljeno in slike so takoj vidne. Če JavaScript ne deluje, so slike prav tako vidne (razkrivanje se vklopi šele, ko JS doda razred na `<html>`).

## Dostopnost in hitrost

- Semantični HTML (`header`, `nav`, `main`, `section` z `aria-labelledby`, `footer`), povezava "Preskoči na vsebino".
- Viden fokus: 2px rjast obroč z odmikom.
- Vse slike imajo `alt`; placeholderji imajo `role="img"` in opisno oznako.
- Slike projektov: `loading="lazy"`, `decoding="async"`, določeno razmerje stranic, da se postavitev ne premika.
- Brez knjižnic. Skupaj JS manj kot 10 KB nestisnjeno.

## Zakaj se razlikuje od raziskanih strani (povzetek)

| Raziskane strani | Madori |
|---|---|
| Grotesk (sans), pogosto ena družina | Uredniški serif + mono za podatke |
| Čista bela, brez poudarka | Topel papir, ena rjasta poudarna barva |
| Brez stavka o tem, kaj delajo (arhitekti) | En jasen stavek ob veliki sliki |
| Enakomerna mreža ali en stolpec | Asimetrična, oštevilčena uredniška postavitev |
| Metapodatki skriti | Tip, status, lokacija, leto vidni v mono pisavi |
| Hamburger tudi pri 3 povezavah | Navigacija vedno vidna |
| Nalagalnik, video, piškotni pasic | Nič od tega, stran je takoj uporabna |

## Samoocena po izdelavi (preverjanje "NE sme izgledati kot z AI generirano")

Stran sem odprl v Chromiumu (1440 × 900 in 390 × 844) s pravima pisavama in jo pregledal po posnetkih v `docs/qa-shots/`.

| Prepoved | Stanje | Opomba |
|---|---|---|
| Vijolično-modri prelivi | Ni | Ni nobenega preliva. |
| Glassmorphism | Ni | Glava je bila sprva 94 % prosojna; spremenil sem jo v polno barvo papirja, ker je besedilo pod njo prosevalo. |
| Centriran hero z dvema gumboma | Ni | Asimetrično: besedilo levo, slika do roba desno, brez gumbov. |
| Tri enake kartice z ikonami | Ni | "Za koga" so vrstice kazala s črtami; "Kaj delamo" je diagram + tabela. Trije elementi ostajajo (trije tipi strank so dejstvo), a niso kartice. |
| Emojiji | Ni | |
| Marketinške fraze | Ni | Besedila opisujejo samo lastnosti medija (model iz načrtov, pogled s katerega koli mesta). |
| Inter / sistemska pisava | Ni | Newsreader + IBM Plex Mono. |
| Zaobljeni vogali + mehke sence | Ni | Vsi vogali ostri, samo 1px črte. |
| Lažne nadzorne plošče, statistike, logotipi strank | Ni | |

Popravki, ki sem jih naredil po pregledu:
1. Razkrivanje slik sprva sploh ni delovalo: element z `clip-path: inset(100%)` nima vidne površine, zato ga IntersectionObserver nikoli ne "vidi". Opazujem zdaj starša.
2. Pokončna slika projekta 02 je bila na 1440px visoka ~950px; zožal sem jo na 6 stolpcev in razmerje 5:6.
3. Prosojna glava (glej zgoraj), previsoko polje za sporočilo, sidra so se skrila pod lepljivo glavo (`scroll-margin-top`), oznaka v placeholderju se je prekrivala z oznako obreza.

Kar še ni idealno in je odvisno od pravih renderjev:
- Z nevtralnimi placeholderji je stran zelo "prazna"; resnično oceno ritma bo mogoče dati šele s pravimi slikami.
- Desna polovica pod naslovom "Kaj delamo" je na namizju prazna. Namerno (prostor za dihanje), a če bo delovalo preveč prazno, je to dobro mesto za en detajl renderja.
