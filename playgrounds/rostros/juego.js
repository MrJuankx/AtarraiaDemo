/* «Explorando el espacio de rostros»: 10 000 fotos acomodadas según lo que una red neuronal vio en ellas.
   Sale de la presentación «Redes neuronales» del semillero. Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.rostros.monta(caja, { ingles, pagina }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. «pagina: true» deja que la rueda y un solo dedo muevan siempre el mapa;
   si no, la rueda y el dedo siguen bajando la página hasta que se toca el mapa. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '', N = 10000, POR_HOJA = 400, LADO = 48;
const T = {
  es: { mapa: 'Mapa de 10 000 fotos de rostros', mouse: 'Pasa el mouse por una foto. Arrastra para moverte y usa la rueda para acercarte.', dentro: 'Haz clic en el mapa: arrastra para moverte y usa la rueda para acercarte.', dedo: 'Toca una foto para verla. Usa dos dedos para moverte y acercarte.', solo: 'Toca una foto para verla. Arrastra para moverte y pellizca para acercarte.', todo: 'Ver todo', carga: 'Cargando las fotos…', falla: 'No se pudieron cargar las fotos. Revisa tu conexión y vuelve a abrir la página.', gl: 'Este navegador no puede mostrar el mapa (necesita WebGL).' },
  en: { mapa: 'Map of 10,000 photos of faces', mouse: 'Hover over a photo. Drag to move and use the wheel to zoom.', dentro: 'Click the map: drag to move and use the wheel to zoom.', dedo: 'Tap a photo to see it. Use two fingers to move and zoom.', solo: 'Tap a photo to see it. Drag to move and pinch to zoom.', todo: 'See it all', carga: 'Loading the photos…', falla: 'The photos could not be loaded. Check your connection and open the page again.', gl: 'This browser cannot show the map (it needs WebGL).' }
};
const CSS = `
.jr{position:absolute;inset:0;overflow:hidden;container-type:size;color:#fff;-webkit-user-select:none;user-select:none;--oro:#fdc224;--crema:#ffd67b;--noche:#000a1d}
.jr canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}.jr.pagina canvas{touch-action:none}.jr.lleva canvas{cursor:grabbing}.jr.sobre:not(.lleva) canvas{cursor:pointer}
.jr .jr-pista{position:absolute;left:0;right:0;bottom:0;margin:0;padding:3em 1.2em .9em;font:300 clamp(13px,1.5cqw,17px)/1.45 "JetBrains Mono",monospace;background:linear-gradient(#243e7000,#1b3160e6 62%);pointer-events:none;transition:opacity .5s}.jr .jr-pista.no{opacity:0}
.jr button{position:absolute;right:0;top:0;font:700 clamp(13px,1.5cqw,17px)/1.4 "JetBrains Mono",monospace;color:var(--noche);background:var(--oro);border:0;padding:.6em 1em;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s,background .2s}.jr button:hover{background:#fff}.jr button.si{opacity:1;visibility:visible;transition:opacity .3s,background .2s}
.jr .ficha-r{position:absolute;left:0;top:0;width:150px;text-align:center;pointer-events:none;opacity:0;transition:opacity .15s;filter:drop-shadow(0 4px 14px #000a1d99)}.jr .ficha-r.si{opacity:1}
.jr .ficha-r i{display:block;width:128px;height:128px;margin:0 auto;border-radius:50%;background:var(--noche) 0 0/2560px 2560px;box-shadow:0 0 0 2.5px var(--oro)}
.jr .ficha-r b{display:inline-block;margin-top:8px;padding:.25em .7em;background:var(--noche);color:var(--crema);font:700 14px/1.3 "JetBrains Mono",monospace;text-wrap:balance}
.jr .jr-aro{position:absolute;left:0;top:0;border-radius:50%;box-shadow:0 0 0 2.5px var(--oro);pointer-events:none;opacity:0}.jr .jr-aro.si{opacity:1}
.jr .jr-aviso{pointer-events:none;position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:10%;font:italic 400 clamp(15px,2.1cqw,26px)/1.5 "Open Sans",sans-serif;transition:opacity .4s}`;
const carga = u => new Promise((si, no) => { const e = document.createElement('script'); e.src = u; e.onload = si; e.onerror = no; document.head.append(e); });
const foto = u => new Promise((si, no) => { const i = new Image(); if (new URL(u).origin != location.origin) i.crossOrigin = 'anonymous'; i.onload = () => si(i); i.onerror = no; i.src = u; });
const ruta = r => new URL(r + '?' + VERSION, AQUI).href;
let datos = null; const u16 = s => { const b = atob(s), a = new Uint16Array(b.length / 2); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(2 * i) | b.charCodeAt(2 * i + 1) << 8; return a; };
const trae = () => datos || (datos = (window.ROSTROS ? Promise.resolve() : carga(ruta('datos.js'))).then(() => { const D = window.ROSTROS; return { an: D.ancho, al: D.alto, x: Float32Array.from(u16(D.x), v => (v / 65535 - .5) * D.ancho), y: Float32Array.from(u16(D.y), v => (v / 65535 - .5) * D.alto), quien: u16(D.quien), nombres: D.nombres.split('|') }; }).catch(e => { datos = null; throw e; }));
const VS = `attribute vec2 p,g,q;attribute vec2 k;uniform vec2 c,v;uniform float e,t,l,lg;uniform vec2 dm;varying vec2 r,u,w;
void main(){float d=clamp(t*1.7-.7*dm.x*(p.x/dm.y+.5),0.,1.);d=d*d*(3.-2.*d);vec2 o=mix(g*lg*1.02,(p-c)*e,d)+q*mix(lg,l,d)*.5;r=q;u=(k+.5+q*.485)/100.;
float n=k.x+k.y*100.,h=floor(n/400.+.0001),m=n-h*400.;w=(vec2(mod(m,20.),floor(m/20.+.0001))+.5+q*.485)/20.;gl_Position=vec4(o/v*vec2(2.,-2.),0.,1.);}`;
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 r,u,w;uniform sampler2D a,b;uniform float s,f,z;void main(){float d=length(r)*.5;float m=mix(1.,1.-smoothstep(.5-f,.5,d),z);if(m<.01)discard;vec3 o=texture2D(a,u).rgb;if(s>0.)o=mix(o,texture2D(b,w).rgb,s);gl_FragColor=vec4(o*m,m);}`;

function monta(caja, { ingles = false, pagina = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], dedo = matchMedia('(hover:none) and (pointer:coarse)').matches, raiz = document.createElement('div'); raiz.className = 'jr' + (pagina ? ' pagina' : '');
  raiz.innerHTML = `<style>${CSS}</style><canvas role="img" aria-label="${t.mapa}"></canvas><i class="jr-aro"></i><p class="jr-pista no">${dedo ? pagina ? t.solo : t.dedo : pagina ? t.mouse : t.dentro}</p><button type="button">${t.todo}</button><div class="ficha-r"><i></i><b></b></div><p class="jr-aviso">${t.carga}</p>`;
  caja.append(raiz); const $ = s => raiz.querySelector(s), cv = $('canvas'), pista = $('.jr-pista'), todo = $('button'), ficha = $('.ficha-r'), aro = $('.jr-aro'), aviso = $('.jr-aviso');
  let vivo = true, visto = false, id = 0, D = null, W = 0, H = 0, K = 1, lista = false, t0 = 0, fase = 0, ant = 0, hov = -1, activo = pagina, encima = null;
  const falla = x => { if (!vivo) return; aviso.textContent = x; aviso.style.opacity = 1; };
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  const nada = { mira() {}, quita() { vivo = false; raiz.remove(); } }; if (!gl) { falla(t.gl); return nada; }
  // vista: centro del mapa y aumento; «va» es a dónde se dirige, para que todo se mueva suave
  const vista = { x: 0, y: 0, s: 1 }, va = { x: 0, y: 0, s: 1 }, base = () => Math.min(W * .95 / D.an, (H - 30) * .97 / D.al), lado = s => Math.max(6, Math.min(base() * .105 * s ** .86, 104)), MAX = 34;
  const quiere = () => { if (vivo && visto && lista && !id) id = requestAnimationFrame(cuadro); };
  let U = {}, prog, mini, hojas = [];
  function textura(im) { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; }
  function arma(im) {
    const sh = (y, s) => { const x = gl.createShader(y); gl.shaderSource(x, s); gl.compileShader(x); return x; }; prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
    // al comienzo las fotos están en un mosaico, en desorden; de ahí cada una viaja a su lugar
    const cols = Math.round(Math.sqrt(N * W / H)), filas = Math.ceil(N / cols), A = new Float32Array(N * 4 * 8), I = new Uint16Array(N * 6), az = Uint16Array.from({ length: N }, (_, i) => i); let s = 5; for (let i = N - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [az[i], az[j]] = [az[j], az[i]]; }
    for (let i = 0; i < N; i++) { const gx = az[i] % cols - (cols - 1) / 2, gy = Math.floor(az[i] / cols) - (filas - 1) / 2; for (let k = 0; k < 4; k++) A.set([D.x[i], D.y[i], gx, gy, k % 2 * 2 - 1, (k >> 1) * 2 - 1, i % 100, Math.floor(i / 100)], (i * 4 + k) * 8); I.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6); }
    U.lg = Math.max(W / cols, H / filas); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, A, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW);
    ['p', 'g', 'q', 'k'].forEach((n, i) => { const a = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 32, i * 8); });
    for (const n of ['c', 'v', 'e', 't', 'l', 'lg', 'dm', 'a', 'b', 's', 'f', 'z']) U['_' + n] = gl.getUniformLocation(prog, n);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); mini = textura(im);
    // zona del mapa que ocupa cada hoja de 400 fotos: de cerca solo se piden las que se ven
    hojas = Array.from({ length: N / POR_HOJA }, (_, h) => { const z = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, tex: null, m: 0, pide: 0 }; for (let i = h * POR_HOJA; i < (h + 1) * POR_HOJA; i++) { z.x0 = Math.min(z.x0, D.x[i]); z.x1 = Math.max(z.x1, D.x[i]); z.y0 = Math.min(z.y0, D.y[i]); z.y1 = Math.max(z.y1, D.y[i]); } return z; });
  }
  function hoja(h) { const z = hojas[h]; if (z.pide) return z.pide; return z.pide = foto(ruta(`hojas/${h}.webp`)).then(im => { if (!vivo) return; z.tex = textura(im); quiere(); }, () => { setTimeout(() => { z.pide = 0; }, 4000); }); }
  function mide() { const w = raiz.clientWidth, h = raiz.clientHeight; if (!w || !h || w == W && h == H) return; W = w; H = h; K = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * K); cv.height = Math.round(H * K); sobre(-1); quiere(); }
  const obs = new ResizeObserver(mide); obs.observe(raiz); mide();
  const tope = () => { const e = base() * va.s, mx = Math.max(0, D.an / 2 - W * .3 / e), my = Math.max(0, D.al / 2 - H * .3 / e); va.x = Math.max(-mx, Math.min(mx, va.x)); va.y = Math.max(-my, Math.min(my, va.y)); };
  function acerca(f, px, py) { const s = Math.max(1, Math.min(MAX, va.s * f)), a = 1 / (base() * va.s) - 1 / (base() * s); va.x += (px - W / 2) * a; va.y += (py - H / 2) * a; va.s = s; tope(); usa(); quiere(); }
  let usado = false; const usa = () => { if (!usado) { usado = true; pista.classList.add('no'); } };
  function cuadro(ah) {
    id = 0; if (!vivo) return; const dt = Math.min(50, ah - (ant || ah - 16)); ant = ah;
    if (fase < 1) { if (!t0) t0 = ah; fase = Math.max(0, Math.min(1, (ah - t0 - 700) / 2300)); if (fase == 1 && !usado) pista.classList.remove('no'); }
    const q = 1 - Math.exp(-dt * .012); let quieta = fase == 1; for (const k of ['x', 'y', 's']) { const d = va[k] - vista[k]; if (Math.abs(d) * (k == 's' ? 1 : base() * vista.s) > (k == 's' ? .002 * vista.s : .15)) { vista[k] += d * q; quieta = false; } else vista[k] = va[k]; }
    const e = base() * vista.s, l = lado(vista.s), cerca = l > 15; gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U._c, vista.x, vista.y); gl.uniform2f(U._v, W, H); gl.uniform1f(U._e, e); gl.uniform1f(U._t, fase); gl.uniform1f(U._l, l); gl.uniform1f(U._lg, U.lg); gl.uniform2f(U._dm, 1, D.an); gl.uniform1f(U._z, Math.min(1, fase * 1.6)); gl.uniform1f(U._f, Math.min(.2, 1.2 / (l * K)));
    gl.uniform1i(U._a, 0); gl.uniform1i(U._b, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mini);
    hojas.forEach((z, h) => {
      if (fase == 1) { const m = l; if ((z.x1 - vista.x) * e < -W / 2 - m || (z.x0 - vista.x) * e > W / 2 + m || (z.y1 - vista.y) * e < -H / 2 - m || (z.y0 - vista.y) * e > H / 2 + m) return; if (cerca && !z.pide) hoja(h); }
      if (z.tex && cerca) { if (z.m < 1) { z.m = Math.min(1, z.m + dt / 260); quieta = false; } gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, z.tex); } gl.uniform1f(U._s, cerca && z.tex ? z.m : 0);
      gl.drawElements(gl.TRIANGLES, POR_HOJA * 6, gl.UNSIGNED_SHORT, h * POR_HOJA * 12);
    });
    todo.classList.toggle('si', va.s > 1.02); if (hov >= 0) coloca(); if (!quieta) quiere(); else ant = 0;
  }
  // la foto más cercana al puntero; de las que se montan, la que quedó encima
  function cual(px, py, m) { const e = base() * vista.s, l = lado(vista.s), r = Math.max(m, l / 2), x = (px - W / 2) / e + vista.x, y = (py - H / 2) / e + vista.y; let mejor = (r / e) ** 2, k = -1; for (let i = 0; i < N; i++) { const a = D.x[i] - x, b = D.y[i] - y, d = a * a + b * b; if (d < mejor) { mejor = d; k = i; } } return k; }
  function sobre(i) { if (i == hov) return; hov = i; raiz.classList.toggle('sobre', i >= 0); ficha.classList.toggle('si', i >= 0); aro.classList.toggle('si', i >= 0); if (i < 0) return;
    const h = Math.floor(i / POR_HOJA), m = i % POR_HOJA, f = ficha.children[0]; f.style.backgroundImage = `url("${ruta(`hojas/${h}.webp`)}"),url("${ruta('mapa.webp')}")`; const pinta = (q, l) => { q.style.backgroundSize = `${l * 20}px ${l * 20}px,${l * 100}px ${l * 100}px`; q.style.backgroundPosition = `${-(m % 20) * l}px ${-Math.floor(m / 20) * l}px,${-(i % 100) * l}px ${-Math.floor(i / 100) * l}px`; }; aro.style.backgroundImage = f.style.backgroundImage; pinta(f, 128); encima = l => pinta(aro, l); 
    ficha.children[1].textContent = D.nombres[D.quien[i]]; coloca(); }
  function coloca() { const e = base() * vista.s, l = lado(vista.s), x = W / 2 + (D.x[hov] - vista.x) * e, y = H / 2 + (D.y[hov] - vista.y) * e, h = ficha.offsetHeight, d = l / 2 + 14, arriba = y - d - h > 6; aro.style.width = aro.style.height = l + 'px'; encima(l); aro.style.transform = `translate(${x - l / 2}px,${y - l / 2}px)`;
    let fx = x - 75, fy = arriba ? y - d - h : y + d; if (!arriba && fy + h > H - 6) { fy = Math.max(6, Math.min(H - h - 6, y - h / 2)); fx = x + d + 150 < W - 6 ? x + d : x - d - 150; } ficha.style.transform = `translate(${Math.max(6, Math.min(W - 156, fx)).toFixed(1)}px,${fy.toFixed(1)}px)`; }
  // mouse: arrastrar, rueda y doble clic. Dedos: dos mueven y acercan; tocar muestra la foto
  const donde = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, P = new Map(); let mov = 0, dos = null, toque = 0;
  const par = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
  const corre = (dx, dy) => { const e = base() * va.s; va.x -= dx / e; va.y -= dy / e; tope(); vista.x = va.x; vista.y = va.y; usa(); quiere(); };
  cv.addEventListener('pointerdown', e => { if (!lista || fase < 1 || e.button) return; activo = true; P.set(e.pointerId, donde(e)); mov = P.size > 1 ? 99 : 0; dos = P.size == 2 ? par() : null; if (e.pointerType == 'mouse' || pagina) cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!lista || fase < 1) return; const p = donde(e), a = P.get(e.pointerId);
    if (!a) { if (e.pointerType == 'mouse') sobre(cual(...p, 7)); return; }
    P.set(e.pointerId, p); mov += Math.abs(p[0] - a[0]) + Math.abs(p[1] - a[1]);
    if (P.size == 2 && dos) { const n = par(); corre(n.x - dos.x, n.y - dos.y); acerca(n.d / dos.d, n.x, n.y); vista.s = va.s; vista.x = va.x; vista.y = va.y; dos = n; sobre(-1); }
    else if (P.size == 1 && (e.pointerType == 'mouse' || pagina) && mov > 4) { raiz.classList.add('lleva'); sobre(-1); corre(p[0] - a[0], p[1] - a[1]); } });
  const alza = e => { if (!P.delete(e.pointerId)) return; dos = null; raiz.classList.remove('lleva'); if (e.type == 'pointerup' && mov < 9 && e.pointerType != 'mouse') { const p = donde(e), i = cual(...p, 22); if (e.timeStamp - toque < 320) { acerca(2.6, ...p); toque = 0; } else { sobre(i == hov ? -1 : i); toque = e.timeStamp; } } };
  cv.addEventListener('pointerup', alza); cv.addEventListener('pointercancel', alza); cv.addEventListener('pointerleave', e => { if (e.pointerType == 'mouse' && !P.size) { sobre(-1); activo = pagina; } });
  cv.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); cv.addEventListener('gesturestart', e => e.preventDefault());
  // la rueda acerca si ya se hizo clic en el mapa (o con Ctrl); si no, la página sigue bajando
  cv.addEventListener('wheel', e => { if (!lista || fase < 1 || !(activo || e.ctrlKey)) return; if (!pagina && !e.ctrlKey && e.deltaY > 0 && va.s <= 1) return; e.preventDefault(); e.stopPropagation(); sobre(-1); acerca(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * (e.ctrlKey ? .012 : .0028)), ...donde(e)); }, { passive: false });
  cv.addEventListener('dblclick', e => { if (lista && fase == 1) { sobre(-1); acerca(2.6, ...donde(e)); } });
  todo.addEventListener('click', () => { Object.assign(va, { x: 0, y: 0, s: 1 }); sobre(-1); quiere(); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lista = false; }); cv.addEventListener('webglcontextrestored', () => { trae().then(() => foto(ruta('mapa.webp'))).then(im => { arma(im); lista = true; quiere(); }).catch(() => {}); });
  Promise.all([trae(), foto(ruta('mapa.webp'))]).then(([d, im]) => { if (!vivo) return; D = d; mide(); arma(im); aviso.style.opacity = 0; lista = true; quiere(); }).catch(e => { console.error(e); falla(t.falla); });
  return { mira(v) { visto = v; ant = 0; if (v) quiere(); else { cancelAnimationFrame(id); id = 0; sobre(-1); } }, quita() { vivo = false; cancelAnimationFrame(id); obs.disconnect(); raiz.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).rostros = {
  titulo: { es: ['Explorando el espacio de', 'rostros'], en: ['Exploring the space of', 'faces'] },
  sesion: ['redes-neuronales', { es: 'Redes neuronales', en: 'Neural networks' }],
  explica: {
    es: ['Son 10 000 fotos de personas que salieron en las noticias. Una red neuronal aprendió a resumir cada foto en solo 64 números y a volver a dibujarla a partir de ellos. A una red así se le llama autoencoder.',
      'El mapa junta las fotos cuyos 64 números se parecen. Nadie le dijo qué mirar: acércate y verás que se fijó sobre todo en la luz, con los fondos claros a un lado y los oscuros al otro. Por eso las fotos de una misma persona pueden quedar lejos.'],
    en: ['These are 10,000 photos of people who appeared in the news. A neural network learned to sum up each photo in just 64 numbers and to draw it again from them. A network like this is called an autoencoder.',
      'The map brings together the photos whose 64 numbers are alike. Nobody told it what to look at: zoom in and you will see that it cared mostly about light, with bright backgrounds on one side and dark ones on the other. That is why photos of the same person can end up far apart.']
  },
  monta
};
})();
