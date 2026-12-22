// Gráficos de «7 filosofías para lo que te falta» (serie filosofía, f080, 12 dic 2026). La primera frase («Si te falta X, estudia Y») va de 0 a m; la idea, de m a d.

// 1 · Epicureísmo: las cajas de cosas no alegran y se van; quedan pan, agua y dos amigos a la mesa.
G.f080_epicuro = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), va = eio(P_(u, m - .2, m + .3)), t1 = m + .15, t2 = m + (d - m) * .35, t3 = m + (d - m) * .6, base = 200;
  // cajas que caen y se amontonan (antes de m), luego se desvanecen
  for (let i = 0; i < 7; i++) { const t0 = .15 + i * (m - .3) / 7, k = eo(P_(u, t0, t0 + .3)), x = -165 + (i % 4) * 110 + (i > 3 ? 55 : 0), y = lerp(-190, i > 3 ? base - 120 : base - 50, k);
    if (k <= 0) continue; ctx.save(); ctx.translate(x, y + va * 60); ctx.rotate((hash(i, 2) - .5) * .5); ctx.globalAlpha = 1 - va; rr(-44, -36, 88, 72, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-44, -8, 44, -8, a * .5, 2.5); linea(0, -36, 0, -8, a * .5, 2.5); ctx.restore(); }
  // la mesa
  const me = ap(u, m - .1, .3); linea(-190, base - 80, 190, base - 80, me, 6); linea(-150, base - 80, -150, base, me * .8, 5); linea(150, base - 80, 150, base, me * .8, 5);
  // pan
  const p1 = rebote(u, t1, .35); if (p1 > 0) { ctx.save(); ctx.translate(-70, base - 112); ctx.scale(p1, p1); ctx.beginPath(); ctx.ellipse(0, 0, 58, 30, 0, Math.PI, TAU_); ctx.lineTo(58, 0); ctx.closePath(); ctx.fillStyle = fg(.2); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4.5; ctx.stroke(); for (let i = 0; i < 3; i++) linea(-28 + i * 26, -22, -14 + i * 26, -6, .7, 3); ctx.restore(); }
  // agua
  const p2 = rebote(u, t2, .35); if (p2 > 0) { ctx.save(); ctx.translate(55, base - 80); ctx.scale(p2, p2); ctx.beginPath(); ctx.moveTo(-26, -90); ctx.lineTo(26, -90); ctx.lineTo(19, 0); ctx.lineTo(-19, 0); ctx.closePath(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4.5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-23, -52); for (let i = 0; i <= 10; i++) ctx.lineTo(-23 + i * 4.6, -52 + Math.sin(u * 5 + i) * 3); ctx.lineTo(19, 0); ctx.lineTo(-19, 0); ctx.closePath(); ctx.fillStyle = fg(.35); ctx.fill(); ctx.restore(); }
  // los amigos
  const p3 = ap(u, t3, .3); for (const sd of [-1, 1]) monito(sd * 210, base, { s: 1.35, a: p3, brazos: .35 + .25 * Math.sin(u * 4 + sd), inc: -sd * .05 * Math.sin(u * 3) });
  // calidez: aros suaves sobre la mesa
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(0, base - 110, 120 + q * 140, ap(u, t3 + .2, .3) * .3 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 2 · Cinismo: el monito atado con hilos a sus cosas; los hilos se cortan, las cosas se van y él queda ligero junto a su tinaja.
G.f080_cinismo = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), base = 200, tin = ap(u, m + (d - m) * .55, .4), N = 5, ligero = ap(u, m + (d - m) * .55, .3);
  const cx = lerp(0, 60, tin), cy = base;
  // la tinaja (aparece al final), recostada
  if (tin > 0) { ctx.save(); ctx.translate(-120, base - 70); ctx.globalAlpha = tin; ctx.beginPath(); ctx.ellipse(0, 0, 120, 72, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.ellipse(120, 0, 18, 48, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); for (const x of [-60, 0, 60]) { ctx.beginPath(); ctx.ellipse(x, 0, 10, 70 - Math.abs(x) * .3, 0, -1.4, 1.4); ctx.lineWidth = 2.5; ctx.strokeStyle = fg(.4); ctx.stroke(); } ctx.restore(); }
  // las cosas y sus hilos
  const hx = cx, hy = cy - 80;
  for (let i = 0; i < N; i++) {
    const t0 = m + .1 + i * (d - m) * .09, corta = P_(u, t0, t0 + .15), vuela = eio(P_(u, t0, t0 + .9)), an = -2.9 + i * .7, R = 210, x = Math.cos(an) * R + vuela * Math.cos(an) * 120, y = -20 + Math.sin(an) * R * .9 - vuela * 120, al = a * (1 - vuela);
    if (corta < 1) linea(hx, hy, Math.cos(an) * R, -20 + Math.sin(an) * R * .9, a * .7 * (1 - corta), 3);
    else { linea(hx, hy, lerp(hx, x, .25), lerp(hy, y, .25) + 20, al * .5, 2.5); }
    ctx.save(); ctx.translate(x, y + Math.sin(u * 3 + i) * 4); ctx.rotate(vuela * (i % 2 ? 1.5 : -1.5)); ctx.globalAlpha = Math.max(0, 1 - vuela);
    if (i % 3 === 0) { ctx.beginPath(); ctx.moveTo(-34, 22); ctx.lineTo(-34, -8); ctx.lineTo(0, -34); ctx.lineTo(34, -8); ctx.lineTo(34, 22); ctx.closePath(); }
    else if (i % 3 === 1) { rr(-38, -20, 76, 40, 10); }
    else { ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU_); }
    ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    if (corta > 0 && corta < 1) tache(lerp(hx, Math.cos(an) * R, .5), lerp(hy, -20 + Math.sin(an) * R * .9, .5), 14, 1, a, 4);
  }
  // el monito: jalado (tiembla) → ligero (brinca)
  const brinco = Math.abs(Math.sin(u * 5)) * 16 * ligero, tir = (1 - ligero) * Math.sin(u * 23) * 3;
  monito(cx + tir, cy - brinco, { s: 1.6, a, brazos: lerp(-.3, 1, ligero) });
  // sol arriba al final
  const sx = 170, sy = -150; aro(sx, sy, 30, tin, 4); for (let i = 0; i < 8; i++) { const an2 = i / 8 * TAU_ + u * .6; linea(sx + Math.cos(an2) * 40, sy + Math.sin(an2) * 40, sx + Math.cos(an2) * 56, sy + Math.sin(an2) * 56, tin * .8, 3.5); }
  } finally { ctx.restore(); }
};

