/* «¿Qué número es este?»: se dibuja un número y una red ya entrenada dice en vivo cuál cree que es.
   Sale de la presentación «Redes neuronales» del semillero. Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.numero.monta(caja, { ingles }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. Los pesos están en datos.js y se piden al montar. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '';
const T = {
  es: { pizarra: 'Pizarra: dibuja aquí un número', invita: 'Dibuja un número del 0 al 9', tuya: 'Ahora dibuja tú', cree: 'Parece un', duda: 'No es claro. ¿Será un', cierra: '?', borra: 'Borrar', ve: ['lo que', 've la red'],
    red: 'La red neuronal: cada círculo es una neurona y se enciende según lo que calcula', falla: 'No se pudo cargar la red. Revisa tu conexión y vuelve a abrir la página.' },
  en: { pizarra: 'Board: draw a digit here', invita: 'Draw a digit from 0 to 9', tuya: 'Now it is your turn', cree: 'Looks like a', duda: 'Not sure. Is it a', cierra: '?', borra: 'Clear', ve: ['what the', 'network sees'],
    red: 'The neural network: each circle is a neuron, and it lights up according to what it computes', falla: 'The network could not be loaded. Check your connection and open the page again.' }
};
const CSS = `
.jn{position:absolute;inset:0;container-type:size;color:#fff;font:italic 400 var(--jn-t)/1.4 "Open Sans",sans-serif;--oro:#fdc224;--crema:#ffd67b;--noche:#000a1d;--jn-t:16px}
.jn>div{position:absolute;inset:0;padding:4cqh 3cqw;display:grid;grid-template-columns:min(35cqw,66cqh) minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;gap:0 3cqw;--jn-t:clamp(15px,2.1cqw,26px)}
.jn .jn-pizarra{grid-row:2;width:100%;aspect-ratio:1;background:var(--noche);cursor:crosshair;touch-action:none;display:block}
.jn .jn-dice{grid-row:3;margin-top:2.4cqh;display:flex;align-items:center;gap:.5em 1em;font-size:var(--jn-t);min-height:3.1em}.jn .jn-dice p{margin:0;flex:1}
.jn .jn-dice b{font:400 2.9em/1 "League Gothic",Impact,sans-serif;font-stretch:92%;color:var(--crema);vertical-align:-.16em;margin:0 .1em}.jn .jn-dice i{color:#c9d5ee;white-space:nowrap}
.jn button{font:700 clamp(13px,1.5cqw,18px)/1.4 "JetBrains Mono",monospace;color:var(--noche);background:var(--oro);border:0;padding:.6em 1em;cursor:pointer;transition:background .2s}.jn button:hover{background:#fff}
.jn .jn-red{grid-column:2;grid-row:1/5;width:100%;height:100%;min-height:0;display:block}
.jn .jn-falla{position:absolute;inset:0;padding:0;display:grid;place-items:center;text-align:center;padding:10%}
@container (max-aspect-ratio:11/10){.jn .jn-pizarra{grid-row:1}.jn .jn-dice{grid-row:1;margin:0}.jn>div{grid-template-columns:min(52cqw,40cqh) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);padding:4cqw;gap:4cqw;--jn-t:clamp(15px,4.2cqw,21px)}
.jn .jn-dice{flex-direction:column;align-items:flex-start;justify-content:space-between}.jn .jn-dice p{flex:none}.jn .jn-dice b{display:block;margin:.12em 0 0;font-size:3.6em}.jn .jn-red{grid-column:1/3;grid-row:2}}`;
// trazos de la muestra: cada número como una lista de puntos entre 0 y 1
const arco = (cx, cy, rx, ry, a, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
const MUESTRA = [
  [...arco(.5, .35, .19, .16, 200, 440), ...arco(.5, .66, .22, .18, 275, 510)],
  [[.29, .24], [.72, .23], [.62, .42], [.52, .62], [.45, .82]],
  [...arco(.5, .36, .2, .17, 200, 375), [.63, .52], [.46, .67], [.3, .8], [.52, .79], [.74, .8]]
];
let datos = null;
const trae = () => datos || (datos = new Promise((si, no) => {
  if (window.RED_DIGITOS) return si(window.RED_DIGITOS);
  const e = document.createElement('script'); e.src = new URL('datos.js?' + VERSION, AQUI).href; e.onload = () => window.RED_DIGITOS ? si(window.RED_DIGITOS) : no(); e.onerror = () => { datos = null; no(); }; document.head.append(e);
}).then(D => D.lista || (D.lista = D.capas.map(L => {
  const s = atob(L.w), w = new Float32Array(s.length);
  for (let i = 0; i < w.length; i++) w[i] = (s.charCodeAt(i) << 24 >> 24) * L.escala;
  return { f: L.filas, c: L.columnas, w, b: L.b };
})) && D));
// Linear → ReLU → … → Linear → softmax; devuelve lo que calcula cada capa
function infiere(red, x) {
  const capas = [x];
  red.forEach((L, n) => {
    const y = new Float32Array(L.f);
    for (let j = 0; j < L.f; j++) { let s = L.b[j]; const o = j * L.c; for (let i = 0; i < L.c; i++) s += L.w[o + i] * x[i]; y[j] = n < red.length - 1 ? Math.max(0, s) : s; }
    capas.push(x = y);
  });
  const mx = Math.max(...x), e = Array.from(x, v => Math.exp(v - mx)), t = e.reduce((a, b) => a + b);
  return { capas, prob: e.map(v => v / t) };
}
const LP = 440;
// como en MNIST: el trazo se recorta, se lleva a 20 × 20 y su centro de masa queda en la mitad de una imagen de 28 × 28
function aMnist(pc) {
  const d = pc.getImageData(0, 0, LP, LP).data; let x0 = LP, y0 = LP, x1 = -1, y1 = -1;
  for (let y = 0; y < LP; y++) for (let x = 0; x < LP; x++) if (d[4 * (y * LP + x) + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null;
  const g = new Float32Array(784), s = 20 / Math.max(x1 - x0 + 1, y1 - y0 + 1), ox = (28 - (x1 - x0 + 1) * s) / 2, oy = (28 - (y1 - y0 + 1) * s) / 2;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = d[4 * (y * LP + x) + 3] / 255; if (!v) continue;
    const a = Math.floor((x - x0) * s + ox), b = Math.floor((y - y0) * s + oy); if (a >= 0 && a < 28 && b >= 0 && b < 28) g[b * 28 + a] += v * s * s;
  }
  let m = 0, cx = 0, cy = 0; for (let i = 0; i < 784; i++) { g[i] = Math.min(1, g[i]); m += g[i]; cx += g[i] * (i % 28); cy += g[i] * Math.floor(i / 28); }
  const dx = Math.round(13.5 - cx / m), dy = Math.round(13.5 - cy / m), r = new Float32Array(784);
  for (let i = 0; i < 784; i++) { const a = i % 28 + dx, b = Math.floor(i / 28) + dy; if (a >= 0 && a < 28 && b >= 0 && b < 28) r[b * 28 + a] = g[i]; }
  return r;
}
function monta(caja, { ingles = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], raiz = document.createElement('div'); raiz.className = 'jn'; let vivo = true, visto = false;
  raiz.innerHTML = `<style>${CSS}</style><div><canvas class="jn-pizarra" width="${LP}" height="${LP}" role="img" aria-label="${t.pizarra}"></canvas><div class="jn-dice"><p aria-live="polite">${t.invita}</p><button type="button">${t.borra}</button></div><canvas class="jn-red" role="img" aria-label="${t.red}"></canvas></div>`;
  caja.append(raiz);
  const pad = raiz.querySelector('.jn-pizarra'), pc = pad.getContext('2d', { willReadFrequently: true }), dice = raiz.querySelector('.jn-dice p'), cv = raiz.querySelector('.jn-red'), c = cv.getContext('2d');
  let D = null, entrada = null, res = null, sucio = false, suya = false, id = 0, W = 0, H = 0, vis = null, chica = null;
  const quiere = () => { if (vivo && visto && !id) id = requestAnimationFrame(cuadro); };
  const limpia = () => { pc.clearRect(0, 0, LP, LP); sucio = true; quiere(); };
  function trazo(a, b) { pc.strokeStyle = '#fff'; pc.lineWidth = 34; pc.lineCap = pc.lineJoin = 'round'; pc.beginPath(); pc.moveTo(a[0] * LP, a[1] * LP); pc.lineTo(b[0] * LP, b[1] * LP + .01); pc.stroke(); sucio = true; quiere(); }
  // dibujar con el mouse, el lápiz o el dedo
  let ult = null; const punto = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  pad.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); if (!suya) { suya = true; pc.clearRect(0, 0, LP, LP); } pad.setPointerCapture(e.pointerId); ult = punto(e); trazo(ult, ult); });
  pad.addEventListener('pointermove', e => { if (!ult) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = punto(q); trazo(ult, p); ult = p; } });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, () => { ult = null; });
  raiz.querySelector('button').addEventListener('click', () => { suya = true; limpia(); });
  // mientras nadie dibuja, la pizarra muestra tres ejemplos y se detiene
  let muestra = { k: 0, i: 0, t: 0 };
  const largos = MUESTRA.map(P => P.reduce((a, p, i) => i ? [...a, a[i - 1] + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1])] : [0], [0]));
  function enseña(ahora) {
    const m = muestra; if (suya || m.k >= MUESTRA.length) return false; if (!m.t) { m.t = ahora; pc.clearRect(0, 0, LP, LP); sucio = true; }
    const P = MUESTRA[m.k], L = largos[m.k], s = Math.min(L.at(-1), (ahora - m.t - 250) / 1000 * 1.35);
    while (m.i < P.length - 1 && L[m.i + 1] <= s) { trazo(P[m.i], P[m.i + 1]); m.i++; }
    if (ahora - m.t > 250 + L.at(-1) / 1.35 * 1000 + 1900) { m.k++; m.i = 0; m.t = 0; if (m.k == MUESTRA.length) { limpia(); dice.textContent = t.tuya; } }
    return true;
  }
  const mide = () => { const k = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w || w == W && h == H) return; W = w; H = h; cv.width = w * k; cv.height = h * k; c.setTransform(k, 0, 0, k, 0, 0); quiere(); };
  const obs = new ResizeObserver(mide); obs.observe(cv);
  function cuadro(ahora) {
    id = 0; if (!vivo || !D) return; const sigue = enseña(ahora);
    if (sucio) {
      sucio = false; entrada = aMnist(pc); res = entrada && infiere(D.lista, entrada);
      if (res) { const m = res.prob.indexOf(Math.max(...res.prob)), p = res.prob[m], seguro = p >= .6; dice.innerHTML = `${seguro ? t.cree : t.duda} <b>${m}</b>${seguro ? '' : t.cierra} <i>${Math.round(p * 100)} %</i>`; }
      else if (muestra.k < MUESTRA.length || suya) dice.textContent = t.invita;
      const x = chica || (chica = document.createElement('canvas')); x.width = x.height = 28;
      if (entrada) { const q = x.getContext('2d'), im = q.createImageData(28, 28); entrada.forEach((v, i) => { im.data.fill(255, 4 * i, 4 * i + 3); im.data[4 * i + 3] = v * 255; }); q.putImageData(im, 0, 0); }
    }
    if (!W) mide(); const quieta = pinta(); if (sigue || !quieta) quiere();
  }
  function pinta() {
    const V = [...D.ver, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]], meta = V.map((v, l) => { if (!res) return v.map(() => 0); if (l == 3) return res.prob; const a = res.capas[l + 1], m = Math.max(...a) || 1; return v.map(i => a[i] / m); });
    let quieta = true; vis = vis || V.map(v => v.map(() => 0)); meta.forEach((f, l) => f.forEach((x, i) => { const d = x - vis[l][i]; if (Math.abs(d) > .004) { vis[l][i] += d * .22; quieta = false; } else vis[l][i] = x; }));
    c.clearRect(0, 0, W, H);
    // a la izquierda lo que ve la red (28 × 28), luego tres capas y a la derecha los diez números con su probabilidad
    const lado = Math.min(W * .2, H * .42), barra = Math.max(66, W * .24), r = Math.max(4, Math.min(H * .029, W * .02)), xs = [0, 1, 2, 3].map(k => lado + (W - lado - barra) * (k + 1) / 4 - (k == 3 ? 0 : r)), y = (l, i) => { const n = V[l].length, a = r * 1.6; return a + (H - 2 * a) * i / (n - 1); }, iy = (H - lado) / 2;
    c.lineCap = 'round';
    // de los puntos encendidos de la imagen a la primera capa: los tres que más pesan en cada neurona
    if (entrada) V[0].forEach((j, k) => { const a = vis[0][k]; if (a < .03) return; const L = D.lista[0], m = []; for (let i = 0; i < 784; i++) { const v = entrada[i] * L.w[j * 784 + i]; if (v > 0) m.push([v, i]); } m.sort((p, q) => q[0] - p[0]); for (const [, i] of m.slice(0, 3)) { c.strokeStyle = `rgba(255,214,123,${(.1 + .5 * a).toFixed(3)})`; c.lineWidth = .8 + a; c.beginPath(); c.moveTo((i % 28 + .5) * lado / 28, iy + (Math.floor(i / 28) + .5) * lado / 28); c.lineTo(xs[0] - r, y(0, k)); c.stroke(); } });
    // entre capas: amarillo si empuja a la neurona a encenderse, azul claro si la frena; más fuerte mientras más aporta
    for (let l = 0; l < 3; l++) { const L = D.lista[l + 1]; let mx = 0; V[l + 1].forEach(j => V[l].forEach(i => { mx = Math.max(mx, Math.abs(L.w[j * L.c + i])); }));
      V[l + 1].forEach((j, b) => V[l].forEach((i, a) => { const w = L.w[j * L.c + i] / mx, f = Math.abs(w) * vis[l][a], o = .07 + .75 * f; c.strokeStyle = w > 0 ? `rgba(253,194,36,${o.toFixed(3)})` : `rgba(140,190,255,${o.toFixed(3)})`; c.lineWidth = .7 + 1.8 * f; c.beginPath(); c.moveTo(xs[l] + r, y(l, a)); c.lineTo(xs[l + 1] - r, y(l + 1, b)); c.stroke(); })); }
    c.fillStyle = '#000a1d'; c.fillRect(0, iy, lado, lado); if (entrada) { c.imageSmoothingEnabled = false; c.drawImage(chica, 0, iy, lado, lado); }
    c.fillStyle = '#c9d5ee'; c.textBaseline = 'top'; c.font = `300 ${Math.max(11, Math.min(15, W * .025))}px "JetBrains Mono",monospace`; t.ve.forEach((x, i) => c.fillText(x, 0, iy + lado + 8 + i * Math.max(14, W * .031)));
    const gana = res ? res.prob.indexOf(Math.max(...res.prob)) : -1, letra = Math.max(15, Math.min(H * .062, 34));
    V.forEach((v, l) => v.forEach((_, i) => { const a = vis[l][i], yy = y(l, i); c.beginPath(); c.arc(xs[l], yy, r, 0, 7); c.fillStyle = '#17305f'; c.fill(); if (a > .01) { c.fillStyle = `rgba(253,194,36,${a.toFixed(3)})`; c.fill(); } c.lineWidth = 1.5; c.strokeStyle = l == 3 && i == gana ? '#fdc224' : '#ffffffb0'; c.stroke();
      if (l == 3) { const x = xs[3] + r + 9; c.textBaseline = 'middle'; c.font = `400 ${letra}px "League Gothic",Impact,sans-serif`; c.fillStyle = i == gana ? '#ffd67b' : '#fff'; c.fillText(i, x, yy + letra * .06); const x2 = x + letra * .72, an = W - x2 - 2; c.fillStyle = '#ffffff26'; c.fillRect(x2, yy - 2, an, 4); c.fillStyle = i == gana ? '#fdc224' : '#ffffffc0'; c.fillRect(x2, yy - 2 - (i == gana ? 2 : 0), an * a, i == gana ? 8 : 4); } }));
    return quieta;
  }
  trae().then(d => { D = d; sucio = true; quiere(); }).catch(() => { if (vivo) raiz.innerHTML = `<style>${CSS}</style><p class="jn-falla">${t.falla}</p>`; });
  document.fonts && Promise.all(['400 20px "League Gothic"', '300 14px "JetBrains Mono"'].map(f => document.fonts.load(f))).then(() => quiere(), () => {});
  return { mira(v) { visto = v; if (v) { if (muestra.t) muestra = { k: muestra.k, i: 0, t: 0 }; quiere(); } else if (id) { cancelAnimationFrame(id); id = 0; } }, quita() { vivo = false; cancelAnimationFrame(id); obs.disconnect(); raiz.remove(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).numero = {
  titulo: { es: ['¿Qué número', 'es este?'], en: ['What digit', 'is this?'] },
  sesion: ['redes-neuronales', { es: 'Redes neuronales', en: 'Neural networks' }],
  explica: {
    es: ['Una red neuronal intenta adivinar el número que dibujas. Aprendió viendo 60 000 números escritos a mano, los de MNIST.',
      'Mientras dibujas, tu trazo se centra y se reduce a una imagen de 28 × 28 puntos. Esos puntos pasan por tres capas de neuronas, que se encienden más o menos según lo que reciben, y al final cada número del 0 al 9 queda con una probabilidad. Aquí ves solo algunas de sus neuronas.'],
    en: ['A neural network tries to guess the digit you draw. It learned by looking at 60,000 handwritten digits, the ones in MNIST.',
      'As you draw, your stroke is centered and shrunk to an image of 28 × 28 points. Those points go through three layers of neurons, which light up more or less depending on what they receive, and in the end each digit from 0 to 9 gets a probability. Only some of its neurons are shown here.']
  },
  monta
};
})();
