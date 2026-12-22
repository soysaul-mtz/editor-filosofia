// Gráficos de «6 libros de filosofía explicados en una frase» (serie filosofía, bloque D, 12 dic 2026).

const f254_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f254_corona = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, 16); ctx.lineTo(-40, -16); ctx.lineTo(-20, 0); ctx.lineTo(0, -26); ctx.lineTo(20, 0); ctx.lineTo(40, -16); ctx.lineTo(40, 16); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); f254_tr(al, 4); ctx.restore(); };
const f254_libro = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(-25, -28, -50, -22); ctx.lineTo(-50, 22); ctx.quadraticCurveTo(-25, 16, 0, 26); ctx.quadraticCurveTo(25, 16, 50, 22); ctx.lineTo(50, -22); ctx.quadraticCurveTo(25, -28, 0, -18); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(al, 4); linea(0, -18, 0, 26, al * .8, 3); for (let k = 0; k < 3; k++) { linea(-40, -8 + k * 11, -10, -6 + k * 11, al * .5, 2); linea(10, -6 + k * 11, 40, -8 + k * 11, al * .5, 2); } ctx.restore(); };

// 1 · La República: una pirámide de tres pisos con su gente. Arriba flota una corona; a la mitad la corona se apaga y brilla un libro. En m el de arriba aparta la corona con la mano y se queda con el libro.
G.f254_republica = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), cambia = eio(P_(u, m * .55, m * .55 + .5)), aparta = eio(P_(u, m, m + .9)), BY = 215;
  const pisos = [[230, 5], [160, 3], [90, 1]];
  for (let p = 0; p < 3; p++) { const [w, n] = pisos[p], y0 = BY - p * 85, q = ap(u, .05 + p * .12); rr(-w, y0 - 80, w * 2, 80, 6); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a * q, 4);
    for (let i = 0; i < n; i++) { const x = n === 1 ? 0 : -w + 40 + i * (w * 2 - 80) / (n - 1); monito(x, y0 - 4, { s: p === 2 ? .95 : .7, a: a * q, brazos: p === 2 ? lerp(0, .9, aparta) * (1 - clamp((u - m - .9) * 2)) + .1 * Math.sin(u * 3) : .2 * Math.sin(u * 3 + i + p) }); } }
  // corona y libro sobre el de arriba
  const TY = BY - 170 - 110, fl = Math.sin(u * 2.4) * 6;
  { const cx = lerp(0, 170, aparta), cy = TY + fl + aparta * 120, al = lerp(1, .35, cambia) * ap(u, .3); ctx.save(); ctx.translate(cx, cy); ctx.rotate(aparta * .6); f254_corona(0, 0, 1.15, al); ctx.restore(); }
  if (cambia > 0) { const s = lerp(.5, 1.2, back(cambia)); f254_libro(0, TY - 40 + fl, s, cambia); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .4; linea(Math.cos(g) * 78, TY - 40 + fl + Math.sin(g) * 55, Math.cos(g) * 92, TY - 40 + fl + Math.sin(g) * 66, cambia * .5 * (.5 + .5 * Math.sin(u * 4 + i)), 2.5); } }
  } finally { ctx.restore(); }
};

