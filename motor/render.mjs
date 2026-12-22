// Video de lista · render. Se usa a través de ./lista (que hace fila para que solo corra un render a la vez).
//   node motor/render.mjs videos/<id> --hoja 1.5          hoja de contacto (un cuadro cada 1.5 s) → salida/hoja.jpg
//   node motor/render.mjs videos/<id> --tiempos 0,3,8     cuadros sueltos a tamaño completo → salida/cuadro_*.jpg
//   node motor/render.mjs videos/<id>                     video sin sonido → salida/video_mudo.mp4 (el sonido lo pone motor/mezcla.py)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const MOTOR = path.dirname(fileURLToPath(import.meta.url)), RAIZ = path.join(MOTOR, '..');
const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] ?? true) : null; };
const PROY = path.resolve(args[0]), FPS = 30, W = 1080, H = 1920;
const lee = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const lista = lee(path.join(PROY, 'lista.json')), CFG = fs.existsSync(path.join(RAIZ, 'config.json')) ? lee(path.join(RAIZ, 'config.json')) : {};
const fT = path.join(PROY, 'voz/tiempos.json');
if (!fs.existsSync(fT)) { console.log('Falta la voz de este video. Corre primero:  ./lista boceto <id>  (gratis, tiempos calculados)  o  ./lista voz <id>  (voz real).'); process.exit(1); }
const TI = lee(fT);
if (TI.puntos.length !== lista.puntos.length || TI.puntos.some((p, i) => p.grafico !== lista.puntos[i].grafico)) { console.log('La lista cambió después de armar la voz. Vuelve a correr  ./lista voz <id>  (o boceto).'); process.exit(1); }
if (TI.boceto && !opt('--hoja') && !opt('--tiempos')) { console.log('Este video solo tiene BOCETO (tiempos calculados, sin voz). Para el video final corre  ./lista voz <id>.'); process.exit(1); }
// lo que recibe app.js
const guion = { titulo: lista.titulo, titular_s: lista.titular_s, autor_al_final: !!lista.autor_al_final, etiqueta: lista.etiqueta, usuario: lista.usuario ?? CFG.usuario ?? '@tu_usuario',
  leyes: lista.puntos.map(p => ({ slug: p.grafico, nombre: p.nombre, ...(p.falta ? { falta: p.falta } : {}) })) };

// navegador: variable CHROME, el del sistema, el que bajó instalar.sh (.navegador/) o el de Playwright
function buscar(dir, nombres, prof = 7) {
  if (prof < 0 || !fs.existsSync(dir)) return null;
  let es; try { es = fs.readdirSync(dir, { withFileTypes: true }); } catch { return null; }
  for (const e of es) if (e.isFile() && nombres.includes(e.name)) { try { fs.accessSync(path.join(dir, e.name), fs.constants.X_OK); return path.join(dir, e.name); } catch { } }
  for (const e of es) if (e.isDirectory()) { const r = buscar(path.join(dir, e.name), nombres, prof - 1); if (r) return r; }
  return null;
}
const NOMBRES = ['chrome-headless-shell', 'headless_shell', 'chrome', 'Google Chrome for Testing', 'chromium'];
const NAVEGADOR = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].filter(Boolean).find(f => fs.existsSync(f))
  || buscar(path.join(RAIZ, '.navegador'), NOMBRES) || buscar(path.join(os.homedir(), '.cache/ms-playwright'), NOMBRES) || buscar(path.join(os.homedir(), '.cache/puppeteer'), NOMBRES);
if (!NAVEGADOR) { console.log('No encontré Chrome ni Edge. Repite el instalador (sh instalar.sh  o  instalar.ps1)'); process.exit(1); }
const CASCARON = /headless[-_]shell/.test(path.basename(NAVEGADOR));
const GPU_MAC = process.platform === 'darwin' && !process.env.LISTA_SIN_GPU;

const SAL = path.join(PROY, 'salida'); fs.mkdirSync(SAL, { recursive: true });
// gráficos: primero las piezas comunes y luego todos los archivos de graficos/
const GR = fs.readdirSync(path.join(RAIZ, 'graficos')).filter(f => f.endsWith('.js') && f !== '_piezas.js').sort();
const HTML = fs.readFileSync(path.join(MOTOR, 'index.html'), 'utf8').replace('<!--ESCENA-->', '<script src="base.js"></script><script src="/graficos/_piezas.js"></script>'
  + GR.map(f => `<script src="/graficos/${f}"></script>`).join('') + '<script src="app.js"></script>');
