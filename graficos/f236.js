// Gráficos de «6 palabras alemanas sin traducción» (serie filosofía, bloque D, 12 dic 2026).

// curva suelta: fn(k) → [x, y] con k de 0 a 1
const f236_curva = (fn, n, a, lw, dash, off = 0) => {
  if (a <= .003) return; ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = off; }
  ctx.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = fn(i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
};

// 1 · Zeitgeist: una corriente (la época) arrastra a todos hacia la derecha; el monito va dentro. En m brinca para salirse y se topa con el borde de arriba: vuelve a caer.
G.f236_zeitgeist = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), Y0 = -140, Y1 = 170;
  // brincos: uno en m y otro después
  const salto = (t0, dur) => { const q = P_(u, t0, t0 + dur); return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; };
  const s1 = salto(m, .7), s2 = salto(m + 1.05, .7), alto = Math.max(s1, s2 * .95);
  const golpe = Math.max(entre(u, m + .3, m + .42, .08), entre(u, m + 1.35, m + 1.47, .08));
  const borde = (y0, k, sg) => { const x = lerp(-270, 270, k); return [x, y0 + 9 * Math.sin(x * .018 - u * 3.2) + sg * 46 * golpe * Math.exp(-Math.pow(x / 70, 2))]; };
  f236_curva(k => borde(Y0, k, -1), 60, a, 5); f236_curva(k => borde(Y1, k, 0), 60, a, 5);
  // las líneas de la corriente, corriendo a la derecha
  for (let i = 1; i < 6; i++) { const y0 = lerp(Y0, Y1, i / 6); f236_curva(k => { const x = lerp(-260, 260, k); return [x, y0 + 8 * Math.sin(x * .02 - u * 3 + i)]; }, 40, a * .35 * ap(u, .1 + i * .05), 3, [26, 30], -u * 140 - i * 17); }
  // la gente que va con la corriente
  for (let i = 0; i < 9; i++) { const x = ((hash(i, 1) * 560 + u * 95) % 560) - 280, y = lerp(Y0 + 40, Y1 - 30, hash(i, 2)); if (Math.abs(x) < 70) continue; const al = a * .7 * clamp((280 - Math.abs(x)) / 40); disco(x, y, 9, al); linea(x - 26, y, x - 12, y, al * .4, 3); }
  // el monito: inclinado por la corriente; en m brinca y choca con el techo
  const fy = Y1 - 2 - alto * 178, inc = .12 + .04 * Math.sin(u * 4);
  monito(0, fy, { s: 1.6, a, inc: alto > 0 ? 0 : inc, brazos: alto > 0 ? 1 : -.2 });
  if (golpe > 0) for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * .35; linea(Math.cos(an) * 20, Y0 - 10 + Math.sin(an) * 20, Math.cos(an) * 40, Y0 - 10 + Math.sin(an) * 40, golpe, 4); }
  mono_('TU ÉPOCA', -150, Y1 + 46, a * .85, 26);
  flecha(60, Y1 + 46, 220, Y1 + 46, ap(u, .25, .4), a * .7, 4);
  } finally { ctx.restore(); }
};

