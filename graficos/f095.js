// Gráficos de «6 enseñanzas de Confucio que NO conoces» (serie filosofía, f095, 12 dic 2026). Analectas 7.22, 2.4, 2.15, 5.10, 9.28 y 15.24.

// monito caminando (pies en y), fase ph, inclinación
function f095_anda(x, y, s, a, ph, amp = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(ph) * .45 * amp; disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5);
  linea(0, -24, Math.sin(p) * 24, -24 + Math.cos(p) * 24, a, 5); linea(0, -24, -Math.sin(p) * 24, -24 + Math.cos(p) * 24, a, 5);
  linea(0, -48, -Math.sin(p) * 18, -48 + Math.cos(p) * 20, a, 5); linea(0, -48, Math.sin(p) * 18, -48 + Math.cos(p) * 20, a, 5);
  ctx.restore();
}
// 1 · Tres que caminan: tres monitos caminan juntos; sobre uno sale + y sobre otro −; en m dos flechas llegan al de en medio (tú), que se ilumina.
G.f095_tres = (u, d, m) => {
  ctx.save(); ctx.scale(1.55, 1.55); ctx.translate(0, -45); try {
  const a = ap(u, .1), piso = 175, mas = ap(u, m * .45, .3), menos = ap(u, m * .7, .3), llega = eio(P_(u, m, m + .6)), off = (u * 120) % 50;
  linea(-170, piso, 170, piso, a * .45, 3);
  for (let i = 0; i < 8; i++) { const x = 170 - ((i * 50 + off) % 360); linea(x, piso + 14, x + 22, piso + 14, a * .35, 3); }
  const xs = [-110, 0, 110];
  xs.forEach((x, i) => f095_anda(x, piso, 1.35, a, u * 7 + i * 1.3));
  // el de en medio (tú): aro tenue que se enciende en m
  for (let k = 0; k < 2; k++) { const q = cic_(u, .55, k / 2); aro(0, piso - 70, 55 + q * 50, a * (.1 + .4 * llega) * (1 - q), 3); }
  // + y −
  const yS = piso - 165 + Math.sin(u * 3) * 5; if (mas > 0) { const z = 26 * rebote(u, m * .45, .35); linea(-110 - z, yS, -110 + z, yS, a * mas, 7); linea(-110, yS - z, -110, yS + z, a * mas, 7); }
  if (menos > 0) { const z = 26 * rebote(u, m * .7, .35); linea(110 - z, yS, 110 + z, yS, a * menos, 7); }
  // flechas hacia ti
  if (llega > 0) { flecha(-80, yS + 6, -28, piso - 140, llega, a, 4.5); flecha(80, yS + 6, 28, piso - 140, llega, a, 4.5);
    mono_('IMITA', -110, yS - 52, a * llega, 22); mono_('CORRIGE', 110, yS - 52, a * llega, 22); }
  } finally { ctx.restore(); }
};

