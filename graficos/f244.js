// Gráficos de «6 mitos antiguos que te enseñan a vivir» (serie filosofía, bloque D, 12 dic 2026).

const f244_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f244_ola = (x0, x1, y, amp, fase, al, lw = 4) => { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 44; i++) { const x = lerp(x0, x1, i / 44), yy = y + Math.sin(x * .045 + fase) * amp; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } f244_tr(al, lw); ctx.restore(); };
const f244_nota = (x, y, s, al) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.25); ctx.beginPath(); ctx.ellipse(0, 0, 10, 7, -.4, 0, TAU_); ctx.fillStyle = fg(al); ctx.fill(); linea(9, -2, 9, -34, al, 3.5); linea(9, -34, 22, -24, al, 3.5); ctx.restore(); };
const f244_llama = (x, y, s, u, al) => { if (al <= .01 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + .08 * Math.sin(u * 13))); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-22, -8, -20, -34, -4 + 3 * Math.sin(u * 9), -58); ctx.bezierCurveTo(4, -40, 22, -30, 0, 0); ctx.closePath(); ctx.fillStyle = fg(.85 * al); ctx.fill(); f244_tr(al, 3); ctx.restore(); };

// 1 · Ulises y las sirenas: el barco se mece; Ulises amarrado al mástil se jala hacia las sirenas, que le mandan notas. En m las cuerdas brillan y aprietan, y el barco se aleja de las rocas.
G.f244_ulises = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), ata = ap(u, m, .35), va = eio(P_(u, m, d + .2)), roll = Math.sin(u * 1.7) * .05;
  // el mar
  for (let k = 0; k < 3; k++) f244_ola(-250, 250, 158 + k * 34, 6, u * 2.2 + k * 1.3, a * (.75 - k * .22), 4);
  // las rocas con las sirenas (se quedan atrás cuando el barco se va)
  const rx = 175 + va * 70, ra = a * (1 - va * .55);
  ctx.save(); ctx.beginPath(); ctx.moveTo(rx - 85, 160); ctx.lineTo(rx - 60, 95); ctx.lineTo(rx - 20, 70); ctx.lineTo(rx + 20, 82); ctx.lineTo(rx + 55, 60); ctx.lineTo(rx + 85, 160); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * ra); ctx.fill(); f244_tr(ra, 4); ctx.restore();
  for (let i = 0; i < 2; i++) { const sx = rx - 25 + i * 62, sy = i ? 60 : 72, br = .5 + .35 * Math.sin(u * 4 + i * 2);
    monito(sx, sy, { s: .95, a: ra, brazos: br });
    ctx.save(); ctx.beginPath(); ctx.moveTo(sx - 12, sy - 82 * .95); ctx.quadraticCurveTo(sx - 26, sy - 50, sx - 18 + 4 * Math.sin(u * 3 + i), sy - 34); f244_tr(ra * .8, 3); ctx.beginPath(); ctx.moveTo(sx + 12, sy - 82 * .95); ctx.quadraticCurveTo(sx + 26, sy - 50, sx + 18 + 4 * Math.sin(u * 3 + i), sy - 34); f244_tr(ra * .8, 3); ctx.restore(); }
  // el barco
  const bx = -70 - va * 70, by = 150;
  // las notas que viajan de las sirenas al mástil
  for (let k = 0; k < 5; k++) { const q = cic_(u, .45, k / 5), x = lerp(rx - 20, bx + 20, q), y = lerp(10, -90, q) + Math.sin(q * 9 + k) * 18; f244_nota(x, y, 1.1, a * Math.sin(q * Math.PI) * (1 - va * .7) * ap(u, .3)); }
  ctx.save(); ctx.translate(bx, by); ctx.rotate(roll);
  ctx.beginPath(); ctx.moveTo(-165, -16); ctx.lineTo(165, -16); ctx.quadraticCurveTo(140, 42, 90, 46); ctx.lineTo(-100, 46); ctx.quadraticCurveTo(-150, 40, -165, -16); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f244_tr(a, 5);
  for (let i = 0; i < 4; i++) disco(-90 + i * 55, 14, 6, a * .7);
  // remos que bogan
  for (let i = 0; i < 3; i++) { const ox = -110 + i * 70, g = .5 + .35 * Math.sin(u * 4 + i * .6); linea(ox, 10, ox - Math.cos(g) * 70, 10 + Math.sin(g) * 70, a * .7, 3.5); }
  // mástil y verga
  linea(0, -16, 0, -300, a, 6); linea(-80, -270, 80, -270, a, 5);
  ctx.beginPath(); ctx.moveTo(-74, -264); ctx.quadraticCurveTo(-60 + 6 * Math.sin(u * 2), -190, -70, -150); ctx.lineTo(70, -150); ctx.quadraticCurveTo(60 + 6 * Math.sin(u * 2), -190, 74, -264); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); f244_tr(a * .8, 3.5);
  // Ulises se jala hacia las sirenas
  const jala = (1 - ata * .7) * (.12 + .08 * Math.sin(u * 7));
  monito(10, -16, { s: 1.25, a, inc: jala, brazos: -.7 });
  // las cuerdas
  for (let k = 0; k < 3; k++) { const y = -40 - k * 26, w = 30 - ata * 6; ctx.save(); ctx.beginPath(); ctx.ellipse(4, y, w, 8, -.1, 0, TAU_); f244_tr(a * (.75 + .25 * ata), 3 + ata * 2.5); ctx.restore(); }
  if (ata > 0) { disco(-26, -66, 7 * rebote(u, m), ata); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(4, -66, 40 + q * 60, ata * .5 * (1 - q), 3); } }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 2 · La espada de Damocles: sentado en el trono con corona, sobre su cabeza una espada que cuelga de un pelo y se mece. En m el pelo se deshilacha, la espada da un tirón y él tiembla.