// 2 · Weltschmerz: el mundo gira bajo una nube que llueve. En m se va a la izquierda y a la derecha aparece el mundo como debería ser (punteado, con sol); entre los dos, ≠.
G.f236_weltschmerz = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), sep = eio(P_(u, m - .1, m + .45)), gx = lerp(0, -135, sep), gy = 80, r = lerp(115, 100, sep);
  // la nube y la lluvia
  const cx = gx, cy = gy - r - 85 + 4 * Math.sin(u * 2);
  for (let k = 0; k < 14; k++) { const q = cic_(u, 1.3, hash(k, 3)), x = cx + (hash(k, 4) - .5) * 150, y = lerp(cy + 20, gy - r * .7, q); linea(x, y, x - 6, y + 18, a * .7 * (1 - q * .6), 3); }
  ctx.save(); ctx.beginPath(); ctx.arc(cx - 50, cy + 4, 34, 0, TAU_); ctx.arc(cx, cy - 18, 46, 0, TAU_); ctx.arc(cx + 52, cy + 2, 36, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(cx - 50, cy + 4, 34, Math.PI * .5, Math.PI * 1.55); ctx.arc(cx, cy - 18, 46, Math.PI * 1.08, Math.PI * 1.95); ctx.arc(cx + 52, cy + 2, 36, Math.PI * 1.45, Math.PI * .5); ctx.closePath(); ctx.stroke(); ctx.restore();
  // el mundo real
  disco(gx, gy, r, 1, bg(1)); globo(gx, gy, r, u * .8, a, 4.5);
  // el que debería ser
  const id = ap(u, m + .15, .4), ix = 140;
  if (id > 0) { ctx.save(); ctx.translate(ix, gy); ctx.scale(lerp(.7, 1, eo(id)), lerp(.7, 1, eo(id)));
    aro(0, 0, 100, id, 4, 0, TAU_, [10, 9]); ctx.save(); ctx.strokeStyle = fg(id * .45); ctx.lineWidth = 2.5; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.ellipse(0, 0, Math.max(1, 100 * Math.abs(Math.cos(u * .8))), 100, 0, 0, TAU_); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .5, l = 16 + 6 * Math.sin(u * 5 + i); linea(Math.cos(g) * 118, Math.sin(g) * 118, Math.cos(g) * (118 + l), Math.sin(g) * (118 + l), id * .8, 3.5); }
    ctx.restore(); }
  const ne = ap(u, m + .45, .3); if (ne > 0) { const s = rebote(u, m + .45); ctx.save(); ctx.translate(2, gy); ctx.scale(s, s); linea(-26, -12, 26, -12, ne, 7); linea(-26, 12, 26, 12, ne, 7); linea(14, -32, -14, 32, ne, 7); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Schadenfreude: un monito camina, pisa una cáscara y se cae. La cara grande sonríe; en m una mano le tapa la sonrisa y los ojos se van de lado.
G.f236_schadenfreude = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .05), suelo = 200, ts = Math.max(.6, m * .5), cae = eio(P_(u, ts, ts + .35));
  linea(-270, suelo, 20, suelo, a * .5, 3);
  // la cáscara
  const px = -110; ctx.save(); ctx.translate(px + cae * 30, suelo - 6); ctx.rotate(cae * .6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-28, 4); ctx.quadraticCurveTo(-10, -14, 0, -4); ctx.quadraticCurveTo(10, -14, 28, 4); ctx.quadraticCurveTo(0, 12, -28, 4); ctx.stroke(); linea(0, -4, 0, -18, a, 4); ctx.restore();
  // el que se cae
  const x = lerp(-250, px - 10, eio(P_(u, .1, ts))) + cae * 25, bob = cae > 0 ? 0 : Math.abs(Math.sin(u * 9)) * 6;
  monito(x, suelo - bob, { s: 1.15, a, inc: -cae * 1.45, brazos: cae > 0 ? .9 : Math.sin(u * 9) * .3 });
  const est = ap(u, ts + .3, .3); for (let k = 0; k < 3; k++) { const an = u * 3 + k * 2.1, sx = x - 95 + Math.cos(an) * 34, sy = suelo - 40 + Math.sin(an) * 12; ctx.save(); ctx.translate(sx, sy); ctx.rotate(u * 4); for (let j = 0; j < 4; j++) { ctx.rotate(Math.PI / 4); linea(-9, 0, 9, 0, est * .9, 3); } ctx.restore(); }
  // la cara
  const fx = 140, fy = -40, R = 105, ri = eio(P_(u, ts + .1, ts + .5)), tapa = eio(P_(u, m, m + .3));
  disco(fx, fy, R, 1, bg(1)); aro(fx, fy, R, a, 5);
  const mir = lerp(0, -14, ri) + lerp(0, 26, tapa), ojoY = fy - 28 - 6 * tapa;
  for (const s of [-1, 1]) { aro(fx + s * 36, ojoY, 17, a, 4); disco(fx + s * 36 + mir * .55, ojoY + 3, 7, a); }
  // la sonrisa: de recta a grande
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx - 48, fy + 34); ctx.quadraticCurveTo(fx, fy + 34 + 60 * ri, fx + 48, fy + 34); ctx.stroke(); ctx.restore();
  // la mano que la tapa
  if (tapa > 0) { const hx = lerp(fx + 200, fx + 30, tapa), hy = fy + 44; ctx.save(); ctx.translate(hx, hy);
    ctx.save(); ctx.translate(34, 20); ctx.rotate(1.45); rr(0, -22, 170, 44, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();   // el brazo
    for (let k = 0; k < 4; k++) { rr(-86 + k * 4, -30 + k * 15, 100, 15, 7.5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
    rr(0, -34, 60, 66, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(4, -38, 30, 11, -.5, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Sehnsucht: el monito estira la mano hacia una luz lejana que late; mientras más estira, más se aleja. En m la luz se vuelve un hueco punteado con «?».
G.f236_sehnsucht = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), suelo = 200, hueco = eio(P_(u, m, m + .45)), aleja = eio(P_(u, .3, d));
  linea(-270, suelo, 270, suelo, a * .5, 3);
  for (let i = 0; i < 4; i++) linea(-150 + i * 110, suelo + 26, -110 + i * 110 + Math.sin(u * 2 + i) * 10, suelo + 26, a * .25, 3);
  // la luz
  const lx = lerp(120, 175, aleja), ly = lerp(-110, -150, aleja), lr = lerp(54, 36, aleja) * (1 + .06 * Math.sin(u * 5));
  disco(lx, ly, lr, a * .85 * (1 - hueco));
  for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u * .4, l = 18 + 8 * Math.sin(u * 4 + i); linea(lx + Math.cos(g) * (lr + 12), ly + Math.sin(g) * (lr + 12), lx + Math.cos(g) * (lr + 12 + l), ly + Math.sin(g) * (lr + 12 + l), a * .75 * (1 - hueco), 3); }
  if (hueco > 0) { aro(lx, ly, lr + 16, hueco, 4, u * .6, u * .6 + TAU_, [9, 9]); T('?', lx, ly + 4, { z: 64, w: 800, a: hueco }); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(lx, ly, lr + 30 + q * 50, hueco * .4 * (1 - q), 2.5); } }
  // el monito que anhela: brazo estirado hacia la luz
  const mx = -170, my = suelo, s = 1.6, hx = mx + 18 * s, hy = my - 48 * s, ang = Math.atan2(ly - hy, lx - hx), L = lerp(55, 80, eio(P_(u, .2, m))) + 4 * Math.sin(u * 3);
  ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5); linea(0, -48, -16, -28, a, 5); ctx.restore();
  linea(hx, hy, hx + Math.cos(ang) * L, hy + Math.sin(ang) * L, a, 5 * s * .9);
  // el hilo de puntos que no alcanza
  const ex = hx + Math.cos(ang) * (L + 16), ey = hy + Math.sin(ang) * (L + 16), dist = Math.hypot(lx - ex, ly - ey) - lr - 30;
  for (let k = 0; k < 9; k++) { const q = cic_(u, .45, k / 9); if (q * dist > dist) continue; disco(ex + Math.cos(ang) * q * dist, ey + Math.sin(ang) * q * dist, 4, a * .6 * (1 - q)); }
  } finally { ctx.restore(); }
};