// 2 · Las edades: una escalera con 15, 40 y 70; el monito sube; en m llega arriba, a una meseta con una raya punteada, y camina libre sin cruzarla.
G.f095_edades = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, 5); try {
  const a = ap(u, .1), base = 190, N = 3, w = 115, h = 95, x0 = -230;
  const esc = [[x0, base]]; for (let i = 0; i < N; i++) { const x = x0 + i * w + 50, y = base - (i + 1) * h; esc.push([x, base - i * h], [x, y], [x + w - 50, y]); }
  esc.push([215, base - N * h]); trazo(esc, ap(u, .1, .5), a, 5);
  const eti = ['15', '40', '70']; for (let i = 0; i < N; i++) { const k = ap(u, [.2, m * .55, m][i], .3); mono_(eti[i], x0 + i * w + 50 + (w - 50) / 2, base - (i + 1) * h + 40, a * k, 28); }
  // el monito sube de escalón en escalón
  const paso = s => { const i = Math.min(N - 1, Math.floor(s)), f = s - Math.floor(s); return [x0 + i * w + 50 + (w - 50) * .45, base - (i + 1) * h]; };
  const t1 = .25, t2 = m * .65, t3 = m + .25, arriba = eio(P_(u, t3, t3 + .4));
  let px, py; if (u < t2) { const k = eio(P_(u, t1, t1 + .35)); px = lerp(x0 + 20, x0 + 50 + (w - 50) * .45, k); py = lerp(base, base - h, k); }
  else if (u < t3) { const k = eio(P_(u, t2, t2 + .35)); px = lerp(x0 + 50 + (w - 50) * .45, x0 + w + 50 + (w - 50) * .45, k); py = lerp(base - h, base - 2 * h, k); }
  else { const xA = x0 + w + 50 + (w - 50) * .45, xT = x0 + 2 * w + 50 + (w - 50) * .45; px = lerp(xA, xT, arriba) + arriba * Math.sin((u - t3) * 1.8) * 40; py = lerp(base - 2 * h, base - 3 * h, arriba); }
  f095_anda(px, py, 1.05, a, u * 6, u > t3 + .4 ? 1 : .6);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(px, py - 55, 34 + q * 34, a * .28 * (1 - q), 3); }
  for (let i = 0; i < 4; i++) { const q = cic_(u, .5, i / 4); disco(px - 30 + i * 20, py - 105 - q * 40, 3, a * .5 * Math.sin(q * Math.PI)); }
  // la raya: el borde de la meseta, punteado; él se mueve libre sin pasarla
  const ry = ap(u, m + .3, .3); if (ry > 0) { linea(210, base - N * h - 100, 210, base - N * h, a * ry, 3, [8, 8]); linea(x0 + 2 * w + 40, base - N * h - 100, x0 + 2 * w + 40, base - N * h, a * ry * .5, 3, [8, 8]);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(px, py - 60, 40 + q * 40, ry * .3 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// cabeza de perfil (mira a la derecha), centro x, y
function f095_cabeza(x, y, a) {
  ctx.beginPath(); ctx.moveTo(x - 20, y + 130); ctx.lineTo(x - 20, y + 80); ctx.bezierCurveTo(x - 110, y + 60, x - 120, y - 110, x - 10, y - 120); ctx.bezierCurveTo(x + 80, y - 125, x + 110, y - 40, x + 95, y - 5);
  ctx.lineTo(x + 118, y + 30); ctx.lineTo(x + 95, y + 38); ctx.bezierCurveTo(x + 100, y + 70, x + 80, y + 85, x + 40, y + 82); ctx.lineTo(x + 40, y + 130);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
}
// 3 · Aprender y pensar: primero las letras entran a la cabeza y salen por el otro lado sin quedarse; en m ya no entra nada y adentro un remolino gira sin freno y salta una alerta.
G.f095_pensar = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(10, -10); try {
  const a = ap(u, .1), fase2 = ap(u, m, .3), fase1 = 1 - fase2, cx = 0, cy = -20;
  f095_cabeza(cx, cy, a);
  // letras que atraviesan
  if (fase1 > 0) for (let i = 0; i < 6; i++) { const q = cic_(u, .45, i / 6), x = lerp(-260, 260, q), y = cy - 40 + (i % 3) * 30; T(['A', 'B', 'C', 'D', 'E', 'F'][i], x, y, { z: 34, w: 800, a: a * fase1 * Math.sin(q * Math.PI) }); }
  // libro que lanza las letras (a la izquierda)
  if (fase1 > 0) { rr(-270, cy + 40, 60, 80, 6); ctx.strokeStyle = fg(a * fase1); ctx.lineWidth = 4; ctx.stroke(); linea(-260, cy + 60, -220, cy + 60, a * fase1 * .6, 3); linea(-260, cy + 80, -220, cy + 80, a * fase1 * .6, 3); }
  // remolino sin control
  if (fase2 > 0) { const pts = []; for (let j = 0; j <= 60; j++) { const q = j / 60, an = q * 14 + u * 7, r = 6 + q * 62 * (1 + .1 * Math.sin(u * 13)); pts.push([cx + 5 + Math.cos(an) * r, cy - 35 + Math.sin(an) * r * .85]); } trazo(pts, 1, a * fase2, 3.5);
    const al = rebote(u, m + .35, .35), tx = 150, ty = -150 + Math.sin(u * 8) * 3; if (al > 0) { ctx.save(); ctx.translate(tx, ty); ctx.scale(al, al); trazo([[0, -40], [42, 34], [-42, 34]], 1, a, 5, true); T('!', 0, 18, { z: 46, w: 800, a }); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 4 · Mira lo que hacen: el monito dice «→» en un globo grande, pero sus huellas van hacia el otro lado; en m se abre un ojo y una luz cae sobre las huellas.
G.f095_hechos = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -10); try {
  const a = ap(u, .1), piso = 120, ojo = eio(P_(u, m, m + .35)), luz = ap(u, m + .2, .3), mx = 70;
  linea(-230, piso, 230, piso, a * .45, 3);
  // globo de diálogo con flecha a la derecha
  const gb = ap(u, .2, .3), gy = -120 + Math.sin(u * 2.5) * 4; rr(mx - 20, gy - 60, 190, 100, 24); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * gb); ctx.lineWidth = 4.5; ctx.stroke();
  trazo([[mx + 10, gy + 40], [mx - 5, gy + 70], [mx + 40, gy + 40]], 1, a * gb, 4.5); flecha(mx + 20, gy - 10, mx + 140, gy - 10, gb, a * gb, 6);
  // el monito
  monito(mx, piso, { s: 1.3, a, brazos: .2 + .15 * Math.sin(u * 6) });
  // las huellas van a la izquierda (al revés)
  for (let i = 0; i < 6; i++) { const k = ap(u, .4 + i * (m * .5) / 6, .2), x = mx - 50 - i * 42, y = piso + 25 + (i % 2) * 18; if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.ellipse(0, 0, 13, 7, 0, 0, TAU_); ctx.fillStyle = fg(a * k * lerp(.35, .9, luz)); ctx.fill(); disco(-16, -3, 3, a * k * .7); ctx.restore(); }
  // el ojo que mira
  const ex = -150, ey = -150; if (ojo > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 60, ey); ctx.quadraticCurveTo(ex, ey - 45 * ojo, ex + 60, ey); ctx.quadraticCurveTo(ex, ey + 45 * ojo, ex - 60, ey); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); disco(ex + 8 * Math.sin(u * 2), ey + 6, 14 * ojo, a); }
  // cono de luz sobre las huellas
  if (luz > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 10, ey + 30); ctx.lineTo(mx - 290, piso + 55); ctx.lineTo(mx - 20, piso + 55); ctx.closePath(); ctx.fillStyle = fg(.08 * luz * (1 + .3 * Math.sin(u * 4))); ctx.fill(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// árbol de hoja ancha (tronco en x, piso en y); hojas = 0..1 cuántas quedan
function f095_arbol(x, y, a, hojas, u) {
  linea(x, y, x, y - 130, a, 7); linea(x, y - 80, x - 45, y - 140, a, 4.5); linea(x, y - 95, x + 50, y - 150, a, 4.5); linea(x, y - 120, x - 10, y - 180, a, 4);
  for (let i = 0; i < 16; i++) { if (hash(i, 3) > hojas) continue; const lx = x - 70 + hash(i, 1) * 140, ly = y - 200 + hash(i, 2) * 90; ctx.save(); ctx.translate(lx, ly); ctx.rotate(hash(i, 4) * 3 + Math.sin(u * 3 + i) * .2); ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
}
// pino (tronco en x, piso en y)
function f095_pino(x, y, a) {
  linea(x, y, x, y - 40, a, 7);
  for (let i = 0; i < 3; i++) { const yb = y - 30 - i * 60, w = 95 - i * 22; ctx.beginPath(); ctx.moveTo(x - w, yb); ctx.lineTo(x, yb - 95); ctx.lineTo(x + w, yb); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke(); }
}
// 5 · El pino en invierno: empieza a nevar; el árbol de al lado pierde sus hojas; el pino sigue verde; en m el pino se ilumina.
G.f095_pino = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -10); try {
  const a = ap(u, .1), piso = 200, frio = eio(P_(u, .2, m)), brilla = ap(u, m, .4);
  linea(-230, piso, 230, piso, a * .45, 3);
  f095_arbol(-110, piso, a, 1 - frio, u);
  // hojas que caen
  for (let i = 0; i < 10; i++) { const t0 = .2 + hash(i, 5) * (m - .2), q = clamp((u - t0) / 1.2); if (q <= 0 || q >= 1) continue; const lx = -180 + hash(i, 6) * 140 + Math.sin(q * 8 + i) * 18, ly = lerp(piso - 180, piso - 6, q); ctx.save(); ctx.translate(lx, ly); ctx.rotate(q * 6 + i); ctx.beginPath(); ctx.ellipse(0, 0, 11, 5, 0, 0, TAU_); ctx.strokeStyle = fg(a * (1 - q * .4)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  f095_pino(110, piso, a);
  // nieve
  for (let i = 0; i < 22; i++) { const q = cic_(u, .22 + hash(i, 1) * .1, hash(i, 2)), x = -230 + hash(i, 3) * 460 + Math.sin(u * 1.5 + i) * 10, y = lerp(-270, piso, q); disco(x, y, 3 + hash(i, 4) * 2, a * frio * .8); }
  // termómetro bajando
  const tx = 0, ty = -150; rr(tx - 10, ty - 70, 20, 120, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); aro(tx, ty + 62, 18, a, 3.5); disco(tx, ty + 62, 11, a); const hg = lerp(100, 18, frio); rr(tx - 4, ty + 50 - hg, 8, hg, 4); ctx.fillStyle = fg(a); ctx.fill();
  // remate: el pino brilla
  if (brilla > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(110, piso - 110, 110 + q * 50, brilla * .3 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 6 · Una sola palabra: dos monitos frente a frente con un espejo punteado; lo que uno manda vuelve; en m dos flechas curvas forman un círculo que late.
G.f095_palabra = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 180, circ = eio(P_(u, m, m + .6));
  linea(-210, piso, 210, piso, a * .45, 3); linea(0, -150, 0, piso, a * .45, 3, [10, 10]);
  monito(-120, piso, { s: 1.45, a, brazos: .3 + .2 * Math.sin(u * 4) }); monito(120, piso, { s: 1.45, a, brazos: .3 + .2 * Math.sin(u * 4) });
  // una pelotita va y viene antes de m
  if (circ < 1) { const q = (Math.sin(u * 3.2) + 1) / 2, bx = lerp(-80, 80, q), by = piso - 90 - Math.sin(q * Math.PI) * 60; disco(bx, by, 12, a * (1 - circ)); }
  // el círculo de la reciprocidad
  if (circ > 0) { const cy = -40, R = 95, g = u * .8; aro(0, cy, R, a, 5, g, g + 2.6 * circ); aro(0, cy, R, a, 5, g + Math.PI, g + Math.PI + 2.6 * circ);
    for (const o of [0, Math.PI]) { const an = g + o + 2.6 * circ, hx = Math.cos(an) * R, hy = cy + Math.sin(an) * R, tg = an + Math.PI / 2; linea(hx, hy, hx - Math.cos(tg - .5) * 22, hy - Math.sin(tg - .5) * 22, a * circ, 5); linea(hx, hy, hx - Math.cos(tg + .5) * 22, hy - Math.sin(tg + .5) * 22, a * circ, 5); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .55, k / 2); aro(0, cy, R + 20 + q * 40, circ * .25 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f095_tres: [['pasos', .05, .3], ['pop', .3, .3], ['acierto', 'm', .35]],
  f095_edades: [['subida', .1, .3], ['subida', .45, .3], ['campanilla', 'm', .35]],
  f095_pensar: [['pagina', .1, .3], ['zumbido', 'm', .3], ['error', .8, .3]],
  f095_hechos: [['pasos', .15, .3], ['ojo', 'm', .35]],
  f095_pino: [['viento', .1, .3], ['campanilla', 'm', .3]],
  f095_palabra: [['resorte', .1, .25], ['vuelta', 'm', .35]],
});