// 2 · Utopía: una isla redonda con su ciudad en cuadrícula perfecta y olas alrededor. En m la isla se vuelve punteada y se desvanece: «ningún lugar».
G.f254_utopia = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), se_va = eio(P_(u, m + .3, m + 1.3)), IY = 0, al = a * lerp(1, .5, se_va);
  // olas
  for (let k = 0; k < 4; k++) { const ry = 200 + k * 18, pts = []; for (let i = 0; i <= 60; i++) { const g = i / 60 * TAU_; pts.push([Math.cos(g) * (ry + 30) + Math.sin(g * 14 + u * 3 + k) * 4, IY + Math.sin(g) * ry * .62 + Math.cos(g * 12 - u * 3) * 3]); } trazo(pts, 1, a * (.35 - k * .07), 2.5); }
  // la isla
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 60; i++) { const g = i / 60 * TAU_, r = 1 + .06 * Math.sin(g * 5) + .03 * Math.sin(g * 11); ctx.lineTo(Math.cos(g) * 205 * r, IY + Math.sin(g) * 115 * r); } ctx.closePath();
  if (se_va > 0) ctx.setLineDash([14, 12]); ctx.fillStyle = fg(.07 * al); ctx.fill(); f254_tr(al, 5); ctx.restore();
  // la ciudad: casitas en cuadrícula
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = -125 + c * 50, y = IY - 50 + r * 46, q = ap(u, .2 + (r * 6 + c) * .04), vis = q * (1 - se_va * clamp(1.6 - hash(r, c) * 1.2 - (1 - se_va) * 2));
    if (vis <= .02) continue; ctx.beginPath(); ctx.moveTo(x - 14, y + 14); ctx.lineTo(x - 14, y - 4); ctx.lineTo(x, y - 16); ctx.lineTo(x + 14, y - 4); ctx.lineTo(x + 14, y + 14); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a * vis, 3);
    if ((r + c + Math.floor(u * 2)) % 5 === 0) disco(x, y + 4, 3, a * vis); }
  // remate: ningún lugar
  if (se_va > 0) { mono_('NINGÚN LUGAR', 0, IY + 4, se_va, 34); T('?', 0, IY - 62, { z: 64, w: 800, a: se_va * (.6 + .4 * Math.sin(u * 5)) }); }
  } finally { ctx.restore(); }
};

// 3 · Elogio de la locura: un bufón con gorro de cascabeles da su discurso en un estrado (ondas de voz). Al 60 % aparece a su lado una pareja tomada de la mano, con un corazón y un niño.
G.f254_locura = (u, d, m) => {
  ctx.save(); ctx.translate(0, -25); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), r = d * .6, pareja = ap(u, r, .4), nino = ap(u, r + .5, .35), BX = -110, GY = 200;
  // estrado
  rr(BX - 70, GY - 60, 140, 60, 6); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 4.5);
  // bufón que manotea
  const bra = .5 + .5 * Math.sin(u * 5); monito(BX, GY - 60, { s: 1.6, a, brazos: bra, inc: .05 * Math.sin(u * 3) });
  // su gorro de tres puntas con cascabeles
  { const hx = BX + Math.sin(u * 3) * 3 * .05 * 74, hy = GY - 60 - 74 * 1.6 - 18; ctx.save(); ctx.translate(hx, hy); ctx.rotate(.05 * Math.sin(u * 3));
    const pts = [[-48, -40 + 6 * Math.sin(u * 6)], [0, -62 + 4 * Math.sin(u * 6 + 1)], [48, -40 + 6 * Math.sin(u * 6 + 2)]];
    for (const [px, py] of pts) { ctx.beginPath(); ctx.moveTo(-24, 6); ctx.quadraticCurveTo(px * .5, py * .4, px, py); ctx.quadraticCurveTo(px * .3, py * .2, 24, 6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 4); disco(px, py - 2, 7, a); }
    linea(-26, 8, 26, 8, a, 5); ctx.restore(); }
  // ondas del discurso
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); aro(BX + 40, GY - 175, 30 + q * 70, a * .5 * (1 - q), 3.5, -.7, .7); }
  // la pareja y el niño
  if (pareja > 0) { const PX = 130; monito(PX - 40, GY, { s: 1.35, a: pareja, brazos: -.2 }); monito(PX + 40, GY, { s: 1.35, a: pareja, brazos: -.2 }); linea(PX - 16, GY - 50, PX + 16, GY - 50, pareja, 5);
    const hs = 1 + .1 * Math.sin(u * 7), hy = GY - 190; ctx.save(); ctx.translate(PX, hy); ctx.scale(hs * pareja, hs * pareja); ctx.beginPath(); ctx.moveTo(0, 22); ctx.bezierCurveTo(-40, -2, -30, -38, 0, -18); ctx.bezierCurveTo(30, -38, 40, -2, 0, 22); ctx.fillStyle = fg(.25); ctx.fill(); f254_tr(1, 4); ctx.restore();
    if (nino > 0) monito(PX, GY, { s: .7 * back(nino), a: nino, brazos: .6 + .3 * Math.sin(u * 6) }); }
  } finally { ctx.restore(); }
};

