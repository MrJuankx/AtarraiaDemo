/* «Explorando el espacio de rostros»: 10 000 fotos acomodadas según lo que una red neuronal vio en ellas.
   Es la lámina «Caras en el espacio latente» de la presentación «Redes neuronales» del semillero, con su mismo aspecto.
   Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.rostros.monta(caja, { ingles, pagina }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. «pagina: true» deja que la rueda y un solo dedo muevan siempre el mapa;
   si no, la rueda y el dedo siguen bajando la página hasta que se toca el mapa. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '', N = 10000, POR_HOJA = 400;
const T = {
  es: { mapa: 'Mapa 2D del espacio latente de un autoencoder de caras', titulo: ['Caras en el', 'espacio latente'], datos: ['10.000 caras de LFW', 'autoencoder convolucional', '64 números → 2D con UMAP'],
    mouse: ['pasa el mouse por un punto', 'rueda para acercar', 'arrastra para mover', 'doble clic para volver'], dentro: ['pasa el mouse por un punto', 'clic y rueda para acercar', 'arrastra para mover', 'doble clic para volver'],
    dedo: ['toca un punto', 'dos dedos para acercar y mover', 'doble toque para volver'], solo: ['toca un punto', 'pellizca para acercar', 'arrastra para mover', 'doble toque para volver'],
    carga: 'Cargando las caras…', falla: 'No se pudieron cargar las caras. Revisa tu conexión y vuelve a abrir la página.', gl: 'Este navegador no puede mostrar el mapa (necesita WebGL).' },
  en: { mapa: '2D map of the latent space of a face autoencoder', titulo: ['Faces in the', 'latent space'], datos: ['10,000 faces from LFW', 'convolutional autoencoder', '64 numbers → 2D with UMAP'],
    mouse: ['hover over a point', 'wheel to zoom', 'drag to move', 'double click to go back'], dentro: ['hover over a point', 'click and wheel to zoom', 'drag to move', 'double click to go back'],
    dedo: ['tap a point', 'two fingers to zoom and move', 'double tap to go back'], solo: ['tap a point', 'pinch to zoom', 'drag to move', 'double tap to go back'],
    carga: 'Loading the faces…', falla: 'The faces could not be loaded. Check your connection and open the page again.', gl: 'This browser cannot show the map (it needs WebGL).' }
};
const CSS = `
.jr{position:absolute;inset:0;overflow:hidden;container-type:size;background:#000;color:#e4e4e4;font:400 16px/1.4 "LM Roman",Georgia,serif;-webkit-user-select:none;user-select:none}
.jr>.jr-todo{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) auto;padding:2.4cqh 1.9cqw 2.4cqh 2.5cqw;gap:1.6cqh 1.6cqw}
.jr .jr-mapa{position:relative;min-width:0;min-height:0}.jr canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}.jr.pagina canvas{touch-action:none}.jr.lleva canvas{cursor:grabbing}.jr.sobre:not(.lleva) canvas{cursor:pointer}
.jr .jr-dice{text-align:right;padding-top:9cqh;font-size:max(13.5px,1.375cqw);line-height:1.36;color:#8c8c8c}.jr .jr-dice b{display:block;font-weight:400;font-size:max(17px,1.875cqw);line-height:1.27;color:#e4e4e4}.jr .jr-dice b:last-of-type{margin-bottom:.55em}.jr .jr-dice span{display:block}
.jr .jr-pista{margin:0;grid-column:1/3;text-align:center;font-size:max(13.5px,1.25cqw);line-height:1.4;color:#8c8c8c}.jr .jr-pista span{white-space:nowrap}
.jr .jr-ficha{position:absolute;left:0;top:0;box-sizing:border-box;width:calc(200px*var(--e));padding:calc(10px*var(--e));background:#000;border:calc(3px*var(--e)) solid #f04fd4;text-align:center;pointer-events:none;opacity:0;visibility:hidden}.jr .jr-ficha i{display:block;width:100%;aspect-ratio:1;background-repeat:no-repeat}
.jr .jr-ficha b{display:block;font-weight:400;font-size:max(13px,calc(20px*var(--e)));line-height:1.15;margin-top:.55em;overflow-wrap:anywhere}
.jr .jr-aro{position:absolute;left:-8px;top:-8px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;border:2.5px solid #e4e4e4;pointer-events:none;opacity:0;visibility:hidden}.jr :is(.jr-aro,.jr-ficha).si{opacity:1;visibility:visible}
.jr .jr-aviso{pointer-events:none;position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:10%;font-size:20px;line-height:1.5}
@container (max-aspect-ratio:11/10){.jr>.jr-todo{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;padding:4cqw 3cqw 3cqw;gap:2.4cqw}.jr .jr-dice{order:-1;text-align:center;padding:0;font-size:max(13px,3.4cqw)}.jr .jr-dice b{display:inline;font-size:max(19px,5.6cqw)}.jr .jr-dice b:last-of-type::after{content:"";display:block;height:.25em}.jr .jr-dice span{display:inline-block}.jr .jr-dice span:not(:last-child)::after{content:" ·"}.jr .jr-pista{grid-column:1;font-size:max(13px,3.4cqw)}}`;
const carga = u => new Promise((si, no) => { const e = document.createElement('script'); e.src = u; e.onload = si; e.onerror = no; document.head.append(e); });
const foto = u => new Promise((si, no) => { const i = new Image(); if (new URL(u).origin != location.origin) i.crossOrigin = 'anonymous'; i.onload = () => si(i); i.onerror = no; i.src = u; });
const ruta = r => new URL(r + '?' + VERSION, AQUI).href;
let datos = null; const u16 = s => { const b = atob(s), a = new Uint16Array(b.length / 2); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(2 * i) | b.charCodeAt(2 * i + 1) << 8; return a; };
const trae = () => datos || (datos = (window.ROSTROS ? Promise.resolve() : carga(ruta('datos.js'))).then(() => { const D = window.ROSTROS; return { an: D.ancho, al: D.alto, x: Float32Array.from(u16(D.x), v => (v / 65535 - .5) * D.ancho), y: Float32Array.from(u16(D.y), v => (v / 65535 - .5) * D.alto), quien: u16(D.quien), nombres: D.nombres.split('|') }; }).catch(e => { datos = null; throw e; }));
let letra = null;
const traeLetra = () => letra || (letra = [...document.fonts].some(f => /LM Roman/.test(f.family)) ? Promise.resolve() : new FontFace('LM Roman', `url(${new URL('fuentes/lm-roman.woff2', AQUI).href})`).load().then(f => document.fonts.add(f)).catch(() => {}));
// de lejos cada foto es un punto magenta; de cerca (m = 1), la foto misma: primero en pequeño (a) y luego la de su hoja (b)
const VS = `attribute vec2 p,q,k;uniform vec2 c,v;uniform float e,l;varying vec2 r,u,w;
void main(){r=q;u=(k+.5+q*.485)/100.;float n=k.x+k.y*100.,h=floor(n/400.+.0001),m=n-h*400.;w=(vec2(mod(m,20.),floor(m/20.+.0001))+.5+q*.485)/20.;gl_Position=vec4(((p-c)*e+q*l*.5)/v*vec2(2.,-2.),0.,1.);}`;
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 r,u,w;uniform sampler2D a,b;uniform float s,f,m;void main(){if(m<.5){float o=.7*(1.-smoothstep(1.-f,1.,length(r)));if(o<.01)discard;gl_FragColor=vec4(vec3(.941,.31,.831)*o,o);}else{vec3 o=texture2D(a,u).rgb;if(s>0.)o=mix(o,texture2D(b,w).rgb,s);gl_FragColor=vec4(o,1.);}}`;

function monta(caja, { ingles = false, pagina = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], dedo = matchMedia('(hover:none) and (pointer:coarse)').matches, raiz = document.createElement('div'); raiz.className = 'jr' + (pagina ? ' pagina' : '');
  const pista = t[dedo ? pagina ? 'solo' : 'dedo' : pagina ? 'mouse' : 'dentro'];
  raiz.innerHTML = `<style>${CSS}</style><div class="jr-todo"><div class="jr-mapa"><canvas role="img" aria-label="${t.mapa}"></canvas></div><div class="jr-dice">${t.titulo.map(x => `<b>${x}</b>`).join(' ')}${t.datos.map(x => `<span>${x}</span>`).join(' ')}</div><p class="jr-pista">${pista.map((x, i) => `<span>${x}${i < pista.length - 1 ? ' &nbsp;·&nbsp;' : ''}</span>`).join(' ')}</p></div><i class="jr-aro"></i><div class="jr-ficha"><i></i><b></b></div><p class="jr-aviso">${t.carga}</p>`;
  caja.append(raiz); traeLetra(); const $ = s => raiz.querySelector(s), cv = $('canvas'), mapa = $('.jr-mapa'), ficha = $('.jr-ficha'), aro = $('.jr-aro'), aviso = $('.jr-aviso');
  let vivo = true, visto = false, id = 0, D = null, W = 0, H = 0, K = 1, G = 1, MX = 0, MY = 0, lista = false, ant = 0, hov = -1, activo = pagina;
  const falla = x => { if (!vivo) return; aviso.textContent = x; aviso.style.opacity = 1; };
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  const nada = { mira() {}, quita() { vivo = false; raiz.remove(); } }; if (!gl) { falla(t.gl); return nada; }
  // vista: centro del mapa y aumento; «va» es a dónde se dirige, para que todo se mueva suave
  const vista = { x: 0, y: 0, s: 1 }, va = { x: 0, y: 0, s: 1 }, base = () => Math.min(W * .9 / D.an, H * .92 / D.al), CARA = 16 / 7, lado = s => Math.min(64, 7 * s) * G, MIN = pagina ? .5 : 1, MAX = 40;   // desde 16 / 7 de aumento, cada punto se vuelve su cara
  const quiere = () => { if (vivo && visto && lista && !id) id = requestAnimationFrame(cuadro); };
  let U = {}, prog, mini, hojas = [];
  function textura(im) { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; }
  function arma(im) {
    const sh = (y, s) => { const x = gl.createShader(y); gl.shaderSource(x, s); gl.compileShader(x); return x; }; prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
    const A = new Float32Array(N * 4 * 6), I = new Uint16Array(N * 6);
    for (let i = 0; i < N; i++) { for (let k = 0; k < 4; k++) A.set([D.x[i], D.y[i], k % 2 * 2 - 1, (k >> 1) * 2 - 1, i % 100, Math.floor(i / 100)], (i * 4 + k) * 6); I.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, A, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW);
    ['p', 'q', 'k'].forEach((n, i) => { const a = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 24, i * 8); });
    for (const n of ['c', 'v', 'e', 'l', 'a', 'b', 's', 'f', 'm']) U['_' + n] = gl.getUniformLocation(prog, n);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); mini = textura(im);
    // zona del mapa que ocupa cada hoja de 400 fotos: de cerca solo se piden las que se ven
    hojas = Array.from({ length: N / POR_HOJA }, (_, h) => { const z = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, tex: null, m: 0, pide: 0 }; for (let i = h * POR_HOJA; i < (h + 1) * POR_HOJA; i++) { z.x0 = Math.min(z.x0, D.x[i]); z.x1 = Math.max(z.x1, D.x[i]); z.y0 = Math.min(z.y0, D.y[i]); z.y1 = Math.max(z.y1, D.y[i]); } return z; });
  }
  function hoja(h) { const z = hojas[h]; if (z.pide) return z.pide; return z.pide = foto(ruta(`hojas/${h}.webp`)).then(im => { if (!vivo) return; z.tex = textura(im); quiere(); }, () => { setTimeout(() => { z.pide = 0; }, 4000); }); }
  function mide() { const w = mapa.clientWidth, h = mapa.clientHeight; if (!w || !h) return; MX = mapa.offsetLeft; MY = mapa.offsetTop; if (w == W && h == H) return; W = w; H = h; G = Math.max(.72, Math.min(raiz.clientWidth / 1600, raiz.clientHeight / 900)); raiz.style.setProperty('--e', G); K = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * K); cv.height = Math.round(H * K); sobre(-1); quiere(); }
  const obs = new ResizeObserver(mide); obs.observe(mapa); mide();
  const tope = () => { const e = base() * va.s, mx = Math.max(0, D.an / 2 - W * .3 / e), my = Math.max(0, D.al / 2 - H * .3 / e); va.x = Math.max(-mx, Math.min(mx, va.x)); va.y = Math.max(-my, Math.min(my, va.y)); };
  function acerca(f, px, py) { const s = Math.max(MIN, Math.min(MAX, va.s * f)), a = 1 / (base() * va.s) - 1 / (base() * s); va.x += (px - W / 2) * a; va.y += (py - H / 2) * a; va.s = s; tope(); quiere(); }
  function cuadro(ah) {
    id = 0; if (!vivo) return; const dt = Math.min(50, ah - (ant || ah - 16)); ant = ah;
    const q = 1 - Math.exp(-dt * .012); let quieta = true; for (const k of ['x', 'y', 's']) { const d = va[k] - vista[k]; if (Math.abs(d) * (k == 's' ? 1 : base() * vista.s) > (k == 's' ? .002 * vista.s : .15)) { vista[k] += d * q; quieta = false; } else vista[k] = va[k]; }
    const e = base() * vista.s, cerca = vista.s >= CARA, l = cerca ? lado(vista.s) : 2 * Math.max(1.5, 1.8 * G); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U._c, vista.x, vista.y); gl.uniform2f(U._v, W, H); gl.uniform1f(U._e, e); gl.uniform1f(U._l, l); gl.uniform1f(U._m, cerca ? 1 : 0); gl.uniform1f(U._f, Math.min(1, 1.3 / (l * K)));
    gl.uniform1i(U._a, 0); gl.uniform1i(U._b, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mini);
    hojas.forEach((z, h) => {
      { const m = l; if ((z.x1 - vista.x) * e < -W / 2 - m || (z.x0 - vista.x) * e > W / 2 + m || (z.y1 - vista.y) * e < -H / 2 - m || (z.y0 - vista.y) * e > H / 2 + m) return; if (cerca && !z.pide) hoja(h); }
      if (z.tex && cerca) { if (z.m < 1) { z.m = Math.min(1, z.m + dt / 260); quieta = false; } gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, z.tex); } gl.uniform1f(U._s, cerca && z.tex ? z.m : 0);
      gl.drawElements(gl.TRIANGLES, POR_HOJA * 6, gl.UNSIGNED_SHORT, h * POR_HOJA * 12);
    });
    if (hov >= 0) coloca(); if (!quieta) quiere(); else ant = 0;
  }
  // la foto más cercana al puntero; de las que se montan, la que quedó encima
  function cual(px, py, m) { const e = base() * vista.s, l = lado(vista.s), r = Math.max(m, l / 2), x = (px - W / 2) / e + vista.x, y = (py - H / 2) / e + vista.y; let mejor = (r / e) ** 2, k = -1; for (let i = 0; i < N; i++) { const a = D.x[i] - x, b = D.y[i] - y, d = a * a + b * b; if (d < mejor) { mejor = d; k = i; } } return k; }
  function sobre(i) { if (i == hov) return; hov = i; raiz.classList.toggle('sobre', i >= 0); ficha.classList.toggle('si', i >= 0); aro.classList.toggle('si', i >= 0); if (i < 0) return;
    const h = Math.floor(i / POR_HOJA), m = i % POR_HOJA, f = ficha.children[0], p = (a, n) => `${a % n * 100 / (n - 1)}% ${Math.floor(a / n) * 100 / (n - 1)}%`; f.style.backgroundImage = `url("${ruta(`hojas/${h}.webp`)}"),url("${ruta('mapa.webp')}")`; f.style.backgroundSize = '2000% 2000%,10000% 10000%'; f.style.backgroundPosition = `${p(m, 20)},${p(i, 100)}`;
    ficha.children[1].textContent = D.nombres[D.quien[i]]; coloca(); }
  // la ficha va arriba y a la derecha del punto; si no cabe, a la izquierda o abajo
  function coloca() { const e = base() * vista.s, x = MX + W / 2 + (D.x[hov] - vista.x) * e, y = MY + H / 2 + (D.y[hov] - vista.y) * e, a = ficha.offsetWidth, h = ficha.offsetHeight, A = raiz.clientWidth, B = raiz.clientHeight; aro.style.transform = `translate(${x}px,${y}px)`;
    let fx = x + 20 * G, fy = y - h - 12 * G; if (fx + a > A - 6) fx = x - a - 20 * G; if (fy < 6) fy = y + 20 * G; ficha.style.transform = `translate(${Math.max(6, Math.min(A - a - 6, fx)).toFixed(1)}px,${Math.max(6, Math.min(B - h - 6, fy)).toFixed(1)}px)`; }
  // mouse: arrastrar, rueda y doble clic. Dedos: dos mueven y acercan; tocar muestra la foto
  const donde = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, P = new Map(); let mov = 0, dos = null, toque = 0;
  const par = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
  const corre = (dx, dy) => { const e = base() * va.s; va.x -= dx / e; va.y -= dy / e; tope(); vista.x = va.x; vista.y = va.y; quiere(); };
  cv.addEventListener('pointerdown', e => { if (!lista || e.button) return; activo = true; P.set(e.pointerId, donde(e)); mov = P.size > 1 ? 99 : 0; dos = P.size == 2 ? par() : null; if (e.pointerType == 'mouse' || pagina) cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!lista) return; const p = donde(e), a = P.get(e.pointerId);
    if (!a) { if (e.pointerType == 'mouse') sobre(cual(...p, 10 * G)); return; }
    P.set(e.pointerId, p); mov += Math.abs(p[0] - a[0]) + Math.abs(p[1] - a[1]);
    if (P.size == 2 && dos) { const n = par(); corre(n.x - dos.x, n.y - dos.y); acerca(n.d / dos.d, n.x, n.y); vista.s = va.s; vista.x = va.x; vista.y = va.y; dos = n; sobre(-1); }
    else if (P.size == 1 && (e.pointerType == 'mouse' || pagina) && mov > 4) { raiz.classList.add('lleva'); sobre(-1); corre(p[0] - a[0], p[1] - a[1]); } });
  const alza = e => { if (!P.delete(e.pointerId)) return; dos = null; raiz.classList.remove('lleva'); if (e.type == 'pointerup' && mov < 9 && e.pointerType != 'mouse') { const p = donde(e), i = cual(...p, 22); if (e.timeStamp - toque < 320) { vuelve(); toque = 0; } else { sobre(i == hov ? -1 : i); toque = e.timeStamp; } } };
  cv.addEventListener('pointerup', alza); cv.addEventListener('pointercancel', alza); cv.addEventListener('pointerleave', e => { if (e.pointerType == 'mouse' && !P.size) { sobre(-1); activo = pagina; } });
  cv.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); cv.addEventListener('gesturestart', e => e.preventDefault());
  // la rueda acerca si ya se hizo clic en el mapa (o con Ctrl); si no, la página sigue bajando
  cv.addEventListener('wheel', e => { if (!lista || !(activo || e.ctrlKey)) return; if (!pagina && !e.ctrlKey && e.deltaY > 0 && va.s <= 1) return; e.preventDefault(); e.stopPropagation(); sobre(-1); acerca(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * (e.ctrlKey ? .012 : .0028)), ...donde(e)); }, { passive: false });
  const vuelve = () => { Object.assign(va, { x: 0, y: 0, s: 1 }); sobre(-1); quiere(); }; cv.addEventListener('dblclick', () => { if (lista) vuelve(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lista = false; }); cv.addEventListener('webglcontextrestored', () => { trae().then(() => foto(ruta('mapa.webp'))).then(im => { arma(im); lista = true; quiere(); }).catch(() => {}); });
  Promise.all([trae(), foto(ruta('mapa.webp'))]).then(([d, im]) => { if (!vivo) return; D = d; mide(); arma(im); aviso.style.opacity = 0; lista = true; quiere(); }).catch(e => { console.error(e); falla(t.falla); });
  return { mira(v) { visto = v; ant = 0; if (v) quiere(); else { cancelAnimationFrame(id); id = 0; sobre(-1); } }, quita() { vivo = false; cancelAnimationFrame(id); obs.disconnect(); raiz.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).rostros = {
  titulo: { es: ['Explorando el espacio de', 'rostros'], en: ['Exploring the space of', 'faces'] },
  sesion: ['redes-neuronales', { es: 'Redes neuronales', en: 'Neural networks' }],
  explica: {
    es: ['Son 10 000 fotos de personas que salieron en las noticias. Una red neuronal aprendió a resumir cada foto en solo 64 números y a volver a dibujarla a partir de ellos. A una red así se le llama autoencoder.',
      'En el mapa cada punto es una foto, y quedan cerca las que tienen 64 números parecidos. Nadie le dijo a la red qué mirar: acércate y verás que se fijó sobre todo en la luz, con los fondos claros a un lado y los oscuros al otro. Por eso las fotos de una misma persona pueden quedar lejos.'],
    en: ['These are 10,000 photos of people who appeared in the news. A neural network learned to sum up each photo in just 64 numbers and to draw it again from them. A network like this is called an autoencoder.',
      'Each point on the map is a photo, and photos whose 64 numbers are alike end up close together. Nobody told the network what to look at: zoom in and you will see that it cared mostly about light, with bright backgrounds on one side and dark ones on the other. That is why photos of the same person can end up far apart.']
  },
  monta
};
})();