G.f244_damocles = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), jal = P_(u, m, m + .25), cae = back(jal) * 18, miedo = ap(u, m, .2), sh = miedo * Math.sin(u * 40) * 3;
  // el trono
  ctx.beginPath(); ctx.moveTo(-95, 200); ctx.lineTo(-95, -40); ctx.quadraticCurveTo(-95, -80, -60, -86); ctx.lineTo(60, -86); ctx.quadraticCurveTo(95, -80, 95, -40); ctx.lineTo(95, 200); f244_tr(a, 5);
  rr(-120, 110, 240, 24, 6); ctx.fillStyle = bg(1); ctx.fill(); f244_tr(a, 5); linea(-105, 134, -105, 210, a, 5); linea(105, 134, 105, 210, a, 5);
  for (const s of [-1, 1]) { disco(s * 95, -92, 9, a); }
  // él, sentado (con un temblor en m)
  ctx.save(); ctx.translate(sh, 0);
  const hy = 18; disco(0, hy, 20, 1, bg(1)); aro(0, hy, 20, a, 5); linea(0, hy + 20, 0, 108, a, 5); linea(0, 108, 52, 110, a, 5); linea(52, 110, 54, 200, a, 5); linea(-4, 108, 40, 112, a, 4); linea(40, 112, 42, 200, a, 4);
  linea(0, 60, 44, 72 - miedo * 50, a, 5); linea(0, 60, -40, 90 - miedo * 40, a, 5);
  // copa en la mano
  ctx.save(); ctx.translate(48, 68 - miedo * 50); ctx.beginPath(); ctx.moveTo(-14, -30); ctx.quadraticCurveTo(-12, -6, 0, -4); ctx.quadraticCurveTo(12, -6, 14, -30); ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); f244_tr(a, 3); linea(0, -4, 0, 10, a, 3); ctx.restore();
  // la corona
  const cy = hy - 26; ctx.beginPath(); ctx.moveTo(-18, cy + 6); ctx.lineTo(-20, cy - 14); ctx.lineTo(-9, cy - 4); ctx.lineTo(0, cy - 18); ctx.lineTo(9, cy - 4); ctx.lineTo(20, cy - 14); ctx.lineTo(18, cy + 6); ctx.closePath(); ctx.fillStyle = fg(.8 * a); ctx.fill(); f244_tr(a, 2.5);
  // gotas de sudor y «!»
  if (miedo > 0) { for (let k = 0; k < 2; k++) { const q = cic_(u, 1.4, k / 2), s = k ? 1 : -1; disco(s * (30 + q * 14), hy - 8 + q * 40, 4.5 * (1 - q * .5), miedo * (1 - q)); } T('!', 70, -40, { z: 56, w: 800, a: miedo }); }
  ctx.restore();
  // la espada que cuelga de un pelo
  const PY = -215, th = Math.sin(u * 2.1) * (.1 + miedo * .06), L = 30 + cae;
  ctx.save(); ctx.translate(0, PY); linea(-30, 0, 30, 0, a * .5, 3); ctx.rotate(th);
  // el pelo: fino, y en m se deshilacha
  linea(0, 0, 0, L, a * (.55 + .25 * Math.sin(u * 9)), 1.6); if (miedo > 0) { linea(0, L * .4, 6, L * .55, miedo * .7, 1.2); linea(0, L * .45, -5, L * .62, miedo * .7, 1.2); }
  ctx.translate(0, L);
  disco(0, 6, 7, a); linea(0, 12, 0, 40, a, 6); linea(-30, 40, 30, 40, a, 6);
  ctx.beginPath(); ctx.moveTo(-11, 44); ctx.lineTo(11, 44); ctx.lineTo(9, 96); ctx.lineTo(0, 116); ctx.lineTo(-9, 96); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); f244_tr(a, 4); linea(0, 52, 0, 90, a * .5, 2);
  // destello en la punta
  const q = cic_(u, .7); linea(-10 * Math.sin(q * Math.PI), 116, 10 * Math.sin(q * Math.PI), 116, a * .8, 2.5);
  ctx.restore();
  } finally { ctx.restore(); }
};

