// Gráficos de «7 consejos de filósofos para tu vida diaria» (serie filosofía, f093, 12 dic 2026).

// lápiz con la punta en (x, y), inclinado ang
function f093_lapiz(x, y, ang, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, -34); ctx.lineTo(14, -34); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); disco(0, -4, 4, a);
  rr(-14, -150, 28, 116, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-14, -172, 28, 22, 6); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.stroke(); ctx.restore(); }
// 1 · Confucio: un lápiz traza la línea y se desvía (el error); en m la goma borra lo desviado y la línea sigue derecha hasta la meta.
G.f093_confucio = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), y0 = 70, recto = P_(u, .05, m * .45), desv = P_(u, m * .45, m * .95), borra = P_(u, m, m + .45), sigue = eio(P_(u, m + .4, d * .92)), meta = ap(u, d * .88, .2);
  const A = [-200, y0], B = [-40, y0], C = [70, y0 + 120];
  linea(A[0], A[1], lerp(A[0], B[0], recto), y0, a, 6);
  // el desvío: punteado y se borra
  const dv = desv * (1 - borra); if (desv > 0) { const ex = lerp(B[0], C[0], desv), ey = lerp(B[1], C[1], desv); linea(B[0], B[1], ex, ey, a * (1 - borra), 6); if (desv > .9) tache(C[0] + 30, C[1] - 10, 18, P_(u, m * .9, m), a * (1 - borra), 6); }
  // la goma que pasa
  if (borra > 0 && borra < 1) { const gx = lerp(B[0], C[0], borra), gy = lerp(B[1], C[1], borra) - 20; ctx.save(); ctx.translate(gx, gy); ctx.rotate(.5); rr(-30, -60, 60, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); for (let i = 0; i < 4; i++) disco(gx + hash(i, 1) * 40 - 20, gy + 30 + hash(i, 2) * 20, 3, a * .6); }
  // la línea correcta
  if (sigue > 0) linea(B[0], y0, lerp(B[0], 200, sigue), y0, a, 6);
  // la meta
  aro(210, y0, 22, a * .7, 4); disco(210, y0, 7, a * .7); if (meta > 0) { palomita(210, y0 - 80, 32, P_(u, d * .88, d), a, 9); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(210, y0, 30 + q * 40, meta * .4 * (1 - q), 3); } }
  // el lápiz: en la punta de lo que se dibuja
  let px, py; if (u < m * .45) { px = lerp(A[0], B[0], recto); py = y0; } else if (u < m + .4) { px = lerp(B[0], C[0], desv * (1 - borra * 0)); py = lerp(B[1], C[1], desv); if (u > m) { px = lerp(C[0], B[0], eio(P_(u, m, m + .4))); py = lerp(C[1], B[1], eio(P_(u, m, m + .4))); } } else { px = lerp(B[0], 200, sigue); py = y0; }
  f093_lapiz(px, py, .45 + Math.sin(u * 12) * .03, a);
  } finally { ctx.restore(); }
};

// reloj de arena (centro en x, y)
function f093_arena(x, y, a, nivel, u) { ctx.save(); ctx.translate(x, y);
  linea(-70, -120, 70, -120, a, 7); linea(-70, 120, 70, 120, a, 7);
  ctx.beginPath(); ctx.moveTo(-56, -116); ctx.quadraticCurveTo(-56, -30, -8, 0); ctx.quadraticCurveTo(-56, 30, -56, 116); ctx.moveTo(56, -116); ctx.quadraticCurveTo(56, -30, 8, 0); ctx.quadraticCurveTo(56, 30, 56, 116); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const ht = 90 * nivel; if (ht > 2) { ctx.beginPath(); ctx.moveTo(-50 * (ht / 100) - 6, -ht + 0 - 10); ctx.lineTo(50 * (ht / 100) + 6, -ht - 10); ctx.lineTo(4, -6); ctx.lineTo(-4, -6); ctx.closePath(); ctx.fillStyle = fg(.4 * a); ctx.fill(); }
  const hb = 90 * (1 - nivel); ctx.beginPath(); ctx.moveTo(-52, 114); ctx.quadraticCurveTo(0, 114 - hb * 1.3, 52, 114); ctx.closePath(); ctx.fillStyle = fg(.4 * a); ctx.fill();
  if (nivel > .02) for (let i = 0; i < 4; i++) { const q = cic_(u, 2.5, i / 4); disco(0, lerp(0, 110 - hb, q), 2.5, a); }
  ctx.restore(); }
