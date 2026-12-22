// Gráficos de «7 palabras que esconden una historia» (serie filosofía, bloque D, 12 dic 2026).

const f248_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };

// 1 · Salario: una balanza. A la izquierda cae sal y se hace un montón; a la derecha, la bolsa de la paga. En m la balanza queda pareja: sal = paga.
G.f248_salario = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), llena = eio(P_(u, .3, m)), PY = -110, L = 185, cuelga = 120;
  const ang = lerp(.3, 0, llena) + .025 * Math.sin(u * 3.2) * (1 - llena * .6);
  // poste y base
  linea(0, PY, 0, 215, a, 5); linea(-90, 215, 90, 215, a, 5); disco(0, PY, 10, a);
  const ex = L * Math.cos(ang), ey = L * Math.sin(ang);
  linea(-ex, PY - ey, ex, PY + ey, a, 6);
  const plato = (x, y) => { linea(x, y, x - 60, y + cuelga, a * .7, 2.5); linea(x, y, x + 60, y + cuelga, a * .7, 2.5);
    ctx.beginPath(); ctx.moveTo(x - 75, y + cuelga); ctx.quadraticCurveTo(x, y + cuelga + 45, x + 75, y + cuelga); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 4.5); return [x, y + cuelga]; };
  const [lx, ly] = plato(-ex, PY - ey), [rx, ry] = plato(ex, PY + ey);
  // el montón de sal
  const h = 70 * llena; if (h > 2) { ctx.beginPath(); ctx.moveTo(lx - 62, ly); ctx.quadraticCurveTo(lx, ly - h * 2, lx + 62, ly); ctx.closePath(); ctx.fillStyle = fg(.2); ctx.fill(); f248_tr(a, 3.5);
    for (let k = 0; k < 14; k++) { const px = lx + (hash(k, 1) - .5) * 90, top = ly - h * (1 - Math.pow((px - lx) / 64, 2)); disco(px, lerp(ly - 4, top + 4, hash(k, 2)), 3, a * .7); } }
  // la sal que cae
  const cae = u < m + .3 ? 1 : sal(u, m + .3, .3);
  for (let k = 0; k < 10; k++) { const q = cic_(u, 1.4, k / 10), gy = lerp(-250, ly - h, q); disco(lx + (hash(k, 5) - .5) * 16, gy, 4, a * cae * (1 - q * .3)); }
  // la bolsa de la paga
  const bx = rx, by = ry; ctx.beginPath(); ctx.moveTo(bx - 22, by - 70); ctx.quadraticCurveTo(bx - 60, by - 30, bx - 48, by - 4); ctx.lineTo(bx + 48, by - 4); ctx.quadraticCurveTo(bx + 60, by - 30, bx + 22, by - 70); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12); ctx.fill(); f248_tr(a, 4);
  linea(bx - 26, by - 72, bx + 26, by - 72, a, 5); trazo([[bx - 10, by - 72], [bx - 22, by - 92]], 1, a, 3.5); trazo([[bx + 10, by - 72], [bx + 22, by - 92]], 1, a, 3.5);
  T('$', bx, by - 34, { z: 40, w: 800, a });
  mono_('SAL', lx, ly + 62, a * ap(u, .3), 26); mono_('PAGA', rx, ry + 62, a * ap(u, .4), 26);
  // en m: quedan parejas
  const igual = ap(u, m, .35); if (igual > 0) { T('=', 0, PY - 70, { z: 70, w: 800, a: igual }); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, PY, 30 + q * 90, igual * .4 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 2 · Compañero: dos monitos a los lados de una mesa con un pan que humea. En m el pan se parte y cada mitad va hacia uno.
G.f248_companero = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .05), parte = eio(P_(u, m, m + .55)), TY = 80;
  // la mesa
  linea(-170, TY, 170, TY, a, 5); linea(-140, TY, -140, 200, a, 4.5); linea(140, TY, 140, 200, a, 4.5); linea(-250, 200, 250, 200, a * .4, 3);
  // los dos
  for (const s of [-1, 1]) monito(s * 215, 200, { s: 1.45, a: a * ap(u, .15), brazos: lerp(-.2, .35, parte) + .08 * Math.sin(u * 3 + s) });
  // el pan
  const pan = (x, al, lado) => { ctx.save(); ctx.translate(x, TY - 38); if (lado) { ctx.beginPath(); ctx.rect(lado < 0 ? -110 : 0, -60, 110, 120); ctx.clip(); }
    ctx.beginPath(); ctx.ellipse(0, 0, 95, 36, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); f248_tr(al, 4.5);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 40 - 14, -14); ctx.quadraticCurveTo(k * 40, -22, k * 40 + 14, -10); f248_tr(al * .8, 3); }
    if (lado) linea(0, -34, 0, 34, al, 4); ctx.restore(); };
  if (parte <= 0) pan(0, a, 0); else { pan(-parte * 70, a, -1); pan(parte * 70, a, 1); for (let k = 0; k < 6; k++) { const q = clamp((u - m) / .9), g = hash(k, 3) * Math.PI + Math.PI; disco(Math.cos(g) * 60 * q, TY - 38 + Math.sin(g) * 40 * q + q * q * 60, 4, (1 - q) * .8); } }
  // el vapor
  for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3), x0 = (k - 1) * 40 + (k - 1) * parte * 60, pts = []; for (let i = 0; i <= 12; i++) { const s = i / 12; pts.push([x0 + Math.sin(s * 5 + u * 3 + k) * 10, TY - 80 - s * 90 - q * 40]); } trazo(pts, 1, a * .5 * Math.sin(q * Math.PI), 3); }
  mono_('CUM + PANIS', 0, -175, a * ap(u, .35), 28);
  } finally { ctx.restore(); }
};

