/* «¿Qué número es este?»: se dibuja un número y una red ya entrenada dice en vivo cuál cree que es.
   Es la lámina «Dibuja un dígito» de la presentación «Redes neuronales» del semillero, con su mismo aspecto.
   Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.numero.monta(caja, { ingles }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. Los pesos están en datos.js y se piden al montar. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '';
const T = {
  es: { pizarra: 'Pizarra: dibuja un dígito con el mouse o con el dedo', dibuja: 'dibuja un dígito', dice: 'la red dice: ', borra: 'borrar', ve: ['lo que ve la red', '(recortado y centrado)'],
    red: 'La red entrenada muestra sus activaciones y su predicción', falla: 'No se pudo cargar la red. Revisa tu conexión y vuelve a abrir la página.' },
  en: { pizarra: 'Board: draw a digit with the mouse or your finger', dibuja: 'draw a digit', dice: 'the network says: ', borra: 'clear', ve: ['what the net sees', '(cropped, centered)'],
    red: 'The trained network shows its activations and its prediction', falla: 'The network could not be loaded. Check your connection and open the page again.' }
};
const SERIF = '"LM Roman",Georgia,serif';
const CSS = `
.jn{position:absolute;inset:0;background:#000;overflow:hidden}.jn>canvas{position:absolute}.jn .jn-red{inset:0;width:100%;height:100%}
.jn .jn-pizarra{background:#111;border-radius:6px;cursor:crosshair;touch-action:none}
.jn button{position:absolute;font:400 var(--jn-b) ${SERIF};line-height:1.2;padding:.3em .85em;border:1.5px solid #3b3b3b;border-radius:5em;background:#0d0d0d;color:#ddd;cursor:pointer;transition:border-color .2s}.jn button:hover{border-color:#ddd}
.jn .jn-falla{position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:10%;color:#e4e4e4;font:400 20px/1.5 ${SERIF}}`;
// los colores de la presentación en su tema oscuro
const AZUL = 'rgb(91,156,240)', MAG = 'rgb(240,79,212)', VERDE = 'rgb(131,193,103)', TINTA = '#e4e4e4', GRIS = '#8c8c8c', AMAR = '255,198,0';
const CAPAS = [784, 256, 128, 64, 10], MUESTRA = [[402, 404, 406, 408, 410], [0, 1, 2, 3, 255], [0, 1, 2, 3, 127], [0, 1, 2, 3, 63], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]], RN = 17, LP = 440;
// dónde va cada cosa, en las medidas de la lámina (1600 × 900); en una caja alta, la red pasa debajo de la pizarra
const ANCHA = { w: 1560, h: 700, dx: -78, dy: -98, pad: [130, 180], borra: [130, 650], ve: [655, 330], titulo: [350, 140], xs: 930, y0: 190 };
const ALTA = { w: 760, h: 1225, dx: 0, dy: 0, pad: [36, 76], borra: [548, 440], ve: [548, 150], titulo: [256, 36], xs: 50, y0: 632 };
// los pesos, de azul (resta) a rojo (suma), pasando por gris
function tono(v) {
  const k = Math.min(1, Math.abs(v)), a = v < 0 ? [91, 156, 240] : [252, 98, 85];
  return `rgb(${a.map(x => Math.round(33 + (x - 33) * k)).join()})`;
}
let datos = null;
const trae = () => datos || (datos = new Promise((si, no) => {
  if (window.RED_DIGITOS) return si(window.RED_DIGITOS);
  const e = document.createElement('script'); e.src = new URL('datos.js?' + VERSION, AQUI).href; e.onload = () => window.RED_DIGITOS ? si(window.RED_DIGITOS) : no(); e.onerror = () => { datos = null; no(); }; document.head.append(e);
}).then(D => D.lista || (D.lista = D.capas.map(L => {
  const s = atob(L.w), w = new Float32Array(s.length);
  for (let i = 0; i < w.length; i++) w[i] = (s.charCodeAt(i) << 24 >> 24) * L.escala;
  return { f: L.filas, c: L.columnas, w, b: L.b };
}))));
let letra = null;
const traeLetra = () => letra || (letra = [...document.fonts].some(f => /LM Roman/.test(f.family)) ? Promise.resolve() : new FontFace('LM Roman', `url(${new URL('fuentes/lm-roman.woff2', AQUI).href})`).load().then(f => document.fonts.add(f)).catch(() => {}));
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
  raiz.innerHTML = `<style>${CSS}</style><canvas class="jn-red" role="img" aria-label="${t.red}"></canvas><canvas class="jn-pizarra" width="${LP}" height="${LP}" role="img" aria-label="${t.pizarra}"></canvas><button type="button">${t.borra}</button>`;
  caja.append(raiz);
  const pad = raiz.querySelector('.jn-pizarra'), pc = pad.getContext('2d', { willReadFrequently: true }), boton = raiz.querySelector('button'), cv = raiz.querySelector('.jn-red'), c = cv.getContext('2d');
  let red = null, pesos = null, entrada = null, res = null, sucio = false, id = 0, W = 0, H = 0, E = 1, M = ANCHA, OX = 0, OY = 0;
  const vis = MUESTRA.map(f => f.map(() => 0)), chica = document.createElement('canvas'); chica.width = chica.height = 28;
  const quiere = () => { if (vivo && visto && !id) id = requestAnimationFrame(cuadro); };
  function trazo(a, b) { pc.strokeStyle = '#fff'; pc.lineWidth = 34; pc.lineCap = pc.lineJoin = 'round'; pc.beginPath(); pc.moveTo(a[0] * LP, a[1] * LP); pc.lineTo(b[0] * LP, b[1] * LP + .01); pc.stroke(); sucio = true; quiere(); }
  // dibujar con el mouse, el lápiz o el dedo
  let ult = null; const punto = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  pad.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); pad.setPointerCapture(e.pointerId); ult = punto(e); trazo(ult, ult); });
  pad.addEventListener('pointermove', e => { if (!ult) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = punto(q); trazo(ult, p); ult = p; } });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, () => { ult = null; });
  boton.addEventListener('click', () => { pc.clearRect(0, 0, LP, LP); sucio = true; quiere(); });
  function mide() {
    const w = raiz.clientWidth, h = raiz.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w || !h || w == W && h == H) return; W = w; H = h;
    M = W / H < 1.1 ? ALTA : ANCHA; E = Math.min(W / M.w, H / M.h); OX = (W - M.w * E) / 2 + M.dx * E; OY = (H - M.h * E) / 2 + M.dy * E;
    cv.width = Math.round(W * k); cv.height = Math.round(H * k); c.setTransform(k * E, 0, 0, k * E, k * OX, k * OY);
    const pone = (e, [x, y]) => { e.style.left = OX + x * E + 'px'; e.style.top = OY + y * E + 'px'; };
    pone(pad, M.pad); pad.style.width = pad.style.height = LP * E + 'px'; pone(boton, M.borra); raiz.style.setProperty('--jn-b', Math.max(14, 26 * E) + 'px'); quiere();
  }
  const obs = new ResizeObserver(mide); obs.observe(raiz);
  function cuadro() {
    id = 0; if (!vivo || !red) return; if (!W) mide(); if (!W) return;
    if (sucio) {
      sucio = false; entrada = aMnist(pc); res = entrada && infiere(red, entrada); const q = chica.getContext('2d'), im = q.createImageData(28, 28);
      if (entrada) entrada.forEach((v, i) => { im.data.fill(255, 4 * i, 4 * i + 3); im.data[4 * i + 3] = v * 255; }); q.putImageData(im, 0, 0);
    }
    if (!pinta()) quiere();
  }
  // partes: [texto, color]; la letra nunca baja de 13 px en la pantalla (11 en una caja muy pequeña) ni el renglón se sale de la caja
  function rico(partes, x, y, tam, al = 'center') {
    c.font = `400 ${Math.max(tam, (E < .45 ? 11 : 13) / E)}px ${SERIF}`; c.textBaseline = 'middle'; c.textAlign = 'left'; const an = partes.map(p => c.measureText(p[0]).width), todo = an.reduce((a, b) => a + b);
    x = Math.max((6 - OX) / E, Math.min((W - 6 - OX) / E - todo, al == 'center' ? x - todo / 2 : x)); partes.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, y); x += an[i]; });
  }
  function pinta() {
    // cuánto se enciende cada nodo: su activación, relativa a la más grande de su capa; se acerca suave a lo calculado
    let quieta = true; MUESTRA.forEach((f, l) => { const a = res && res.capas[l], m = res && l < 4 ? Math.max(...a) : 1; f.forEach((k, i) => { const v = !res ? 0 : l == 4 ? res.prob[k] : m > 0 ? a[k] / m : 0, d = v - vis[l][i]; if (Math.abs(d) > .003) { vis[l][i] += d * .25; quieta = false; } else vis[l][i] = v; }); });
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.restore();
    const xs = l => M.xs + 120 * l, ys = l => (l == 4 ? MUESTRA[4].map(i => i * 500 / 9) : [0, 72, 144, 216, 500]).map(y => y + M.y0);
    c.lineCap = 'round'; c.globalAlpha = .75;
    for (let l = 0; l < 4; l++) { const a = ys(l), b = ys(l + 1); pesos[l].forEach((f, j) => f.forEach((w, i) => { c.strokeStyle = tono(w); c.lineWidth = .8 + 2.6 * Math.abs(w); c.beginPath(); c.moveTo(xs(l) + RN, a[i]); c.lineTo(xs(l + 1) - RN, b[j]); c.stroke(); })); }
    c.globalAlpha = 1;
    CAPAS.forEach((n, l) => {
      const col = l ? MAG : AZUL, x = xs(l);
      ys(l).forEach((y, i) => { const a = vis[l][i];
        if (a > .01) { const r = RN * 3, g = c.createRadialGradient(x, y, 0, x, y, r); [[0, .45], [.55, .2], [1, 0]].forEach(([o, k]) => g.addColorStop(o, `rgba(${AMAR},${(k * a).toFixed(3)})`)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
        c.beginPath(); c.arc(x, y, RN, 0, 7); c.fillStyle = '#000'; c.fill(); if (a > .01) { c.fillStyle = `rgba(${AMAR},${(.6 * a).toFixed(3)})`; c.fill(); } c.strokeStyle = col; c.lineWidth = 2.8; c.stroke(); });
      if (n > 10) { c.fillStyle = col; for (const y of [300, 358, 416]) { c.beginPath(); c.arc(x, M.y0 + y, 3.5, 0, 7); c.fill(); } }
      rico([[String(n), l ? TINTA : AZUL]], x, M.y0 + 562, 32); if (l && l < 4) rico([['ReLU', VERDE]], x, M.y0 - 50, 26);
    });
    // la salida: el ganador en magenta, con una barra y su porcentaje
    const gana = res ? res.prob.indexOf(Math.max(...res.prob)) : -1, x4 = xs(4);
    const largo = Math.min(85, (W - 6 - OX) / E - 2.7 * Math.max(18, (E < .45 ? 11 : 13) / E) - x4 - 70);   // la barra le deja sitio al «100 %»
    ys(4).forEach((y, i) => { const g = i == gana, p = vis[4][i]; rico([[String(i), g ? MAG : TINTA]], x4 + 40, y, g ? 30 : 24); c.fillStyle = g ? MAG : '#404040'; c.fillRect(x4 + 62, y - 8, largo * p, 16); if (p >= .01) rico([[Math.round(100 * p) + ' %', GRIS]], x4 + 68 + largo, y, 18, 'left'); });
    if (res) rico([[t.dice, TINTA], [String(gana), MAG], [`  (${Math.round(100 * res.prob[gana])} %)`, GRIS]], ...M.titulo, 44); else rico([[t.dibuja, GRIS]], ...M.titulo, 34);
    const [px, py] = M.ve; c.fillStyle = '#111'; c.fillRect(px, py, 140, 140); c.imageSmoothingEnabled = false; if (entrada) c.drawImage(chica, px, py, 140, 140);
    rico([[t.ve[0], GRIS]], px + 70, py + 166, 22); rico([[t.ve[1], GRIS]], px + 70, py + 166 + Math.max(26, 17 / E), 20);
    return quieta;
  }
  Promise.all([trae(), traeLetra()]).then(([d]) => {
    red = d; pesos = red.map((L, l) => { const f = MUESTRA[l + 1].map(j => MUESTRA[l].map(i => L.w[j * L.c + i])), m = Math.max(...f.flat().map(Math.abs)); return f.map(g => g.map(w => w / m)); }); quiere();
  }).catch(() => { if (vivo) raiz.innerHTML = `<style>${CSS}</style><p class="jn-falla">${t.falla}</p>`; });
  return { mira(v) { visto = v; if (v) quiere(); else { cancelAnimationFrame(id); id = 0; } }, quita() { vivo = false; cancelAnimationFrame(id); obs.disconnect(); raiz.remove(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).numero = {
  titulo: { es: ['¿Qué número', 'es este?'], en: ['What digit', 'is this?'] },
  sesion: ['redes-neuronales', { es: 'Redes neuronales', en: 'Neural networks' }],
  explica: {
    es: ['Una red neuronal intenta adivinar el número que dibujas. Aprendió viendo 60 000 números escritos a mano, los de MNIST.',
      'Mientras dibujas, tu trazo se centra y se reduce a una imagen de 28 × 28 puntos. Esos puntos pasan por tres capas de neuronas, que se encienden más o menos según lo que reciben: las conexiones rojas suman y las azules restan. Al final, cada número del 0 al 9 queda con una probabilidad. Aquí ves solo algunas de sus neuronas.'],
    en: ['A neural network tries to guess the digit you draw. It learned by looking at 60,000 handwritten digits, the ones in MNIST.',
      'As you draw, your stroke is centered and shrunk to an image of 28 × 28 points. Those points go through three layers of neurons, which light up more or less depending on what they receive: red connections add and blue ones subtract. In the end, each digit from 0 to 9 gets a probability. Only some of its neurons are shown here.']
  },
  monta
};
})();