// 4 · Meditaciones del Quijote (Ortega): un monito al centro y, alrededor, lo suyo (casa, árbol, otra persona, reloj, sol), unidos a él por hilos que se van tendiendo. En m sube el agua y un salvavidas rodea a todos juntos.
G.f254_ortega = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), salva = eio(P_(u, m, m + .7)), agua = eio(P_(u, m - .2, m + .6)), CY = -10;
  // el agua que sube
  if (agua > 0) for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -270 + i * 13.5; pts.push([x, lerp(270, 205, agua) + k * 24 + Math.sin(x * .04 + u * 3 + k) * 7]); } trazo(pts, 1, agua * (.7 - k * .2), 3.5); }
  const bob = salva * Math.sin(u * 2.2) * 6;
  ctx.save(); ctx.translate(0, bob);
  // yo
  monito(0, CY + 70, { s: 1.4, a, brazos: .3 + .2 * Math.sin(u * 3) });
  // mi circunstancia
  const cosas = 5;
  for (let i = 0; i < cosas; i++) { const g = -Math.PI / 2 + i / cosas * TAU_ + .3 + u * .12, R = 175, x = Math.cos(g) * R, y = CY + Math.sin(g) * R * .82, q = ap(u, .3 + i * m * .12, .3), hilo = eo(P_(u, .4 + i * m * .12, .8 + i * m * .12));
    if (hilo > 0) linea(0, CY - 10, lerp(0, x, hilo), lerp(CY - 10, y, hilo), a * .4, 2.5, [6, 8]);
    if (q <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(q, q);
    if (i === 0) { ctx.beginPath(); ctx.moveTo(-28, 24); ctx.lineTo(-28, -4); ctx.lineTo(0, -28); ctx.lineTo(28, -4); ctx.lineTo(28, 24); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 4); rr(-7, 6, 14, 18, 2); f254_tr(a, 3); }
    else if (i === 1) { disco(0, -10, 26, 1, bg(1)); aro(0, -10, 26, a, 4); aro(-12, -18, 12, a * .5, 2.5); linea(0, 16, 0, 34, a, 5); }
    else if (i === 2) { monito(0, 30, { s: .7, a, brazos: .3 * Math.sin(u * 4) }); }
    else if (i === 3) { disco(0, 0, 30, 1, bg(1)); reloj(0, 0, 30, u * 2, a, 3.5); }
    else { disco(0, 0, 16, a); for (let j = 0; j < 8; j++) { const h = j / 8 * TAU_ + u; linea(Math.cos(h) * 22, Math.sin(h) * 22, Math.cos(h) * 32, Math.sin(h) * 32, a, 3); } }
    ctx.restore(); }
  // el salvavidas que abraza a todos
  if (salva > 0) { const R = lerp(290, 245, salva), al = salva; aro(0, CY, R, al, 9); aro(0, CY, R - 26, al * .6, 3); aro(0, CY, R + 13, al * .6, 3);
    for (let k = 0; k < 4; k++) { const g = k / 4 * TAU_ + .4; aro(0, CY, R, al, 24, g, g + .22); } }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 5 · Sobre la libertad: un monito baila y mueve los brazos dentro de su círculo, que crece; a su lado, otro. Al 62 % el círculo toca al vecino: se enciende el límite y el brazo se frena justo ahí.
G.f254_mill = (u, d, m) => {
  ctx.save(); ctx.translate(-20, -70); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .05), r = d * .62, lim = ap(u, r, .3), GY = 190, MX = -70, R = lerp(110, 175, eio(P_(u, .2, r))), VX = 170;
  // ondas de movimiento (libre)
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(MX + Math.sin(u * 2.5) * 20, GY - 90, 60 + q * 70, a * .35 * (1 - q) * (1 - lim), 3, -2.6, -.5); }
  // el que es libre: baila
  const sw = Math.sin(u * 5) * (1 - lim * .7), bx = MX + Math.sin(u * 2.5) * 20 * (1 - lim);
  monito(bx, GY, { s: 1.7, a, brazos: .6 * sw, inc: .12 * Math.sin(u * 2.5) * (1 - lim) });
  // su brazo largo que llega lejos (hacia el vecino) y se frena en el límite
  const reach = lerp(70, VX - 40 - bx, lim ? 1 : clamp(.55 + .45 * Math.sin(u * 3))), hy = GY - 85;
  linea(bx + 20, hy, bx + 20 + Math.min(reach, VX - 50 - bx), hy - 20 * sw, a, 5);
  // el vecino
  monito(VX, GY, { s: 1.7, a, brazos: lim > 0 ? .4 : 0 });
  // el límite
  if (lim > 0) { linea(VX - 45, GY - 230, VX - 45, GY + 20, lim, 6); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); linea(VX - 45 - q * 30, GY - 200, VX - 45 - q * 30, GY - 10, lim * .4 * (1 - q), 3); }
    mono_('LÍMITE', VX - 45, GY - 260, lim, 26); }
  linea(-260, GY, 260, GY, a * .4, 3);
  } finally { ctx.restore(); }
};

