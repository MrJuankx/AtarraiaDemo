/* «Generando texto desde un libro»: un modelo de N-gramas lee un libro en el navegador y escribe sorteando qué sigue.
   Es el «Laboratorio de modelos» de la presentación «N-gramas» del semillero, con su mismo aspecto y sus mismos controles.
   Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.texto.monta(caja, { ingles, pagina }) → { mira(aLaVista), quita() }
   En su página lleva todo lo de la diapositiva. Dentro de otra (Hogar) va sin título, notas ni «3 vocabularios», y con los botones más ordenados.
   La caja debe tener ancho y alto propios. Los libros (quijote.js, regenta.js) se piden al usarlos. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '';
const T = {
  es: { titulo: 'Laboratorio de modelos', voc: 'vocabulario', corpus: 'corpus', modo: 'modo', letra: 'caracteres', pedazo: 'BPE', palabra: 'palabras', uno: 'uno', tres: '3 vocabularios', todas: 'todas las N',
    genera: 'Generar', fija: 'semilla fija', semilla: 'semilla', nueva: 'Nueva semilla', niveles: ['bajo', 'medio', 'alto', 'máximo'], texto: 'Texto generado',
    baja: 'cargando el libro…', avance: (p, N, v) => p < .4 ? `entrenando ${N}-gramas de ${v}` : p < .8 ? `ordenando ${N}-gramas de ${v}` : 'compactando',
    como: 'Elige vocabulario, <i>N</i> y corpus, y pulsa «Generar». Sobre el último token parpadean los 3 candidatos más probables antes de fijarse el elegido. En BPE, un subrayado marca cada token. <u>Subrayado gris</u>: tramo copiado literalmente del entrenamiento (≥ 24 caracteres).',
    de: 'Tomado de: R. Sennrich, B. Haddow y A. Birch, ACL (2016), para BPE. Corpus: <i>Don Quijote</i> y <i>La Regenta</i> (Project Gutenberg, ebooks 2000 y 17073).', falla: 'No se pudo cargar el libro. Revisa tu conexión y vuelve a intentarlo.' },
  en: { titulo: 'Model lab', voc: 'vocabulary', corpus: 'corpus', modo: 'mode', letra: 'characters', pedazo: 'BPE', palabra: 'words', uno: 'one', tres: '3 vocabularies', todas: 'every N',
    genera: 'Generate', fija: 'fixed seed', semilla: 'seed', nueva: 'New seed', niveles: ['low', 'medium', 'high', 'maximum'], texto: 'Generated text',
    baja: 'loading the book…', avance: (p, N, v) => p < .4 ? `training ${N}-grams of ${v}` : p < .8 ? `sorting ${N}-grams of ${v}` : 'compacting',
    como: 'Choose a vocabulary, <i>N</i> and a corpus, and press “Generate”. The 3 most likely candidates flicker on the last token before the chosen one settles. In BPE, an underline marks each token. <u>Gray underline</u>: a stretch copied word for word from the training text (≥ 24 characters).',
    de: 'Taken from: R. Sennrich, B. Haddow and A. Birch, ACL (2016), for BPE. Corpus: <i>Don Quijote</i> and <i>La Regenta</i> (Project Gutenberg, ebooks 2000 and 17073).', falla: 'The book could not be loaded. Check your connection and try again.' }
};
const TIPOS = ['letra', 'pedazo', 'palabra'], LIBROS = [['quijote', 'Quijote'], ['regenta', 'La Regenta']], MODOS = ['uno', 'tres', 'todas'];
const TOPE = { letra: 7, pedazo: 5, palabra: 4 }, NIVEL = { letra: [2, 4, 5, 7], pedazo: [1, 2, 3, 5], palabra: [1, 2, 3, 4] };   // hasta qué N llega cada vocabulario, y qué N es «bajo», «medio»…
const TAM = { uno: [1.55, .95], tres: [1.18, .8], todas: [1.04, .72] };   // letra máxima y mínima según el modo
const CSS = `
.jt{position:absolute;inset:0;container-type:size;background:#000;color:#fff;-webkit-font-smoothing:antialiased;--acc:#fdc224;--dim:#8a8a8a;--zero:#5a5a5a}
.jt>div{--r:clamp(14px,1.62cqw,30px);position:absolute;inset:0;padding:4.4cqh 3cqw 2.6cqh;display:flex;flex-direction:column;align-items:center;gap:calc(var(--r)*.6);font:500 calc(var(--r)*.95)/1.3 "Archivo Lab",Archivo,"Helvetica Neue",Arial,sans-serif;font-variation-settings:"wdth" 112}
.jt h3{margin:0 0 calc(var(--r)*.5);font-family:inherit;font-weight:800;font-variation-settings:"wdth" 125;text-transform:uppercase;letter-spacing:.5em;color:var(--acc);font-size:calc(var(--r)*1.3);line-height:1.25;text-align:center}
.jt h3 span{display:inline-block;opacity:0;transform:translateY(40%);transition:opacity .42s cubic-bezier(.16,1,.3,1),transform .42s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i)*40ms)}.jt h3.ya span{opacity:1;transform:none}.jt h3 em{display:inline-block;font-style:normal;white-space:nowrap}.jt h3 .f{letter-spacing:0;margin-right:.75em}.jt h3 .f:last-child{margin:0 0 0 .35em}
.jt .jt-fila{display:flex;gap:calc(var(--r)*.6);align-items:center;flex-wrap:wrap;justify-content:center}.jt .jt-g{display:inline-flex;align-items:center;gap:.55em;white-space:nowrap}.jt .jt-g>b,.jt label{font-weight:500;color:var(--dim)}.jt .jt-s{display:inline-flex}
.jt button{font:600 1em/1.2 "Archivo Lab",Archivo,"Helvetica Neue",Arial,sans-serif;font-variation-settings:inherit;color:#fff;background:none;border:1px solid var(--zero);padding:.3em .6em;margin:0;border-radius:2px;cursor:pointer;touch-action:manipulation;transition:color .3s,background-color .3s,border-color .3s}
.jt .jt-s button{border-radius:0;margin-left:-1px}.jt .jt-s button:first-child{border-radius:2px 0 0 2px;margin-left:0}.jt .jt-s button:last-child{border-radius:0 2px 2px 0}.jt button:hover,.jt button[aria-pressed=true]{background:#fff;color:#000;border-color:#fff}.jt button:disabled{opacity:.4;cursor:default;background:none;color:var(--acc);border-color:var(--zero)}
.jt .jt-gen{border-color:var(--acc);color:var(--acc)}.jt .jt-gen:hover{background:var(--acc);border-color:var(--acc);color:#000}.jt label{display:inline-flex;align-items:center;gap:.4em;cursor:pointer}.jt input{margin:0;width:.95em;height:.95em;accent-color:#fff}.jt .jt-n{color:var(--acc);font-variant-numeric:tabular-nums;min-width:3.2em}
.jt .jt-sale{position:relative;align-self:stretch;flex:1;min-height:0;display:grid;gap:calc(var(--r)) calc(var(--r)*2);overflow:hidden;align-content:center;justify-content:center}.jt .jt-sale.mide{align-content:start}
.jt .m-uno{grid-template-columns:minmax(0,calc(var(--r)*56))}.jt .m-tres{grid-template-columns:repeat(3,minmax(0,1fr))}.jt .m-todas{grid-template-columns:minmax(0,calc(var(--r)*66));gap:calc(var(--r)*.5)}
.jt h4{margin:0 0 .6em;font:800 calc(var(--r)*.85)/1.3 "Archivo Lab",Archivo,"Helvetica Neue",Arial,sans-serif;font-variation-settings:"wdth" 125;text-transform:uppercase;letter-spacing:.5em;color:var(--acc);text-align:center;text-indent:.5em;white-space:nowrap}.jt .m-tres h4{letter-spacing:.3em;text-indent:.3em}.jt .jt-p{min-width:0}
.jt .m-todas .jt-p{display:grid;grid-template-columns:calc(var(--r)*4.8) minmax(0,1fr);column-gap:calc(var(--r)*.9);align-items:baseline}.jt .m-todas h4{margin:0;text-align:right;text-indent:0;letter-spacing:.2em}
.jt .jt-t{font-size:calc(var(--lfs,1.3)*var(--r));line-height:1.5;overflow-wrap:break-word;overflow:hidden;text-align:left}.jt .jt-t span{white-space:pre-wrap}.jt .jt-t .cand{color:var(--acc)}.jt .jt-t .copia{text-decoration:underline;text-decoration-color:var(--dim);text-decoration-thickness:2px;text-underline-offset:.24em}.jt .jt-t .fin{color:var(--dim)}
.jt .k-pedazo .tk{border-bottom:1px solid var(--acc);margin-right:2px;padding:0 1px}.jt .k-pedazo .ult{margin-right:.45em}
.jt .jt-como,.jt .jt-de{margin:0;color:var(--dim);text-align:center;line-height:1.35;max-width:78em;text-wrap:balance}.jt .jt-como i{font-family:"KaTeX_Main","LM Roman",Georgia,serif}.jt .jt-como u{text-decoration-thickness:2px;text-underline-offset:.24em}.jt .jt-de{font-size:calc(var(--r)*.8)}
.jt .jt-anda{position:absolute;inset:0;margin:auto;height:1.6em;display:flex;align-items:center;gap:.8em;justify-content:center;color:var(--dim)}.jt .jt-anda[hidden]{display:none}.jt .jt-anda i{width:min(9.5em,30%);height:2px;background:linear-gradient(var(--acc),var(--acc)) 0 0/calc(var(--p,0)*100%) 100% no-repeat var(--zero);transition:background-size .2s linear}
@container (max-height:640px){.jt .jt-de{display:none}}@container (max-height:440px){.jt .jt-como{display:none}.jt h3{font-size:var(--r);margin:0}}
@container (max-width:699px){.jt>div{--r:clamp(13.5px,4cqw,19px);padding:3.6cqw 3cqw;gap:calc(var(--r)*.55)}.jt h3{font-size:calc(var(--r)*.95);letter-spacing:.3em;margin:0 0 .3em}.jt .jt-fila{gap:calc(var(--r)*.5) calc(var(--r)*.7)}.jt .m-tres{grid-template-columns:minmax(0,1fr);gap:.7em}.jt .m-tres h4{margin-bottom:.2em}.jt .jt-como,.jt .jt-de{display:none}.jt .m-todas .jt-p{grid-template-columns:4.4em minmax(0,1fr)}.jt .jt-n{min-width:0}}
/* dentro de Hogar: arriba lo que se elige, cada cosa con su nombre encima; debajo, lo que se hace. N va de última porque es la única que cambia de ancho, así nada se corre al elegir */
.jt .jt-elige{display:flex;gap:calc(var(--r)*1.9);width:min(100%,calc(var(--r)*56))}.jt .jt-elige .jt-g{flex-direction:column;align-items:flex-start;gap:.4em}.jt .jt-elige .jt-s{min-height:calc(1.8em + 2px);align-items:center}
.jt .jt-hace,.jt .jt-hace>span{display:flex;align-items:center;gap:calc(var(--r)*1.1)}.jt .jt-hace{width:min(100%,calc(var(--r)*56));margin:calc(var(--r)*.5) 0 calc(var(--r)*.6)}.jt .jt-hace .jt-n{min-width:2.9em}
@container (max-width:880px){.jt .jt-elige{display:grid;grid-template-columns:auto minmax(0,1fr);gap:calc(var(--r)*.5) calc(var(--r)*.7);align-items:center}.jt .jt-elige .jt-g{display:contents}.jt .jt-elige button{padding:.3em .5em}.jt .jt-hace{flex-wrap:wrap;gap:calc(var(--r)*.6) calc(var(--r)*1.1);margin:calc(var(--r)*.3) 0 calc(var(--r)*.4)}}
@container (min-width:460px) and (max-width:880px){.jt>.jt-casa{--r:clamp(13px,2.2cqw,17px)}.jt .jt-elige{grid-template-columns:auto auto auto minmax(0,1fr)}.jt .jt-elige .jt-g:nth-child(even)>b{margin-left:1.2em}}
@container (max-width:330px){.jt>.jt-casa{--r:12.6px}}`;

/* El modelo. Corre aparte (Web Worker) para que la página no se detenga mientras lee el libro. Convenciones del curso:
   0 = inicio, 1 = fin de la oración, 2 en adelante = trozos del libro; un N-grama mira los N − 1 trozos anteriores. */
function motor(responde) {
  const TEXTO = {}, ORACIONES = {}, VOCAB = {}, MODELO = {}, COPIAS = {}, VENTANA = 24; let rango = null; const partidas = new Map();
  // BPE: se parte de letras y se unen, en orden, los pares más frecuentes; «_» marca el final de la palabra
  function pedazos(palabra) {
    let s = partidas.get(palabra); if (s) return s; s = [...palabra, '_'];
    while (s.length > 1) {
      let mejor = -1, r = Infinity; for (let i = 0; i < s.length - 1; i++) { const q = rango.get(s[i] + '\u0001' + s[i + 1]); if (q !== undefined && q < r) { r = q; mejor = i; } }
      if (mejor < 0) break; const a = s[mejor], b = s[mejor + 1], o = [];
      for (let j = 0; j < s.length;) if (j < s.length - 1 && s[j] === a && s[j + 1] === b) { o.push(a + b); j += 2; } else o.push(s[j++]);
      s = o;
    }
    partidas.set(palabra, s); return s;
  }
  const oraciones = l => ORACIONES[l] || (ORACIONES[l] = (r => r.slice(1, 1 + +r[0].split(' ')[1]).filter(Boolean))(TEXTO[l].split('\n')));
  const trozos = (o, tipo) => tipo == 'letra' ? [...o] : tipo == 'palabra' ? o.split(' ') : o.split(' ').flatMap(pedazos);
  function vocabulario(l, tipo) {
    const k = l + tipo; if (VOCAB[k]) return VOCAB[k]; const ids = new Map(), nombres = ['', ''], sec = [], ini = [0];
    for (const o of oraciones(l)) { for (const t of trozos(o, tipo)) { let i = ids.get(t); if (i === undefined) { ids.set(t, i = nombres.length); nombres.push(t); } sec.push(i); } ini.push(sec.length); }
    return VOCAB[k] = { nombres, sec: Int32Array.from(sec), ini };
  }
  // cuenta, para cada historia de N − 1 trozos, qué trozo le sigue y cuántas veces
  function modelo(l, tipo, N, avisa) {
    const k = l + tipo + N; if (MODELO[k]) return MODELO[k]; avisa(.05);
    const { nombres, sec, ini } = vocabulario(l, tipo), B = nombres.length, n = ini.length - 1, total = sec.length + n, H = new Float64Array(total), S = new Int32Array(total); let p = 0;
    const alto = B ** (N - 2);
    for (let s = 0; s < n; s++) { let h = 0; for (let i = ini[s]; i <= ini[s + 1]; i++) { const w = i < ini[s + 1] ? sec[i] : 1; H[p] = h; S[p++] = w; if (N > 1) h = Math.floor(h / B) + w * alto; } }
    avisa(.45); let hist = H, sig = S;
    if (B ** N < 2 ** 53) { const j = new Float64Array(total); for (let i = 0; i < total; i++) j[i] = H[i] * B + S[i]; j.sort(); hist = new Float64Array(total); sig = new Int32Array(total); for (let i = 0; i < total; i++) { hist[i] = Math.floor(j[i] / B); sig[i] = j[i] - hist[i] * B; } }
    else { const o = Uint32Array.from(H, (_, i) => i).sort((a, b) => H[a] - H[b] || S[a] - S[b]); hist = Float64Array.from(o, i => H[i]); sig = Int32Array.from(o, i => S[i]); }
    avisa(.85); const claves = [], desde = [], suma = [], que = [], veces = []; let uh = -1, us = -1;
    for (let i = 0; i < total; i++) { if (hist[i] !== uh) { claves.push(uh = hist[i]); desde.push(que.length); suma.push(0); us = -1; } suma[suma.length - 1]++; if (sig[i] !== us) { que.push(us = sig[i]); veces.push(1); } else veces[veces.length - 1]++; }
    desde.push(que.length);
    // solo se guardan los modelos usados hace poco: en letras y con mucha memoria pesan bastante
    const viejos = Object.keys(MODELO); if (viejos.length > 6) delete MODELO[viejos[0]];
    return MODELO[k] = { N, B, alto, nombres, claves: Float64Array.from(claves), desde: Int32Array.from(desde), suma: Int32Array.from(suma), que: Int32Array.from(que), veces: Int32Array.from(veces) };
  }
  const busca = (A, x) => { let a = 0, b = A.length - 1; while (a <= b) { const m = a + b >> 1; if (A[m] === x) return m; if (A[m] < x) a = m + 1; else b = m - 1; } return -1; };
  // tramos copiados: se guarda una huella de cada ventana de 24 caracteres del libro
  const M1 = 67108859, M2 = 67108837, pot = M => { let r = 1; for (let i = 1; i < VENTANA; i++) r = r * 257 % M; return r; }, P1 = pot(M1), P2 = pot(M2);
  function ventanas(s, f) { let a = 0, b = 0; for (let i = 0; i < s.length; i++) { const x = s.charCodeAt(i); if (i >= VENTANA) { const o = s.charCodeAt(i - VENTANA); a = (a - o * P1 % M1 + M1) % M1; b = (b - o * P2 % M2 + M2) % M2; } a = (a * 257 + x) % M1; b = (b * 257 + x) % M2; if (i >= VENTANA - 1) f(a * 67108864 + b, i - VENTANA + 1); } }
  const copias = l => { if (COPIAS[l]) return COPIAS[l]; const v = []; for (const o of oraciones(l)) ventanas(o, x => v.push(x)); return COPIAS[l] = Float64Array.from(v).sort(); };
  function azar(a) { return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // escribe oraciones hasta gastar el cupo; de cada paso guarda los 3 trozos más probables y si quedó copiado del libro
  function escribe({ id, libro, tipo, N, semilla, cupo }) {
    const m = modelo(libro, tipo, N, avance => responde({ id, avance })), L = copias(libro), R = azar(semilla), salida = [], largo = { palabra: 90, letra: 420, pedazo: 160 }[tipo]; let usado = 0;
    while (usado < cupo && salida.length < 6) {
      let h = 0, frase = ''; const pasos = [];
      while (pasos.length < largo) {
        const c = busca(m.claves, h); if (c < 0) break; const a = m.desde[c], b = m.desde[c + 1], u = R() * m.suma[c]; let s = 0, e = a; while (e < b - 1 && (s += m.veces[e]) <= u) e++;
        const mejores = []; for (let i = a; i < b; i++) if (mejores.length < 3 || m.veces[i] > m.veces[mejores[2]]) { mejores.push(i); mejores.sort((x, y) => m.veces[y] - m.veces[x]); mejores.length > 3 && mejores.pop(); }
        const w = m.que[e], t = w == 1 ? null : m.nombres[w], x = w == 1 ? '' : tipo == 'pedazo' ? t.replace(/_$/, ' ') : (tipo == 'palabra' && pasos.length ? ' ' : '') + t;
        pasos.push({ t, cand: mejores.map(i => m.que[i] == 1 ? null : m.nombres[m.que[i]]), d: frase.length, l: x.length }); frase += x;
        if (w == 1) break; if (N > 1) h = Math.floor(h / m.B) + w * m.alto;
      }
      const cubre = new Uint8Array(frase.length + 1); ventanas(frase.trimEnd(), (k, i) => { if (busca(L, k) >= 0) cubre.fill(1, i, i + VENTANA); });
      for (const p of pasos) { let n = 0, q = 0; for (let i = p.d; i < p.d + p.l; i++) if (frase[i] != ' ') { q++; n += cubre[i]; } p.copia = q > 0 && n / q > .5; delete p.d; delete p.l; }
      salida.push(pasos); usado += tipo == 'letra' ? frase.length / 5 : tipo == 'pedazo' ? pasos.length / 1.6 : pasos.length;
    }
    return salida;
  }
  return d => { if (d.texto) { TEXTO[d.libro] = d.texto; if (d.pedazos) rango = new Map(d.pedazos.map((p, i) => [p.join('\u0001'), i])); return; } responde({ id: d.id, sale: escribe(d) }); };
}
let obrero = null, cuenta = 0, anda = false; const enviados = []; const espera = new Map(), traidos = {};
function pide(d, avisa = () => {}) {
  if (!obrero) {
    const oye = m => { const f = espera.get(m.id); if (!f) return; if (m.avance) return f.avisa(m.avance); espera.delete(m.id); f.si(m.sale); };
    const aqui = () => { const f = motor(oye); return { postMessage: d => setTimeout(f, 30, d) }; };
    try { const w = new Worker(URL.createObjectURL(new Blob([`onmessage=(f=>e=>f(e.data))((${motor})(m=>postMessage(m)))`], { type: 'text/javascript' }))); w.onmessage = e => { anda = true; enviados.length = 0; oye(e.data); }; w.onerror = () => { if (anda) return; obrero = aqui(); enviados.splice(0).forEach(m => obrero.postMessage(m)); }; obrero = w; } catch { obrero = aqui(); }
  }
  const manda = () => { if (!anda) enviados.push(d); obrero.postMessage(d); };   // si el navegador no deja usar el Worker, se repite todo en la página
  if (d.texto) return manda();
  return new Promise(si => { d.id = ++cuenta; espera.set(d.id, { si, avisa }); manda(); });
}
const guion = n => new Promise((si, no) => { const e = document.createElement('script'); e.src = new URL(`${n}.js?${VERSION}`, AQUI).href; e.onload = si; e.onerror = no; document.head.append(e); });
const trae = l => traidos[l] || (traidos[l] = Promise.all([guion(l), traidos.pedazos || (traidos.pedazos = guion('pedazos'))]).then(() => { pide({ libro: l, texto: window.LIBROS[l], pedazos: window.LIBROS.pedazos }); delete window.LIBROS[l]; }).catch(e => { delete traidos[l]; delete traidos.pedazos; throw e; }));

let tipografia = null;
const traeTipografia = () => tipografia || (tipografia = new FontFace('Archivo Lab', `url(${new URL('fuentes/archivo.woff2', AQUI).href})`, { weight: '100 900' }).load().then(f => document.fonts.add(f)).catch(() => {}));

function monta(caja, { ingles = false, pagina = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], raiz = document.createElement('div'); raiz.className = 'jt';
  let tipo = 'palabra', N = 3, libro = 'quijote', modo = 'uno', nivel = 3, semilla = 1605, turno = 0, vivo = true, visto = false, empezo = false; const relojes = new Set(), sueltos = [];
  const grupo = (g, rot, ops) => `<span class="jt-g" role="group" aria-label="${rot}"><b>${rot}</b><span class="jt-s" data-g="${g}">${ops.map(([k, x]) => `<button type="button" data-k="${k}">${x}</button>`).join('')}</span></span>`;
  let n = 0; const titulo = `<span class="f" style="--i:${t.titulo.length}">‹</span>` + t.titulo.split(' ').map(p => `<em>${[...p].map(c => `<span style="--i:${n++}">${c}</span>`).join('')}</em>`).join(' ') + `<span class="f" style="--i:${t.titulo.length}">›</span>`;
  const voc = grupo('tipo', t.voc, TIPOS.map(k => [k, t[k]])), ene = grupo('N', 'N', []), corpus = grupo('libro', t.corpus, LIBROS), modos = grupo('modo', t.modo, MODOS.filter(k => pagina || k != 'tres').map(k => [k, t[k]]));
  const gen = `<button type="button" class="jt-gen">${t.genera}</button>`, fija = `<label><input type="checkbox" checked>${t.fija}</label>`, num = `<span class="jt-g"><b>${t.semilla}</b><span class="jt-n">${semilla}</span></span>`, nueva = `<button type="button" class="jt-nueva">${t.nueva}</button>`;
  const hoja = `<div class="jt-sale" role="region" aria-label="${t.texto}"></div>`;
  raiz.innerHTML = `<style>${CSS}</style>` + (pagina
    ? `<div><h3 aria-label="${t.titulo}">${titulo}</h3><div class="jt-fila">${voc}${ene}${corpus}</div><div class="jt-fila">${modos}${gen}${fija}${num}${nueva}</div>${hoja}<p class="jt-como">${t.como}</p><p class="jt-de">${t.de}</p></div>`
    : `<div class="jt-casa"><div class="jt-elige">${voc}${corpus}${modos}${ene}</div><div class="jt-hace"><span>${gen}${nueva}</span><span>${num}${fija}</span></div>${hoja}</div>`);
  caja.append(raiz); const $ = s => raiz.querySelector(s), sale = $('.jt-sale'), anda = document.createElement('div'); anda.className = 'jt-anda'; anda.innerHTML = '<i></i><span></span>';
  const avanza = (p, x) => { if (!anda.isConnected) sale.append(anda); anda.hidden = false; anda.style.setProperty('--p', p); anda.lastChild.textContent = x; };
  function marca() {
    const g = $('[data-g=N]'); g.innerHTML = modo == 'todas' ? `<b style="font-weight:500;color:var(--dim)">1–${TOPE[tipo]}</b>` : (modo == 'tres' ? t.niveles.map((x, i) => [i + 1, x]) : Array.from({ length: TOPE[tipo] }, (_, i) => [i + 1, i + 1])).map(([k, x]) => `<button type="button" data-k="${k}">${x}</button>`).join('');
    for (const [q, v] of [['tipo', tipo], ['libro', libro], ['modo', modo], ['N', modo == 'tres' ? nivel : N]]) raiz.querySelectorAll(`[data-g=${q}] button`).forEach(b => { b.setAttribute('aria-pressed', b.dataset.k == v); b.disabled = q == 'tipo' && modo == 'tres'; });
  }
  const otra = () => { semilla = 1 + Math.floor(Math.random() * 99999); $('.jt-n').textContent = semilla; };
  // pone un trozo ya fijado; los signos van pegados a la palabra anterior
  function pon(hoja, p, k) {
    if (p.salto) return hoja.append(' ');
    const e = document.createElement('span'); hoja.append(e); if (p.corte || p.t == null) { e.className = 'fin'; e.textContent = p.corte ? ' …' : k == 'letra' ? ' ¶ ' : ' ¶'; return e; }
    const antes = e.previousSibling || hoja.childNodes[hoja.childNodes.length - 2]; e.className = 'tk' + (p.copia ? ' copia' : '') + (k == 'pedazo' && /_$/.test(p.t) ? ' ult' : '');
    e.sep = k == 'palabra' && !/^[,.;:?!)…]$/.test(p.t) && antes && !/[¿¡(]$/.test(antes.textContent) ? ' ' : ''; e.txt = p.t.replace(k == 'pedazo' ? /_$/ : /$^/, ''); e.textContent = e.sep + e.txt; if (/ ult/.test(e.className)) e.after(document.createElement('wbr')); return e;
  }
  // antes de escribir se mide el texto completo: se achica la letra y, si hace falta, se quitan oraciones enteras
  function ajusta(hojas, listas, cf) {
    const chico = raiz.clientWidth < 700, [mx, mn] = chico ? [1.25, .92] : TAM[modo]; let f = mx; const pinta = () => hojas.forEach((h, i) => { h.textContent = ''; listas[i].forEach(p => pon(h, p, cf[i].tipo)); }), sobra = () => sale.scrollHeight > sale.clientHeight + 1, pone = () => sale.style.setProperty('--lfs', f);
    sale.classList.add('mide'); hojas.forEach(h => { h.style.height = ''; }); pone(); pinta(); while (sobra() && f > mn + 1e-6) { f = Math.max(mn, f - .05); pone(); }
    for (let v = 0; sobra() && v < 400; v++) { let q = -1, alto = -1; hojas.forEach((h, i) => { if (listas[i].length > 1 && h.scrollHeight > alto) { alto = h.scrollHeight; q = i; } }); if (q < 0 || !recorta(listas[q])) break; pinta(); }
    hojas.forEach(h => { h.style.height = h.offsetHeight + 1 + 'px'; }); hojas.forEach(h => { h.textContent = ''; }); sale.classList.remove('mide');
  }
  function recorta(l) { for (let i = l.length - 1; i > 0; i--) if (l[i].salto) { l.splice(i); return true; } if (l.at(-1)?.corte) l.pop(); if (l.length <= 4) return false; l.splice(l.length - 4); l.push({ corte: true }); return true; }
  const luego = (f, ms) => { if (!visto) return sueltos.push(f); const r = setTimeout(() => { relojes.delete(r); visto ? f() : sueltos.push(f); }, ms); relojes.add(r); };
  function teclea(hoja, lista, k, yo, i = 0) {
    if (!vivo || yo != turno || i >= lista.length) return; const p = lista[i], e = pon(hoja, p, k), sigue = () => teclea(hoja, lista, k, yo, i + 1); if (p.salto || p.corte || p.t == null) return luego(sigue, 70);
    const c = p.cand.filter(x => x !== p.t); let j = 0; e.classList.add('cand');
    (function parpadea() { if (yo != turno) return; if (j < c.length) { const x = c[j++]; e.textContent = e.sep + (x == null ? '¶' : k == 'pedazo' ? x.replace(/_$/, '') : k == 'letra' && x == ' ' ? '␣' : x); luego(parpadea, 16); } else { e.classList.remove('cand'); e.textContent = e.sep + e.txt; luego(sigue, 70); } })();
  }
  async function genera() {
    const yo = ++turno, l = libro, cf = modo == 'tres' ? TIPOS.map(k => ({ tipo: k, N: NIVEL[k][nivel - 1] })) : modo == 'todas' ? Array.from({ length: TOPE[tipo] }, (_, i) => ({ tipo, N: i + 1 })) : [{ tipo, N }], cupo = modo == 'uno' ? 70 : 34; sueltos.length = 0;
    sale.className = 'jt-sale m-' + modo; sale.innerHTML = cf.map(c => `<div class="jt-p"><h4>${modo == 'todas' ? '' : t[c.tipo] + ' · '}N = ${c.N}</h4><div class="jt-t k-${c.tipo}"></div></div>`).join(''); const hojas = [...sale.querySelectorAll('.jt-t')], listas = [];
    const lento = setTimeout(() => yo == turno && avanza(.02, t.baja), 120);
    try {
      await Promise.all([trae(l), traeTipografia()]);
      for (const c of cf) { const s = await pide({ libro: l, ...c, semilla, cupo }, p => { if (yo == turno) avanza(p, t.avance(p, c.N, t[c.tipo])); }); if (!vivo || yo != turno) return; listas.push(s.flatMap((o, i) => i ? [{ salto: true }, ...o] : o)); }
    } catch { if (vivo && yo == turno) { clearTimeout(lento); anda.remove(); hojas[0].textContent = t.falla; } return; }
    clearTimeout(lento); anda.remove(); ajusta(hojas, listas, cf); listas.forEach((x, i) => teclea(hojas[i], x, cf[i].tipo, yo));
  }
  raiz.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const g = b.parentElement.dataset.g, k = b.dataset.k;
    if (b.matches('.jt-gen')) { if (!$('input').checked) otra(); return genera(); } if (b.matches('.jt-nueva')) { otra(); return genera(); }
    if (g == 'tipo') { tipo = k; N = Math.min(N, TOPE[k]); } else if (g == 'libro') libro = k; else if (g == 'modo') modo = k; else if (modo == 'tres') nivel = +k; else N = +k; marca();
  });
  marca();
  return { mira(v) { visto = v; if (!v) return; if (!empezo) { empezo = true; traeTipografia().then(() => $('h3')?.classList.add('ya')); genera(); } else sueltos.splice(0).forEach(f => f()); }, quita() { vivo = false; turno++; relojes.forEach(clearTimeout); raiz.remove(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).texto = {
  titulo: { es: ['Generando texto', 'desde un libro'], en: ['Generating text', 'from a book'] },
  sesion: ['n-gramas', { es: 'N-gramas', en: 'N-grams' }],
  explica: {
    es: ['La computadora lee un libro completo y cuenta qué suele venir después de cada palabra. Con esas cuentas escribe: mira las últimas palabras, ve qué las siguió en el libro y sortea una, con más opciones para las que aparecieron más veces.',
      'No entiende lo que dice, solo cuenta. <i>N</i> dice cuánto recuerda: con <i>N</i> = 3 mira las dos palabras anteriores. Si <i>N</i> es pequeño, el texto pierde el hilo; si es grande, termina copiando pedazos del libro. Esto es un modelo de <span style="white-space:nowrap">N-gramas</span>, un antepasado de los modelos de lenguaje de hoy.'],
    en: ['The computer reads a whole book and counts what usually comes after each word. It then writes with those counts: it looks at the last words, checks what followed them in the book and draws one at random, giving better odds to the ones that appeared more often.',
      'It does not understand what it says, it only counts. <i>N</i> says how much it remembers: with <i>N</i> = 3 it looks at the two previous words. If <i>N</i> is small, the text loses its thread; if it is large, it ends up copying pieces of the book. This is an <span style="white-space:nowrap">N-gram</span> model, an ancestor of today’s language models. The books are in Spanish.']
  },
  monta
};
})();
