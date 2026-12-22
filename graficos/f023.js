// Gráficos de «6 rarezas de tu cerebro que NO conoces» (serie filosofía f023, 12 dic 2026).

// cápsula horizontal partida en dos mitades; abre = separación de las mitades
function f023_capsula(x, y, w, h, ang, abre, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * abre, 0); ctx.beginPath();
    if (s < 0) { ctx.moveTo(0, -h / 2); ctx.lineTo(-w / 2 + h / 2, -h / 2); ctx.arc(-w / 2 + h / 2, 0, h / 2, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(0, h / 2); }
    else { ctx.moveTo(0, -h / 2); ctx.lineTo(w / 2 - h / 2, -h / 2); ctx.arc(w / 2 - h / 2, 0, h / 2, -Math.PI / 2, Math.PI / 2); ctx.lineTo(0, h / 2); }
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((s < 0 ? .28 : .08) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

// 1 · El efecto placebo: la cápsula gira, el medidor de dolor baja; remate: la cápsula se abre y por dentro solo hay cubitos de azúcar, y sale un «?».
G.f023_placebo = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), abre = eio(P_(u, m, m + .45)), gx = 0, gy = 205, R = 150;
  // la cápsula (se mece)
  const cy = -95 + Math.sin(u * 2) * 6, ang = Math.sin(u * 1.6) * .12 * (1 - abre);
  // los cubitos de azúcar que caen al abrir
  for (let k = 0; k < 7; k++) { const t = P_(u, m + .1 + k * .05, m + .6 + k * .05), x = (k - 3) * 20 + (hash(k, 2) - .5) * 14, y = cy + eo(t) * (40 + hash(k, 3) * 30);
    if (t <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(hash(k, 4) * 1.4 + u * .5); rr(-12, -12, 24, 24, 3); ctx.fillStyle = fg(.85 * a); ctx.fill(); ctx.restore(); }
  f023_capsula(0, cy, 250, 96, ang, abre * 80, a);
  mono_('AZÚCAR', 0, cy + 108, ap(u, m + .45) * a, 26);
  // el medidor de dolor
  ctx.save(); ctx.lineCap = 'round';
  aro(gx, gy, R, a * .9, 5, Math.PI, TAU_);
  for (let k = 0; k <= 10; k++) { const an = Math.PI + k / 10 * Math.PI; linea(gx + Math.cos(an) * (R - 8), gy + Math.sin(an) * (R - 8), gx + Math.cos(an) * (R - (k % 5 ? 22 : 34)), gy + Math.sin(an) * (R - (k % 5 ? 22 : 34)), a * .7, k % 5 ? 2.5 : 4); }
  aro(gx, gy, R - 50, a * .3, 14, Math.PI * 1.72, Math.PI * 2);
  mono_('DOLOR', gx, gy + 34, a * .85, 24);
  // la aguja: alta y temblando → baja mientras «crees que es medicina»
  const baja = eio(P_(u, m * .35, m * .95)), k = lerp(.9, .15, baja) + Math.sin(u * 13) * .02 * (1 - baja) + Math.sin(u * 2.2) * .012;
  const an = Math.PI + k * Math.PI; linea(gx, gy, gx + Math.cos(an) * (R - 30), gy + Math.sin(an) * (R - 30), a, 6); disco(gx, gy, 12, a);
  ctx.restore();
  // remate: «?» que late
  T('?', -215, 95 + Math.sin(u * 3) * 5, { z: 110 * rebote(u, m + .35, .4) * (1 + .05 * Math.sin(u * 5)), w: 800, a: ap(u, m + .35) });
  } finally { ctx.restore(); }
};

