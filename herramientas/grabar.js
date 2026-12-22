// Graba unas diapositivas web (o un playground) para hacer su vista previa: abre la dirección y avanza con la flecha derecha.
//   node herramientas/grabar.js <dirección> <salida.webm> [segundos] [cada cuántos segundos avanza]
// Después: python3 herramientas/actualizar.py vista <clave> <salida.webm>. Necesita Playwright.
const fs = require('fs'), os = require('os'), path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch { console.error('ERROR: falta Playwright. Usa una captura de pantalla en lugar del video.'); process.exit(1); }
const [, , url, salida, segundos = 14, paso = 2] = process.argv;
if (!salida) { console.error('Uso: node herramientas/grabar.js <dirección> <salida.webm> [segundos] [paso]'); process.exit(1); }
(async () => {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'grabar-')), nav = await chromium.launch();
  const c = await nav.newContext({ viewport: { width: 1600, height: 900 }, colorScheme: 'dark', recordVideo: { dir: t, size: { width: 1600, height: 900 } } });
  const p = await c.newPage(); await p.goto(url, { waitUntil: 'load' });
  for (let s = 0; s < segundos; s += +paso) { await p.waitForTimeout(paso * 1000); await p.keyboard.press('ArrowRight'); }
  const video = p.video(); await c.close(); await video.saveAs(salida); await nav.close(); fs.rmSync(t, { recursive: true, force: true });
  console.log(`Listo: ${salida}. Mírala antes de usarla: si el comienzo está en blanco, recórtala con ffmpeg (-ss 2).`);
})();