// 3 · El hilo de Ariadna: un laberinto redondo; Teseo (un punto) entra soltando el hilo hasta el Minotauro. Hacia el final de la primera frase vuelve siguiendo el hilo; en m sale y el hilo brilla.
const f244_R = [72, 128, 184, 240], f244_G = [7.1, 4.71, 1.9, 0];
const f244_camino = (() => { const pts = [[275, 0]], add = (r, g) => pts.push([Math.cos(g) * r, Math.sin(g) * r]);
  const arco = (r, g0, g1) => { const n = Math.ceil(Math.abs(g1 - g0) / .07); for (let i = 0; i <= n; i++) add(r, lerp(g0, g1, i / n)); };
  arco(212, 0, 1.9); arco(156, 1.9, 4.71); arco(100, 4.71, 7.1); add(40, 7.1); add(0, 7.1); return pts; })();
const f244_punta = (pts, p) => { let tot = 0; const L = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let r = tot * clamp(p); for (let i = 1; i < pts.length; i++) { if (r <= L[i - 1]) { const k = r / L[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } r -= L[i - 1]; } return pts[pts.length - 1]; };
G.f244_ariadna = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), ent = eio(P_(u, .3, m * .62)), sale = eio(P_(u, m * .7, m + .3)), brillo = ap(u, m, .3);
  // muros: anillos con su hueco y tres tabiques
  for (let i = 0; i < 4; i++) { const g = f244_G[i] % TAU_, h = .3 - i * .03; aro(0, 0, f244_R[i], a * .9, 5, g + h, g + TAU_ - h); }
  linea(Math.cos(3.6) * 184, Math.sin(3.6) * 184, Math.cos(3.6) * 240, Math.sin(3.6) * 240, a * .9, 5);
  linea(Math.cos(.8) * 128, Math.sin(.8) * 128, Math.cos(.8) * 184, Math.sin(.8) * 184, a * .9, 5);
  linea(Math.cos(2.9) * 72, Math.sin(2.9) * 72, Math.cos(2.9) * 128, Math.sin(2.9) * 128, a * .9, 5);
  // el Minotauro en el centro (cabeza con cuernos)
  const mb = 1 + .06 * Math.sin(u * 5); ctx.save(); ctx.scale(mb, mb); aro(0, 6, 22, a, 4); ctx.beginPath(); ctx.moveTo(-18, -6); ctx.quadraticCurveTo(-40, -12, -38, -36); f244_tr(a, 4); ctx.beginPath(); ctx.moveTo(18, -6); ctx.quadraticCurveTo(40, -12, 38, -36); f244_tr(a, 4); disco(-8, 2, 3.5, a); disco(8, 2, 3.5, a); ctx.restore();
  // el hilo
  const pts = f244_camino; trazo(pts, ent, a * (.75 + .25 * brillo), 3 + brillo * 2.5);
  if (brillo > 0) trazo(pts, ent, brillo * .25, 12);
  // Teseo: entra hasta el centro y regresa por el hilo
  const p = ent * (1 - sale); const [tx, ty] = sale >= 1 ? [275 + (u - m - .3) * 30, 0] : f244_punta(pts, Math.min(p, .985));
  disco(tx, ty, 11, a); aro(tx, ty, 18 + 3 * Math.sin(u * 8), a * .6, 3);
  // la salida
  if (brillo > 0) { flecha(255, 34, 300, 34, eo(brillo), brillo, 4); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(275, 0, 20 + q * 50, brillo * .5 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 4 · Orfeo: sube por la cuesta hacia la luz con su lira; Eurídice lo sigue, tenue. Casi al final de la primera frase él voltea y ella se deshace hacia abajo. En m la salida brilla a un paso.
G.f244_orfeo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), tv = m * .74, voltea = u > tv, pierde = eio(P_(u, tv + .1, m + .2)), luz = 1 + .25 * ap(u, m, .3) * (1 + Math.sin(u * 6));
  const X0 = -250, Y0 = 210, X1 = 170, Y1 = -110, pt = s => [lerp(X0, X1, s), lerp(Y0, Y1, s)];
  // la cuesta (escalones)
  for (let i = 0; i < 9; i++) { const [x0, y0] = pt(i / 9), [x1, y1] = pt((i + 1) / 9); linea(x0, y0, x1, y0, a * .8, 4); linea(x1, y0, x1, y1, a * .8, 4); }
  // lo oscuro de abajo (el inframundo)
  for (let k = 0; k < 4; k++) { const y = 150 + k * 32; f244_ola(-260, -40 + k * 40, y, 5, u * 1.5 + k, a * .25, 3); }
  // la luz de la salida
  const LX = 220, LY = -175; disco(LX, LY, 30 * luz, a * .85); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .4, r2 = (52 + 8 * Math.sin(u * 5 + i)) * luz; linea(LX + Math.cos(g) * 40 * luz, LY + Math.sin(g) * 40 * luz, LX + Math.cos(g) * r2, LY + Math.sin(g) * r2, a, 3.5); }
  // Orfeo avanza
  const so = lerp(.12, .78, eio(P_(u, .2, tv))), [ox, oy] = pt(so), bob = Math.abs(Math.sin(u * 7)) * 5 * (voltea ? 0 : 1);
  ctx.save(); ctx.translate(ox, oy - bob); if (voltea) ctx.scale(-1, 1);
  monito(0, 0, { s: 1.2, a, brazos: .2 });
  // la lira en la mano
  ctx.save(); ctx.translate(26, -66); ctx.beginPath(); ctx.moveTo(-12, -22); ctx.quadraticCurveTo(-16, 10, 0, 12); ctx.quadraticCurveTo(16, 10, 12, -22); f244_tr(a, 3.5); linea(-14, -22, 14, -22, a, 3); for (let i = -1; i <= 1; i++) linea(i * 5, -21, i * 5, 10, a * .7, 1.8); ctx.restore();
  ctx.restore();
  if (!voltea) for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); f244_nota(ox + 40 + q * 50, oy - 110 - q * 60, .9, a * Math.sin(q * Math.PI) * .8); }
  // Eurídice detrás, tenue; al voltear él, se deshace hacia abajo
  const se = Math.max(.04, so - .2), [ex, ey] = pt(se), ea = a * .55 * (1 - pierde);
  ctx.save(); ctx.translate(ex, ey + pierde * 120); ctx.globalAlpha = 1;
  monito(0, 0, { s: 1.15, a: ea, brazos: lerp(.1, .9, pierde) });
  ctx.beginPath(); ctx.moveTo(-10, -86); ctx.quadraticCurveTo(-30, -60, -22, -30); f244_tr(ea * .8, 3); ctx.beginPath(); ctx.moveTo(10, -86); ctx.quadraticCurveTo(30, -60, 22, -30); f244_tr(ea * .8, 3);
  ctx.restore();
  if (pierde > 0) for (let k = 0; k < 10; k++) { const q = clamp(pierde * 1.3 - k * .03), g = hash(k, 3) * TAU_; disco(ex + Math.cos(g) * q * 70, ey - 50 + q * 160 + Math.sin(g) * 20, 4 * (1 - q), (1 - q) * .8); }
  // en m: la duda
  const du = ap(u, m, .3); if (du > 0) { T('?', ox - 10, oy - 170 + Math.sin(u * 3) * 5, { z: 58, w: 800, a: du }); }
  } finally { ctx.restore(); }
};

