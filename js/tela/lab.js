/* Lab de Teste: fora da vista do ouvinte. Abre com #lab no endereço ou Shift+L. */
import { CONFIG } from '../config.js';
import { Radio } from '../nucleo/radio.js';
import { $, estacao } from './dom.js';
import { abreJanela } from './janelas.js';

export function abreLab() {
  abreJanela($('lab'));
}

/* chamada a cada quadro */
export function pintaLab() {
  if (!$('lab').open) return;
  const r = Radio.lab.resumo;
  $('lmsg').textContent =
    `${estacao().name}: ${r.item?.titulo || 'parada'}. Comercial em ${r.falta} músicas, ${r.atraso.toFixed(1)} s atrás da programação.`;
}

$('lEnd').onclick = () => Radio.lab.fim();
$('lNext').onclick = () => Radio.proxima();
$('lAd').onclick = () => Radio.comercial();
$('lFail').onclick = () => Radio.lab.falha();
$('lDiario').onclick = async () => {
  const texto = `Versão ${CONFIG.versao}\n${navigator.userAgent}\n${Radio.lab.diario}`;
  try {
    await navigator.clipboard.writeText(texto);
    $('lDiario').textContent = 'Copiado';
  } catch {
    $('lTexto').hidden = false;
    $('lTexto').value = texto;
    $('lTexto').select();
  }
};

const peloEndereco = () => {
  if (location.hash === '#lab') abreLab();
};
addEventListener('hashchange', peloEndereco);
peloEndereco();