// 3 · Músculo: un brazo que se flexiona; el bíceps crece y en m se ve que adentro corre un ratoncito.
G.f248_musculo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), flex = eio(P_(u, .2, m * .8)), b = lerp(10, 75, flex) * (1 + .08 * Math.sin(u * 5) * flex), rat = ap(u, m, .3);
  // el brazo
  ctx.beginPath(); ctx.moveTo(-230, 110); ctx.quadraticCurveTo(-40, 125, 120, 110); ctx.quadraticCurveTo(165, 95, 150, 40);
  ctx.lineTo(140, -120); ctx.lineTo(70, -120); ctx.lineTo(70, 10); ctx.quadraticCurveTo(-60, 10 - b * 2, -230, 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 5);
  // el puño
  rr(52, -200, 108, 86, 26); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 5); for (let k = 1; k < 4; k++) linea(52 + k * 27, -200, 52 + k * 27, -175, a * .7, 3);
  // el ratoncito que corre adentro
  if (rat > 0) { const rx = -80 + 48 * Math.sin(u * 3.2), dir = Math.cos(u * 3.2) >= 0 ? 1 : -1, ry = 38 - b * .55;
    ctx.save(); ctx.translate(rx, ry); ctx.scale(dir * rat * 1.3, rat * 1.3);
    ctx.beginPath(); ctx.ellipse(0, 0, 36, 20, 0, 0, TAU_); ctx.fillStyle = fg(.15); ctx.fill(); f248_tr(1, 3.5);
    ctx.beginPath(); ctx.moveTo(30, -10); ctx.lineTo(58, 2); ctx.lineTo(30, 12); f248_tr(1, 3.5); disco(46, -2, 3, 1); aro(26, -20, 10, 1, 3);
    const pts = []; for (let i = 0; i <= 14; i++) { const s = i / 14; pts.push([-34 - s * 50, Math.sin(s * 6 + u * 9) * 8]); } trazo(pts, 1, 1, 3);
    for (const p of [-14, 14]) linea(p, 18, p + 6 * Math.sin(u * 18 + p), 28, 1, 3); ctx.restore(); }
  // líneas de fuerza
  for (let k = 0; k < 3; k++) { const g = -2.2 + k * .35; linea(-60 + Math.cos(g) * (b + 60), 10 - b + Math.sin(g) * (b + 40), -60 + Math.cos(g) * (b + 80), 10 - b + Math.sin(g) * (b + 60), a * flex * (.5 + .4 * Math.sin(u * 8 + k)), 3); }
  mono_('MUSCULUS', -60, 185, a * ap(u, .3), 28); mono_('= RATONCITO', -60, 225, rat * .8, 24);
  } finally { ctx.restore(); }
};