// 2 · Thoreau: un reloj de arena se vacía; la arena viaja hasta una bolsa de compras; en m la etiqueta cuenta las horas que costó.
G.f093_thoreau = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), nivel = lerp(1, .15, eio(P_(u, .2, d * .9))), viaja = entre(u, .3, d * .85, .3), cuenta_ = ap(u, m, .3);
  f093_arena(-140, 20, a, nivel, u);
  // granos que viajan por un arco hasta la bolsa
  for (let i = 0; i < 10; i++) { const q = cic_(u, .7, i / 10), x = lerp(-90, 95, q), y = 20 - Math.sin(q * Math.PI) * 170 + 20 * q; disco(x, y, 3.5, a * viaja * Math.sin(q * Math.PI)); }
  // la bolsa de compras
  const bx = 130, by = 70, lat = pulso(u, m, .3, .06); ctx.save(); ctx.translate(bx, by); ctx.scale(lat, lat);
  ctx.beginPath(); ctx.moveTo(-80, -60); ctx.lineTo(80, -60); ctx.lineTo(92, 100); ctx.lineTo(-92, 100); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-30, -60, 22, Math.PI, TAU_); ctx.moveTo(52, -60); ctx.arc(30, -60, 22, 0, Math.PI, true); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.restore();
  // la etiqueta que cuelga y cuenta horas
  const ex = bx + 40, ey = -40, sw = Math.sin(u * 2.5) * .12; ctx.save(); ctx.translate(ex, ey); ctx.rotate(sw); linea(0, 0, 0, -40, a, 3);
  rr(-62, -150, 124, 110, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); aro(0, -136, 6, a, 3);
  if (cuenta_ > 0) { const h = Math.round(cuenta(u, m, m + 1.4, 40)); T(String(h), 0, -96, { z: 52, w: 800, a: a * cuenta_ }); mono_('HORAS', 0, -58, a * cuenta_, 22); }
  else { T('$', 0, -95, { z: 58, w: 800, a }); }
  ctx.restore();
  // remate: reloj chiquito que gira junto a la etiqueta
  if (cuenta_ > 0) { reloj(ex - 120, -150, 30, u * 6, a * cuenta_); }
  } finally { ctx.restore(); }
};

// nube con lluvia (centro x, y, escala s)
function f093_nube(x, y, s, a, u, llueve = 1) { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, 20); ctx.arc(-42, 4, 28, Math.PI * .85, Math.PI * 1.7); ctx.arc(0, -10, 38, Math.PI * 1.15, Math.PI * 1.95); ctx.arc(44, 6, 26, Math.PI * 1.4, Math.PI * .35); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < 6; i++) { const q = cic_(u, 1.6, i / 6), x = -50 + i * 20; linea(x - q * 6, 30 + q * 70, x - 4 - q * 6, 44 + q * 70, a * llueve * (1 - q), 3.5); }
  ctx.restore(); }
// 3 · Montaigne: afuera hace sol, pero en su pensamiento ya le llueve y tiembla; en m la nube llega de verdad: le llueve dos veces (×2).
G.f093_montaigne = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 190, x = -100, real = eio(P_(u, m, m + .5)), dos = ap(u, m + .4, .3), sol = 1 - real;
  linea(-185, piso, 185, piso, a * .45, 3);
  // sol real
  const sx = 140, sy = -140; disco(sx, sy, 28, a * sol * .9); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .5; linea(sx + Math.cos(an) * 38, sy + Math.sin(an) * 38, sx + Math.cos(an) * 52, sy + Math.sin(an) * 52, a * sol * .8, 4); }
  // él, temblando
  monito(x + Math.sin(u * 30) * 3, piso, { s: 1.5, a, brazos: -.4 });
  // globo de pensamiento con su lluviecita
  const bx = x + 180, by = -90; ctx.save(); ctx.beginPath(); ctx.ellipse(bx, by, 100, 72, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  aro(x + 45, piso - 165, 9, a, 3.5); aro(x + 75, piso - 200, 13, a, 3.5);
  f093_nube(bx, by - 30, .65, a, u); monito(bx, by + 60, { s: .55, a, brazos: -.4 });
  // la nube real llega en m
  f093_nube(lerp(260, x - 10, real), -40, 1.0, a * real, u, real);
  if (dos > 0) T('×2', 110, 90, { z: 90, w: 800, a: dos });
  } finally { ctx.restore(); }
};