// 3 · Taoísmo: el agua corre alrededor de la roca sin pelear; gota a gota la va desgastando hasta partirla.
G.f080_tao = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gasta = eio(P_(u, m, d * .9)), parte = eio(P_(u, d * .82, d * .95)), R = lerp(150, 118, gasta);
  // las corrientes que pasan rodeando
  for (let j = 0; j < 7; j++) { const y0 = -210 + j * 70, pts = []; for (let i = 0; i <= 40; i++) { const x = -280 + i * 14, cerca = Math.exp(-(x * x) / (2 * 120 * 120)), desv = (y0 >= 0 ? 1 : -1) * Math.max(0, (R + 30) - Math.abs(y0)) * cerca; pts.push([x, y0 + desv + Math.sin(x / 30 - u * 4 + j) * 5]); } trazo(pts, eo(P_(u, .05 + j * .03, .6)), a * (.35 + .25 * (j % 2)), 3); }
  // la roca que se desgasta (vértices que pierden filo)
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * parte * 30, parte * 12); ctx.rotate(sd * parte * .12);
    ctx.beginPath(); for (let i = 0; i <= 12; i++) { const an = -Math.PI / 2 + sd * i / 12 * Math.PI, filo = (i % 2 ? 1 : .86), r = R * lerp(filo, 1, gasta) * (1 - .12 * Math.exp(-Math.pow((i - 0) / 1.6, 2)) * gasta); ctx.lineTo(Math.cos(an) * r * 1.1, Math.sin(an) * r * .85); }
    ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  }
  // la grieta desde arriba
  const gr = gasta; trazo([[0, -R * .85], [-10, -R * .5], [8, -R * .15], [-6, R * .2], [4, R * .55], [0, R * .85]], gr, a, 3.5);
  // gotas que caen sobre la roca
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.3, k / 4), y = lerp(-280, -R * .85 - 6, ei(q)); disco(0, y, 9, ap(u, m, .25) * (1 - pr(q, .95, 1))); if (q > .9) aro(0, -R * .85, 10 + (q - .9) * 400, ap(u, m) * (1 - pr(q, .9, 1)) * .7, 2.5, Math.PI, TAU_); }
  } finally { ctx.restore(); }
};

