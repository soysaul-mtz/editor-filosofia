// Gráficos de «7 tácticas de manipulación que NO conoces» (serie filosofía, bloque C, f169).

// corazón de línea centrado en (x, y), tamaño s
const f169_corazon = (x, y, s, al, relleno = 0, giro = 0) => { if (al <= .003 || s <= .5) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro);
  ctx.beginPath(); ctx.moveTo(0, s * .55); ctx.bezierCurveTo(-s * 1.25, -s * .2, -s * .55, -s * 1.15, 0, -s * .45); ctx.bezierCurveTo(s * .55, -s * 1.15, s * 1.25, -s * .2, 0, s * .55); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
// espiral de mareo
const f169_espiral = (x, y, r, giro, al) => { if (al <= .003) return; const pts = []; for (let i = 0; i <= 60; i++) { const k = i / 60, an = giro + k * 13; pts.push([x + Math.cos(an) * r * k, y + Math.sin(an) * r * k * .6]); } trazo(pts, 1, al, 3.5); };
// globo de diálogo
const f169_globo = (x, y, w, h, al, cola = 1) => { if (al <= .003) return; rr(x - w / 2, y - h / 2, w, h, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + cola * 10, y + h / 2 - 2); ctx.lineTo(x + cola * 34, y + h / 2 + 26); ctx.lineTo(x + cola * 34, y + h / 2 - 2); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); };

// 1 · Luz de gas: el farol se va apagando; en la cabeza de quien lo vio, el recuerdo se tacha y queda un «?»… al final, mareo.
G.f169_luzdegas = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), apaga = eio(P_(u, .3, d * .75)), fl = .85 + .15 * Math.sin(u * 17) * Math.sin(u * 5.3), br = lerp(1, .12, apaga) * fl, rem = d * .62;
  // el farol
  const fx = -120, fy = -70;
  linea(-215, 205, 215, 205, a * .4, 3); linea(fx, 205, fx, fy + 55, a, 6); linea(fx - 30, 205, fx + 30, 205, a, 6);
  ctx.beginPath(); ctx.moveTo(fx - 42, fy - 45); ctx.lineTo(fx + 42, fy - 45); ctx.lineTo(fx + 30, fy + 50); ctx.lineTo(fx - 30, fy + 50); ctx.closePath(); ctx.fillStyle = fg(.04 + .22 * br * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  trazo([[fx - 52, fy - 45], [fx, fy - 82], [fx + 52, fy - 45]], ap(u, .1), a, 5);
  const h = 30 * (.3 + .7 * br); ctx.beginPath(); ctx.moveTo(fx, fy + 30 - h * 1.6); ctx.quadraticCurveTo(fx + 15, fy + 12, fx, fy + 32); ctx.quadraticCurveTo(fx - 15, fy + 12, fx, fy + 30 - h * 1.6); ctx.fillStyle = fg(.9 * a); ctx.fill();
  for (let k = 0; k < 9; k++) { const an = -2.6 + k * .65, r0 = 72, r1 = 72 + 50 * br; linea(fx + Math.cos(an) * r0, fy + Math.sin(an) * r0, fx + Math.cos(an) * r1, fy + Math.sin(an) * r1, a * .75 * br, 3.5); }
  // quien lo vio
  const mx = 120, tamb = ap(u, rem) * Math.sin(u * 7) * .08;
  monito(mx, 205, { s: 1.25, a, inc: tamb, brazos: lerp(0, .5, ap(u, rem)) });
  // su recuerdo
  const bx = 120, by = -60, bm = rebote(u, .25, .35);
  if (bm > 0) { ctx.save(); ctx.translate(bx, by); ctx.scale(bm, bm);
    aro(0, 0, 72, a, 4); disco(-28, 88, 9, a); disco(-14, 108, 6, a);
    const vivo = 1 - ap(u, d * .45);
    rr(-12, -26, 24, 34, 4); ctx.strokeStyle = fg(a * (.4 + .6 * vivo)); ctx.lineWidth = 3.5; ctx.stroke(); linea(0, 8, 0, 34, a * (.4 + .6 * vivo), 3.5);
    for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u; linea(Math.cos(an) * 30, -10 + Math.sin(an) * 30, Math.cos(an) * 42, -10 + Math.sin(an) * 42, a * vivo * .8, 3); }
    tache(0, 0, 40, P_(u, d * .3, d * .45), a, 6);
    ctx.restore(); }
  T('?', bx, by + 2, { z: 80, w: 800, a: a * ap(u, d * .48) * (.75 + .25 * Math.sin(u * 6)) });
  f169_espiral(mx, 205 - 1.25 * 110, 40, u * 5, a * ap(u, rem));
  } finally { ctx.restore(); }
};

