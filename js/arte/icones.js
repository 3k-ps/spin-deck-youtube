/* Ícones da interface. */
const ICONE = {
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  grade: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  estilo:
    '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
  humor: '<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500c2 2 5 2 7 0M9 9.500v.5M15 9.500v.5"/>',
  hora: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  povo: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.500 2.500 3.500 5.500"/>',
  sede: '<path d="M12 21c4-5 7-8 7-11.500a7 7 0 0 0-14 0C5 13 8 16 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  comercial: '<path d="M4 10v4l11 4V6zM18 9.500a3.500 3.500 0 0 1 0 5M7 15.500V19h3v-2.500"/>',
  bula: '<path d="M12 4l9 16H3zM12 10v4.500M12 17v.3"/>',
};
export const icone = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONE[n]}</svg>`;

export const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg>',
  PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.500h4v15H6zM14 4.500h4v15h-4z"/></svg>';

export const MAO =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 10.500h3.700v10H2.500z"/><path d="M6.200 11.200l4.200-7.900c.3-.6.8-.9 1.400-.8 1.400.2 2.300 1.500 2.100 2.900l-.6 4.100h5.600c1.500 0 2.600 1.400 2.200 2.900l-1.700 6.200c-.3 1.100-1.300 1.900-2.400 1.900H9.500c-1.300 0-2.300-.6-3.300-1.300"/></svg>';
