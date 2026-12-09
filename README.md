# Naturfag: klar til eksamen

En mobilvennlig studieside som hjelper voksne elever å forberede seg til **muntlig eksamen i naturfag**. Elevene åpner siden ved å skanne en QR-kode i klasserommet.

**Laget:** 8. desember 2026
**Laget av:** Ingeborg Marie Lende, lærer i naturfag og matematikk
**Teknologi:** HTML, CSS og JavaScript, uten rammeverk og uten byggesteg
**Nettside:** https://ingeborgmarielende.github.io/Naturfag-muntlig-eksamensforberedelser/

<img src="qr-kode.png" alt="QR-kode til nettsiden" width="160">

---

## Hvorfor jeg laget den

Siden er laget for voksne elever som skal opp til muntlig eksamen i naturfag. Elevene kommer fra ulike studieretninger, for eksempel:

- naturfag på **Vg1 studieforberedende**
- **restaurant- og matfag**
- **elektro**

Det er lite undervisningstid før eksamen, og elevene har ulik bakgrunn og ulike behov. Derfor trengte de et sted der alle kan repetere på egen hånd, også hjemme og på telefonen kvelden før eksamen.

Studieforberedende og yrkesfag har **ulike kompetansemål**. Derfor er siden delt i tre:

| Side | Innhold | Forsøk |
|---|---|---|
| **Felles** ([`index.html`](index.html)) | Atommodellen (interaktiv), påvisning av stivelse, klima og bærekraft, næringsstoffer og kosthold (med oppbygningen til karbohydrater, fett og protein), helse og livsstil, naturvitenskapelig metode, eksamenstips | Påvisning av stivelse |
| **Studieforberedende** ([`studieforberedende.html`](studieforberedende.html)) | Alkaner, alkener og karbohydrater · teorier, modeller og Big Bang · bølger og trådløs kommunikasjon · elektromagnetisk stråling · radioaktivitet · stråling og helse · DNA, arv og evolusjon · klima, biologisk mangfold og miljøgifter · bio- og genteknologi og etikk | Stivelse og radioaktivitet (viktigst), isolering av DNA |
| **Yrkesfag** ([`yrkesfag.html`](yrkesfag.html)) | Felles for yrkesfag: teknologi og bærekraft. **Restaurant- og matfag:** mikroorganismer og mattrygghet, kjøkkenkjemi. **Elektro:** elektrisk energi og effekt, vekselstrøm og likestrøm, energilagring og virkningsgrad, stoffer og strøm | Planpendel, stivelse og issmelting på land og i vann |

Hvert tema viser kompetansemålet det dekker, slik at elevene ser hva de faktisk kan bli spurt om.

## Hva siden gjør

| Del | Innhold |
|---|---|
| **Tre deler** | En felles forside og egne sider for studieforberedende og yrkesfag. Elevene bytter med fanene øverst. |
| **Temaer** | Hvert tema har kompetansemål, en kort forklaring, viktige ord, øvingsspørsmål med skjult svar og sanger. |
| **Forsøk** | Framgangsmåte, resultat, forklaring og feilkilder for forsøkene hver gruppe skal kunne. |
| **Interaktive øvelser** | Atommodell for de 20 første grunnstoffene, navngiving av hydrokarboner, krysningsskjema, terningsimulering av halveringstid, strålingsspekter, bølgelengdekalkulator, DNA→mRNA, energi i mat og strømforbruk. |
| **Sanger** | Hvert tema har sin egen liste der læreren kan legge inn lenker til sanger. |

## Pedagogiske valg

- **Klart språk:** korte setninger og forklaring av hvert fagord. Mange voksne elever har norsk som andrespråk.
- **Tilpasset kompetansemålene:** studieforberedende og yrkesfag får hver sin side, og yrkesfag har egne deler for restaurant- og matfag og elektro, med eksempler fra yrket.
- **Aktiv læring:** elevene kan prøve seg selv på spørsmål før de ser svaret, og de interaktive øvelsene lar dem se hvordan fenomenene henger sammen. Kalkulatorene for energi i mat og strømforbruk knytter fagstoffet til hverdagen og yrket.
- **Mobil først:** elevene bruker telefonen, så siden er laget for små skjermer. Den har lettlest skrift (Lexend), store trykkflater og mørk modus.
- **Sanger:** musikk hjelper på hukommelsen og gjør repetisjonen mer variert.

## Tekniske valg

- Tre HTML-sider som deler [`style.css`](style.css) og [`sanger.js`](sanger.js). De kan publiseres med GitHub Pages uten oppsett.
- Den trenger ingen avhengigheter eller byggesteg. Den eneste eksterne ressursen er skrifttypen fra Google Fonts.
- Interaktive elementer bruker vanlig JavaScript. Diagrammer og ikoner er egentegnet SVG og CSS.
- Universell utforming: semantisk HTML, `aria-live` for resultater som endrer seg, synlig fokus, trykkflater på minst 44 px og respekt for `prefers-reduced-motion`.
- Sangenes lenker blir HTML-escapet, og bare `http(s)`-lenker blir vist.

## Sangtekster

Mappen [`sangtekster/`](sangtekster/) har sanger til temaene, blant annet en om næringsstoffer for yrkesfag, skrevet for KI-musikkverktøyet Suno. Hver tekst repeterer fagstoffet fra siden: fagord, forsøk, feilkilder og eksempler. Hver fil har også en stilbeskrivelse, så sangene får ulike sjangre, fra hiphop til folkpop.

## Legge inn sanger

Alle sanglenker ligger i [`sanger.js`](sanger.js), sortert etter side:

```js
const SANGER = {
  stivelse: [
    { tittel: "Blåsvart", url: "https://suno.com/song/..." }
  ],
  ...
};
```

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
