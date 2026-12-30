/* Sons da própria página: o chiado da troca de estação e o clique do dial. */
import { CONFIG } from '../config.js';

let ctx = null;
let saida = null;
let vol = CONFIG.player.volumeInicial;
let mudo = false;

/* o navegador só libera o som dentro de um toque: chamar no play */
export function ligaSons() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    saida = ctx.createGain();
    saida.gain.value = mudo ? 0 : vol;
    saida.connect(ctx.destination);
  }
  ctx.resume();
}

export function volumeSons(v, m) {
  vol = v;
  mudo = m;
  if (saida) saida.gain.setTargetAtTime(m ? 0 : v, ctx.currentTime, 0.02);
}

export function chiado() {
  if (!ctx || document.hidden) return;
  ctx.resume();
  const n = ctx.currentTime;
  const ruido = ctx.createBuffer(1, ctx.sampleRate * 0.35, ctx.sampleRate);
  const x = ruido.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
  const fonte = ctx.createBufferSource();
  const filtro = ctx.createBiquadFilter();
  const ganho = ctx.createGain();
  fonte.buffer = ruido;
  filtro.type = 'bandpass';
  filtro.Q.value = 2;
  filtro.frequency.setValueAtTime(500, n);
  filtro.frequency.exponentialRampToValueAtTime(5000, n + 0.3);
  ganho.gain.value = 0.25;
  fonte.connect(filtro).connect(ganho).connect(saida);
  fonte.start();
}

export function clique() {
  if (!ctx || mudo || document.hidden || ctx.state !== 'running') return;
  const n = ctx.currentTime;
  const tom = ctx.createOscillator();
  const ganho = ctx.createGain();
  tom.type = 'triangle';
  tom.frequency.value = 1900;
  ganho.gain.setValueAtTime(0.05, n);
  ganho.gain.exponentialRampToValueAtTime(0.0001, n + 0.03);
  tom.connect(ganho).connect(saida);
  tom.start(n);
  tom.stop(n + 0.04);
}