// 2 · El miembro fantasma: un busto con un brazo real y un muñón; aparece el brazo punteado que «se siente», con chispas de dolor; remate: «?» en la mano fantasma.
G.f023_fantasma = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), resp = Math.sin(u * 2) * 2;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // cabeza y torso
  aro(0, -170 + resp * .5, 46, a, 5);
  ctx.beginPath(); ctx.moveTo(-22, -120); ctx.lineTo(-22, -104); ctx.quadraticCurveTo(-100, -100, -112, -70); ctx.lineTo(-92, 220); ctx.moveTo(22, -120); ctx.lineTo(22, -104); ctx.quadraticCurveTo(100, -100, 112, -70); ctx.lineTo(92, 220);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // brazo real (izquierda de la pantalla)
  ctx.beginPath(); ctx.moveTo(-112, -70); ctx.quadraticCurveTo(-150, 0, -150, 60); ctx.quadraticCurveTo(-150, 130, -128, 180); ctx.moveTo(-112, -24); ctx.quadraticCurveTo(-120, 40, -116, 100); ctx.quadraticCurveTo(-112, 150, -100, 178); ctx.stroke();
  aro(-114, 196, 22, a, 4.5);
  // muñón (derecha)
  ctx.beginPath(); ctx.moveTo(112, -70); ctx.quadraticCurveTo(140, -40, 140, -10); ctx.quadraticCurveTo(128, 10, 110, -4); ctx.stroke();
  // brazo fantasma: punteado, se va dibujando y late
  const fa = a * ap(u, .5, .5) * (.55 + .3 * Math.sin(u * 4)), dib = eio(P_(u, .5, m * .7)), mx = 215, my = -40 + Math.sin(u * 2.5) * 5;
  ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -u * 30; ctx.globalAlpha = 1;
  const brazo = [[138, -10], [165, 40], [190, 70], [205, 40], [mx, my + 20]];
  trazo(brazo, dib, fa, 5); ctx.restore();
  if (dib > .95) { ctx.save(); ctx.setLineDash([6, 8]); aro(mx, my - 4, 26, fa, 4); for (let k = 0; k < 4; k++) { const an = -2.2 + k * .45 + Math.sin(u * 6 + k) * .08; linea(mx + Math.cos(an) * 26, my - 4 + Math.sin(an) * 26, mx + Math.cos(an) * 52, my - 4 + Math.sin(an) * 52, fa, 4, [6, 8]); } ctx.restore(); }
  // chispas de dolor en la mano que no está
  const dol = ap(u, m * .55, .3);
  for (let k = 0; k < 5; k++) { const an = k / 5 * TAU_ + u * .8, q = cic_(u, 1.6, k / 5), r0 = 50 + q * 40, x = mx + Math.cos(an) * r0, y = my - 4 + Math.sin(an) * r0;
    trazo([[x, y], [x + 8, y - 10], [x + 2, y - 14], [x + 12, y - 26]], 1, a * dol * (1 - q), 3.5); }
  // remate
  T('?', mx - 10, my - 150 + Math.sin(u * 3) * 5, { z: 100 * rebote(u, m, .4), w: 800, a: ap(u, m) });
  } finally { ctx.restore(); }
};

// 3 · El hueco en tu ojo: el ojo mira un campo de puntos; en el campo se abre un hueco vacío; remate: una brocha lo rellena con puntos «inventados».
G.f023_puntociego = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), ey = -205, hx = 85, hy = 70, HR = 78, hueco = ap(u, m * .35, .4), rell = eio(P_(u, m, m + .7));
  // el ojo
  const mira = Math.sin(u * 1.2) * 14;
  ctx.beginPath(); ctx.moveTo(-120, ey); ctx.quadraticCurveTo(0, ey - 80, 120, ey); ctx.quadraticCurveTo(0, ey + 80, -120, ey); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  aro(mira, ey + 4, 34, a, 4.5); disco(mira, ey + 4, 15, a);
  // los rayos del ojo al campo
  for (const x of [-250, 250]) linea(mira * .5, ey + 30, x, -110, a * .25, 2, [6, 10]);
  // el campo de puntos
  for (let r = 0; r < 7; r++) for (let c = 0; c < 11; c++) { const x = -240 + c * 48, y = -100 + r * 50, dd = Math.hypot(x - hx, y - hy);
    const dentro = dd < HR, al = a * ap(u, .1 + (r + c) * .025) * (.65 + .35 * Math.sin(u * 2 + r + c));
    if (!dentro) { disco(x, y, 7, al); continue; }
    // dentro del hueco: se apaga y luego la brocha lo rellena (puntos inventados, que laten)
    const pinta = clamp((rell * 2.2) - (x - hx + HR) / (2 * HR));
    disco(x, y, 7 * (1 - hueco + pinta), al * Math.max(1 - hueco, pinta)); }
  // el borde del hueco
  aro(hx, hy, HR, a * hueco * (1 - rell * .6), 4, 0, TAU_, [10, 9]);
  mono_('0', hx, hy, a * hueco * (1 - rell), 34);
  // la brocha
  if (rell > 0 && rell < 1) { const bx = hx - HR + rell * 2 * HR, by = hy + Math.sin(u * 14) * 30; rr(bx - 14, by - 120, 28, 70, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(bx - 20, by - 52, 40, 36, 6); ctx.fillStyle = fg(.5 * a); ctx.fill(); ctx.stroke(); }
  if (rell >= 1) aro(hx, hy, HR + 6 + Math.sin(u * 4) * 4, a * .5, 3, 0, TAU_, [4, 10]);
  } finally { ctx.restore(); }
};