// 2 · Bombardeo de amor: llueven corazones y regalos sobre el monito… y en el remate se vuelven los barrotes de una jaula.
G.f169_bombardeo = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .6, jaula = eio(P_(u, rem, rem + .6)), suelo = 205;
  linea(-220, suelo, 220, suelo, a * .4, 3);
  // lo que cae
  for (let i = 0; i < 16; i++) { const t0 = .1 + i * (rem - .3) / 16, p = P_(u, t0, t0 + .7); if (p <= 0) continue;
    const x = (hash(i, 3, 1) - .5) * 360, xf = x * .55, e = ei(p), y = lerp(-170, suelo - 22 - (i % 4) * 20, e), xx = lerp(x, xf + (hash(i, 7, 2) - .5) * 40, e);
    const s = 20 + 8 * hash(i, 5, 3), viejo = lerp(1, .55, jaula), gi = (1 - e) * Math.sin(u * 3 + i) * .5;
    if (i % 4 === 3) { ctx.save(); ctx.translate(xx, y); ctx.rotate(gi); rr(-s * .8, -s * .7, s * 1.6, s * 1.4, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * viejo); ctx.lineWidth = 3.5; ctx.stroke(); linea(0, -s * .7, 0, s * .7, a * viejo, 3); linea(-s * .8, 0, s * .8, 0, a * viejo, 3); ctx.restore(); }
    else f169_corazon(xx, y, s, a * viejo, .25, gi); }
  // el monito
  const empuja = ap(u, rem + .5);
  monito(empuja * 40 * Math.sin(u * 3), suelo, { s: 1.35, a, brazos: lerp(.9 * (.5 + .5 * Math.sin(u * 4)), -.1, empuja), inc: empuja * .08 * Math.sin(u * 3) });
  // la jaula
  const top = -90, xs = [-150, -100, -50, 0, 50, 100, 150];
  xs.forEach((x, k) => { const p = P_(jaula, k * .06, .6 + k * .06); if (p <= 0) return; const yTop = top + 20 * (1 - Math.cos(x / 150 * 1.2)) - 30 * Math.cos(x / 150 * 1.4); linea(x, yTop, x, lerp(yTop, suelo, eo(p)), a, 5); });
  if (jaula > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const x = -150 + i * 10; pts.push([x, top + 20 * (1 - Math.cos(x / 150 * 1.2)) - 30 * Math.cos(x / 150 * 1.4)]); } trazo(pts, eo(jaula), a, 5); linea(-165, suelo, 165, suelo, a * jaula, 6);
    aro(0, top - 32, 14, a * jaula, 4); }
  f169_corazon(0, top - 75, 26 * (1 + .1 * Math.sin(u * 6)), a * ap(u, rem + .3), .6);
  } finally { ctx.restore(); }
};

