/* «Creando rostros con 64 números»: 64 deslizadores, uno por neurona, y la cara que una red ya entrenada dibuja con ellos.
   Es la lámina «El decodificador de caras» de la presentación «Redes neuronales» del semillero, con su mismo aspecto.
   Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.caras.monta(caja, { ingles }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. Los pesos están en datos.js y se piden al montar. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '', N = 64, LADO = 64, TOPE = 3;
const T = {
  es: { neuronas: 'las 64 neuronas del espacio latente', neurona: 'Neurona', promedio: 'cara promedio', azar: 'al azar', dibuja: 'lo que dibuja el decodificador', falla: 'No se pudo cargar la red. Revisa tu conexión y vuelve a abrir la página.' },
  en: { neuronas: 'the 64 neurons of the latent space', neurona: 'Neuron', promedio: 'average face', azar: 'random', dibuja: 'what the decoder draws', falla: 'The network could not be loaded. Check your connection and open the page again.' }
};
const CSS = `
.jc{position:absolute;inset:0;overflow:hidden;container-type:size;background:#000;color:#8c8c8c;font:400 16px/1.25 "LM Roman",Georgia,serif;-webkit-user-select:none;user-select:none}
.jc>.jc-todo{--e:min(1.35cqw,1.62cqh);position:absolute;inset:0;display:grid;grid-template:auto auto auto/minmax(0,2.12fr) minmax(0,1fr);grid-template-areas:"neuronas ." "rejilla cara" "botones .";align-content:center;gap:calc(1.7*var(--e)) 5cqw;padding:0 4.6cqw 0 3.4cqw}
.jc .jc-neuronas{grid-area:neuronas;margin:0;text-align:center;font-size:max(14px,calc(1.7*var(--e)))}
.jc .jc-rejilla{grid-area:rejilla;display:grid;grid-template:repeat(16,calc(2.72*var(--e)))/repeat(4,minmax(0,1fr));gap:0 1.7cqw}
.jc label{display:grid;grid-template-columns:1.9em minmax(0,1fr);align-items:center;font-size:max(10.5px,calc(1.06*var(--e)));font-variant-numeric:tabular-nums}
.jc input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:100%;margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:pan-y;outline:none;--b:clamp(11px,calc(1.45*var(--e)),20px);--f:linear-gradient(90deg,#f04fd4 var(--v,50%),#3b3b3b 0)}
.jc input::-webkit-slider-runnable-track{height:calc(var(--b)*.42);border-radius:9em;background:var(--f)}.jc input::-moz-range-track{height:calc(var(--b)*.42);border-radius:9em;background:var(--f)}
.jc input::-webkit-slider-thumb{-webkit-appearance:none;width:var(--b);height:var(--b);margin-top:calc(var(--b)*-.29);border-radius:50%;background:#f04fd4}.jc input::-moz-range-thumb{width:var(--b);height:var(--b);border:0;border-radius:50%;background:#f04fd4}
.jc input:is(:hover,:active)::-webkit-slider-thumb{background:#ff8be6}.jc input:is(:hover,:active)::-moz-range-thumb{background:#ff8be6}.jc input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 2px #000,0 0 0 4px #e4e4e4}.jc input:focus-visible::-moz-range-thumb{box-shadow:0 0 0 2px #000,0 0 0 4px #e4e4e4}
.jc .jc-botones{grid-area:botones;display:flex;gap:calc(1.1*var(--e));padding-left:.2em}
.jc button{font:400 max(14px,calc(1.62*var(--e)))/1.2 "LM Roman",Georgia,serif;padding:.32em .9em;border:1.5px solid #3b3b3b;border-radius:5em;background:#0d0d0d;color:#ddd;cursor:pointer;white-space:nowrap;transition:border-color .2s}.jc button:hover{border-color:#ddd}
.jc .jc-cara{grid-area:cara;align-self:center;margin:0;text-align:center;font-size:max(14px,calc(1.62*var(--e)))}.jc canvas{display:block;box-sizing:border-box;width:100%;aspect-ratio:1;border:1.5px solid #e4e4e4;background:#000}.jc figcaption{margin-top:.9em;text-wrap:balance}
.jc .jc-falla{position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:10%;color:#e4e4e4;font-size:20px;line-height:1.5}
@container (max-aspect-ratio:11/10){.jc>.jc-todo{--e:min(2.2cqw,1.2cqh);grid-template:auto auto auto/auto auto;justify-content:center;grid-template-areas:"cara botones" "neuronas neuronas" "rejilla rejilla";gap:calc(1.5*var(--e)) 5cqw;padding:0 4.5cqw}.jc .jc-cara{justify-self:end;width:min(52cqw,31cqh)}.jc .jc-botones{justify-self:start;flex-direction:column;justify-content:center;gap:12px}.jc .jc-rejilla{width:91cqw;grid-template-rows:repeat(16,calc(2.75*var(--e)));column-gap:3cqw}.jc label{grid-template-columns:1.7em minmax(0,1fr)}.jc figcaption{margin-top:.5em}.jc input{--b:clamp(12px,calc(1.7*var(--e)),22px)}}`;

/* La red: Linear(64 → 4096) y luego cuatro ConvTranspose2d (núcleo 4, paso 2, borde 1) con ReLU; al final, una sigmoide.
   Corre en un hilo aparte (se envía como texto, por eso no usa nada de afuera): así los deslizadores nunca se traban. */