// pluma
function f023_pluma(x, y, ang, s, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(10, -30, 80, -6); ctx.quadraticCurveTo(10, 30, -50, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  linea(-100, 6, 78, -6, a, 3.5); for (let k = 0; k < 7; k++) { const t = -40 + k * 17; linea(t, 2 - t * .07, t + 14, -14 - t * .07, a * .5, 2); linea(t, 2 - t * .07, t + 14, 16 - t * .07, a * .5, 2); }
  ctx.restore();
}

// 4 · Las cosquillas: tu propia pluma llega por un camino que el cerebro ya trazó (punteado) y la gráfica de reacción sigue plana; remate: una pluma ajena entra por sorpresa y la gráfica salta.
G.f023_cosquillas = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .1), sorpresa = ap(u, m, .2), rie = sorpresa * (1 - P_(u, d - .3, d) * .5);
  // gráfica de reacción, arriba
  const gx0 = -200, gx1 = 200, gy = -140; linea(gx0, gy + 50, gx1, gy + 50, a * .5, 2.5); linea(gx0, gy - 60, gx0, gy + 50, a * .5, 2.5);
  ctx.beginPath(); const N = 60, avance = clamp(u / d);
  for (let k = 0; k <= N * avance; k++) { const t = k / N * d, x = lerp(gx0, gx1, k / N), pico = t > m ? Math.exp(-(t - m) * 2.2) * Math.abs(Math.sin((t - m) * 22)) : 0, y = gy + 40 - pico * 95 - Math.sin(t * 9) * 2;
    k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  disco(lerp(gx0, gx1, avance), gy + 40 - (u > m ? Math.exp(-(u - m) * 2.2) * Math.abs(Math.sin((u - m) * 22)) * 95 : 0), 7, a);
  // el monito
  const px = 0, py = 215, w = Math.sin(u * 24) * .14 * rie;
  { const br = rie * .9 + Math.sin(u * 2) * .05; ctx.save(); ctx.translate(px, py); ctx.rotate(w); ctx.scale(2.7, 2.7); aro(0, -76, 14, a, 2); disco(0, -76, 14, .12 * a); const lw = 2; linea(0, -61, 0, -24, a, lw); linea(0, -24, -13, 0, a, lw); linea(0, -24, 13, 0, a, lw); linea(0, -48, -18, -32 - br * 30, a, lw); linea(0, -48, 18, -32 - br * 30, a, lw); ctx.restore(); }
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) aro(px + s * 80, py - 190, 22 + k * 16, a * rie * .6 * (.6 + .4 * Math.sin(u * 10 + k)), 3, s > 0 ? -.8 : 2.34, s > 0 ? .8 : 3.94);
  // tu pluma: el cerebro ya predijo su camino
  const pr1 = eio(P_(u, .3, m * .85)), p1x = lerp(-230, -75, pr1), p1y = lerp(150, 95, pr1) + Math.sin(u * 5) * 4;
  linea(-230, 150, -75, 95, a * .5 * (1 - sorpresa * .7), 3, [8, 10]); disco(-75, 95, 6, a * .6 * (1 - sorpresa));
  f023_pluma(p1x, p1y, -.2 + Math.sin(u * 6) * .15, 1.3, a * (1 - sorpresa * .6));
  mono_('TÚ', -190, 215, a * (1 - sorpresa * .6), 24);
  // la pluma ajena, por sorpresa
  const pr2 = eo(P_(u, m - .1, m + .25)), p2x = lerp(300, 95, pr2), p2y = 105 + Math.sin(u * 9) * 8;
  f023_pluma(p2x, p2y, Math.PI + .25 + Math.sin(u * 8) * .25, 1.3, sorpresa);
  mono_('OTRO', 190, 215, sorpresa, 24);
  T('!', 120, -60 + Math.sin(u * 6) * 5, { z: 90 * rebote(u, m + .1, .35), w: 800, a: ap(u, m + .1) });
  } finally { ctx.restore(); }
};