// 3 · Portazo en la cara: llega con una caja enorme, la puerta se cierra con «NO»; luego ofrece la cajita… y esa era la que quería.
G.f169_portazo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), suelo = 205, cierra = eoe(P_(u, m * .42, m * .42 + .2)), chica = rebote(u, m * .62, .35), grande = 1 - eio(P_(u, m * .5, m * .62)), rem = ap(u, m);
  linea(-230, suelo, 230, suelo, a * .4, 3);
  // marco y puerta
  const X0 = -220, X1 = -60, Y0 = -150; rr(X0, Y0, X1 - X0, suelo - Y0, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  const w = lerp(26, X1 - X0 - 8, cierra), sesgo = lerp(28, 0, cierra);
  ctx.beginPath(); ctx.moveTo(X0 + 4, Y0 + 4); ctx.lineTo(X0 + 4 + w, Y0 + 4 - sesgo); ctx.lineTo(X0 + 4 + w, suelo + sesgo * .3); ctx.lineTo(X0 + 4, suelo); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(X0 + w - 14, 40, 7, a * cierra);
  T('NO', X0 + 4 + w / 2, -40, { z: 64, w: 800, a: a * ap(u, m * .44) * cierra });
  if (cierra > 0 && cierra < 1 || entre(u, m * .42 + .2, m * .42 + .55, .05)) for (let k = 0; k < 5; k++) { const an = -1 + k * .5; linea(X1 + 10 + Math.cos(an) * 10, 0 + Math.sin(an) * 100, X1 + 10 + Math.cos(an) * 40, Math.sin(an) * 130, a * .7, 3); }
  // quien pide
  const mx = 120; monito(mx, suelo, { s: 1.25, a, brazos: .45 });
  // la caja enorme
  const gs = rebote(u, .15, .4) * grande; if (gs > .01) { ctx.save(); ctx.translate(mx, -20); ctx.scale(gs, gs); rr(-95, -110, 190, 180, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-95, -60, 95, -60, a * .5, 3); T('×100', 0, 10, { z: 54, w: 800, a }); ctx.restore(); }
  // la cajita
  if (chica > 0) { ctx.save(); ctx.translate(mx, 40); ctx.scale(chica * (1 + .06 * Math.sin(u * 6) * rem), chica * (1 + .06 * Math.sin(u * 6) * rem)); rr(-38, -32, 76, 60, 8); ctx.fillStyle = bg(1); ctx.fill(); if (rem) { ctx.fillStyle = fg(.3 * rem * a); ctx.fill(); } ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); T('×1', 0, -2, { z: 34, w: 800, a }); ctx.restore(); }
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u; linea(mx + Math.cos(an) * 62, 40 + Math.sin(an) * 62, mx + Math.cos(an) * 80, 40 + Math.sin(an) * 80, a * rem * .7, 3); }
  palomita(mx, -70, 30, P_(u, m + .1, m + .4), a, 8);
  } finally { ctx.restore(); }
};

// 4 · Chantaje emocional: un títere; sus tres hilos dicen MIEDO, OBLIGACIÓN y CULPA, y la cruceta lo mueve a su gusto.
G.f169_chantaje = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), rem = d * .6, fuerza = lerp(.18, .42, ap(u, rem, .4)), th = Math.sin(u * 2.6) * fuerza, cx = 0, cy = -170, L = 170;
  const Lp = [cx - L * Math.cos(th), cy - L * Math.sin(th)], Rp = [cx + L * Math.cos(th), cy + L * Math.sin(th)], C = [cx, cy - 10 * Math.sin(u * 2.6 + 1)];
  // la cruceta
  linea(Lp[0], Lp[1], Rp[0], Rp[1], a, 9); linea(0, cy - 40, 0, cy + 22, a, 7);
  // el títere
  const hy = -20 + (C[1] - cy) * 1.4, hL = [-80, 70 + (Lp[1] - cy) * 1.5], hR = [80, 70 + (Rp[1] - cy) * 1.5], tor = [0, hy + 34], cad = [0, hy + 140], pie = Math.sin(u * 2.6) * 14;
  linea(Lp[0], Lp[1], hL[0], hL[1], a * .7, 2.5); linea(Rp[0], Rp[1], hR[0], hR[1], a * .7, 2.5); linea(C[0], C[1], 0, hy - 26, a * .7, 2.5);
  aro(0, hy, 26, a, 5); disco(-9, hy - 3, 3.5, a); disco(9, hy - 3, 3.5, a);
  linea(tor[0], tor[1] - 8, cad[0], cad[1], a, 6); linea(0, tor[1] + 6, hL[0], hL[1], a, 5); linea(0, tor[1] + 6, hR[0], hR[1], a, 5);
  linea(0, cad[1], -34 + pie, cad[1] + 85, a, 6); linea(0, cad[1], 34 + pie, cad[1] + 85, a, 6);
  // los nombres de los hilos
  const et = [['MIEDO', Lp, .15], ['OBLIGACIÓN', [0, cy - 40], .3], ['CULPA', Rp, .45]];
  et.forEach(([s, p, f]) => { const k = ap(u, d * f), pu = pulso(u, d * f, .3, .15); ctx.save(); ctx.translate(p[0], -232); ctx.scale(pu, pu); mono_(s, 0, 0, a * k, 24); ctx.restore(); disco(p[0], p[1], 7, a * k); });
  } finally { ctx.restore(); }
};

