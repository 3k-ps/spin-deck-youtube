/* Um retrato para cada radialista, nas cores da rádio. Usado em "No microfone" e na ficha completa. */
const olho = (x, y = 57) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#17181c"/>`;
const pescoco = (c, s) =>
  `<path fill="${c}" d="M51 68h18v18a9 9 0 0 1-18 0z"/><path fill="${s}" d="M51 74c5 5 13 5 18 0v4c-5 5-13 5-18 0z"/>`;
const RADIALISTA = {
  /* Comendador Astolfo: palheta, bigodão branco, colarinho alto e retrato em sépia */
  naftalina: `<path fill="#e8d9b8" d="M0 0h120v120H0z"/><ellipse cx="60" cy="58" rx="45" ry="50" fill="#d3bb8c"/><ellipse cx="60" cy="58" rx="45" ry="50" fill="none" stroke="#a8864f" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path fill="#4a2d1c" d="M15 120c1-23 18-32 45-32s44 9 45 32z"/><path fill="#6b4329" d="M45 87l-9 5 14 28h6zM75 87l9 5-14 28h-6z"/><path fill="#fffaf0" d="M46 86h28l-10 34h-8z"/>
  ${pescoco('#dfb08c', '#c4926b')}<path fill="#fffaf0" d="M46 78c6 6 22 6 28 0l2 12-11 5-5-4-5 4-11-5z"/>
  <path fill="#ecc3a0" d="M40 46h40v14c0 14-10 22-20 22s-20-8-20-22z"/><circle cx="39" cy="58" r="4.5" fill="#dfb08c"/><circle cx="81" cy="58" r="4.5" fill="#dfb08c"/><path fill="#f3efe6" d="M38 44h6c1 7 0 12-3 17-3-4-4-10-3-17zM82 44h-6c-1 7 0 12 3 17 3-4 4-10 3-17z"/>
  <ellipse cx="60" cy="41" rx="35" ry="6.5" fill="#d9b566"/><path fill="#edd08a" d="M39 40c-1-9-1-14 1-20 10-5 30-5 40 0 2 6 2 11 1 20-10 4-32 4-42 0z"/><path fill="#a8462f" d="M38.5 32c12 4 31 4 43 0l-.3 8c-12 4-30 4-42 0z"/><path stroke="#d9b566" stroke-width="1.2" fill="none" d="M41 24c12 3 26 3 38 0"/>
  <path d="M45 52c3-3 7-3 10-1M65 51c3-2 7-2 10 1" stroke="#f3efe6" stroke-width="3.4" fill="none" stroke-linecap="round"/>${olho(50, 58)}${olho(70, 58)}<path d="M44 63c2 2 6 2 8 1M68 64c2 1 6 1 8-1" stroke="#c4926b" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <path d="M60 57v7h-3" stroke="#c4926b" stroke-width="1.8" fill="none" stroke-linecap="round"/><path fill="#f7f3ea" d="M60 67c-5-3-13-1-17 3-4 3-9 2-10-3-3 8 3 13 11 11 7-1 12-3 16-7 4 4 9 6 16 7 8 2 14-3 11-11-1 5-6 6-10 3-4-4-12-6-17-3z"/><path d="M55 77c3 2 7 2 10 0" stroke="#8f4a36" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path fill="#a8462f" d="M60 95l-9-5v10zM60 95l9-5v10z"/><circle cx="60" cy="95" r="2.5" fill="#7d2f20"/>`,
  /* Dona Lurdes: coque grisalho, óculos com cordinha e brinco de pérola */
  boleto: `<path fill="#d8cdb6" d="M0 0h120v120H0z"/><circle cx="60" cy="58" r="44" fill="#e9dfca"/>
  <circle cx="60" cy="20" r="13" fill="#b9bac2"/><path d="M52 15c5-3 11-3 16 1M50 21c6-3 14-3 20 1" stroke="#9596a1" stroke-width="1.6" fill="none"/>
  <path fill="#c4c5cd" d="M33 60c-6-46 60-46 54 0-2 5-5 7-8 8H41c-3-1-6-3-8-8z"/>
  <path fill="#c98a2e" d="M16 120c1-24 18-33 44-33s43 9 44 33z"/><path fill="#a96f1f" d="M44 88l16 17 16-17-6-2H50z"/>
  ${pescoco('#e9b894', '#d59f79')}
  <path fill="#f1c6a4" d="M39 50c0-16 42-16 42 0v8c0 14-10 22-21 22s-21-8-21-22z"/>
  <path fill="#c4c5cd" d="M37 54c0-26 46-26 46 0-5-9-12-14-23-14s-18 5-23 14z"/><path d="M42 44c8-9 28-9 36 0" stroke="#a7a8b3" stroke-width="1.5" fill="none"/>
  <path d="M44 48c3-2 7-2 9 0M67 48c2-2 6-2 9 0" stroke="#8d8e99" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${olho(49)}${olho(71)}
  <g fill="#ffffff55" stroke="#8a2f3c" stroke-width="2.4"><path d="M40 52l17 1v4c0 9-16 9-17-1zM80 52l-17 1v4c0 9 16 9 17-1z"/><path d="M57 55h6" fill="none"/></g>
  <path d="M40 56c-7 12-6 26 2 34M80 56c7 12 6 26-2 34" stroke="#8a2f3c" stroke-width="1.3" stroke-dasharray="1.5 2.5" fill="none"/>
  <circle cx="38" cy="66" r="3" fill="#fffaf0"/><circle cx="82" cy="66" r="3" fill="#fffaf0"/>
  <path d="M53 71c4 2 10 2 14-1" stroke="#a63a44" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M60 60v5h-3" stroke="#d59f79" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  /* Mestra Clara: cabelo comprido, flor, olhos fechados e colar de sementes */
  gratiluz: `<path fill="#cfe0e3" d="M0 0h120v120H0z"/><circle cx="60" cy="50" r="41" fill="#f0bd4f"/><circle cx="60" cy="50" r="47" fill="none" stroke="#f0bd4f" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>
  <path fill="#7a4522" d="M34 54c-3-40 55-40 52 0 1 17 8 26 5 48-10 6-52 6-62 0-3-22 4-31 5-48z"/>
  <path fill="#f6f1e4" d="M18 120c1-22 17-31 42-31s41 9 42 31z"/><path fill="#e3dac4" d="M47 89c2 12 24 12 26 0z"/>
  ${pescoco('#c98f66', '#b0784f')}
  <path fill="#d79f74" d="M40 50c0-17 40-17 40 0v8c0 14-10 22-20 22s-20-8-20-22z"/>
  <path fill="#7a4522" d="M37 60c-4-30 14-32 23-28 9-4 27-2 23 28-4-11-14-16-23-24-9 8-19 13-23 24z"/><path d="M31 74c-2 9-2 18 0 27M89 74c2 9 2 18 0 27M37 78c-2 8-2 16 0 25M83 78c2 8 2 16 0 25" stroke="#92592f" stroke-width="1.7" fill="none"/>
  <path d="M46 57c2 3 7 3 9 0M65 57c2 3 7 3 9 0" stroke="#17181c" stroke-width="2.3" fill="none" stroke-linecap="round"/>
  <path d="M46 50c3-2 6-2 9-1M65 49c3-1 6-1 9 1" stroke="#6a3a1b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <circle cx="60" cy="48" r="2" fill="#2f8791"/><path d="M53 69c4 4 10 4 14 0" stroke="#8d3d2c" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M60 59v5h-3" stroke="#b0784f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <g transform="translate(83 39)"><g fill="#fff"><circle cy="-6" r="4.5"/><circle cx="5.7" cy="-1.8" r="4.5"/><circle cx="3.5" cy="4.9" r="4.5"/><circle cx="-3.5" cy="4.9" r="4.5"/><circle cx="-5.7" cy="-1.8" r="4.5"/></g><circle r="3.4" fill="#eba92f"/></g>
  <path d="M46 90c4 15 24 15 28 0" stroke="#b5622a" stroke-width="4" stroke-dasharray="0 5.2" stroke-linecap="round" fill="none"/>`,
  /* Kid Ferrugem: topete ruivo, sardas, curativo e jaqueta */
  tetano: `<path fill="#d9432f" d="M0 0h120v120H0z"/><path fill="#c23623" d="M0 78L120 34v30L0 108z"/>
  <path fill="#111216" d="M15 120c1-23 17-32 45-32s44 9 45 32z"/><path fill="#f3eee4" d="M46 88h28l-8 32H54z"/><path fill="#26272d" d="M46 86l-9 6 12 24 8-13zM74 86l9 6-12 24-8-13z"/><path d="M29 104h9M82 104h9" stroke="#aeb3bf" stroke-width="2.5" stroke-linecap="round"/>
  ${pescoco('#eab391', '#d3946e')}
  <path fill="#f4c7a6" d="M40 48c0-16 40-16 40 0v10c0 14-10 22-20 22s-20-8-20-22z"/><circle cx="39" cy="59" r="4.5" fill="#eab391"/><circle cx="81" cy="59" r="4.5" fill="#eab391"/><circle cx="82" cy="64" r="2" fill="none" stroke="#f3eee4" stroke-width="1.5"/>
  <path fill="#b9471b" d="M37 53c-3-12-2-20 2-25l-5-7 11 1 1-11 9 8 6-13 6 12 10-6-1 11 10-1-5 9c4 6 4 13 2 22-4-9-6-13-9-15-9 4-24 4-31 0-3 3-5 7-6 15z"/><path d="M50 32l4-12M61 32V17M71 32l3-10" stroke="#e0662c" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M45 50l10 2M65 50l10-4" stroke="#8a3212" stroke-width="2.8" stroke-linecap="round"/>${olho(50)}${olho(70)}
  <g fill="#cf7a4c"><circle cx="45" cy="64" r="1.2"/><circle cx="49" cy="66" r="1.2"/><circle cx="46" cy="68" r="1.2"/><circle cx="71" cy="66" r="1.2"/><circle cx="75" cy="64" r="1.2"/><circle cx="74" cy="68" r="1.2"/></g>
  <g transform="rotate(-14 60 60)"><rect x="52" y="57" width="16" height="6" rx="3" fill="#f7e3c4"/><path d="M58 57v6M62 57v6" stroke="#d9b98c" stroke-width="1"/></g>
  <path d="M53 72c5 1 10 0 14-4" stroke="#7a2b1b" stroke-width="2.7" fill="none" stroke-linecap="round"/>`,
  /* Otávio Neblina: óculos espelhados, barba por fazer e gola levantada */
  marginal: `<path fill="#16213b" d="M0 0h120v120H0z"/><circle cx="60" cy="50" r="42" fill="#ef7a55"/><path fill="#16213b" d="M10 55h100v2.5H10zM10 64h100v3.5H10zM10 74h100v5H10zM10 85h100v20H10z"/>
  <path fill="#33416b" d="M14 120c1-23 18-32 46-32s45 9 46 32z"/><path fill="#e8ebf5" d="M50 88h20l-10 20z"/><path fill="#4a5a8c" d="M50 80l-14 8 6 20 18 12zM70 80l14 8-6 20-18 12z"/>
  ${pescoco('#b97f58', '#9d6844')}
  <path fill="#cb9169" d="M40 48c0-16 40-16 40 0v10c0 15-10 23-20 23s-20-8-20-23z"/><path fill="#8c6a5b" opacity=".55" d="M40 60c4 6 8 6 12 5 5-3 11-3 16 0 4 1 8 1 12-5-1 14-10 21-20 21s-19-7-20-21z"/>
  <path fill="#1b1c22" d="M38 54c-6-34 20-36 32-33 12 1 16 14 12 33-1-7-3-11-5-14-12 1-24-1-31-6-4 5-7 11-8 20z"/><path d="M45 32c8 5 20 7 32 6M48 27c8 4 18 6 28 5" stroke="#3a3d4d" stroke-width="1.6" fill="none"/>
  <defs><linearGradient id="oculos" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5a6fd6"/><stop offset=".55" stop-color="#b95fb4"/><stop offset="1" stop-color="#f7a05a"/></linearGradient></defs>
  <g stroke="#111216" stroke-width="2"><path fill="url(#oculos)" d="M41 51h17c1 10-3 14-8 14s-9-5-9-14zM62 51h17c0 9-4 14-9 14s-9-4-8-14z"/><path d="M58 53h4M41 52l-3 1M79 52l3 1" fill="none"/></g><path d="M45 54l5 7M66 54l5 7" stroke="#ffffff90" stroke-width="2" stroke-linecap="round"/>
  <path d="M54 73h12" stroke="#5a2b20" stroke-width="2.7" stroke-linecap="round"/>`,
  /* MC Planilha: boné para trás, fone no pescoço, corrente e caneta na orelha */
  corre: `<path fill="#f4cf2b" d="M0 0h120v120H0z"/><path d="M0 24h120M0 48h120M0 72h120M0 96h120M24 0v120M48 0v120M72 0v120M96 0v120" stroke="#dcb613" stroke-width="1.5"/>
  <path fill="#2f62d9" d="M14 120c1-23 18-32 46-32s45 9 46 32z"/><path fill="#1f49ad" d="M46 88c2 13 26 13 28 0l6 2c-4 20-36 20-40 0z"/>
  ${pescoco('#6f4327', '#57321b')}
  <path fill="#8d5a3b" d="M40 48c0-16 40-16 40 0v10c0 15-10 23-20 23s-20-8-20-23z"/><circle cx="39" cy="58" r="4.5" fill="#7a4b2f"/><circle cx="81" cy="58" r="4.5" fill="#7a4b2f"/>
  <path fill="#1d1613" d="M40 59c2 6 6 8 10 7 6-3 14-3 20 0 4 1 8-1 10-7 1 15-9 24-20 24s-21-9-20-24zm12 11c0 5 16 5 16 0-4-2-12-2-16 0z"/><path d="M54 71c4 2 8 2 12 0" stroke="#f3e6d8" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path fill="#161616" d="M36 46c-2-34 50-34 48 0-14-5-34-5-48 0z"/><path fill="#2b2b2e" d="M50 43c0-9 20-9 20 0z"/><path fill="#8d5a3b" d="M53 42c1-5 13-5 14 0z"/><circle cx="60" cy="20" r="2.3" fill="#f4cf2b"/><path d="M60 22c-8 4-13 11-14 21M60 22c8 4 13 11 14 21" stroke="#3a3a3e" stroke-width="1.4" fill="none"/>
  <path d="M45 51c3-2 7-2 10 0M65 51c3-2 7-2 10 0" stroke="#1d1613" stroke-width="2.8" fill="none" stroke-linecap="round"/>${olho(50, 58)}${olho(70, 58)}<circle cx="51" cy="57" r=".8" fill="#fff"/><circle cx="71" cy="57" r=".8" fill="#fff"/>
  <path d="M79 58l14-13" stroke="#e8402b" stroke-width="3.6" stroke-linecap="round"/><path d="M91 47l3-3" stroke="#161616" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M38 88c4 24 40 24 44 0" stroke="#161616" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="31" y="80" width="11" height="17" rx="5" fill="#161616"/><rect x="78" y="80" width="11" height="17" rx="5" fill="#161616"/>
  <circle cx="60" cy="113" r="6" fill="#f4cf2b" stroke="#b8930a" stroke-width="1.5"/><path d="M57 113h6M60 110v6" stroke="#b8930a" stroke-width="1.5"/>`,
  /* Toninho Poliéster: cabelão, costeleta, bigode, camisa aberta e medalhão */
  suvaco: `<path fill="#ef6f8e" d="M0 0h120v120H0z"/><path fill="#f58aa4" d="M60 58L0 20V0h16zM60 58L44 0h30zM60 58L104 0h16v28zM60 58l60 0v34zM60 58L0 60v34z"/>
  <path fill="#201713" d="M29 52c-6-46 68-46 62 0 0 8-4 14-9 17H38c-5-3-9-9-9-17z"/><path d="M38 34c2-8 9-13 17-14" stroke="#4a362c" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path fill="#5b1f4c" d="M12 120c1-23 19-32 48-32s47 9 48 32z"/><g fill="#f7bf45"><circle cx="27" cy="108" r="4"/><circle cx="93" cy="108" r="4"/><circle cx="38" cy="99" r="3"/><circle cx="82" cy="99" r="3"/><circle cx="40" cy="115" r="3"/><circle cx="80" cy="115" r="3"/></g>
  <path fill="#d79f74" d="M46 86h28l-14 34z"/>${pescoco('#c98d62', '#b1754a')}<path d="M55 97l2 3M62 96l-1 4M65 98l-2 3M58 102l1 3" stroke="#6b452c" stroke-width="1.3" stroke-linecap="round"/>
  <path fill="#f7bf45" d="M49 82L28 92l17 17 15 11zM71 82l21 10-17 17-15 11z"/>
  <path fill="#d79f74" d="M40 48c0-15 40-15 40 0v10c0 15-10 23-20 23s-20-8-20-23z"/><path fill="#201713" d="M37 50c0-20 46-20 46 0l-2 17-4-1c1-9 0-16-4-22-9 2-19 2-26 0-4 6-5 13-4 22l-4 1z"/>
  <path d="M45 50c3-3 7-3 10-1M65 49c3-2 7-2 10 1" stroke="#201713" stroke-width="3" fill="none" stroke-linecap="round"/>${olho(50)}<path d="M66 58c2-2 6-2 8 0" stroke="#17181c" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path fill="#201713" d="M60 66c-4-3-12-1-14 5 6 1 10 0 14-2 4 2 8 3 14 2-2-6-10-8-14-5z"/><path d="M54 74c4 3 8 3 12 0z" fill="#fff"/>
  <path d="M50 90c2 12 6 16 10 17 4-1 8-5 10-17" stroke="#f3d27a" stroke-width="1.8" fill="none"/><circle cx="60" cy="109" r="5" fill="#f3d27a" stroke="#b8860b" stroke-width="1.3"/>`,
  /* Maître Anselmo: calva, bigode fino, monóculo e gravata-borboleta */
  couvert: `<path fill="#123f3c" d="M0 0h120v120H0z"/><circle cx="60" cy="54" r="45" fill="#f0dcb8"/><circle cx="60" cy="54" r="38" fill="none" stroke="#dcc294" stroke-width="1.5"/>
  <path fill="#17181c" d="M16 120c1-23 17-32 44-32s43 9 44 32z"/><path fill="#fff" d="M46 87h28l-9 33H55z"/><path fill="#2a2c33" d="M46 86l-9 5 12 29h7zM74 86l9 5-12 29h-7z"/>
  ${pescoco('#e3ae8a', '#cc9068')}
  <path fill="#f0c3a0" d="M40 44c0-24 40-24 40 0v15c0 14-10 22-20 22s-20-8-20-22z"/><circle cx="39" cy="58" r="4.5" fill="#e3ae8a"/><circle cx="81" cy="58" r="4.5" fill="#e3ae8a"/>
  <path fill="#6d6f7a" d="M40 56c-6-6-6-18 0-24 3-1 4 1 3 4-2 6-2 13-1 20zM80 56c6-6 6-18 0-24-3-1-4 1-3 4 2 6 2 13 1 20z"/><path d="M50 28c6-3 14-3 20 0" stroke="#fff" stroke-width="2.5" opacity=".55" fill="none" stroke-linecap="round"/>
  <path d="M45 50c3-1 7-1 10 1M65 46c3-3 7-3 10 0" stroke="#55565f" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M46 57c2-1 6-1 8 0" stroke="#17181c" stroke-width="2.5" fill="none" stroke-linecap="round"/>${olho(70)}
  <circle cx="70" cy="57" r="8" fill="#ffffff40" stroke="#c79a3a" stroke-width="2"/><path d="M77 61c5 12 3 22-3 32" stroke="#c79a3a" stroke-width="1.3" fill="none"/>
  <path d="M60 59l3 6h-4" stroke="#cc9068" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 70c-4-2-9 0-12 1-3 0-4-3-2-4M60 70c4-2 9 0 12 1 3 0 4-3 2-4" stroke="#3b3c44" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M56 75c3 1 6 1 8-1" stroke="#9c4a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path fill="#d9704a" d="M60 94l-14-7v14zM60 94l14-7v14z"/><circle cx="60" cy="94" r="3.5" fill="#b8532f"/>`,
};
let retratos = 0;
export const retrato = (e) =>
  `<svg class="retrato" viewBox="0 0 120 120" aria-hidden="true">${RADIALISTA[e.id].replace(/oculos(?=["\)])/g, 'oculos' + ++retratos)}</svg>`;