// 5 · Prometeo: baja de la montaña con el fuego y lo deja en la fogata de los humanos. Luego una cadena lo jala de regreso a la roca y un águila da vueltas. En m la fogata de los humanos brilla fuerte.
G.f244_prometeo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), suelo = 200, baja = eio(P_(u, .25, m * .45)), deja = ap(u, m * .45, .3), jala = eio(P_(u, m * .55, m * .9)), cad = ap(u, m * .55, .25), luz = ap(u, m, .35);
  // la montaña-roca
  ctx.beginPath(); ctx.moveTo(-260, suelo); ctx.lineTo(-250, 10); ctx.lineTo(-200, -40); ctx.lineTo(-150, -30); ctx.lineTo(-110, 20); ctx.lineTo(-60, suelo); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.07 * a); ctx.fill(); f244_tr(a, 5);
  linea(-260, suelo, 260, suelo, a * .55, 3);
  // los humanos y su fogata
  const FX = 150; for (let i = 0; i < 3; i++) { const x = [205, 258, 232][i], s = [1.05, 1.05, .72][i]; monito(x, suelo, { s, a: a * ap(u, .1 + i * .08), brazos: deja * (.3 + .25 * Math.sin(u * 5 + i)) }); }
  linea(FX - 30, suelo - 4, FX + 30, suelo - 14, a, 5); linea(FX - 30, suelo - 14, FX + 30, suelo - 4, a, 5);
  const fs = deja * (1.1 + luz * .7); f244_llama(FX, suelo - 14, fs, u, a);
  if (luz > 0) for (let i = 0; i < 9; i++) { const g = -Math.PI + i / 8 * Math.PI, r1 = 80, r2 = 98 + 8 * Math.sin(u * 6 + i); linea(FX + Math.cos(g) * r1, suelo - 40 + Math.sin(g) * r1, FX + Math.cos(g) * r2, suelo - 40 + Math.sin(g) * r2, luz * .9, 3.5); }
  // Prometeo: baja con la antorcha y después lo jalan de regreso a la roca
  const px = lerp(lerp(-180, 90 - 40, baja), -170, jala), py = lerp(lerp(-38, suelo, eo(baja)), -38, jala) + (baja < 1 ? -Math.abs(Math.sin(u * 9)) * 6 : 0);
  const pxx = Math.min(px, FX - 55);
  monito(pxx, py, { s: 1.2, a, inc: jala > 0 && jala < 1 ? -.25 : 0, brazos: cad > 0 ? -.2 + .15 * Math.sin(u * 8) : .7 });
  if (deja < 1) { linea(pxx + 20, py - 66, pxx + 34, py - 100, a, 4); f244_llama(pxx + 34, py - 100, .7 * (1 - deja), u, a); }
  // la cadena de la roca a él
  if (cad > 0) { const ax0 = -235, ay0 = -10, ex = pxx - 18, ey = py - 50; for (let k = 0; k < 9; k++) { const q = k / 8, x = lerp(ax0, ex, q), y = lerp(ay0, ey, q) + Math.sin(q * Math.PI) * 14 * (1 - jala); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(ey - ay0, ex - ax0) + (k % 2) * 0); ctx.beginPath(); ctx.ellipse(0, 0, 9, k % 2 ? 3 : 6, 0, 0, TAU_); f244_tr(cad, 3); ctx.restore(); } disco(ax0, ay0, 7, cad); }
  // el águila que da vueltas
  const ag = ap(u, m * .7, .4); if (ag > 0) { const g = u * 1.8, x = -170 + Math.cos(g) * 95, y = -150 + Math.sin(g) * 35, ala = Math.sin(u * 10) * 12; ctx.beginPath(); ctx.moveTo(x - 34, y - ala); ctx.quadraticCurveTo(x - 14, y - 14 - ala * .4, x, y); ctx.quadraticCurveTo(x + 14, y - 14 - ala * .4, x + 34, y - ala); f244_tr(ag, 4.5); }
  } finally { ctx.restore(); }
};