// 4 · Zen: muchas cosas girando alrededor de la cabeza; se van y queda un solo tazón; el círculo zen se traza.
G.f080_zen = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), va = eio(P_(u, m - .1, m + .5)), enso = eo(P_(u, m + .2, d * .9)), base = 160;
  // el monito sentado (piernas cruzadas)
  const mx = 0, sit = (al) => { disco(mx, base - 120, 17, al); linea(mx, base - 102, mx, base - 40, al, 5); ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - 52, base - 22); ctx.quadraticCurveTo(mx, base - 4, mx + 52, base - 22); ctx.stroke(); ctx.beginPath(); ctx.moveTo(mx, base - 40); ctx.lineTo(mx - 50, base - 22); ctx.moveTo(mx, base - 40); ctx.lineTo(mx + 50, base - 22); ctx.stroke(); ctx.restore(); linea(mx, base - 88, mx - 34, base - 52 + 18 * va, al, 5); linea(mx, base - 88, mx + 34, base - 52 + 18 * va, al, 5); };
  ctx.save(); ctx.translate(0, base); ctx.scale(1.45, 1.45); ctx.translate(0, -base); sit(a); ctx.restore();
  // las cosas que giran (antes) — teléfono, reloj, hoja, sobre
  for (let i = 0; i < 6; i++) { const an = u * (1.8 + i * .15) + i / 6 * TAU_, r = 200 + 15 * Math.sin(u * 3 + i), x = Math.cos(an) * r * (1 + va * .8), y = base - 190 + Math.sin(an) * r * .75 * (1 + va * .8) - va * 40, al = a * (1 - va);
    if (al < .01) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.globalAlpha = al;
    if (i % 3 === 0) { rr(-16, -26, 32, 52, 6); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke(); } else if (i % 3 === 1) { reloj(0, 0, 22, u * 8, 1, 3); } else { rr(-26, -18, 52, 36, 4); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke(); linea(-26, -18, 0, 2, 1, 3); linea(26, -18, 0, 2, 1, 3); }
    ctx.restore(); }
  // un solo tazón delante
  const tz = ap(u, m + .1, .3); if (tz > 0) { ctx.save(); ctx.translate(0, base - 30); ctx.scale(1.4, 1.4); ctx.globalAlpha = tz; ctx.beginPath(); ctx.moveTo(-46, -20); ctx.quadraticCurveTo(-46, 22, 0, 24); ctx.quadraticCurveTo(46, 22, 46, -20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4.5; ctx.stroke(); for (let i = 0; i < 3; i++) { const q = cic_(u, .6, i / 3); trazo([[-14 + i * 14, -28 - q * 50], [-8 + i * 14 + Math.sin(u * 3 + i) * 6, -40 - q * 50]], 1, (1 - q) * .6, 3); } ctx.restore(); }
  // el círculo zen (ensō): trazo grueso que se dibuja y queda abierto
  if (enso > 0) { const a0 = -2.2; ctx.save(); ctx.strokeStyle = fg(.9); ctx.lineCap = 'round'; for (let i = 0; i < 60 * enso; i++) { const t0 = a0 + i / 60 * 5.7, t1 = t0 + 5.7 / 60; ctx.lineWidth = 12 - 9 * (i / 60) + 2 * Math.sin(i * .7); ctx.beginPath(); ctx.arc(0, base - 100, 215, t0, t1 + .01); ctx.stroke(); } ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Kierkegaard: frente a tres puertas, la espiral del vértigo gira sobre su cabeza; «es porque eres libre» → las puertas se abren con luz.
G.f080_kierkegaard = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), base = 210, tr = m + (d - m) * .5, abre = eio(P_(u, tr, tr + .5)), vert = ap(u, m * .5, .3) * (1 - abre * .85);
  linea(-270, base, 270, base, a * .5, 3);
  for (let i = 0; i < 3; i++) { const x = -170 + i * 170, w = 104, h = 210, y = base - h, ab = abre * (i === 1 ? 1 : .75);
    rr(x - w / 2, y, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); if (ab > 0) { ctx.fillStyle = fg(.55 * ab); ctx.fill(); }
    ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    // la hoja de la puerta que gira hacia afuera
    const pw = w * (1 - ab * .82); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2 + pw, y - ab * 14); ctx.lineTo(x - w / 2 + pw, base + ab * 14); ctx.lineTo(x - w / 2, base); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(x - w / 2 + pw - 14, base - h / 2, 5, a);
    if (ab > 0) for (let k = 0; k < 4; k++) { const sp = (k - 1.5) * .25; linea(x, y + h * .5, x + Math.sin(sp) * 140, y + h * .5 + 160 + k * 4, ab * .25, 3); }
  }
  // el monito de espaldas, chiquito frente a las puertas
  const mx = 0, my = base + 50, tiem = Math.sin(u * 17) * 3 * vert; monito(mx + tiem, my, { s: 1.25, a, brazos: lerp(-.2, .8, abre) });
  // la espiral del vértigo
  if (vert > .01) { const cx = mx, cy = my - 145, pts = []; for (let i = 0; i <= 80; i++) { const t = i / 80, an = t * 14 + u * 5, r = 6 + t * 52; pts.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r * .5]); } trazo(pts, 1, vert, 3.5); }
  // la luz de la libertad
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, base - 105, 150 + q * 120, abre * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 6 · Spinoza: la emoción es un nudo que tiembla dentro de la cabeza; pasa la lupa (entenderla) y el nudo se desenreda en una línea tranquila.
G.f080_spinoza = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), lupa = P_(u, m - .1, m + (d - m) * .6), calma = eio(P_(u, m + .2, m + (d - m) * .75)), hx = 0, hy = -10;
  // la cabeza de perfil
  ctx.beginPath(); ctx.moveTo(-120, 230); ctx.lineTo(-110, 120); ctx.bezierCurveTo(-200, 40, -170, -200, 0, -205); ctx.bezierCurveTo(140, -205, 185, -90, 170, -10); ctx.lineTo(205, 45); ctx.lineTo(170, 60); ctx.bezierCurveTo(180, 110, 160, 140, 110, 135); ctx.lineTo(100, 230);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // el nudo (emoción) → línea suave
  const pts = []; for (let i = 0; i <= 140; i++) { const t = i / 140, x = lerp(-110, 120, t), caos = (1 - calma); const y = hy + Math.sin(t * 40 + u * 9) * 55 * caos * Math.sin(t * Math.PI) + Math.cos(t * 23 - u * 7) * 40 * caos * Math.sin(t * Math.PI) + Math.sin(t * TAU_ * 1.5 + u * 2) * 14 * calma; const xx = x + Math.cos(t * 37 + u * 8) * 50 * caos * Math.sin(t * Math.PI); pts.push([xx, y]); }
  trazo(pts, eo(P_(u, .05, .6)), a, lerp(3.5, 5, calma));
  if (calma < .5) for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + u * 3; linea(hx + Math.cos(an) * 120, hy + Math.sin(an) * 85, hx + Math.cos(an) * 140, hy + Math.sin(an) * 100, a * (1 - calma * 2) * .6, 3); }
  // la lupa que pasa
  const lx = lerp(-260, 20, eio(lupa)) + Math.sin(u * 2) * 8, ly = hy + 10 - Math.sin(lupa * Math.PI) * 30, la = ap(u, m - .1, .3);
  if (la > 0) { aro(lx, ly, 72, la, 6); disco(lx, ly, 70, 1, fg(.06 * la)); linea(lx + 52, ly + 52, lx + 120, ly + 120, la, 11); aro(lx - 20, ly - 22, 40, la * .4, 3, -2.6, -1.6); }
  if (calma > .9) for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(hx, hy, 110 + q * 80, .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 7 · Confucio: piezas tiradas que se acomodan de adentro hacia afuera: tú, tu casa y luego el pueblo entero.
G.f080_confucio = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), base = 200, t1 = m, t2 = m + (d - m) * .33, t3 = m + (d - m) * .62, k1 = eio(P_(u, t1, t1 + .4)), k2 = eio(P_(u, t2, t2 + .45)), k3 = eio(P_(u, t3, t3 + .5));
  linea(-280, base, 280, base, a * .5, 3);
  // ayuda: una línea que llega desde un lugar desordenado a su lugar
  const pieza = (x0, y0, x1, y1, r0, k, al = 1) => { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); return [x, y, r0 * (1 - k)]; };
  const des = (i, j) => [(hash(i, j, 1) - .5) * 480, -230 + hash(i, j, 2) * 360, (hash(i, j, 3) - .5) * 3];
  // 1) tú: el monito se endereza
  monito(0, base, { s: 1.35, a, inc: lerp(.5 * Math.sin(u * 3), 0, k1) });
  if (k1 > 0) aro(0, base - 60, 70 + 5 * Math.sin(u * 4), k1 * .4 * (1 - k2), 3);
  // 2) tu casa: paredes y techo que se acomodan alrededor
  const casa = [[-95, base, -95, base - 150], [95, base, 95, base - 150], [-115, base - 150, 0, base - 245], [115, base - 150, 0, base - 245]];
  casa.forEach(([x0, y0, x1, y1], i) => { const [dx, dy, dr] = des(i, 7), cx0 = (x0 + x1) / 2, cy0 = (y0 + y1) / 2, k = clamp(k2 * 1.3 - i * .1), cx = lerp(dx, cx0, k), cy = lerp(dy, cy0, k), r = dr * (1 - k), L = Math.hypot(x1 - x0, y1 - y0) / 2, an = Math.atan2(y1 - y0, x1 - x0) + r;
    linea(cx - Math.cos(an) * L, cy - Math.sin(an) * L, cx + Math.cos(an) * L, cy + Math.sin(an) * L, a * lerp(.4, 1, k), 5 + k); });
  // 3) lo demás: casitas a los lados que se alinean
  for (let i = 0; i < 4; i++) { const sd = i < 2 ? -1 : 1, j = i % 2, x1 = sd * (170 + j * 72), [dx, dy, dr] = des(i, 9), k = clamp(k3 * 1.3 - j * .15), x = lerp(dx, x1, k), y = lerp(dy, base - 40, k);
    ctx.save(); ctx.translate(x, y); ctx.rotate(dr * (1 - k)); ctx.beginPath(); ctx.moveTo(-28, 40); ctx.lineTo(-28, 0); ctx.lineTo(0, -26); ctx.lineTo(28, 0); ctx.lineTo(28, 40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * lerp(.4, 1, k)); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  // brillo de orden al terminar
  if (k3 > .9) for (let i = 0; i < 3; i++) { const q = cic_(u, .6, i / 3); linea(-280 + q * 560, base + 18, -240 + q * 560, base + 18, .6 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f080_epicuro: [['caida', .1, .3], ['pop', 'm', .3], ['campanilla', .75, .3]],
  f080_cinismo: [['tijeras', 'm', .35], ['viento', .55, .3], ['resorte', .7, .25]],
  f080_tao: [['burbujas', .1, .3], ['cristal', .85, .35]],
  f080_zen: [['engranes', .1, .25], ['campana', 'm', .35], ['papel', .6, .25]],
  f080_kierkegaard: [['subida', .2, .3], ['puerta', .72, .3], ['ascenso', .75, .3]],
  f080_spinoza: [['zumbido', .1, .25], ['escaner', 'm', .3], ['acierto', .8, .3]],
  f080_confucio: [['pop', 'm', .3], ['metal', .55, .3], ['acierto', .8, .3]],
});