function red(capas) {
  const L = capas.map((c, n) => {
    const s = atob(c.w), w = new Float32Array(s.length), k = c.escala.length;   // la escala va por columna o por canal de salida
    for (let i = 0; i < w.length; i++) w[i] = (s.charCodeAt(i) << 24 >> 24) * c.escala[i % k];
    return { w, b: Float32Array.from(c.b), de: c.forma[n ? 0 : 1], a: c.forma[n ? 1 : 0] };
  });
  return z => {
    const [A, ...conv] = L, C0 = conv[0].de, y0 = new Float32Array(A.a); let H = 4, x = new Float32Array(A.a);
    for (let j = 0; j < A.a; j++) { let s = A.b[j]; const o = j * 64; for (let i = 0; i < 64; i++) s += A.w[o + i] * z[i]; y0[j] = s > 0 ? s : 0; }
    for (let c = 0; c < C0; c++) for (let p = 0; p < 16; p++) x[p * C0 + c] = y0[c * 16 + p];   // de canal por canal a punto por punto
    for (const { w, b, de, a } of conv) {
      const G = 2 * H, y = new Float32Array(G * G * a), ult = a == 3;
      for (let i = 0; i < y.length; i += a) y.set(b, i);
      for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < H; ix++) for (let c = 0, q = (iy * H + ix) * de; c < de; c++) {
        const v = x[q + c]; if (v === 0) continue;
        for (let ky = 0; ky < 4; ky++) {
          const oy = 2 * iy - 1 + ky; if (oy < 0 || oy >= G) continue;
          for (let kx = 0; kx < 4; kx++) {
            const ox = 2 * ix - 1 + kx; if (ox < 0 || ox >= G) continue;
            for (let k = 0, o = (oy * G + ox) * a, p = (c * 16 + ky * 4 + kx) * a; k < a; k++) y[o + k] += v * w[p + k];
          }
        }
      }
      if (!ult) for (let i = 0; i < y.length; i++) if (y[i] < 0) y[i] = 0;
      x = y; H = G;
    }
    const im = new Uint8ClampedArray(H * H * 4);
    for (let i = 0; i < H * H; i++) { for (let k = 0; k < 3; k++) im[4 * i + k] = 255 / (1 + Math.exp(-x[3 * i + k])); im[4 * i + 3] = 255; }
    return im;
  };
}
// el hilo; si el navegador no lo permite, la red corre aquí mismo
function pintor(capas, listo, falla) {
  const aqui = () => { const f = red(capas); return { pide: z => setTimeout(() => listo(f(z))), quita() {} }; };
  let yo; try {
    const u = URL.createObjectURL(new Blob([`${red};let f;onmessage=e=>{if(e.data.capas)f=red(e.data.capas);else{const m=f(e.data);postMessage(m,[m.buffer])}}`], { type: 'text/javascript' })), h = new Worker(u);
    let ult = null; h.postMessage({ capas }); h.onmessage = e => listo(e.data);
    h.onerror = () => { h.terminate(); try { Object.assign(yo, aqui()); if (ult) yo.pide(ult); } catch { falla(); } };
    yo = { pide(z) { ult = z; h.postMessage(z); }, quita() { h.terminate(); URL.revokeObjectURL(u); } };
  } catch { yo = aqui(); }
  return yo;
}
let datos = null;
const trae = () => datos || (datos = new Promise((si, no) => {
  if (window.DECO_CARAS) return si(window.DECO_CARAS);
  const e = document.createElement('script'); e.src = new URL('datos.js?' + VERSION, AQUI).href; e.onload = () => window.DECO_CARAS ? si(window.DECO_CARAS) : no(); e.onerror = () => { datos = null; no(); }; document.head.append(e);
}));
let letra = null;
const traeLetra = () => letra || (letra = [...document.fonts].some(f => /LM Roman/.test(f.family)) ? Promise.resolve() : new FontFace('LM Roman', `url(${new URL('fuentes/lm-roman.woff2', AQUI).href})`).load().then(f => document.fonts.add(f)).catch(() => {}));
// un número al azar con la campana de Gauss, como se reparten las fotos alrededor del promedio
const gauss = () => Math.max(-TOPE, Math.min(TOPE, Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())));

