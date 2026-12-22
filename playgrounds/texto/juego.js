/* «Generando texto desde un libro»: un modelo de N-gramas lee un libro en el navegador y escribe sorteando qué sigue.
   Sale del laboratorio de la presentación «N-gramas» del semillero. Se usa solo (index.html) o dentro de otra página:
     PLAYGROUNDS.texto.monta(caja, { ingles }) → { mira(aLaVista), quita() }
   La caja debe tener ancho y alto propios. Los libros (quijote.js, regenta.js) se piden al usarlos. */
(function () {
'use strict';
const AQUI = document.currentScript.src, VERSION = AQUI.split('?')[1] || '';
const T = {
  es: { libro: 'Libro', por: 'Escribe por', memoria: 'Recuerda', palabra: 'palabras', pedazo: 'pedazos', letra: 'letras', uno: { palabra: 'palabra', pedazo: 'pedazo', letra: 'letra' }, atras: (n, k) => n == 1 ? `${T.es.uno[k]} atrás` : `${T.es[k]} atrás`,
    otro: 'Escribir otro texto', espera: 'Leyendo el libro…', ini: 'Al comenzar una frase', tras: x => `Después de «${x}»`, sin: 'Sin mirar atrás', puede: (n, k) => n == 1 ? `solo hay una opción` : `hay ${n.toLocaleString('es-CO')} opciones`,
    fin: '(fin)', espacio: 'espacio', copia: 'Subrayado: copiado tal cual del libro', falla: 'No se pudo cargar el libro. Revisa tu conexión y vuelve a intentarlo.', texto: 'Texto generado', opciones: 'Opciones que tuvo el modelo' },
  en: { libro: 'Book', por: 'Writes by', memoria: 'Remembers', palabra: 'words', pedazo: 'pieces', letra: 'letters', uno: { palabra: 'word', pedazo: 'piece', letra: 'letter' }, atras: (n, k) => n == 1 ? `${T.en.uno[k]} back` : `${T.en[k]} back`,
    otro: 'Write another text', espera: 'Reading the book…', ini: 'At the start of a sentence', tras: x => `After «${x}»`, sin: 'Without looking back', puede: n => n == 1 ? 'there is only one option' : `there are ${n.toLocaleString('en-US')} options`,
    fin: '(end)', espacio: 'space', copia: 'Underlined: copied word for word from the book', falla: 'The book could not be loaded. Check your connection and try again.', texto: 'Generated text', opciones: 'Options the model had' }
};
const LIBROS = [['quijote', 'Don Quijote'], ['regenta', 'La Regenta']], TIPOS = ['palabra', 'pedazo', 'letra'], TOPE = { palabra: 3, pedazo: 4, letra: 6 };
const CSS = `
.jt{position:absolute;inset:0;container-type:size;color:#fff;font:italic 400 16px/1.5 "Open Sans",sans-serif;--oro:#fdc224;--crema:#ffd67b;--noche:#000a1d}
.jt>div{position:absolute;inset:0;padding:4.2cqh 3cqw;display:flex;flex-direction:column;gap:3cqh;--jt-t:clamp(15px,2.15cqw,28px);--jt-m:clamp(13px,1.5cqw,18px)}
.jt .jt-ajustes{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5em 2em;font:300 var(--jt-m)/1.4 "JetBrains Mono",monospace}
.jt fieldset{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .9em;min-width:0}.jt legend{float:left;padding:0;margin-right:.1em;color:#c9d5ee}
.jt button{font:inherit;color:inherit;background:none;border:0;padding:.4em 0;cursor:pointer;position:relative;transition:color .2s}.jt button:hover{color:var(--crema)}
.jt button::after{content:"";position:absolute;left:0;right:0;bottom:.15em;height:2px;background:var(--oro);transform:scaleX(0);transform-origin:0 0;transition:transform .45s cubic-bezier(.3,.05,.15,1)}.jt button[aria-pressed=true]{color:var(--oro);font-weight:700}.jt button[aria-pressed=true]::after{transform:none}
.jt .jt-hoja{flex:1;min-height:0;overflow:hidden auto;scrollbar-width:none;background:var(--noche);padding:1em 1.2em;font-size:var(--jt-t);line-height:1.6;overflow-wrap:break-word;overscroll-behavior:auto}.jt .jt-hoja::-webkit-scrollbar{display:none}
.jt .jt-hoja span{white-space:pre-wrap;transition:color .25s;cursor:default}.jt .jt-hoja .copia{text-decoration:underline;text-decoration-color:#5f7ab3;text-decoration-thickness:1.5px;text-underline-offset:.28em}
.jt .jt-hoja .mira{color:var(--crema);transition-duration:0s}.jt .jt-hoja .ya{color:var(--noche);background:var(--oro);transition-duration:0s}
.jt .jt-abajo{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.6em 2em;align-items:end}
.jt .jt-abajo p{margin:0 0 .45em;font-size:calc(var(--jt-t)*.86);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.jt .jt-abajo p b{font-weight:600;color:var(--crema)}
.jt ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 1.2em;font:300 var(--jt-m)/1.5 "JetBrains Mono",monospace}
.jt li{min-width:0;visibility:hidden;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 .4em}.jt li.si{visibility:visible}.jt li b{font-weight:300;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}.jt li i{font-style:normal;color:#c9d5ee}.jt li u{flex:0 0 100%;height:4px;background:#ffffff26;text-decoration:none}.jt li u::before{content:"";display:block;height:100%;width:100%;background:#ffffffc0;transform:scaleX(var(--p,0));transform-origin:0 0}
.jt li.sale b,.jt li.sale i{color:var(--oro);font-weight:700}.jt li.sale u::before{background:var(--oro)}
.jt .jt-otro{font:700 var(--jt-m)/1.4 "JetBrains Mono",monospace;color:var(--noche);background:var(--oro);padding:.75em 1.2em;transition:background .2s}.jt .jt-otro:hover{background:#fff;color:var(--noche)}.jt .jt-otro::after{display:none}
.jt .jt-abajo .jt-nota{white-space:normal;grid-column:1/3;font:300 calc(var(--jt-m)*.92)/1.3 "JetBrains Mono",monospace;color:#c9d5ee;margin:0;text-decoration:underline;text-decoration-color:#8fa3cc;text-underline-offset:.28em}
.jt .jt-leyendo{color:#c9d5ee}
@container (max-aspect-ratio:11/10){.jt>div{padding:4cqw;gap:3cqw;--jt-t:clamp(15px,4.1cqw,21px);--jt-m:clamp(13px,3.5cqw,17px)}.jt .jt-ajustes{flex-direction:column;gap:.1em}.jt .jt-hoja{padding:.7em .9em}
.jt .jt-abajo{grid-template-columns:minmax(0,1fr)}.jt .jt-abajo .jt-nota{grid-column:1;order:3}.jt ol{grid-template-columns:repeat(2,minmax(0,1fr));gap:.35em 1.2em}.jt .jt-otro{width:100%}}
@container (max-height:430px){.jt .jt-nota{display:none}}`;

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
  function modelo(l, tipo, N) {
    const k = l + tipo + N; if (MODELO[k]) return MODELO[k];
    const { nombres, sec, ini } = vocabulario(l, tipo), B = nombres.length, n = ini.length - 1, total = sec.length + n, H = new Float64Array(total), S = new Int32Array(total); let p = 0;
    const alto = B ** (N - 2);
    for (let s = 0; s < n; s++) { let h = 0; for (let i = ini[s]; i <= ini[s + 1]; i++) { const w = i < ini[s + 1] ? sec[i] : 1; H[p] = h; S[p++] = w; if (N > 1) h = Math.floor(h / B) + w * alto; } }
    let hist = H, sig = S;
    if (B ** N < 2 ** 53) { const j = new Float64Array(total); for (let i = 0; i < total; i++) j[i] = H[i] * B + S[i]; j.sort(); hist = new Float64Array(total); sig = new Int32Array(total); for (let i = 0; i < total; i++) { hist[i] = Math.floor(j[i] / B); sig[i] = j[i] - hist[i] * B; } }
    else { const o = Uint32Array.from(H, (_, i) => i).sort((a, b) => H[a] - H[b] || S[a] - S[b]); hist = Float64Array.from(o, i => H[i]); sig = Int32Array.from(o, i => S[i]); }
    const claves = [], desde = [], suma = [], que = [], veces = []; let uh = -1, us = -1;
    for (let i = 0; i < total; i++) { if (hist[i] !== uh) { claves.push(uh = hist[i]); desde.push(que.length); suma.push(0); us = -1; } suma[suma.length - 1]++; if (sig[i] !== us) { que.push(us = sig[i]); veces.push(1); } else veces[veces.length - 1]++; }
    desde.push(que.length);
    // solo se guardan los modelos usados hace poco: en letras y con mucha memoria pesan bastante
    const viejos = Object.keys(MODELO); if (viejos.length > 3) delete MODELO[viejos[0]];
    return MODELO[k] = { N, B, alto, nombres, claves: Float64Array.from(claves), desde: Int32Array.from(desde), suma: Int32Array.from(suma), que: Int32Array.from(que), veces: Int32Array.from(veces) };
  }
  const busca = (A, x) => { let a = 0, b = A.length - 1; while (a <= b) { const m = a + b >> 1; if (A[m] === x) return m; if (A[m] < x) a = m + 1; else b = m - 1; } return -1; };
  // tramos copiados: se guarda una huella de cada ventana de 24 caracteres del libro
  const M1 = 67108859, M2 = 67108837, pot = M => { let r = 1; for (let i = 1; i < VENTANA; i++) r = r * 257 % M; return r; }, P1 = pot(M1), P2 = pot(M2);
  function ventanas(s, f) { let a = 0, b = 0; for (let i = 0; i < s.length; i++) { const x = s.charCodeAt(i); if (i >= VENTANA) { const o = s.charCodeAt(i - VENTANA); a = (a - o * P1 % M1 + M1) % M1; b = (b - o * P2 % M2 + M2) % M2; } a = (a * 257 + x) % M1; b = (b * 257 + x) % M2; if (i >= VENTANA - 1) f(a * 67108864 + b, i - VENTANA + 1); } }
  const copias = l => { if (COPIAS[l]) return COPIAS[l]; const v = []; for (const o of oraciones(l)) ventanas(o, x => v.push(x)); return COPIAS[l] = Float64Array.from(v).sort(); };
  function azar(a) { return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // escribe hasta completar unas cuantas letras; cada paso guarda qué opciones había y con qué probabilidad
  function escribe({ libro, tipo, N, semilla, letras }) {
    const m = modelo(libro, tipo, N), L = copias(libro), R = azar(semilla), salida = []; let usadas = 0;
    while (usadas < letras) {
      let h = 0, frase = '', cerro = false; const pasos = [];
      while (usadas + frase.length < letras * 1.35) {
        const c = busca(m.claves, h); if (c < 0) break; const a = m.desde[c], b = m.desde[c + 1], u = R() * m.suma[c]; let s = 0, e = a; while (e < b - 1 && (s += m.veces[e]) <= u) e++;
        let mejores = []; for (let i = a; i < b; i++) if (mejores.length < 4 || m.veces[i] > m.veces[mejores[3]]) { mejores.push(i); mejores.sort((x, y) => m.veces[y] - m.veces[x]); mejores.length > 4 && mejores.pop(); }
        if (!mejores.includes(e)) mejores[3] = e;
        const w = m.que[e], t = m.nombres[w], x = w == 1 ? '' : tipo == 'pedazo' ? t.replace(/_$/, ' ') : (tipo == 'palabra' && pasos.length ? ' ' : '') + t;
        pasos.push({ t, fin: w == 1, n: b - a, op: mejores.map(i => [m.que[i] == 1 ? null : m.nombres[m.que[i]], m.veces[i] / m.suma[c], i == e]), d: frase.length, l: x.length }); frase += x;
        if (w == 1) { cerro = true; break; } if (N > 1) h = Math.floor(h / m.B) + w * m.alto;
      }
      const cubre = new Uint8Array(frase.length + 1); ventanas(frase, (k, i) => { if (busca(L, k) >= 0) cubre.fill(1, i, i + VENTANA); });
      for (const p of pasos) { let n = 0, q = 0; for (let i = p.d; i < p.d + p.l; i++) if (frase[i] != ' ') { q++; n += cubre[i]; } p.copia = q > 0 && n / q > .5; delete p.d; delete p.l; }
      salida.push({ pasos, cerro }); usadas += Math.max(1, frase.length); if (salida.length > 60) break;
    }
    return salida;
  }
  return d => { if (d.texto) { TEXTO[d.libro] = d.texto; if (d.pedazos) rango = new Map(d.pedazos.map((p, i) => [p.join('\u0001'), i])); return; } responde({ id: d.id, sale: escribe(d) }); };
}
let obrero = null, cuenta = 0, anda = false; const enviados = []; const espera = new Map(), traidos = {};
function pide(d) {
  if (!obrero) {
    const oye = m => { const f = espera.get(m.id); espera.delete(m.id); f && f(m.sale); };
    const aqui = () => { const f = motor(oye); return { postMessage: d => setTimeout(f, 30, d) }; };
    try { const w = new Worker(URL.createObjectURL(new Blob([`onmessage=(f=>e=>f(e.data))((${motor})(m=>postMessage(m)))`], { type: 'text/javascript' }))); w.onmessage = e => { anda = true; enviados.length = 0; oye(e.data); }; w.onerror = () => { if (anda) return; obrero = aqui(); enviados.splice(0).forEach(m => obrero.postMessage(m)); }; obrero = w; } catch { obrero = aqui(); }
  }
  const manda = () => { if (!anda) enviados.push(d); obrero.postMessage(d); };   // si el navegador no deja usar el Worker, se repite todo en la página
  if (d.texto) return manda();
  return new Promise(si => { d.id = ++cuenta; espera.set(d.id, si); manda(); });
}
const guion = n => new Promise((si, no) => { const e = document.createElement('script'); e.src = new URL(`${n}.js?${VERSION}`, AQUI).href; e.onload = si; e.onerror = no; document.head.append(e); });
const trae = l => traidos[l] || (traidos[l] = Promise.all([guion(l), traidos.pedazos || (traidos.pedazos = guion('pedazos'))]).then(() => { pide({ libro: l, texto: window.LIBROS[l], pedazos: window.LIBROS.pedazos }); delete window.LIBROS[l]; }).catch(e => { delete traidos[l]; delete traidos.pedazos; throw e; }));

function monta(caja, { ingles = false } = {}) {
  const t = T[ingles ? 'en' : 'es'], raiz = document.createElement('div'); raiz.className = 'jt';
  let libro = 'quijote', tipo = 'palabra', atras = 2, semilla = 7, turno = 0, vivo = true, visto = false, reloj = 0, sigue = null, pasos = [], fichas = [];
  const grupo = (n, rot, ops) => `<fieldset data-g="${n}"><legend>${rot}</legend>${ops.map(([k, x]) => `<button type="button" data-k="${k}">${x}</button>`).join('')}</fieldset>`;
  raiz.innerHTML = `<style>${CSS}</style><div><div class="jt-ajustes">${grupo('libro', t.libro, LIBROS)}${grupo('tipo', t.por, TIPOS.map(k => [k, t[k]]))}<fieldset data-g="atras"><legend>${t.memoria}</legend></fieldset></div>
<div class="jt-hoja" role="region" tabindex="-1" aria-label="${t.texto}"></div><div class="jt-abajo"><div aria-label="${t.opciones}"><p>&nbsp;</p><ol>${'<li><b></b><i></i><u></u></li>'.repeat(4)}</ol></div><button type="button" class="jt-otro">${t.otro}</button><p class="jt-nota">${t.copia}</p></div></div>`;
  caja.append(raiz); const $ = s => raiz.querySelector(s), hoja = $('.jt-hoja'), dice = $('.jt-abajo p'), barras = [...raiz.querySelectorAll('li')];
  const limpio = x => x == null ? t.fin : x == ' ' ? t.espacio : x.replace(/_$/, '');
  function marca() {
    $('[data-g=atras]').innerHTML = `<legend>${t.memoria}</legend>` + Array.from({ length: TOPE[tipo] + 1 }, (_, i) => `<button type="button" data-k="${i}">${i}</button>`).join('') + `<span>${t.atras(atras, tipo)}</span>`;
    for (const [g, v] of [['libro', libro], ['tipo', tipo], ['atras', atras]]) raiz.querySelectorAll(`[data-g=${g}] button`).forEach(b => b.setAttribute('aria-pressed', b.dataset.k == v));
  }
  function escribe() {
    const yo = ++turno; clearTimeout(reloj); sigue = null; fichas = []; pasos = []; hoja.innerHTML = `<span class="jt-leyendo">${t.espera}</span>`; barras.forEach(b => b.className = ''); dice.innerHTML = '&nbsp;';
    const area = hoja.clientWidth * hoja.clientHeight, letra = parseFloat(getComputedStyle(hoja).fontSize) || 18, letras = Math.max(150, Math.min(560, area / (letra * letra * .95)));
    trae(libro).then(() => yo == turno && pide({ libro, tipo, N: atras + 1, semilla, letras })).then(s => { if (!vivo || yo != turno || !s) return; hoja.textContent = ''; pasos = s.flatMap(f => f.pasos.map((p, i) => ({ ...p, i }))); teclea(yo); }, () => { if (yo == turno && vivo) hoja.textContent = t.falla; });
  }
  // pone un trozo en la hoja: espacios, signos y mayúscula al comenzar la frase
  function pon(p, k) {
    const e = document.createElement('span'); let x = p.fin ? ' ' : p.t; if (tipo == 'pedazo') x = x.replace(/_$/, ' ');
    if (tipo == 'palabra' && !p.fin && p.i && !/^[,.;:?!)…]$/.test(x) && !/^[¿¡(]$/.test(pasos[k - 1].t)) x = ' ' + x;
    if (tipo != 'palabra' && /^[,.;:?!)…]/.test(x)) { const a = fichas[k - 1]; if (a) a.textContent = a.textContent.replace(/ $/, ''); }
    const antes = pasos.slice(k - p.i, k).map(q => q.t).join('').replace(/[^\p{L}\d]/gu, ''); if (!antes) x = x.replace(/\p{L}/u, c => c.toUpperCase());
    if (tipo == 'letra' && x == ' ' && /[¿¡(]$/.test(pasos[k - 1]?.t || '')) x = '';
    e.textContent = x; e.dataset.k = k; if (p.copia) e.className = 'copia'; hoja.append(e); fichas[k] = e;
  }
  // señala el trozo, lo que el modelo miró para escribirlo y las opciones que tenía
  function señala(k) {
    raiz.querySelectorAll('.mira,.ya').forEach(e => e.classList.remove('mira', 'ya')); const p = pasos[k]; if (!p) return; fichas[k]?.classList.add('ya');
    const de = Math.max(0, p.i - atras), vistos = pasos.slice(k - p.i + de, k); for (let j = k - p.i + de; j < k; j++) fichas[j]?.classList.add('mira');
    const h = tipo == 'palabra' ? vistos.map(q => q.t).join(' ').replace(/ ([,.;:?!)…])/g, '$1').replace(/([¿¡(]) /g, '$1') : vistos.map(q => q.t.replace(/_$/, ' ')).join(''), q = document.createElement('b'), donde = !atras ? t.sin : !p.i ? t.ini : null;
    dice.textContent = ''; if (donde) q.textContent = donde; else q.textContent = t.tras(h.replace(/^ | $/g, '␣')); dice.append(q, ' ' + t.puede(p.n));
    barras.forEach((b, i) => { const o = p.op[i]; b.className = o ? o[2] ? 'si sale' : 'si' : ''; if (!o) return; b.children[0].textContent = limpio(o[0]); b.children[1].textContent = (o[1] * 100 >= 1 ? Math.round(o[1] * 100) : (o[1] * 100 >= .1 ? (o[1] * 100).toFixed(1) : '<0.1').replace('.', ingles ? '.' : ',')) + ' %'; b.children[2].style.setProperty('--p', o[1].toFixed(3)); });
  }
  function teclea(yo, k = 0) {
    if (!vivo || yo != turno) return; if (!visto) { sigue = () => teclea(yo, k); return; }
    if (k >= pasos.length) { sigue = null; return; }
    pon(pasos[k], k); señala(k); if (hoja.scrollHeight > hoja.clientHeight) hoja.scrollTop = hoja.scrollHeight;
    reloj = setTimeout(teclea, tipo == 'letra' ? 55 : tipo == 'pedazo' ? 95 : 150, yo, k + 1); sigue = () => teclea(yo, k + 1);
  }
  raiz.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const g = b.parentElement.dataset.g, k = b.dataset.k;
    if (g == 'libro') libro = k; else if (g == 'atras') atras = +k; else if (g == 'tipo') { tipo = k; atras = { palabra: 2, pedazo: 3, letra: 4 }[k]; }
    semilla = 1 + Math.floor(Math.random() * 1e6); marca(); escribe();
  });
  // al terminar de escribir (o antes), señalar un trozo muestra qué opciones había en ese punto
  const ve = e => { const f = e.target.closest?.('[data-k]'); if (!f || !hoja.contains(f)) return; clearTimeout(reloj); señala(+f.dataset.k); if (sigue && fichas.length < pasos.length) reloj = setTimeout(() => sigue && visto && sigue(), 1600); };
  hoja.addEventListener('pointerover', e => e.pointerType == 'mouse' && ve(e)); hoja.addEventListener('click', ve);
  marca(); let empezo = false;
  return { mira(v) { visto = v; if (v && !empezo) { empezo = true; escribe(); } else if (v) { if (sigue) { clearTimeout(reloj); sigue(); } } else clearTimeout(reloj); }, quita() { vivo = false; turno++; clearTimeout(reloj); raiz.remove(); } };
}
(window.PLAYGROUNDS = window.PLAYGROUNDS || {}).texto = {
  titulo: { es: ['Generando texto', 'desde un libro'], en: ['Generating text', 'from a book'] },
  sesion: ['n-gramas', { es: 'N-gramas', en: 'N-grams' }],
  explica: {
    es: ['La computadora lee un libro completo y cuenta qué suele venir después de cada palabra. Con esas cuentas escribe: mira las últimas palabras, ve qué las siguió en el libro y sortea una, con más opciones para las que aparecieron más veces.',
      'No entiende lo que dice, solo cuenta. Si recuerda pocas palabras, el texto pierde el hilo; si recuerda muchas, termina copiando pedazos del libro. Esto es un modelo de <span style="white-space:nowrap">N-gramas</span>, un antepasado de los modelos de lenguaje de hoy.'],
    en: ['The computer reads a whole book and counts what usually comes after each word. It then writes with those counts: it looks at the last words, checks what followed them in the book and draws one at random, giving better odds to the ones that appeared more often.',
      'It does not understand what it says, it only counts. If it remembers few words, the text loses its thread; if it remembers many, it ends up copying pieces of the book. This is an <span style="white-space:nowrap">N-gram</span> model, an ancestor of today’s language models. The books are in Spanish.']
  },
  monta
};
})();