// 5 · Torschlusspanik: la muralla con su puerta que se va cerrando mientras el sol baja; el monito corre y llega justo cuando se cierra. Queda afuera, con la luna.
G.f236_torschluss = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 200, top = -30, gx = 120, gw = 150, tc = d * .74, cierra = eio(P_(u, .2, tc)), cerrada = P_(u, tc - .05, tc);
  linea(-270, suelo, 270, suelo, a * .5, 3);
  // el sol que baja detrás de la muralla
  const sy = lerp(-190, top + 70, eio(P_(u, .1, tc))); ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, top + 300); ctx.clip();
  disco(gx, sy, 50, a * .3); aro(gx, sy, 50, a, 4.5); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .5; linea(gx + Math.cos(g) * 62, sy + Math.sin(g) * 62, gx + Math.cos(g) * 80, sy + Math.sin(g) * 80, a * .75, 3); } ctx.restore();
  const luna = ap(u, tc + .2, .4); if (luna > 0) { ctx.save(); ctx.beginPath(); ctx.arc(-170, -170, 34, 0, TAU_); ctx.arc(-152, -182, 30, 0, TAU_, true); ctx.fillStyle = fg(luna * .85); ctx.fill('evenodd'); ctx.restore(); }
  // la muralla con almenas
  const x0 = -40, x1 = 270; ctx.save(); ctx.beginPath(); ctx.moveTo(x0, suelo); ctx.lineTo(x0, top);
  for (let x = x0; x < x1 - 1; x += 44) { ctx.lineTo(x + 22, top); ctx.lineTo(x + 22, top - 26); ctx.lineTo(Math.min(x + 44, x1), top - 26); ctx.lineTo(Math.min(x + 44, x1), top); }
  ctx.lineTo(x1, suelo); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const bx = x0 + 10 + c * 52 + (r % 2) * 26, by = top + 22 + r * 44; if (bx > gx - gw / 2 - 30 && bx < gx + gw / 2 + 4) continue; if (bx + 30 > x1) continue; linea(bx, by, bx + 30, by, a * .25, 2.5); }
  // el arco de la puerta y las dos hojas
  const ay = suelo - 150; ctx.save(); ctx.beginPath(); ctx.moveTo(gx - gw / 2, suelo); ctx.lineTo(gx - gw / 2, ay); ctx.arc(gx, ay, gw / 2, Math.PI, TAU_); ctx.lineTo(gx + gw / 2, suelo); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.clip();
  const hw = gw / 2 * cierra; for (const s of [-1, 1]) { const ex = gx + s * gw / 2, ix = ex - s * hw; ctx.beginPath(); ctx.rect(Math.min(ex, ix), ay - gw / 2, Math.abs(ex - ix), suelo - ay + gw / 2); ctx.fillStyle = fg(.12 + .1 * cerrada); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 1; k < 3; k++) { const vx = lerp(ex, ix, k / 3); linea(vx, ay - gw / 2, vx, suelo, a * .4, 2.5); } }
  ctx.restore();
  // el monito que corre y se queda afuera
  const llega = P_(u, .2, tc + .1), mx = lerp(-260, -90, eo(llega)), corre = llega < 1;
  monito(mx, suelo - (corre ? Math.abs(Math.sin(u * 12)) * 8 : 0), { s: 1.3, a, inc: corre ? .25 : 0, brazos: corre ? Math.sin(u * 12) * .6 : .95 });
  const ex_ = ap(u, tc + .1, .25); if (ex_ > 0) { const s = rebote(u, tc + .1); ctx.save(); ctx.translate(mx, suelo - 165); ctx.scale(s, s); T('!', 0, 0, { z: 70, w: 800, a: ex_ }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Kummerspeck: una cara triste en una báscula; le caen galletas a la boca, la panza crece y la aguja sube. En m sale «+3 KG».
G.f236_kummerspeck = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 165, crece = eio(P_(u, .2, d * .9)), hx = 0, hy = -80;
  // la báscula
  rr(-110, suelo - 26, 220, 34, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  const dx = 175, dy = suelo - 20; aro(dx, dy, 52, a, 4); for (let i = 0; i < 9; i++) { const g = Math.PI + i / 8 * Math.PI; linea(dx + Math.cos(g) * 40, dy + Math.sin(g) * 40, dx + Math.cos(g) * 48, dy + Math.sin(g) * 48, a * .6, 2.5); }
  const ag = Math.PI * 1.15 + crece * Math.PI * .7 + .04 * Math.sin(u * 14) * (1 - crece * .5); linea(dx, dy, dx + Math.cos(ag) * 40, dy + Math.sin(ag) * 40, a, 4); disco(dx, dy, 5, a);
  // el cuerpo: la panza crece
  const bw = lerp(48, 105, crece), bh = lerp(78, 98, crece), by = suelo - 26 - 48 - bh * .55;
  linea(-22, suelo - 26, -22, by + bh * .6, a, 5); linea(22, suelo - 26, 22, by + bh * .6, a, 5);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, by, bw, bh, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 + .1 * crece); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  linea(-bw * .9, by - 20, -bw - 34, by + 30, a, 5); linea(bw * .9, by - 20, bw + 34, by + 30, a, 5);
  // la cabeza triste
  disco(hx, hy, 46, 1, bg(1)); aro(hx, hy, 46, a, 5);
  for (const s of [-1, 1]) { disco(hx + s * 16, hy - 10, 5, a); linea(hx + s * 8, hy - 26 + 0, hx + s * 26, hy - 22 - 6, a * .8, 3); }
  const mas = cic_(u, 1.6); aro(hx, hy + 30, 16 + 3 * Math.sin(mas * TAU_), a, 4.5, Math.PI * 1.15, Math.PI * 1.85);
  disco(hx + 30, hy + 4 + ((u * 40) % 30), 4, a * .7);   // la lágrima
  // las galletas que caen a la boca
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.1, k / 4), x = hx + lerp((hash(k, 2) > .5 ? 1 : -1) * (150 + hash(k, 5) * 80), 0, ei(q)), y = lerp(-150, hy + 18, ei(q)), al = a * (q < .92 ? 1 : 0) * ap(u, .1 + k * .15) * Math.min(1, q * 8);
    if (al <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 + k); disco(0, 0, 20, 1, bg(1)); aro(0, 0, 20, al, 4); for (let j = 0; j < 4; j++) disco(Math.cos(j * 1.7) * 9, Math.sin(j * 1.7) * 9, 3, al); ctx.restore(); }
  const kg = ap(u, m, .3); if (kg > 0) { const s = rebote(u, m); ctx.save(); ctx.translate(-175, by - 40); ctx.scale(s, s); mono_('+3 KG', 0, 0, kg, 34); ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f236_zeitgeist: [['viento', .05, .3], ['golpe', 'm', .35]],
  f236_weltschmerz: [['caida', .1, .3], ['ojo', 'm', .35]],
  f236_schadenfreude: [['resorte', .3, .35], ['pop', 'm', .3]],
  f236_sehnsucht: [['campanilla', .1, .3], ['descenso', 'm', .35]],
  f236_torschluss: [['pasos', .2, .3], ['puerta', .74, .4]],
  f236_kummerspeck: [['caida', .1, .3], ['resorte', 'm', .35]],
});