// 4 · Cálculo: piedritas caen una por una sobre una tablilla y un número las cuenta. En m se acomodan en filas y el total late.
G.f248_calculo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), N = 9, cada = (m * .85 - .25) / N, ord = eio(P_(u, m, m + .5));
  // la tablilla
  rr(-230, 20, 460, 170, 18); ctx.fillStyle = fg(.05); ctx.fill(); f248_tr(a, 4.5); for (let k = 1; k < 3; k++) linea(-215, 20 + k * 57, 215, 20 + k * 57, a * .35, 2.5);
  let n = 0;
  for (let i = 0; i < N; i++) { const t0 = .25 + i * cada, q = P_(u, t0, t0 + .35); if (q <= 0) continue; n++;
    const sx = -180 + hash(i, 7) * 360, sy = 48 + hash(i, 8) * 110, fx = -160 + (i % 5) * 80, fy = 50 + Math.floor(i / 5) * 60;
    const x = lerp(sx, fx, ord), y = lerp(lerp(-260, sy, eo(q)) - Math.sin(q * Math.PI) * 0, fy, ord), r = 19 + hash(i, 9) * 5;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * .78, hash(i, 2) * 2, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 + .25 * Math.max(0, Math.sin(u * 4 - i * .7)) * ord); ctx.fill(); f248_tr(a, 3.5);
    if (q > .9 && q < 1) aro(x, y, r + 10, (1 - q) * 6, 2.5); }
  // el número que cuenta
  T(String(n), 0, -95, { z: 150, w: 800, a: a * (n ? 1 : .3) * (ord > 0 ? pulso(u, m, .4, .15) : 1) });
  mono_('CALCULUS', 0, -195, a * ap(u, .3), 28);
  } finally { ctx.restore(); }
};

// 5 · Hipócrita: un escenario con telones; una máscara sonriente tapa la cara. En m la máscara se aparta: detrás, otra cara.
G.f248_hipocrita = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), quita = eio(P_(u, m, m + .6)), CY = 0;
  // telones
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 250, -200); for (let i = 0; i <= 20; i++) { const y = -200 + i * 21; ctx.lineTo(s * (170 + 18 * Math.sin(i * .9 + u * 1.5)), y); } ctx.lineTo(s * 250, 220); f248_tr(a * .7, 4); for (let k = 0; k < 3; k++) linea(s * (200 + k * 16), -200, s * (195 + k * 16), 220, a * .3, 2.5); }
  linea(-250, -200, 250, -200, a, 5); linea(-250, 220, 250, 220, a, 5);
  // la cara de atrás (seria)
  aro(0, CY, 105, a, 5); disco(-36, CY - 20, 8, a); disco(36, CY - 20, 8, a); linea(-34, CY + 50, 34, CY + 50, a, 5);
  // la máscara
  const mx = lerp(0, 150, quita), my = lerp(0, 30, quita) + 5 * Math.sin(u * 2.5), rot = lerp(0, .45, quita), ms = lerp(1, .62, quita);
  ctx.save(); ctx.translate(mx, CY + my); ctx.rotate(rot); ctx.scale(ms, ms);
  linea(60, 80, 95, 200, a, 5);
  ctx.beginPath(); ctx.moveTo(0, -112); ctx.bezierCurveTo(85, -112, 115, -40, 100, 30); ctx.bezierCurveTo(85, 95, 35, 118, 0, 118); ctx.bezierCurveTo(-35, 118, -85, 95, -100, 30); ctx.bezierCurveTo(-115, -40, -85, -112, 0, -112); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14); ctx.fill(); f248_tr(a, 5);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 38, -22, 20, 11, s * .25, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 3.5); }
  ctx.beginPath(); ctx.moveTo(-50, 38); ctx.quadraticCurveTo(0, 95, 50, 38); ctx.quadraticCurveTo(0, 70, -50, 38); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 4);
  ctx.restore();
  mono_('HYPOKRITÉS', 0, -235, a * ap(u, .35), 26);
  } finally { ctx.restore(); }
};