// 5 · Triangulación: el reflector de arriba deja de alumbrarte y alumbra a otra persona; los dos acaban brincando por la luz.
G.f169_triangulo = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), rem = d * .6, T0 = [0, -85], A = [-170, 185], B = [170, 185];
  // el triángulo
  trazo([A, T0, B, A], eo(P_(u, .05, .6)), a * .35, 3);
  // a quién alumbra: primero a ti, luego al otro, y al final va y viene
  const gira = eio(P_(u, d * .25, d * .45)), osc = ap(u, rem) * (Math.sin(u * 4) * .5 + .5);
  const k = lerp(gira, 1 - osc * .999, ap(u, rem)), tx = lerp(A[0], B[0], k);
  ctx.beginPath(); ctx.moveTo(T0[0], T0[1] + 10); ctx.lineTo(tx - 85, 195); ctx.lineTo(tx + 85, 195); ctx.closePath(); ctx.fillStyle = fg(.13 * a); ctx.fill();
  linea(T0[0], T0[1] + 10, tx - 85, 195, a * .5, 2); linea(T0[0], T0[1] + 10, tx + 85, 195, a * .5, 2);
  // los monitos
  monito(T0[0], T0[1], { s: 1.05, a, brazos: -.2 }); rr(-30, T0[1] + 2, 60, 22, 8); ctx.fillStyle = fg(a); ctx.fill();
  const salta = i => ap(u, rem) * Math.max(0, Math.sin(u * 8 + i * Math.PI)) * 28;
  monito(A[0], A[1] - salta(0), { s: 1.2, a, brazos: lerp(0, 1, ap(u, rem)) });
  monito(B[0], B[1] - salta(1), { s: 1.2, a, brazos: lerp(0, 1, ap(u, rem)) });
  mono_('TÚ', A[0], A[1] + 30, a * ap(u, .2), 24); mono_('OTRO', B[0], B[1] + 30, a * ap(u, .3), 24);
  // celos: rayitas encima de ti cuando te deja de alumbrar
  const celos = ap(u, d * .45) * (1 - ap(u, rem));
  for (let j = 0; j < 3; j++) { const x = A[0] - 30 + j * 30, y = A[1] - 175; trazo([[x, y], [x + 9, y - 12], [x - 5, y - 22], [x + 7, y - 34]], 1, a * celos * (.6 + .4 * Math.sin(u * 12 + j)), 3.5); }
  } finally { ctx.restore(); }
};