// 4 · Spinoza: le ofrecen la universidad (edificio con columnas) y él niega con la cabeza; se tacha; en m pule una lente que brilla y por ella se ven estrellas.
G.f093_spinoza = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); ctx.translate(0, -10); try {
  const a = ap(u, .1), piso = 190, no = entre(u, m * .35, m * .75, .2), tacha = P_(u, m * .6, m * .85), uni = a * (1 - .7 * ap(u, m, .4)), lente = ap(u, m * .9, .4), brilla = ap(u, m, .3);
  linea(-200, piso, 200, piso, a * .45, 3);
  // la universidad
  const ux = -110; ctx.save(); ctx.globalAlpha = uni / Math.max(a, .001) * a;
  ctx.beginPath(); ctx.moveTo(ux - 95, -30); ctx.lineTo(ux, -95); ctx.lineTo(ux + 95, -30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(ux - 95, -22, ux + 95, -22, 1, 5); for (let i = 0; i < 5; i++) { const cx = ux - 72 + i * 36; linea(cx, -14, cx, piso - 16, .9, 7); } linea(ux - 100, piso - 10, ux + 100, piso - 10, 1, 6);
  ctx.restore();
  tache(ux, 60, 80, tacha, a * (1 - .5 * ap(u, m, .4)), 9);
  // Spinoza: niega con la cabeza
  const sx = 40; ctx.save(); ctx.translate(sx, piso); ctx.scale(1.4, 1.4); const hx = Math.sin(u * 14) * 6 * no;
  disco(hx, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5); linea(0, -48, -18, -32, a, 5); linea(0, -48, 28 * lente + 18 * (1 - lente), -46 * lente - 32 * (1 - lente), a, 5); ctx.restore();
  // la lente que pule
  if (lente > 0) { const lx = 130, ly = -40, R = 70 * lente;
    ctx.save(); ctx.beginPath(); ctx.ellipse(lx, ly, R, R, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06); ctx.fill(); ctx.clip();
    for (let i = 0; i < 7; i++) { const sx2 = lx + (hash(i, 1) - .5) * 110, sy2 = ly + (hash(i, 2) - .5) * 110, r = (4 + 3 * Math.sin(u * 4 + i)) * brilla; linea(sx2 - r, sy2, sx2 + r, sy2, brilla, 3); linea(sx2, sy2 - r, sx2, sy2 + r, brilla, 3); }
    const g = (u * 1.6) % 1; ctx.beginPath(); ctx.moveTo(lx - R + g * 2.4 * R - 40, ly - R); ctx.lineTo(lx - R + g * 2.4 * R, ly - R); ctx.lineTo(lx - R + g * 2.4 * R - 60, ly + R); ctx.lineTo(lx - R + g * 2.4 * R - 100, ly + R); ctx.closePath(); ctx.fillStyle = fg(.15 * lente); ctx.fill();
    ctx.restore(); aro(lx, ly, R, a, 6); aro(lx, ly, R - 10, a * .4, 2.5);
    // trapo que gira encima
    const an = u * 6; ctx.save(); ctx.translate(lx + Math.cos(an) * 30, ly + 80 + Math.sin(an) * 8); rr(-26, -10, 52, 20, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * lente); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(lx, ly, R + 12 + q * 50, brilla * .35 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// ganso (mira a la derecha, patas en y)
function f093_ganso(x, y, s, a, u, anda = 0, alas = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * 10) * .4 * anda; linea(-6, -26, -6 + Math.sin(p) * 10, 0, a, 4); linea(8, -26, 8 - Math.sin(p) * 10, 0, a, 4); linea(-6 + Math.sin(p) * 10, 0, 4 + Math.sin(p) * 10, 0, a, 4); linea(8 - Math.sin(p) * 10, 0, 18 - Math.sin(p) * 10, 0, a, 4);
  ctx.save(); ctx.rotate(Math.sin(u * 10) * .06 * anda);
  ctx.beginPath(); ctx.ellipse(0, -44, 38, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -52); ctx.quadraticCurveTo(40, -70, 32, -100); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke(); disco(34, -106, 11, 1, bg(1)); aro(34, -106, 11, a, 4); disco(37, -108, 2.5, a);
  ctx.beginPath(); ctx.moveTo(44, -110); ctx.lineTo(60, -104); ctx.lineTo(44, -100); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  if (alas > 0) { const f = Math.sin(u * 12) * .5; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-4, -50); ctx.quadraticCurveTo(sg * 30, -80 - 14 * f, sg * 70, -60 - 26 * f); ctx.quadraticCurveTo(sg * 40, -52, -4, -44); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); } }
  else { ctx.beginPath(); ctx.moveTo(-24, -48); ctx.quadraticCurveTo(0, -56, 18, -44); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); ctx.restore(); }
