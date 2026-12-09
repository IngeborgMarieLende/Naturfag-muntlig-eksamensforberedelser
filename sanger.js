/* =====================================================================
   SANGER – legg inn lenker her. Én liste per tema.
   Format: { tittel: "Navn på sang", url: "https://..." }
   Eksempel:
     radio: [ { tittel: "Alfa, beta, gamma", url: "https://suno.com/song/..." } ],
   ===================================================================== */
const SANGER = {
  // Felles (index.html)
  atom: [
    { tittel: "Kjerne i midten", url: "https://suno.com/song/66c93157-ddfb-4492-8ca8-fd85a29ef6ec" }
  ],
  stivelse: [
    { tittel: "Blåsvart", url: "https://suno.com/song/45114a38-73cc-4157-baf2-dfcd642fb89b" }
  ],
  klima: [
    { tittel: "Kloden vår", url: "https://suno.com/song/3a683c1b-7bea-4025-9a0f-8dbeff433f6c" }
  ],
  metode: [],
  tips: [],

  // Studieforberedende (studieforberedende.html)
  pforsok: [],
  organisk: [
    { tittel: "Karbon har fire hender", url: "https://suno.com/song/141ee172-e0fe-4fab-aa8d-b018fa83e7a2" }
  ],
  bigbang: [],
  bolger: [],
  em: [
    { tittel: "Spekteret", url: "https://suno.com/song/ba47dad7-8202-4cd7-9d7e-12a3b2109864" }
  ],
  radio: [
    { tittel: "Alfa, beta, gamma", url: "https://suno.com/song/f102d939-9763-454a-8e20-c24076a030e8" },
    { tittel: "Alfa, beta, gamma (versjon 2)", url: "https://suno.com/song/9663ea55-27fa-456b-a184-f86920f5a997" }
  ],
  straling: [],
  dna: [
    { tittel: "Halvparten fra mor", url: "https://suno.com/song/796041ed-8c7b-42f8-98fc-9370538b59e9" }
  ],
  evolusjon: [],
  miljo: [],
  bio: [
    { tittel: "Gensaksa", url: "https://suno.com/song/680d39dc-4d09-41ef-8658-daffea71a622" }
  ],
  biotek: [],

  // Yrkesfag (yrkesfag.html)
  naering: [
    { tittel: "På tallerkenen", url: "https://suno.com/song/dad33e7c-7b91-4dbe-addd-b0bd67063cf4" }
  ],
  helse: [
    { tittel: "Valgene du tar i dag", url: "https://suno.com/song/0e975c0d-6adc-4fee-a59f-bdbf501d8f6f" }
  ],
  teknologi: [],
  forsok: [
    { tittel: "Fram og tilbake", url: "https://suno.com/song/fe6f485e-2429-4007-9b8a-445a2a731e3d" }
  ],
  mikro: [
    { tittel: "Rent kjøkken", url: "https://suno.com/song/c00ffe46-d97b-4e46-8f25-da88af1c06e8" }
  ],
  kjokken: [],
  energi: [
    { tittel: "Volt, ampere, watt", url: "https://suno.com/song/0d66b79a-762e-4762-bfb6-7b00dff2503b" }
  ],
  strom: [
    { tittel: "Volt, ampere, watt", url: "https://suno.com/song/0d66b79a-762e-4762-bfb6-7b00dff2503b" }
  ],
  materialer: []
};

/* ---------- Det under trenger du ikke endre ---------- */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  for (const el of document.querySelectorAll('.songs')) {
    const list = (SANGER[el.dataset.t] || []).filter(s => /^https?:\/\//.test(s.url || ''));
    el.insertAdjacentHTML('beforeend', list.length
      ? '<ul>' + list.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.tittel || s.url)}</a></li>`).join('') + '</ul>'
      : '<p class="empty">Læreren legger inn sanger her snart.</p>');
  }
  /* Etiketter til tabeller på mobil */
  for (const t of document.querySelectorAll('table.stack')) {
    const heads = [...t.rows[0].cells].map(c => c.textContent);
    for (const r of [...t.rows].slice(1)) [...r.cells].forEach((c, i) => c.dataset.l = heads[i] || '');
  }
}
