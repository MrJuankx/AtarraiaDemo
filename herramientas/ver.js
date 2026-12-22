// Fotografía la página para revisarla con los ojos: Sesiones y la página de una sesión, en español e inglés, en computador y celular.
//   node herramientas/ver.js <id de la sesión> [carpeta donde guardar]
// Necesita Playwright (npm install playwright && npx playwright install chromium, fuera de este repositorio).
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  console.error('ERROR: falta Playwright. Sin él, revisa la página en un navegador como dice AGENTS.md.'); process.exit(1);
}
const RAIZ = path.resolve(__dirname, '..'), id = process.argv[2], CARPETA = path.resolve(process.argv[3] || path.join(os.tmpdir(), 'atarraia-ver'));
if (!id) { console.error('Uso: node herramientas/ver.js <id de la sesión> [carpeta]'); process.exit(1); }
const sesion = JSON.parse(fs.readFileSync(path.join(RAIZ, 'contenido/sesiones.json'), 'utf8')).find(s => s.id === id);
if (!sesion) { console.error(`ERROR: no hay ninguna sesión «${id}» en contenido/sesiones.json`); process.exit(1); }

const TIPOS = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2', mp4: 'video/mp4' };
const servidor = http.createServer((q, r) => {
  const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!f.startsWith(RAIZ) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TIPOS[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

servidor.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${servidor.address().port}/`, problemas = [];
  fs.mkdirSync(CARPETA, { recursive: true });
  const nav = await chromium.launch();
  // el día siguiente a la sesión, para ver cómo queda en «Sesiones anteriores»
  const manana = new Date(Date.parse(sesion.fecha) + 864e5).toISOString().slice(0, 10);
  const vistas = [['sesiones', 'sesiones', ''], ['sesiones-despues', 'sesiones', `&hoy=${manana}`], ['sesion', `sesion-${id}`, '']];
  await Promise.all([['pc', 1440, 900, 'es'], ['pc', 1440, 900, 'en'], ['celular', 390, 844, 'es'], ['celular', 390, 844, 'en']].map(async ([equipo, ancho, alto, idioma]) => {
    const cel = equipo === 'celular', c = await nav.newContext({ viewport: { width: ancho, height: alto }, isMobile: cel, hasTouch: cel });
    for (const [nombre, hash, extra] of vistas) {
      const p = await c.newPage(), aqui = `${nombre}-${equipo}-${idioma}`;
      p.on('pageerror', e => problemas.push(`${aqui}: error en la página: ${e.message}`));
      await p.route(/youtube|ytimg|doubleclick/, r => r.abort());
      await p.goto(`${base}?lang=${idioma}${extra}#${hash}`); await p.waitForTimeout(900);
      // los elementos aparecen al bajar: hay que recorrer la página antes de la foto
      await p.evaluate(async () => {
        document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .6) { scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); }
        document.querySelectorAll('.rv').forEach(e => e.classList.add('ve')); scrollTo(0, 0);
      });
      await p.waitForTimeout(2200);
      problemas.push(...(await p.evaluate(() => {
        const r = []; if (document.documentElement.scrollWidth > innerWidth) r.push('algo se sale por el lado de la pantalla');
        document.querySelectorAll('#app img').forEach(i => { if (/^img\//.test(i.getAttribute('src')) && i.complete && !i.naturalWidth) r.push(`no carga la imagen ${i.getAttribute('src')}`); });
        return r;
      })).map(x => `${aqui}: ${x}`));
      await p.screenshot({ path: path.join(CARPETA, `${aqui}.jpg`), type: 'jpeg', quality: 80, fullPage: true });
      await p.close();
    }
    await c.close();
  }));
  await nav.close(); servidor.close();
  console.log(`Fotos en ${CARPETA}:\n  ${fs.readdirSync(CARPETA).filter(f => f.endsWith('.jpg')).join('\n  ')}`);
  console.log(problemas.length ? `\nPROBLEMAS:\n  ${problemas.join('\n  ')}` : '\nSin errores. Falta mirar las fotos.');
  process.exit(problemas.length ? 1 : 0);
});