// 5 · Kierkegaard: un ganso en un cajón predica con las alas abiertas; arriba, el arco punteado del vuelo; en m todos bajan y se van caminando en fila.
G.f093_gansos = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 190, va = eio(P_(u, m, d)), sueno = 1 - ap(u, m, .4);
  linea(-205, piso, 205, piso, a * .45, 3);
  // el sueño de volar: arco punteado y un ganso chiquito que lo recorre
  if (sueno > 0) { aro(0, 40, 200, a * .4 * sueno, 3, Math.PI * 1.1, Math.PI * 1.9, [8, 10]); const q = cic_(u, .45), an = Math.PI * (1.1 + .8 * q); ctx.save(); ctx.translate(Math.cos(an) * 200, 40 + Math.sin(an) * 200); ctx.scale(.7, .7); ctx.globalAlpha = sueno; f093_ganso(0, 30, 1, a, u, 0, 1); ctx.restore(); }
  // el cajón y el ganso que habla
  const cajon = a * (1 - va); rr(-50, piso - 60, 100, 60, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(cajon); ctx.lineWidth = 4.5; ctx.stroke();
  // los gansos: antes de m en semicírculo mirando al cajón; en m caminan en fila hacia la derecha
  const base = [[-175, 0], [-110, 0], [100, 0], [165, 0]], salen = va * 360;
  base.forEach(([gx], i) => { const xx = gx + salen - (i < 2 ? 0 : 0), aa = a * clamp(1 - (xx - 200) / 80); if (aa <= 0) return; ctx.save(); if (va <= 0 && gx > 0) { ctx.translate(xx, piso); ctx.scale(-1, 1); f093_ganso(0, 0, 1.1, aa, u + i, 0, 0); } else f093_ganso(xx, piso, 1.1, aa, u + i, va > 0 ? 1 : 0, 0); ctx.restore(); });
  const px = va > 0 ? lerp(0, 40, ap(u, m, .3)) + salen * .9 : 0, py = va > 0 ? piso : piso - 60;
  f093_ganso(px, py, 1.25, a * clamp(1 - (px - 200) / 80), u, va > 0 ? 1 : 0, va > 0 ? 0 : 1);
  } finally { ctx.restore(); }
};