// 6 · Planeta: un cielo de estrellas quietas que titilan; un planeta lo cruza dando un rizo, dejando su rastro. En m las estrellas fijas se unen en constelación y él sigue vagando.
G.f248_planeta = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), cons = ap(u, m, .5);
  const E = []; for (let i = 0; i < 26; i++) E.push([(hash(i, 11) - .5) * 500, (hash(i, 12) - .5) * 400 - 20]);
  // constelación (en m)
  if (cons > 0) { const C = [[0, 4], [4, 9], [9, 13], [13, 17], [2, 7], [7, 15]]; for (const [i, j] of C) { const q = eo(P_(u, m + .05 * i, m + .5)); linea(E[i][0], E[i][1], lerp(E[i][0], E[j][0], q), lerp(E[i][1], E[j][1], q), cons * .5, 2.5); } }
  E.forEach(([x, y], i) => { const tw = .5 + .5 * Math.sin(u * 3 + i * 1.7); disco(x, y, 3.5 + 2 * tw, a * (.5 + .5 * tw)); });
  // el planeta errante: avanza y da un rizo (retrógrado)
  const pos = s => [-220 + 440 * s - 60 * Math.sin(s * TAU_ * 2), 10 - 70 * Math.cos(s * TAU_ * 2) * .8 + 40 * s];
  const S = P_(u, 0, d * 1.02), pts = []; for (let i = 0; i <= 60; i++) { const s = S * i / 60; pts.push(pos(s)); }
  trazo(pts, 1, a * .55, 3); const [px, py] = pos(S);
  ctx.beginPath(); ctx.arc(px, py, 18, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); aro(px, py, 18, a, 4.5); ctx.save(); ctx.beginPath(); ctx.ellipse(px, py, 34, 9, -.35, 0, TAU_); f248_tr(a, 3); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(px, py, 24 + q * 40, a * .35 * (1 - q), 2.5); }
  mono_('PLANÉTES', 0, 220, a * ap(u, .3), 28); mono_('= ERRANTE', 0, 258, cons * .8, 24);
  } finally { ctx.restore(); }
};

// 7 · Mentor: al fondo el barco de Ulises se aleja; adelante, Mentor lleva de la mano al hijo. En m Mentor señala el camino y los dos avanzan.
G.f248_mentor = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), vete = eio(P_(u, .1, m)), guia = ap(u, m, .35), anda = eio(P_(u, m + .2, d)), HY = -60;
  // el mar al fondo y el barco que se va
  for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 30; i++) { const x = 20 + i * 8; pts.push([x, HY + k * 22 + Math.sin(x * .05 + u * 2 + k) * 4]); } trazo(pts, 1, a * (.6 - k * .25), 3); }
  { const bx = lerp(80, 220, vete), s = lerp(1.3, .55, vete), by = HY - 4 + Math.sin(u * 2.5) * 2; ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(42, 24); ctx.lineTo(-42, 24); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f248_tr(a, 4.5);
    linea(0, 0, 0, -100, a, 4); ctx.beginPath(); ctx.moveTo(4, -96); ctx.quadraticCurveTo(50, -60, 4, -14); ctx.closePath(); f248_tr(a, 4); ctx.restore(); }
  // el camino (en m)
  const GY = 200; linea(-260, GY, 260, GY, a * .4, 3);
  if (guia > 0) { ctx.save(); ctx.setLineDash([12, 12]); ctx.lineDashOffset = -u * 30; ctx.beginPath(); ctx.moveTo(-60, GY - 10); ctx.bezierCurveTo(40, GY - 20, 110, GY - 70, 170, GY - 160); f248_tr(guia * .7, 3.5); ctx.restore(); flecha(150, GY - 125, 185, GY - 180, eo(guia), guia, 5); }
  // Mentor y el hijo de la mano
  const dx = anda * 60, paso = anda > 0 && anda < 1 ? Math.sin(u * 9) * .06 : 0, mx = -190 + dx, hx = -95 + dx;
  monito(mx, GY, { s: 2.2, a, inc: paso, brazos: lerp(0, .9, guia) });
  monito(hx, GY, { s: 1.35, a, inc: -paso, brazos: .3 });
  linea(mx + 2.2 * 18, GY - 2.2 * 34, hx - 1.35 * 18, GY - 1.35 * 34, a, 4);
  mono_('MENTOR = GUÍA', 0, -215, guia * .9, 26);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f248_salario: [['caida', .15, .3], ['acierto', 'm', .3]],
  f248_companero: [['rasgar', 'm', .3], ['pop', .85, .25]],
  f248_musculo: [['subida', .15, .25], ['pasos', 'm', .3]],
  f248_calculo: [['pasos', .2, .3], ['contador', .4, .25], ['acierto', 'm', .3]],
  f248_hipocrita: [['papel', .15, .25], ['ojo', 'm', .35]],
  f248_planeta: [['radar', .1, .25], ['campanilla', 'm', .3]],
  f248_mentor: [['viento', .1, .25], ['ascenso', 'm', .3]],
});