function monta(caja, { ingles = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], raiz = document.createElement('div'); raiz.className = 'jc';
  raiz.innerHTML = `<style>${CSS}</style><div class="jc-todo"><p class="jc-neuronas">${t.neuronas}</p><div class="jc-rejilla">${Array.from({ length: N }, (_, i) => `<label>${i}<input type="range" min="${-TOPE}" max="${TOPE}" step=".01" value="0" autocomplete="off" aria-label="${t.neurona} ${i}"></label>`).join('')}</div><div class="jc-botones"><button type="button">${t.promedio}</button><button type="button">${t.azar}</button></div><figure class="jc-cara"><canvas width="${LADO}" height="${LADO}" role="img" aria-label="${t.dibuja}"></canvas><figcaption>${t.dibuja}</figcaption></figure></div>`;
  caja.append(raiz);
  const barras = [...raiz.querySelectorAll('input')], c = raiz.querySelector('canvas').getContext('2d'), [promedio, azar] = raiz.querySelectorAll('button');
  // v: dónde está cada deslizador, en desviaciones estándar alrededor de la cara promedio
  const v = new Float32Array(N); let D = null, hilo = null, vivo = true, visto = false, sucio = true, ocupado = false, id = 0, viaje = null;
  const lleno = i => barras[i].style.setProperty('--v', (v[i] / TOPE * 50 + 50).toFixed(1) + '%');
  const quiere = () => { if (vivo && visto && !id) id = requestAnimationFrame(cuadro); };
  function cuadro(ahora) {
    id = 0;
    // los botones llevan los 64 deslizadores a su nuevo lugar poco a poco, y la cara cambia con ellos
    if (viaje) { viaje.t0 = viaje.t0 ?? ahora; const u = Math.min(1, (ahora - viaje.t0) / 750), k = u * u * (3 - 2 * u); for (let i = 0; i < N; i++) { v[i] = viaje.de[i] + (viaje.a[i] - viaje.de[i]) * k; barras[i].value = v[i]; lleno(i); } sucio = true; if (u == 1) viaje = null; else quiere(); }
    if (sucio && hilo && !ocupado) { sucio = false; ocupado = true; hilo.pide(Float32Array.from(v, (x, i) => D.media[i] + x * D.desv[i])); }
  }
  function lleva(f) { viaje = { de: v.slice(), a: Float32Array.from(v, f) }; quiere(); }
  promedio.addEventListener('click', () => lleva(() => 0)); azar.addEventListener('click', () => lleva(gauss));
  barras.forEach((b, i) => b.addEventListener('input', () => { viaje = null; v[i] = b.value; lleno(i); sucio = true; quiere(); }));
  const falla = () => { if (vivo) raiz.innerHTML = `<style>${CSS}</style><p class="jc-falla">${t.falla}</p>`; };
  Promise.all([trae(), traeLetra()]).then(([d]) => { if (!vivo) return; D = d; hilo = pintor(d.capas, im => { ocupado = false; if (!vivo) return; c.putImageData(new ImageData(im, LADO), 0, 0); if (sucio) quiere(); }, falla); quiere(); }).catch(falla);
  return { mira(x) { visto = x; if (x) quiere(); else { cancelAnimationFrame(id); id = 0; } }, quita() { vivo = false; cancelAnimationFrame(id); hilo?.quita(); raiz.remove(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).caras = {
  titulo: { es: ['Creando rostros con', '64 números'], en: ['Creating faces with', '64 numbers'] },
  sesion: ['redes-neuronales', { es: 'Redes neuronales', en: 'Neural networks' }],
  explica: {
    es: ['Una red neuronal aprendió a resumir miles de fotos de personas, cada una en solo 64 números, y a volver a dibujarlas a partir de ellos. A una red así se le llama autoencoder. Aquí está la mitad que dibuja: el decodificador.',
      'Cada deslizador es uno de esos 64 números. Al moverlos, la red dibuja en vivo la cara que les corresponde, que no es la foto de nadie. Nadie le dijo qué debía significar cada número: mueve uno solo y mira qué cambia. Con todos en el centro sale la cara promedio.'],
    en: ['A neural network learned to sum up thousands of photos of people, each one in just 64 numbers, and to draw them again from those numbers. A network like this is called an autoencoder. This is the half that draws: the decoder.',
      'Each slider is one of those 64 numbers. As you move them, the network draws live the face that matches them, which is not a photo of anyone. Nobody told it what each number should mean: move just one and see what changes. With all of them in the middle you get the average face.']
  },
  monta
};
})();