const TIPOS = { '.js': 'text/javascript', '.ttf': 'font/ttf' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' }); return res.end(HTML); }
  const f = u.startsWith('/graficos/') ? path.join(RAIZ, u) : path.join(MOTOR, u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  // cada archivo de gráficos (menos _piezas.js) va envuelto en su propia función: sus nombres no chocan con los de otros archivos
  if (u.startsWith('/graficos/') && u !== '/graficos/_piezas.js') { res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }); return res.end('(() => {\n' + fs.readFileSync(f, 'utf8') + '\n})();'); }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const browser = await puppeteer.launch({ executablePath: NAVEGADOR, headless: CASCARON ? 'shell' : true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars', '--font-render-hinting=none', ...(GPU_MAC ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'])] })
  .catch(e => { console.log(`No pude abrir el navegador (${NAVEGADOR}):\n  ${e.message.split('\n').slice(0, 6).join('\n  ')}\nRepite el comando; si sigue, mira docs/4-PRODUCCION.md, «Si algo falla».`); process.exit(1); });
const page = await browser.newPage(); const errores = [];
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errores.push(m.text()); });
page.on('pageerror', e => errores.push(e.message));
await page.setViewport({ width: W, height: H });
const cerrar = async () => { await browser.close(); srv.close(); };
let INFO;
const abrir = async () => {
  await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await page.waitForFunction(() => window.init, { timeout: 15000 }).catch(() => { });
  if (errores.length) { console.log('ERROR al cargar los gráficos:\n  ' + errores.join('\n  ')); await cerrar(); process.exit(1); }
  INFO = await page.evaluate(d => window.init(d), { guion, tiempos: TI.puntos }).catch(async e => { console.log('ERROR en init():', e.message.split('\n')[0]); await cerrar(); process.exit(1); });
};
await abrir();
const cuadro = async t => {
  const r = await page.evaluate(t => { try { window.render(t); return null; } catch (e) { return e.message + ' @ ' + (e.stack || '').split('\n')[1]; } }, t);
  if (r) { console.log(`ERROR al dibujar t=${t.toFixed(2)}: ${r}`); await cerrar(); process.exit(1); }
  return page.screenshot({ type: 'jpeg', quality: 93, optimizeForSpeed: true });
};
fs.writeFileSync(path.join(SAL, 'sfx.json'), JSON.stringify(INFO, null, 1));
for (const a of INFO.avisos || []) console.log('AVISO: ' + a);
const sinEfecto = [...new Set(INFO.sfx.map(s => s[0]))].filter(n => !fs.existsSync(path.join(RAIZ, 'sfx', n + '.mp3')));
if (sinEfecto.length) console.log('AVISO: no existen estos efectos en sfx/: ' + sinEfecto.join(', '));

if (opt('--tiempos')) { for (const t of String(opt('--tiempos')).split(',').map(Number)) { const f = path.join(SAL, `cuadro_${t.toFixed(2).padStart(6, '0')}.jpg`); fs.writeFileSync(f, await cuadro(t)); console.log(f); } await cerrar(); process.exit(0); }
if (opt('--hoja')) {
  const cada = Number(opt('--hoja')) || 1.5, tmp = path.join(SAL, '_hoja'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp); let n = 0;
  for (let t = .05; t < INFO.dur; t += cada) fs.writeFileSync(path.join(tmp, `c_${String(++n).padStart(3, '0')}.jpg`), await cuadro(t));
  const cols = Math.min(9, n), filas = Math.ceil(n / cols);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(tmp, 'c_%03d.jpg'), '-vf', `scale=300:-2,tile=${cols}x${filas}`, '-frames:v', '1', '-q:v', '3', path.join(SAL, 'hoja.jpg')]);
  console.log(path.join(SAL, 'hoja.jpg'), `(${n} cuadros, uno cada ${cada} s; el video dura ${INFO.dur.toFixed(1)} s${TI.boceto ? '; BOCETO sin voz' : ''})`); await cerrar(); process.exit(0);
}
const N = Math.round(INFO.dur * FPS), salida = path.join(SAL, 'video_mudo.mp4');
const enc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), salida], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let i = 0; i < N; i++) {
  if (i && i % 900 === 0) await abrir();
  const buf = await cuadro(i / FPS);
  if (!enc.stdin.write(buf)) await new Promise(r => enc.stdin.once('drain', r));
}
enc.stdin.end(); await new Promise(r => enc.on('close', r)); await cerrar();
console.log(`${salida}  (${N} cuadros, ${(N / FPS).toFixed(1)} s)`);