// ojo de frente; mira = −1 (izquierda) a 1 (derecha); cerrado = 0 a 1
function f023_ojo(x, y, s, mira, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, -38, 50, 0); ctx.quadraticCurveTo(0, 38, -50, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.stroke();
  ctx.save(); ctx.clip(); aro(mira * 22, 0, 18, a, 4 / s); disco(mira * 22, 0, 8, a); ctx.restore(); ctx.restore();
}

// 5 · Tus ojos en el espejo: espejo con una cara cuyos ojos saltan de un lado al otro; abajo, la película de lo que ves; remate: los cuadros del movimiento se borran.
G.f023_espejo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), borra = eio(P_(u, m, m + .6));
  // el espejo
  rr(-175, -235, 350, 300, 26); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  for (let k = 0; k < 3; k++) { const q = cic_(u, .25, k / 3); linea(-150 + q * 260, -215, -110 + q * 260, -175, a * .25, 3); }
  // la cara en el espejo: los ojos saltan de golpe (no se ve el camino)
  const ciclo = cic_(u, .7), mira = ciclo < .5 ? -1 : 1, sx = -1 + 2 * eio(clamp((ciclo - .45) * 10)) * (ciclo < .95 ? 1 : 1);
  ctx.beginPath(); ctx.ellipse(0, -80, 120, 140, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke();
  f023_ojo(-62, -105, 1, mira, a); f023_ojo(62, -105, 1, mira, a);
  linea(0, -85, -8, -40, a * .5, 3.5); linea(-8, -40, 6, -36, a * .5, 3.5); ctx.beginPath(); ctx.moveTo(-34, 5); ctx.quadraticCurveTo(0, 18, 34, 5); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke();
  // el punto que miras
  disco(mira * 62, -175, 7, a * (.5 + .5 * Math.sin(u * 8)));
  // la película: cuadros del ojo; los del medio (el movimiento) se borran en el remate
  const fw = 74, fh = 68, gap = 10, y0 = 120, corre = (u * 40) % (fw + gap), miras = [-1, -1, -.5, 0, .5, 1, 1];
  ctx.save(); ctx.beginPath(); ctx.rect(-255, y0 - 30, 510, fh + 60); ctx.clip();
  linea(-260, y0 - 14, 260, y0 - 14, a * .6, 3); linea(-260, y0 + fh + 14, 260, y0 + fh + 14, a * .6, 3);
  for (let k = -1; k < 8; k++) { const x = -290 + k * (fw + gap) - corre + 40, i = ((k % 7) + 7) % 7, mv = Math.abs(miras[i]) < 1;
    for (let h = 0; h < 3; h++) rr(x + 8 + h * 24, y0 - 22, 12, 8, 2), ctx.fillStyle = fg(.4 * a), ctx.fill();
    const fa = mv ? a * (1 - borra) : a; rr(x, y0, fw, fh, 8); ctx.strokeStyle = fg(mv ? a * lerp(1, .35, borra) : a); ctx.lineWidth = 3.5;
    if (mv && borra > 0) ctx.setLineDash([6, 7]); ctx.stroke(); ctx.setLineDash([]);
    f023_ojo(x + fw / 2, y0 + fh / 2, .62, miras[i], fa); }
  ctx.restore();
  // la goma del cerebro barre la película
  if (borra > 0 && borra < 1) { const gx = lerp(-230, 230, borra); rr(gx - 26, y0 - 6, 52, fh + 12, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  mono_('BORRADO', 0, 245, a * ap(u, m + .5), 26);
  } finally { ctx.restore(); }
};

// el mundo de adentro de los lentes: suelo, casa, árbol y sol
function f023_mundo(u, a) {
  linea(-90, 40, 90, 40, a, 4);
  ctx.beginPath(); ctx.moveTo(-62, 40); ctx.lineTo(-62, 0); ctx.lineTo(-38, -24); ctx.lineTo(-14, 0); ctx.lineTo(-14, 40); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  rr(-44, 16, 12, 24, 2); ctx.stroke();
  linea(34, 40, 34, 4, a, 4); aro(34, -14, 20, a, 4);
  disco(48, -52, 11, a); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .6; linea(48 + Math.cos(an) * 16, -52 + Math.sin(an) * 16, 48 + Math.cos(an) * 23, -52 + Math.sin(an) * 23, a * .7, 2.5); }
}

