/* Capas de CD dos comerciais. Marcas e desenhos são inventados. */
const texto = (x, y, s, t, c, a = 'start', k = '') =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" font-weight="800" letter-spacing="-.02em" font-family="Plus Jakarta Sans,system-ui,sans-serif" ${k}>${t}</text>`;
const fundo = (c) => `<path fill="${c}" d="M0 0h100v100H0z"/>`;
/* selo de advertência em desenho próprio */
const AVISO = `<g transform="translate(60 73) rotate(-4)"><rect width="36" height="21" rx="2.500" fill="#111216"/><rect x="1.300" y="1.300" width="33.400" height="6.600" rx="1.500" fill="#fff"/>${texto(18, 6.1, 3.8, 'AVISO AOS PAIS', '#111216', 'middle')}${texto(18, 13.2, 4.7, 'PROPAGANDA', '#fff', 'middle')}${texto(18, 18.4, 4.7, 'EXPLÍCITA', '#ffd21f', 'middle')}</g>`;
/* [fundo, cor do título, linhas do título, letra miúda, desenho] */
const CD = {
  'boleto-beats': [
    '#f0a52e',
    '#242321',
    ['JÁ VAI'],
    'o app que promete',
    '<rect x="36" y="34" width="28" height="48" rx="5" fill="#242321"/><rect x="39" y="38" width="22" height="38" rx="2" fill="#fff6e0"/><circle cx="50" cy="55" r="7" fill="none" stroke="#e5d3ab" stroke-width="3"/><path fill="none" stroke="#d9432f" stroke-width="3" stroke-linecap="round" d="M50 48a7 7 0 0 1 7 7"/><path fill="#8a5a24" d="M6 84c6 1 24 1 27-1 2-5-1-9-4-8l-2 4-6 1H8z"/><circle cx="16" cy="75" r="9" fill="#d9432f"/><path fill="none" stroke="#fff6e0" stroke-width="1.800" d="M16 75a3 3 0 1 1 3 3 6 6 0 1 1 3-6"/><path stroke="#8a5a24" stroke-width="1.500" stroke-linecap="round" d="M29 75l-1-5M31 75l2-4"/>',
  ],
  'boleto-vaiqueda-3': [
    '#1f7a4d',
    '#ffe08a',
    ['VAI QUE DÁ'],
    'não deu',
    '<rect x="20" y="34" width="54" height="46" rx="7" fill="#d9432f"/><path fill="#f7bf45" d="M24 34a23 12 0 0 1 46 0z"/><rect x="26" y="44" width="42" height="20" rx="3" fill="#fff"/><path stroke="#d9d3c4" stroke-width="1.500" d="M40 44v20M54 44v20"/><path fill="#242321" d="M29 48h1.500v12H29zM32 48h2.500v12H32zM36 48h1v12h-1z"/><circle cx="47" cy="54" r="5" fill="#f0a52e"/><path fill="none" stroke="#242321" stroke-width="1.300" stroke-linecap="round" d="M44.500 56.500q2.500-3 5 0M45 52.500h.1M49 52.500h.1"/><path fill="none" stroke="#1f7a4d" stroke-width="2.600" stroke-linecap="round" d="M58 50l6 8M64 50l-6 8"/><rect x="32" y="69" width="30" height="5" rx="2.500" fill="#96201b"/><path stroke="#242321" stroke-width="3" stroke-linecap="round" d="M75 58h6V42"/><circle cx="81" cy="40" r="4" fill="#f7bf45"/>',
  ],
  'boleto-respira-3': [
    '#5aa7c4',
    '#0f2f3d',
    ['CRÉDITO', 'RESPIRA'],
    '',
    '<path fill="#2f7f9e" d="M0 60q12-6 25 0t25 0 25 0 25 0v40H0z"/><g transform="rotate(-12 46 60)"><rect x="18" y="44" width="52" height="34" rx="5" fill="#111216"/><path fill="#f0a52e" d="M24 52h9v7h-9z"/><path stroke="#fff" stroke-width="2" stroke-dasharray="6 3" d="M24 68h36"/><path fill="#e9432f" d="M18 47h52v2.500H18z"/></g><path fill="none" stroke="#f7bf45" stroke-width="4" stroke-linecap="round" d="M70 60c10 0 11-6 11-14V34"/><path fill="#d9432f" d="M78.500 29h5v8h-5z"/><g fill="none" stroke="#dff2f8" stroke-width="1.500"><circle cx="18" cy="82" r="3"/><circle cx="26" cy="90" r="2"/><circle cx="50" cy="90" r="2.500"/></g>',
  ],
  'gratiluz-fm': [
    '#e9dcc3',
    '#6b4a86',
    ['RETIRO', 'VAZIO PLENO'],
    '',
    '<circle cx="46" cy="54" r="21" fill="#f7efdf"/><circle cx="46" cy="54" r="21" fill="none" stroke="#c9b18a" stroke-width="1.500" stroke-dasharray="3 3"/><path fill="#8a6aa8" d="M22 78c0-6 10-9 24-9s24 3 24 9-10 8-24 8-24-2-24-8z"/><path fill="#a98bc4" d="M24 75c2-4 11-6 22-6s20 2 22 6c-3 3-11 5-22 5s-19-2-22-5z"/><path fill="none" stroke="#e0a83c" stroke-width="2.600" d="M34 40a12 3.500 0 1 0 24 0 12 3.500 0 1 0-24 0"/><path fill="#fff" stroke="#6b4a86" stroke-width="1" d="M72 48l14-4 3 11-14 4z"/>' +
      texto(80.5, 54, 5, 'R$', '#6b4a86', 'middle', 'transform="rotate(-15 80.5 52)"'),
  ],
  'gratiluz-abundancia-3': [
    '#2f8791',
    '#ffe08a',
    ['MÉTODO', 'ABUNDÂNCIA'],
    '',
    '<path fill="#1f6670" d="M50 32l36 52H14z"/><g fill="#f0bd4f" stroke="#b5822a" stroke-width="1.200"><circle cx="50" cy="42" r="6.500"/><circle cx="42" cy="56" r="6.500"/><circle cx="58" cy="56" r="6.500"/><circle cx="34" cy="70" r="6.500"/><circle cx="50" cy="70" r="6.500"/></g><path fill="#fff" d="M45 42q5-4.500 10 0-5 4.500-10 0z"/><circle cx="50" cy="42" r="1.900" fill="#123f3c"/><g fill="#0f3d44"><circle cx="24" cy="79" r="2.500"/><path d="M20.500 88a3.500 5 0 0 1 7 0zM31 88a3.500 5 0 0 1 7 0zM41 88a3.500 5 0 0 1 7 0z"/><circle cx="34.500" cy="80" r="2.500"/><circle cx="44.500" cy="80" r="2.500"/></g>',
  ],
  'gratiluz-luz-3': [
    '#f7e6b8',
    '#2f7f5a',
    ['PLANO', 'LUZ INTERIOR'],
    '',
    '<g stroke="#f0a52e" stroke-width="2.600" stroke-linecap="round"><path d="M46 30v-1M24 40l-4-3M68 40l4-3M20 57h-5M72 57h5"/></g><path fill="#ffd257" d="M46 33c12 0 19 8 19 18 0 8-5 11-7 17H34c-2-6-7-9-7-17 0-10 7-18 19-18z"/><path fill="#fff3c4" d="M33 48c1-6 5-9 10-10-3 3-5 6-6 11z"/><path fill="#fff" d="M42 43h8v6h6v8h-6v6h-8v-6h-6v-8h6z"/><path fill="#e9432f" d="M43.500 44.500h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/><path fill="#8d94a9" d="M36 70h20v4H36zM37.500 76h17v4h-17zM41 82h10l-2 4h-6z"/>',
  ],
  'radio-tetano': [
    '#111216',
    '#ffd21f',
    ['COICE'],
    'energético',
    '<g fill="#ffd21f"><path d="M50 30l6 12 13-5-3 13 13 4-11 8 8 11-14-1-1 13-10-9-10 9-2-13-13 1 7-11-12-7 13-5-4-13 14 5z" opacity=".22"/></g><rect x="35" y="34" width="26" height="50" rx="5" fill="#d9432f"/><path fill="#c9cddb" d="M37 34h22l-2-4H39zM37 84h22l-2 3H39z"/><path fill="#ea6a50" d="M38 36h4v46h-4z"/><path fill="none" stroke="#fff" stroke-width="5" d="M41.500 66c-5-14-1-22 6.500-22s11.500 8 6.500 22"/><g fill="#d9432f"><circle cx="41.500" cy="56" r="1"/><circle cx="54.500" cy="56" r="1"/><circle cx="44" cy="48.500" r="1"/><circle cx="52" cy="48.500" r="1"/></g>',
  ],
  'tetano-ruptura-3': [
    '#f3eee4',
    '#d9432f',
    ['ACADEMIA', 'RUPTURA'],
    '',
    '<g fill="#111216"><g transform="rotate(-14 30 60)"><path d="M8 50h7v22H8zM16 45h8v32h-8zM24 58h20v6H24z"/></g><g transform="rotate(16 66 60)"><path d="M85 50h7v22h-7zM76 45h8v32h-8zM54 58h22v6H54z"/></g></g><g fill="#d9432f"><path d="M46 44l3 9 3-10zM45 78l4-9 3 10z"/></g><g transform="rotate(-20 48 60)"><rect x="37" y="56" width="22" height="9" rx="4.500" fill="#f2b98a"/><path fill="#dd9a66" d="M44 56h8v9h-8z"/></g>',
  ],
  'tetano-alicate-3': [
    '#bfe3dc',
    '#123f3c',
    ['DOUTOR', 'ALICATE'],
    '',
    '<path fill="#fff" d="M28 56c0-9 7-12 13-9 4 2 6 2 10 0 6-3 13 0 13 9 0 10-5 13-6 22-1 6-6 6-7 0-1-5-2-7-5-7s-4 2-5 7c-1 6-6 6-7 0-1-9-6-12-6-22z"/><path fill="none" stroke="#123f3c" stroke-width="1.700" stroke-linecap="round" d="M38 57h.1M52 57h.1M42 63q3-3 7 0"/><path fill="#5fb7dc" d="M58 60c1.500 2.500 2.500 3.500 2.500 5a2.500 2.500 0 0 1-5 0c0-1.500 1-2.500 2.500-5z"/><path fill="none" stroke="#8d94a9" stroke-width="6" stroke-linecap="round" d="M55 48c4-8 9-9 14-10M65 52c1-8 4-12 8-15"/><path fill="none" stroke="#d9432f" stroke-width="6.500" stroke-linecap="round" d="M71 37c8-2 14-7 18-12M73 37c4 2 12 2 20-1"/><circle cx="71" cy="38" r="3" fill="#59607a"/>',
  ],
  'marginal-fm': [
    '#2b2a5c',
    '#f6a567',
    ['SEDÃ EGO'],
    'maior por fora',
    '<path fill="#f7bf45" d="M34 40l5 6 7-9 7 9 5-6-2 13H36z"/><path fill="#c9cddb" d="M22 66l7-13c1-2 3-3 5-3h24c2 0 4 1 5 3l7 13c5 1 7 4 7 8v10H15V74c0-4 2-7 7-8z"/><path fill="#16213b" d="M27 66l6-11h26l6 11z"/><path fill="#8fa6d8" d="M31 64l4-7h7l-5 7z"/><circle cx="24" cy="74" r="4" fill="#fff6dc"/><circle cx="68" cy="74" r="4" fill="#fff6dc"/><path fill="#16213b" d="M33 72h26v7H33z"/><path stroke="#c9cddb" stroke-width="1.300" d="M38 72v7M43 72v7M48 72v7M53 72v7"/><path fill="#111216" d="M18 84h11v5H18zM63 84h11v5H63z"/>',
  ],
  'marginal-talvez-3': [
    '#8fa6d8',
    '#16213b',
    ['SEGURADORA', 'TALVEZ'],
    '',
    '<g stroke="#eef3ff" stroke-width="2" stroke-linecap="round"><path d="M14 36l-3 7M30 32l-3 7M78 34l-3 7M90 40l-3 7M46 66l-3 7M34 70l-3 7M60 70l-3 7M16 62l-3 7M82 62l-3 7"/></g><path fill="#ef7a55" d="M18 60c1-15 13-24 30-24s29 9 30 24c-4-4-8-4-11 0-3-4-7-4-10 0-2-4-6-4-9 0-3-4-7-4-10 0-3-4-7-4-10 0-3-4-6-4-10 0z"/><g fill="#8fa6d8"><circle cx="36" cy="48" r="4.500"/><circle cx="58" cy="46" r="3.500"/><circle cx="66" cy="54" r="2.500"/></g><path fill="none" stroke="#16213b" stroke-width="2.600" stroke-linecap="round" d="M48 36v-3M48 57v24c0 6-8 6-8 0"/>',
  ],
  'marginal-sufoco-3': [
    '#f3d9c4',
    '#24335a',
    ['RESIDENCIAL', 'SUFOCO'],
    'studios de 4 m²',
    '<path fill="#24335a" d="M38 34h18v52H38z"/><g fill="#f7bf45"><path d="M41 38h4v4h-4zM49 38h4v4h-4zM41 45h4v4h-4zM49 52h4v4h-4zM41 59h4v4h-4zM49 66h4v4h-4zM41 73h4v4h-4z"/></g><g fill="#8fa6d8"><path d="M49 45h4v4h-4zM41 52h4v4h-4zM49 59h4v4h-4zM41 66h4v4h-4z"/></g><path fill="#ef7a55" d="M8 56h16v-6l11 10-11 10v-6H8zM86 52H70v-6L59 56l11 10v-6h16z"/><path fill="#111216" d="M45 79h5v7h-5z"/>',
  ],
  'corre-sevira': [
    '#2f62d9',
    '#f4cf2b',
    ['SE VIRA'],
    'o app de entregas',
    '<g transform="rotate(180 46 58)"><path fill="#f4cf2b" d="M28 44h36v32H28z"/><path fill="#d9b41c" d="M28 44h36v5H28z"/><path fill="#161616" d="M34 56h11v4H34z"/><path fill="none" stroke="#161616" stroke-width="4" d="M38 44v-6h16v6"/></g><path fill="#161616" d="M36 82a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM60 82a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" transform="translate(5)"/><path fill="#fff" d="M78 34c7 0 11 5 11 11 0 7-7 11-11 18-4-7-11-11-11-18 0-6 4-11 11-11z"/>' +
      texto(78, 50, 12, '?', '#d9432f', 'middle'),
  ],
  'corre-penhora': [
    '#161616',
    '#f4cf2b',
    ['TÊNIS', 'PENHORA'],
    '',
    '<path fill="#ea3d2a" d="M14 72l2-24c0-3 2-4 4-4h12c3 0 4 1 5 4l2 5c8 5 15 7 23 9 7 2 9 6 9 11v2H14z"/><path fill="#fff" d="M12 74h60c1 6-1 8-4 8H16c-3 0-5-3-4-8z"/><g stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M37 51l6-3M42 55l6-3M47.500 58l6-3"/></g><path fill="#f4cf2b" d="M22 56h3v12h-3zM27 52h3v16h-3zM32 58h3v10h-3z"/><path fill="none" stroke="#c9cddb" stroke-width="3" stroke-dasharray="5 2.500" d="M4 62C24 74 52 50 96 60"/><rect x="58" y="42" width="17" height="14" rx="3" fill="#f4cf2b"/><path fill="none" stroke="#c9cddb" stroke-width="3" d="M62 42v-4a4.500 4.500 0 0 1 9 0v4"/><circle cx="66.500" cy="48" r="2" fill="#161616"/><path fill="#161616" d="M65.700 48h1.600v5h-1.600z"/>',
  ],
  'corre-enfim': [
    '#d8d2ea',
    '#3a2f6b',
    ['PLANO', 'ENFIM'],
    'o único que você usa',
    '<path fill="#6b4a2c" d="M38 34h20l9 16-8 38H37l-8-38z"/><path fill="#8a6038" d="M39.500 37h17l7.500 13.500L56.500 85h-17L32 50.500z"/><path fill="#d9432f" d="M45.500 37h5v48h-5zM32.300 53h31.400l-1 5H33.300z"/><path fill="#ea6a50" d="M48 53c-8-10-16-4-11 0 3 2.500 8 2 11 0 3 2 8 2.500 11 0 5-4-3-10-11 0z"/><circle cx="48" cy="54" r="2.500" fill="#96201b"/>',
  ],
  'suvaco-tregua': [
    '#f7bf45',
    '#5b1f4c',
    ['TRÉGUA'],
    'desodorante',
    '<path stroke="#5b1f4c" stroke-width="2.600" stroke-linecap="round" d="M60 84V34"/><path fill="#fff" d="M61 35c8-4 13 4 24 0v18c-11 4-16-4-24 0z"/><rect x="24" y="48" width="26" height="38" rx="5" fill="#ef6f8e"/><path fill="#fff" d="M27 48c0-9 4-13 10-13s10 4 10 13z"/><path fill="#d94a83" d="M24 48h26v5H24z"/><path fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" d="M31 64h.1M43 64h.1M32 71q5 4 10 0"/><g fill="#5fb7dc"><path d="M15 58c2 3.500 3.500 5 3.500 7a3.500 3.500 0 0 1-7 0c0-2 1.500-3.500 3.500-7z"/></g>',
  ],
  'suvaco-faisca': [
    '#2a0f33',
    '#ff6fa3',
    ['MOTEL', 'FAÍSCA'],
    '',
    '<path fill="none" stroke="#ff6fa3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M46 82C28 68 20 60 20 49c0-14 19-17 26-4 7-13 26-10 26 4 0 5-2 9-5 13"/><path fill="none" stroke="#ffd6e6" stroke-width="1.200" d="M46 82C28 68 20 60 20 49c0-14 19-17 26-4 7-13 26-10 26 4 0 5-2 9-5 13"/><path fill="#ffd21f" d="M49 48L37 62h8l-4 13 14-17h-8z"/><g fill="#ffd21f"><path d="M70 64l6-3-3 5 7 0-6 3 3 5-6-2-1 6-3-6-6 2 4-5-5-3z"/></g>',
  ],
  'suvaco-repuxa': [
    '#fbdbe2',
    '#b0307a',
    ['CLÍNICA', 'REPUXA'],
    '',
    '<ellipse cx="46" cy="60" rx="19" ry="24" fill="#eab48b"/><path fill="#5b1f4c" d="M27 56c-3-18 8-26 19-26s22 8 19 26c-4-10-10-15-19-15s-15 5-19 15z"/><path fill="none" stroke="#5b1f4c" stroke-width="1.800" stroke-linecap="round" d="M32 56l8 3M60 56l-8 3M32 50l7-1M60 50l-7-1"/><path fill="#fff" stroke="#5b1f4c" stroke-width="1.200" d="M31 69q15 5 30 0-3 8-15 8t-15-8z"/><path fill="none" stroke="#eab48b" stroke-width="6" d="M28 66l-12-6M64 66l12-6"/><g fill="#5fb7dc" stroke="#2f7f9e" stroke-width=".8"><path d="M6 52l13 5-2 5-13-5zM86 52l-13 5 2 5 13-5z"/></g>',
  ],
  'couvert-pretexto': [
    '#123f3c',
    '#f0dcb8',
    ['PRETEXTO'],
    'restaurante',
    '<ellipse cx="46" cy="80" rx="36" ry="6" fill="#0b2b29"/><ellipse cx="46" cy="77" rx="34" ry="6.500" fill="#fffdf6"/><ellipse cx="46" cy="76.500" rx="22" ry="3.500" fill="#e9e0cc"/><circle cx="46" cy="74.500" r="2.600" fill="#8fbf4f"/><g transform="translate(0 -6) rotate(-14 20 66)"><path fill="#c9cddb" d="M20 66a26 24 0 0 1 52 0z"/><path fill="#eef0f6" d="M27 62c1-9 7-15 14-16-5 4-8 9-9 16z"/><path fill="#8d94a9" d="M17 65h58v4H17z"/><circle cx="46" cy="40" r="3.200" fill="#d9a94e"/></g>',
  ],
  'couvert-rancor': [
    '#5b1622',
    '#f0dcb8',
    ['RANCOR'],
    'safra de 1998, ainda dói',
    '<path fill="#17301f" d="M39 30h12v14c0 5 8 7 8 15v26c0 2-1 3-3 3H34c-2 0-3-1-3-3V59c0-8 8-10 8-15z"/><path fill="#d9a94e" d="M38.500 29h13v8h-13z"/><path fill="#f0dcb8" d="M31 58h28v22H31z"/><path fill="none" stroke="#5b1622" stroke-width="2.200" stroke-linecap="round" d="M36 63l6 3M54 63l-6 3M39 69.500h.1M51 69.500h.1M40 76q5-4 10 0"/><path fill="#8c2433" d="M66 58h16c1 10-3 14-7 15v10h5v2H68v-2h5V73c-4-1-8-5-7-15z"/><path fill="#e9d9d0" d="M66 58h16l-.3 4H66.300z" opacity=".5"/>',
  ],
  'couvert-heranca': [
    '#7fc4d1',
    '#123f3c',
    ['CRUZEIRO', 'HERANÇA'],
    'leve o vovô',
    '<path fill="#2b7a8b" d="M0 78q12-5 25 0t25 0 25 0 25 0v22H0z"/><path fill="#fff" d="M26 50h38v12H26zM32 41h26v9H32z"/><path fill="#d9704a" d="M38 32h6v9h-6zM48 32h6v9h-6z"/><path fill="#123f3c" d="M12 62h70l-9 17H22z"/><path fill="#d9a94e" d="M14 65.500h66l-1 2.500H15.500z"/><g fill="#123f3c"><circle cx="32" cy="56" r="2"/><circle cx="40" cy="56" r="2"/><circle cx="48" cy="56" r="2"/><circle cx="56" cy="56" r="2"/></g><path fill="#f7efdf" stroke="#b5822a" stroke-width="1" d="M69 30h16v20H69z"/><path stroke="#123f3c" stroke-width="1.200" d="M72 35h10M72 39h10M72 43h6"/><circle cx="82" cy="47" r="3" fill="#d9432f"/>',
  ],
  'naftalina-xarope': [
    '#3f5a3a',
    '#f1dfae',
    ['LEVANTA', 'DEFUNTO'],
    'xarope',
    '<path fill="#8f5d2a" d="M36 48h24c4 0 6 3 6 6v30c0 3-2 5-5 5H35c-3 0-5-2-5-5V54c0-3 2-6 6-6z"/><path fill="#6b431c" d="M42 38h12v11H42z"/><path fill="#d9432f" d="M39 31h18v8H39z"/><path fill="#f1dfae" d="M30 56h36v24H30z"/><path fill="#fff" stroke="#3b2416" stroke-width="1.200" d="M48 58.500c6 0 9 4 9 8 0 3-1.500 4-3 5v4H42v-4c-1.500-1-3-2-3-5 0-4 3-8 9-8z"/><g fill="#3b2416"><circle cx="44.500" cy="67" r="2"/><circle cx="51.500" cy="67" r="2"/><path d="M45 72h1.200v3H45zM49.800 72H51v3h-1.200z"/></g><g stroke="#f1dfae" stroke-width="2.200" stroke-linecap="round"><path d="M20 50l-5-3M18 62h-6M76 50l5-3M78 62h6"/></g>',
  ],
  'naftalina-neta': [
    '#caa24f',
    '#3b2416',
    ['BOA NETA'],
    'casa de penhores',
    '<path fill="#7a4d2f" d="M22 32h46v54H22z"/><path fill="#a5713f" d="M25 35h40v48H25z"/><path fill="#e6d3a9" d="M29 39h32v40H29z"/><circle cx="45" cy="56" r="9" fill="#e8b48c"/><path fill="#d6d9e3" d="M35 56c-2-13 22-13 20 0-3-5-6-6-10-6s-7 1-10 6z"/><circle cx="45" cy="44" r="4.500" fill="#d6d9e3"/><path fill="#8f2d23" d="M32 79c0-9 6-12 13-12s13 3 13 12z"/><g fill="none" stroke="#3b2416" stroke-width="1.300"><circle cx="41.500" cy="57" r="2.600"/><circle cx="48.500" cy="57" r="2.600"/><path d="M42.500 62.500q2.500-1.500 5 0"/></g><g transform="rotate(12 74 48)"><path fill="#fff" d="M66 41l5-5h17v14H71l-5-5z"/><circle cx="70" cy="43" r="1.500" fill="#caa24f"/>' +
      texto(79.5, 45.5, 6, 'R$ 9', '#d9432f', 'middle') +
      '</g>',
  ],
  'naftalina-bolinhas': [
    '#8f2d23',
    '#fff6dc',
    ['NAFTALINA', 'ETERNA'],
    '',
    '<path fill="#c9cddb" d="M30 36h32v7H30z"/><path fill="#eef6f8" opacity=".35" d="M28 44h36c4 3 5 6 5 10v28c0 4-3 6-6 6H29c-3 0-6-2-6-6V54c0-4 1-7 5-10z"/><g fill="#fff" stroke="#d9cfc4" stroke-width=".8"><circle cx="32" cy="80" r="5.500"/><circle cx="44" cy="81" r="5.500"/><circle cx="56" cy="80" r="5.500"/><circle cx="38" cy="71" r="5.500"/><circle cx="50" cy="71" r="5.500"/><circle cx="61" cy="70" r="5"/><circle cx="30" cy="69" r="4.500"/></g><path fill="none" stroke="#f7bf45" stroke-width="3.600" d="M46 57c-3-4-6-6-9-6a5.500 5.500 0 0 0 0 11c3 0 6-1.500 9-5s6-6 9-6a5.500 5.500 0 0 1 0 11c-3 0-6-1.500-9-5z"/>',
  ],
};
/* caixinha de acrílico: lombada à esquerda, reflexo e o selo por cima */
export function capaCD(arquivo) {
  const k = arquivo
      .split('/')
      .pop()
      .replace(/\.\w+$/, ''),
    c = CD[k];
  if (!c) return '';
  const [f, t, l, m, d] = c;
  return `${fundo(f)}<g transform="translate(7 0) scale(.93 1)">${l.map((x, i) => texto(7, (l.length > 1 ? 14 : 19) + i * 12.2, Math.min(l.length > 1 ? 12 : 16, 78 / (x.length * 0.62)).toFixed(1), x, t)).join('')}${m ? texto(7.5, l.length > 1 ? 32 : 26, 4.6, m, t) : ''}${l.length > 1 ? `<g transform="translate(0 4)">${d}</g>` : d}</g>${AVISO}<path fill="#1b1d24" d="M0 0h6v100H0z"/><path fill="#fff" opacity=".22" d="M6 0h1.200v100H6zM1.500 4h1v92h-1z"/><g fill="#3d414d"><path d="M0 12h6v1H0zM0 87h6v1H0z"/></g><path fill="#fff" opacity=".13" d="M7.200 0H52L22 100H7.200zM60 0h10L40 100H30z"/><path fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1" d="M.500.500h99v99H.500z"/>`;
}
