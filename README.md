# Naturfag: klar til eksamen

En mobilvennlig studieside som hjelper voksne elever å forberede seg til **muntlig eksamen i naturfag**. Elevene åpner siden ved å skanne en QR-kode i klasserommet.

**Laget:** 8. desember 2026
**Laget av:** Ingeborg Marie Lende, lærer i naturfag og matematikk
**Teknologi:** HTML, CSS og JavaScript, uten rammeverk og uten byggesteg

---

## Hvorfor jeg laget den

Siden er laget for voksne elever som skal opp til muntlig eksamen i naturfag. Elevene kommer fra ulike studieretninger, for eksempel:

- naturfag på **påbygg** til generell studiekompetanse
- **restaurant- og matfag**
- **elektro**

Det er lite undervisningstid før eksamen, og elevene har ulik bakgrunn og ulike behov. Derfor trengte de et sted der alle kan repetere på egen hånd, også hjemme og på telefonen kvelden før eksamen.

De viktigste forsøkene å kunne er **påvisning av stivelse** og **radioaktivitet**. I tillegg dekker siden DNA og arv, bio- og genteknologi, elektromagnetisk stråling og klima og bærekraft.

## Hva siden gjør

| Del | Innhold |
|---|---|
| **Temaoversikt** | Åtte store, fargekodede fliser. Elevene finner fram med ett trykk. |
| **Seks eksamenstemaer** | Hvert tema har en kort forklaring, viktige ord, øvingsspørsmål med skjult svar og en del om hvordan temaet hører sammen med elevens yrkesfag. |
| **Forsøk** | Gjennomgang av stivelse, radioaktivitet, planpendel og issmelting: framgangsmåte, resultat, forklaring og feilkilder. |
| **Interaktive øvelser** | Et krysningsskjema for arv, en terningsimulering som viser halveringstid, og et spekter du kan trykke på for elektromagnetisk stråling. |
| **Eksamenstips** | En rekkefølge å svare i og ferdige setninger elevene kan bruke. |
| **Sanger** | Hvert tema har sin egen liste der læreren kan legge inn lenker til sanger. |

## Pedagogiske valg

- **Klart språk:** korte setninger og forklaring av hvert fagord. Mange voksne elever har norsk som andrespråk.
- **Tilpasset yrkesfag:** under hvert tema står det hva det betyr for *restaurant og mat*, *elektro* og *påbygg*. Det gjør fagstoffet relevant og gir elevene konkrete eksempler å bruke på eksamen.
- **Aktiv læring:** elevene kan prøve seg selv på spørsmål før de ser svaret, og de interaktive øvelsene lar dem se hvordan fenomenene henger sammen. Terningforsøket kan også erstatte en Geiger-teller hvis skolen mangler utstyr.
- **Mobil først:** elevene bruker telefonen, så siden er laget for små skjermer. Den har lettlest skrift (Lexend), store trykkflater og mørk modus.
- **Sanger:** musikk hjelper på hukommelsen og gjør repetisjonen mer variert.

## Tekniske valg

- Siden er én fil, [`index.html`](index.html). Den kan publiseres med GitHub Pages uten oppsett.
- Den trenger ingen avhengigheter eller byggesteg. Den eneste eksterne ressursen er skrifttypen fra Google Fonts.
- Interaktive elementer bruker vanlig JavaScript. Diagrammer og ikoner er egentegnet SVG og CSS.
- Universell utforming: semantisk HTML, `aria-live` for resultater som endrer seg, synlig fokus, trykkflater på minst 44 px og respekt for `prefers-reduced-motion`.
- Sangenes lenker blir HTML-escapet, og bare `http(s)`-lenker blir vist.

## Legge inn sanger

Åpne `index.html` og finn `SANGER` nederst i filen:

```js
const SANGER = {
  stivelse: [
    { tittel: "Navn på sangen", url: "https://www.youtube.com/watch?v=..." }
  ],
  radio: [],
  ...
};
```

Temanøklene er `stivelse`, `radio`, `dna`, `bio`, `em`, `klima`, `forsok` og `tips`.

## Publisere og lage QR-kode

1. Push repoet til GitHub.
2. Gå til **Settings → Pages**, velg branchen `main` og mappen `/ (root)`.
3. Siden blir publisert på `https://BRUKERNAVN.github.io/REPONAVN/`.
4. Lag QR-koden:

```bash
pip install segno
python lag-qr.py https://BRUKERNAVN.github.io/REPONAVN/
```

Skriptet lager `qr-kode.png` og `qr-kode.svg`. Du kan skrive dem ut eller vise dem på tavla.

## Kjøre lokalt

Åpne `index.html` i en nettleser. Det er alt.