// 6 · Edipo: el ojo del oráculo señala una marca en el círculo. Él huye en sentido contrario, cada vez más rápido… y el círculo lo lleva justo a la marca, en m.
G.f244_edipo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), R = 190, CY = 10, GM = -.35, llega = ap(u, m - .05, .25);
  aro(0, CY, R, a * .55, 3, 0, TAU_, [10, 12]);
  // el ojo al centro
  const ab = 26 * (1 - .9 * Math.max(0, Math.sin(u * 1.2 - 1)) ** 40) * eo(ap(u, .1, .3));
  ctx.beginPath(); ctx.moveTo(-60, CY); ctx.quadraticCurveTo(0, CY - ab * 2.1, 60, CY); ctx.quadraticCurveTo(0, CY + ab * 2.1, -60, CY); ctx.closePath(); f244_tr(a, 4.5);
  const pupx = Math.cos(GM) * 14, pupy = Math.sin(GM) * 10; if (ab > 4) { disco(pupx, CY + pupy, Math.min(20, ab * .8), a); disco(pupx + 6, CY + pupy - 6, 4.5, 1, bg(1)); }
  // la marca (lo que le predijeron)
  const MX = Math.cos(GM) * R, MY = CY + Math.sin(GM) * R, mk = ap(u, .2, .3);
  linea(Math.cos(GM) * 72, CY + Math.sin(GM) * 72, Math.cos(GM) * (R - 36), CY + Math.sin(GM) * (R - 36), mk * .6 * (1 - llega * .5), 3, [6, 8]);
  ctx.save(); ctx.translate(MX, MY); ctx.rotate(u * .8); ctx.beginPath(); for (let j = 0; j < 10; j++) { const g = j / 10 * TAU_, r = j % 2 ? 11 : 26; ctx.lineTo(Math.cos(g) * r, Math.sin(g) * r); } ctx.closePath(); ctx.fillStyle = fg(.85 * mk); ctx.fill(); ctx.restore();
  // Edipo huye en sentido contrario y da toda la vuelta
  const run = ei(P_(u, .35, m)) * .25 + eio(P_(u, .35, m)) * .75, g = GM - .55 - run * (TAU_ - .62);
  trazo(Array.from({ length: 40 }, (_, i) => { const gg = GM - .55 - (i / 39) * run * (TAU_ - .62); return [Math.cos(gg) * R, CY + Math.sin(gg) * R]; }), 1, a * .45, 3);
  const ex = Math.cos(g) * R, ey = CY + Math.sin(g) * R;
  ctx.save(); ctx.translate(ex, ey); if (Math.sin(g) < 0) ctx.scale(-1, 1); monito(0, -Math.abs(Math.sin(u * 11)) * 6 * (1 - llega), { s: 1.05, a, inc: .25 * (1 - llega), brazos: .5 + .3 * Math.sin(u * 12) * (1 - llega) }); ctx.restore();
  // el encuentro en m
  if (llega > 0) { for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(MX, MY, 30 + q * 80, llega * .55 * (1 - q), 3.5); } disco(MX, MY, 16 * rebote(u, m), llega); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f244_ulises: [['viento', .08, .3], ['campanilla', .3, .3], ['cuerda', 'm', .35]],
  f244_damocles: [['tictac', .2, .25], ['cuerda', 'm', .35]],
  f244_ariadna: [['cremallera', .1, .3], ['vuelta', .6, .3], ['acierto', 'm', .3]],
  f244_orfeo: [['pasos', .1, .3], ['ojo', .55, .3], ['descenso', .6, .3]],
  f244_prometeo: [['horno', .15, .3], ['cierre_metal', .45, .3], ['chispa', 'm', .3]],
  f244_edipo: [['ojo', .05, .3], ['pasos', .3, .3], ['golpe_grave', 'm', .35]],
});