// 6 · Walden: la cabaña con su chimenea, pinos y el lago con ondas; un monito sentado a la orilla. Al 60 % sale el sol sobre el lago y se refleja.
G.f254_walden = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), sol = eio(P_(u, d * .5, d * .85)), LY = 120;
  // el sol que sale
  if (sol > 0) { const sy = lerp(LY - 10, -160, sol); ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, LY + 300); ctx.clip(); disco(110, sy, 38, sol); for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u * .3; linea(110 + Math.cos(g) * 52, sy + Math.sin(g) * 52, 110 + Math.cos(g) * (66 + 6 * Math.sin(u * 4 + i)), sy + Math.sin(g) * (66 + 6 * Math.sin(u * 4 + i)), sol, 3.5); } ctx.restore();
    for (let k = 0; k < 5; k++) linea(110 - (40 - k * 6), LY + 22 + k * 18, 110 + (40 - k * 6), LY + 22 + k * 18, sol * .6 * (.6 + .4 * Math.sin(u * 4 + k)), 4); }
  // pinos
  for (const [x, s] of [[-250, 1], [-205, 1.3], [230, 1.1]]) { const sw = Math.sin(u * 1.5 + x) * .03; ctx.save(); ctx.translate(x, LY); ctx.rotate(sw); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(-30, -90); ctx.lineTo(-15, -90); ctx.lineTo(-38, -35); ctx.lineTo(38, -35); ctx.lineTo(15, -90); ctx.lineTo(30, -90); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 3.5); linea(0, -35, 0, 0, a, 4); ctx.restore(); }
  // cabaña
  { const CX = -110; ctx.beginPath(); ctx.moveTo(CX - 75, LY); ctx.lineTo(CX - 75, LY - 80); ctx.lineTo(CX, LY - 140); ctx.lineTo(CX + 75, LY - 80); ctx.lineTo(CX + 75, LY); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 5);
    for (let k = 1; k < 4; k++) linea(CX - 75, LY - k * 20, CX + 75, LY - k * 20, a * .35, 2); rr(CX - 18, LY - 55, 36, 55, 3); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 4);
    rr(CX + 30, LY - 140, 20, 40, 2); ctx.fillStyle = bg(1); ctx.fill(); f254_tr(a, 4);
    for (let k = 0; k < 4; k++) { const q = cic_(u, .5, k / 4); aro(CX + 40 + q * 30 + Math.sin(q * 6) * 8, LY - 160 - q * 90, 8 + q * 14, a * .5 * (1 - q), 3); } }
  // lago
  ctx.beginPath(); ctx.ellipse(70, LY + 75, 220, 70, 0, 0, TAU_); f254_tr(a * .8, 4);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3); ctx.beginPath(); ctx.ellipse(-20, LY + 80, 20 + q * 120, 5 + q * 30, 0, 0, TAU_); f254_tr(a * .4 * (1 - q), 2.5); }
  // monito sentado a la orilla
  { const x = 30, y = LY + 10; disco(x, y - 70, 14, a); linea(x, y - 55, x, y - 20, a, 5); linea(x, y - 20, x + 32, y - 20, a, 5); linea(x + 32, y - 20, x + 34, y + 6, a, 5); linea(x, y - 46, x + 26, y - 30, a, 5); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f254_republica: [['pop', .3, .25], ['campanilla', .38, .3], ['caida', 'm', .25]],
  f254_utopia: [['viento', .05, .2], ['descenso', 'm', .3]],
  f254_locura: [['campanilla', .1, .25], ['aplausos', .62, .3]],
  f254_ortega: [['pop', .15, .25], ['burbujas', 'm', .25], ['golpe', .7, .3]],
  f254_mill: [['pasos', .1, .25], ['golpe', .62, .35]],
  f254_walden: [['viento', .05, .2], ['ascenso', .55, .3]],
});