// 6 · Ley del hielo: él queda dentro de un bloque de hielo que se va formando; tú le hablas, nadie contesta… y acabas pidiendo perdón con un «?».
G.f169_hielo = (u, d) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), rem = d * .62, hielo = eio(P_(u, .15, d * .5)), suelo = 205;
  linea(-230, suelo, 230, suelo, a * .4, 3);
  // él, de espaldas, y el hielo que sube
  const ex = -120; monito(ex, suelo, { s: 1.25, a, brazos: -.25 });
  const X = ex - 85, W = 170, H = 250, Y = suelo - H, hh = H * hielo;
  ctx.save(); rr(X, suelo - hh, W, hh, 10); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (hielo > .05) { linea(X + 18, suelo - hh + 22, X + 18, suelo - hh + Math.min(hh - 20, 90), a * .6, 3); linea(X + 32, suelo - hh + 22, X + 32, suelo - hh + Math.min(hh - 20, 50), a * .4, 3);
    ctx.beginPath(); ctx.moveTo(X, suelo - hh); ctx.lineTo(X + 24, suelo - hh - 22); ctx.lineTo(X + W + 24, suelo - hh - 22); ctx.lineTo(X + W, suelo - hh); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke(); linea(X + W, suelo - hh, X + W, suelo, a * .2, 1); linea(X + W + 24, suelo - hh - 22, X + W + 24, suelo - 22, a * .8, 4); linea(X + W + 24, suelo - 22, X + W, suelo, a * .8, 4); }
  // copos
  for (let i = 0; i < 12; i++) { const q = cic_(u, .25, hash(i, 2, 1)), x = -220 + hash(i, 4, 2) * 440, y = -230 + q * 440, s = 7 + 5 * hash(i, 6, 3), al = a * .6 * Math.sin(q * Math.PI);
    for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3 + u; linea(x - Math.cos(an) * s, y - Math.sin(an) * s, x + Math.cos(an) * s, y + Math.sin(an) * s, al, 2.5); } }
  // tú le hablas
  const tx = 140; monito(tx, suelo, { s: 1.2, a, brazos: lerp(.35, -.3, ap(u, rem)), inc: ap(u, rem) * .12 });
  const hab = ap(u, .4) * (1 - ap(u, rem - .1));
  if (hab > 0) { f169_globo(tx - 10, -70, 120, 76, a * hab, -1); for (let k = 0; k < 3; k++) disco(tx - 45 + k * 35, -70, 8 * (1 + .3 * Math.sin(u * 8 - k)), a * hab); }
  const per = rebote(u, rem, .35); if (per > 0) { ctx.save(); ctx.translate(tx - 10, -70); ctx.scale(per, per); f169_globo(0, 0, 190, 76, a, -1); mono_('PERDÓN', 0, 0, a, 28); ctx.restore(); }
  T('?', tx + 70, -170, { z: 60, w: 800, a: a * ap(u, rem + .3) * (.7 + .3 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

// 7 · DARVO: tu flecha lo señala; él niega, ataca y se hace la víctima… y la flecha da la vuelta y te señala a ti.
G.f169_darvo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), suelo = 190, gira = eio(P_(u, m - .1, m + .45)), pasos = [m * .12, m * .42, m * .72];
  linea(-230, suelo, 230, suelo, a * .4, 3);
  // las tres letras de la táctica
  [['NIEGA', -165], ['ATACA', 0], ['VÍCTIMA', 165]].forEach(([s, x], i) => { const on = ap(u, pasos[i]), act = entre(u, pasos[i], i < 2 ? pasos[i + 1] : m + .3, .15);
    rr(x - 78, -215, 156, 50, 25); ctx.strokeStyle = fg(a * on * (.45 + .55 * act)); ctx.lineWidth = 3; ctx.stroke(); if (act) { ctx.fillStyle = fg(.18 * act * a); ctx.fill(); } mono_(s, x, -190, a * on * (.5 + .5 * act), 24); });
  // tú (izquierda) y él (derecha)
  const crece = entre(u, pasos[1], pasos[2], .2), victima = ap(u, pasos[2]) * (1 - .4 * gira), tu = 1 - .3 * gira;
  const niega = entre(u, pasos[0], pasos[1], .15) * Math.sin(u * 14) * .12;
  monito(-160, suelo, { s: 1.3 * tu, a, brazos: lerp(.5, -.2, gira), inc: gira * -.1 });
  monito(160, suelo, { s: 1.3 * (1 + .3 * crece - .25 * victima), a, brazos: lerp(0, 1, crece) - .3 * victima, inc: niega + victima * .15 });
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.4, k / 2), sy = suelo - 1.3 * (1 - .25 * victima) * 85; disco(160 + 10 + k * 8, sy + q * 50, 4, a * victima * (1 - q)); }
  // la flecha que acusa (gira y te señala)
  ctx.save(); ctx.translate(0, 20); ctx.rotate(gira * Math.PI);
  const L = lerp(0, 1, eo(P_(u, .1, .5))); flecha(-100, 0, 100, 0, L, a, 11);
  ctx.restore();
  T('?', -160, suelo - 1.3 * tu * 135, { z: 56, w: 800, a: a * ap(u, m + .5) * (.7 + .3 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f169_luzdegas: [['apagado', .4, .3], ['zumbido', .62, .25]],
  f169_bombardeo: [['pop', .1, .3], ['pop', .3, .3], ['cierre_metal', .62, .35]],
  f169_portazo: [['puerta', .27, .4], ['pop', .4, .3], ['acierto', 'm', .3]],
  f169_chantaje: [['cuerda', .15, .3], ['cuerda', .45, .3], ['cuerda', .6, .3]],
  f169_triangulo: [['interruptor', .25, .3], ['pasos', .6, .3]],
  f169_hielo: [['cristal', .1, .3], ['viento', .3, .25], ['pop', .62, .3]],
  f169_darvo: [['clic', .08, .3], ['golpe', .45, .3], ['vuelta', 'm', .35]],
});