// 6 · Sartre: una persona en un cruce con tres flechas; voltea a todos lados y se sienta para no elegir; en m su lugar se marca: también eso fue elegir.
G.f093_sartre = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 180, sienta = eio(P_(u, m * .55, m * .9)), marca = ap(u, m, .3), dim = 1 - .6 * marca;
  // los tres caminos
  for (const [x1, y1] of [[-200, piso], [0, -130], [200, piso]]) { linea(0, piso - 40, x1 * .85, y1 === piso ? piso - 40 : y1 + 40, a * .25 * dim, 22); }
  flecha(-60, piso - 40, -175, piso - 40, 1, a * dim, 6); flecha(60, piso - 40, 175, piso - 40, 1, a * dim, 6); flecha(0, piso - 190, 0, -120, 1, a * dim, 6);
  // las flechas parpadean por turnos mientras duda
  const t = Math.floor(u * 3) % 3; if (marca < 1) { const pos = [[-150, piso - 40], [0, -100], [150, piso - 40]][t]; aro(pos[0], pos[1], 26, a * .7 * (1 - marca), 4); }
  // él: de pie volteando, luego sentado
  const hx = 0, mira = Math.sin(u * 5) * 8 * (1 - sienta);
  ctx.save(); ctx.translate(hx, piso); ctx.scale(1.4, 1.4); const lv = lerp(0, 22, sienta);
  disco(mira, -74 + lv, 15, a); linea(0, -58 + lv, 0, -24 + lv, a, 5);
  if (sienta < .5) { linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5); } else { linea(0, -2, -26, -2, a, 5); linea(-26, -2, -30, 12, a, 5); linea(0, -2, 26, -2, a, 5); linea(26, -2, 30, 12, a, 5); }
  linea(0, -48 + lv, -18, -32 + lv, a, 5); linea(0, -48 + lv, 18, -32 + lv, a, 5); ctx.restore();
  // remate: su lugar se marca como elección
  if (marca > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(hx, piso + 14, 110 * marca, 26 * marca, 0, 0, TAU_); ctx.setLineDash([8, 8]); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    palomita(hx + 110, piso - 120, 30, P_(u, m + .2, m + .6), a, 9); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(hx, piso + 14, 120 + q * 50, 30 + q * 14, 0, 0, TAU_); ctx.strokeStyle = fg(marca * .35 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// carita (tipo: 1 alegre, -1 triste, 0 nube) centro x, y
function f093_cara(x, y, r, tipo, a) { if (a <= .003) return;
  if (tipo === 0) { ctx.save(); ctx.translate(x, y); ctx.scale(r / 30, r / 30); ctx.beginPath(); ctx.moveTo(-34, 12); ctx.arc(-18, 4, 16, Math.PI * .8, Math.PI * 1.7); ctx.arc(4, -6, 22, Math.PI * 1.1, Math.PI * 1.95); ctx.arc(24, 6, 14, Math.PI * 1.4, Math.PI * .4); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 * 30 / r; ctx.stroke(); ctx.restore(); return; }
  disco(x, y, r, 1, bg(1)); disco(x, y, r, a * .15); aro(x, y, r, a, 4); disco(x - r * .35, y - r * .2, r * .1, a); disco(x + r * .35, y - r * .2, r * .1, a);
  if (tipo > 0) aro(x, y + r * .05, r * .5, a, 3.5, .3, Math.PI - .3); else aro(x, y + r * .75, r * .45, a, 3.5, Math.PI + .5, TAU_ - .5); }
// 7 · Rumi: una casa con la puerta abierta; llegan huéspedes uno por uno (una alegría, una tristeza, una nube) y entran; en m se asoman todos por la ventana y la casa brilla.
G.f093_rumi = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); ctx.translate(0, -10); try {
  const a = ap(u, .1), piso = 190, hx = 85, luz = ap(u, m, .3);
  linea(-200, piso, 200, piso, a * .45, 3);
  // la casa
  ctx.beginPath(); ctx.moveTo(hx - 110, piso); ctx.lineTo(hx - 110, 0); ctx.lineTo(hx, -100); ctx.lineTo(hx + 110, 0); ctx.lineTo(hx + 110, piso); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.06 + .1 * luz) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
  rr(hx - 80, 90, 60, piso - 90, 4); ctx.fillStyle = fg((.3 + .2 * luz + .05 * Math.sin(u * 4)) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // la puerta abierta (hoja girada)
  ctx.beginPath(); ctx.moveTo(hx - 80, 90); ctx.lineTo(hx - 112, 100); ctx.lineTo(hx - 112, piso + 4); ctx.lineTo(hx - 80, piso); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // la ventana grande donde se asoman
  rr(hx - 5, 30, 100, 80, 6); ctx.fillStyle = fg((.08 + .25 * luz) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // los huéspedes llegan desde la izquierda y entran por la puerta
  const tipos = [1, -1, 0], llegadas = [.1, m * .38, m * .7];
  tipos.forEach((tp, i) => { const t0 = llegadas[i], q = P_(u, t0, t0 + m * .3);
    if (q < 1) { if (q <= 0) return; const x = lerp(-200, hx - 50, eio(q)), y = piso - 44 - Math.abs(Math.sin(q * Math.PI * 3)) * 40; f093_cara(x, y, 40, tp, a * clamp(q * 4) * (q > .9 ? (1 - q) * 10 : 1)); }
    else if (luz > 0) { const wx = hx + 15 + i * 33, wy = 72 + Math.sin(u * 4 + i) * 3; ctx.save(); ctx.beginPath(); rr(hx - 5, 30, 100, 80, 6); ctx.clip(); f093_cara(wx, wy, 15, tp, a * luz); ctx.restore(); } });
  // brillo de bienvenida
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(hx, 60, 140 + q * 60, luz * .3 * (1 - q), 3); }
  for (let i = 0; i < 6; i++) { const q = cic_(u, .5, hash(i, 3)); disco(hx - 50 + Math.sin(i * 4) * 20, piso - 20 - q * 120, 2.5, luz * .6 * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f093_confucio: [['tachar', .05, .3], ['error', .5, .25], ['acierto', .9, .35]],
  f093_thoreau: [['caida', .1, .25], ['contador', 'm', .35]],
  f093_montaigne: [['pulso_grave', .05, .25], ['viento', 'm', .3], ['golpe_grave', .75, .35]],
  f093_spinoza: [['tachar', .45, .3], ['engranes', 'm', .3], ['campanilla', .9, .3]],
  f093_gansos: [['aplausos', .3, .25], ['pasos', 'm', .35]],
  f093_sartre: [['tic', .2, .3], ['golpe', .4, .3], ['acierto', 'm', .35]],
  f093_rumi: [['puerta', .05, .25], ['pop', .3, .3], ['campanilla', 'm', .35]],
});
