// Piezas comunes de los gráficos. Este archivo se carga primero; lo que definas aquí lo pueden usar todos los archivos de graficos/.
// G[slug](u, d, m, t) dibuja el gráfico de un punto de la lista:
//   u = segundos desde que la voz empieza ese punto · d = lo que dura el punto · m = segundo (local) en que empieza la segunda frase (o d si solo hay una) · t = tiempo global del video
// Se dibuja en coordenadas locales: centro (0,0), todo cabe en ±280. Las piezas base (linea, disco, aro, rr, T, trazo, ap, sal…) vienen de motor.js y base.js.
const G = {};
// SON[slug] = efectos de sonido propios de ese gráfico: [nombre del efecto, cuándo, volumen]. «cuándo» es una fracción de la duración del punto (0 a 1) o 'm' (al empezar la segunda frase).
const SON = {};
const P_ = (u, a, b) => pr(u, a, b);
// monito de palo con los pies en (x, y)
function monito(x, y, o = {}) {
  const { s = 1, a = 1, inc = 0, lw = 5, brazos = 0 } = o; if (a <= 0.003) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(inc); ctx.scale(s, s);
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw); linea(0, -24, -13, 0, a, lw); linea(0, -24, 13, 0, a, lw);
  linea(0, -48, -18, -32 - brazos * 30, a, lw); linea(0, -48, 18, -32 - brazos * 30, a, lw); ctx.restore();
}
function tache(x, y, r, p, a = 1, lw = 8) { if (p <= 0) return; linea(x - r, y - r, x - r + 2 * r * clamp(p * 2), y - r + 2 * r * clamp(p * 2), a, lw); if (p > .5) linea(x + r, y - r, x + r - 2 * r * clamp(p * 2 - 1), y - r + 2 * r * clamp(p * 2 - 1), a, lw); }
function palomita(x, y, r, p, a = 1, lw = 8) { trazo([[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .7]], p, a, lw); }
function flecha(x0, y0, x1, y1, p, a = 1, lw = 5) { if (p <= 0) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p), an = Math.atan2(y1 - y0, x1 - x0); linea(x0, y0, x, y, a, lw); linea(x, y, x - Math.cos(an - .5) * 22, y - Math.sin(an - .5) * 22, a, lw); linea(x, y, x - Math.cos(an + .5) * 22, y - Math.sin(an + .5) * 22, a, lw); }
function reloj(x, y, r, giro, a = 1, lw = 4) { aro(x, y, r, a, lw); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.2832; linea(x + Math.cos(an) * r * .84, y + Math.sin(an) * r * .84, x + Math.cos(an) * r * .94, y + Math.sin(an) * r * .94, a * .7, 2); } linea(x, y, x + Math.sin(giro) * r * .72, y - Math.cos(giro) * r * .72, a, lw); linea(x, y, x + Math.sin(giro / 12) * r * .46, y - Math.cos(giro / 12) * r * .46, a, lw + 1); disco(x, y, 6, a); }
const TAU_ = 6.2832;
// globo terráqueo que gira
function globo(x, y, r, giro, a = 1, lw = 4) {
  if (a <= .003 || r <= 0) return; aro(x, y, r, a, lw); ctx.save(); ctx.strokeStyle = fg(a * .55); ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, r * Math.abs(Math.cos(giro + i * 1.047))), r, 0, 0, TAU_); ctx.stroke(); } ctx.restore();
  linea(x - r, y, x + r, y, a * .55, 2.5); for (const s of [-1, 1]) linea(x - r * .866, y + s * r * .5, x + r * .866, y + s * r * .5, a * .45, 2);
}
// pez de línea
function pez(x, y, an, s, a = 1) {   // cabeza hacia +x antes de girar
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, 52, 26, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); trazo([[-50, 0], [-90, -28], [-90, 28]], 1, a, 5, true); disco(26, -7, 5, a); linea(2, -8, -12, 4, a * .6, 3); ctx.restore();
}
// letrero chico en letra de máquina
const mono_ = (s, x, y, a, z = 24) => T(s, x, y, { f: 'mono', z, w: 700, ls: 3, a });
// ciclo 0→1 que se repite (v vueltas por segundo, f desfase)
const cic_ = (u, v, f = 0) => ((u * v + f) % 1 + 1) % 1;
// engrane
function engrane(x, y, r, rot, a = 1) { if (a <= .003) return; aro(x, y, r, a, 5); aro(x, y, r * .36, a, 4); for (let i = 0; i < 9; i++) { const an = rot + i / 9 * 6.2832; linea(x + Math.cos(an) * r, y + Math.sin(an) * r, x + Math.cos(an) * (r + 14), y + Math.sin(an) * (r + 14), a, 7); } }
// foco (idea)
function foco(x, y, s, a = 1, brillo = 1) {
  if (a <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); disco(0, 0, 26, 1, bg(1)); aro(0, 0, 26, a, 4); rr(-11, 24, 22, 16, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(-6, 4, 0, -6, a * .8, 3); linea(0, -6, 6, 4, a * .8, 3);
  for (let i = 0; i < 7; i++) { const an = -3.6 + i * .68; linea(Math.cos(an) * 36, Math.sin(an) * 36, Math.cos(an) * (48 + 6 * brillo), Math.sin(an) * (48 + 6 * brillo), a * .75 * brillo, 3); } ctx.restore();
}