// 6 · Los lentes de Stratton: dentro de los lentes el mundo está de cabeza; corren los días; remate: el mundo da la vuelta y queda derecho.
G.f023_stratton = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gira = eio(P_(u, m, m + .8)), ang = Math.PI * (1 - gira) + Math.sin(u * 1.5) * .03, R = 100, ly = -40;
  // los lentes
  for (const s of [-1, 1]) { const cx = s * 118; disco(cx, ly, R, 1, bg(1)); disco(cx, ly, R, .06 * a); aro(cx, ly, R, a, 6);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, ly, R - 4, 0, TAU_); ctx.clip(); ctx.translate(cx, ly); ctx.rotate(ang); f023_mundo(u, a * .95); ctx.restore();
    // brillo del vidrio
    aro(cx, ly, R - 16, a * .3, 3, -2.6 + Math.sin(u) * .1, -1.9 + Math.sin(u) * .1); }
  ctx.beginPath(); ctx.moveTo(-18, ly - 20); ctx.quadraticCurveTo(0, ly - 40, 18, ly - 20); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  linea(-218, ly - 10, -262, ly - 30, a, 6); linea(218, ly - 10, 262, ly - 30, a, 6);
  // flechas de giro en el remate
  if (gira > 0 && gira < 1) for (const s of [-1, 1]) aro(s * 118, ly, R + 22, a * .7, 4, -1.57 + gira * 3.14 - .7, -1.57 + gira * 3.14);
  // los días que corren
  const dia = Math.round(lerp(1, 8, P_(u, .4, m + .8)));
  rr(-80, 125, 160, 110, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(-80, 160, 80, 160, a, 3);
  for (const x of [-45, 45]) linea(x, 112, x, 138, a, 5);
  mono_('DÍA', 0, 143, a * .8, 22); T(String(dia), 0, 200, { z: 56, w: 800, a: a * pulso(u, m + .8, .3, .15) });
  palomita(150, 190, 26, P_(u, m + .8, m + 1.1), a, 7);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f023_placebo: [['pop', .08, .3], ['descenso', .4, .25], ['caida', 'm', .35]],
  f023_fantasma: [['ojo', .1, .3], ['zumbido', .5, .25], ['pulso_grave', 'm', .35]],
  f023_puntociego: [['ojo', .05, .3], ['descenso', .3, .25], ['campanilla', 'm', .35]],
  f023_cosquillas: [['papel', .1, .25], ['resorte', 'm', .35], ['pop', .85, .25]],
  f023_espejo: [['clic', .2, .25], ['clic', .5, .25], ['rasgar', 'm', .3]],
  f023_stratton: [['vuelta', .05, .3], ['contador', .35, .25], ['acierto', 'm', .35]],
});
