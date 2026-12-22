// Gráficos de «6 científicos que nadie quiso creer» (serie filosofía f018, 12 dic 2026).

// sol con rayos
function f018_sol(x, y, r, a, u) { disco(x, y, r, 1, bg(1)); disco(x, y, r, .2 * a); aro(x, y, r, a, 4.5); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .3, l = 14 + 6 * Math.sin(u * 4 + i); linea(x + Math.cos(an) * (r + 10), y + Math.sin(an) * (r + 10), x + Math.cos(an) * (r + 10 + l), y + Math.sin(an) * (r + 10 + l), a, 4); } }

// 1 · Aristarco: la Tierra gira alrededor del Sol; un contador de 1,800 años hasta Copérnico; al final el dibujo se queda en el olvido (punteado).
G.f018_aristarco = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), olv = ap(u, m, .5), cx = 0, cy = -55, RX = 200, RY = 105;
  f018_sol(cx, cy, 42, a * (1 - olv * .5), u);
  ctx.save(); ctx.strokeStyle = fg(a * lerp(.6, .35, olv)); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 18; ctx.beginPath(); ctx.ellipse(cx, cy, RX, RY, 0, 0, TAU_); ctx.stroke(); ctx.restore();
  const an = u * 1.3 + .4, ex = cx + Math.cos(an) * RX, ey = cy + Math.sin(an) * RY;
  for (let k = 1; k < 8; k++) { const b = an - k * .07; disco(cx + Math.cos(b) * RX, cy + Math.sin(b) * RY, 7 - k * .7, a * (1 - k / 8) * .6 * (1 - olv * .5)); }
  disco(ex, ey, 22, 1, bg(1)); globo(ex, ey, 22, u * 3, a * (1 - olv * .4), 3.5);
  // la línea del tiempo hasta Copérnico
  const ly = 175, la = ap(u, m * .35, .3), lp = eio(P_(u, m * .35, m * .9));
  flecha(-230, ly, lerp(-230, 230, lp), ly, lp > 0 ? 1 : 0, a * la, 5); disco(-230, ly, 9, a * la);
  mono_('ARISTARCO', -165, ly + 40, a * la, 22); mono_('COPÉRNICO', 165, ly + 40, a * ap(u, m * .85), 22);
  T(String(Math.round(cuenta(u, m * .35, m * .9, 1800))).replace(/(\d)(\d{3})$/, '$1,$2'), 0, ly - 48, { z: 52, w: 800, a: a * la * pulso(u, m * .9, .35, .15) });
  } finally { ctx.restore(); }
};

// telescopio en tripié
function f018_telescopio(x, y, s, a, ang) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); linea(0, 0, -30, 70, a, 4); linea(0, 0, 30, 70, a, 4); linea(0, 0, 0, 70, a, 3);
  ctx.rotate(ang); rr(-50, -12, 120, 24, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.stroke(); rr(64, -16, 18, 32, 4); ctx.stroke(); ctx.restore(); }

// 2 · Galileo: la Tierra gira (flecha a su alrededor); en 1633 la flecha se tacha; al final una casa lo encierra con su telescopio.
G.f018_galileo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gx = 30, gy = -135, gr = 78, ret = P_(u, m * .6, m * .85), casa = eio(P_(u, m, m + .7));
  globo(gx, gy, gr, u * 1.6, a);
  const g = u * 1.6; aro(gx, gy, gr + 26, a * (1 - ret * .5), 5, g, g + 4.4); const ex = gx + Math.cos(g + 4.4) * (gr + 26), ey = gy + Math.sin(g + 4.4) * (gr + 26), ta = g + 4.4 + Math.PI / 2;
  linea(ex, ey, ex - Math.cos(ta - .5) * 20, ey - Math.sin(ta - .5) * 20, a * (1 - ret * .5), 5); linea(ex, ey, ex - Math.cos(ta + .5) * 20, ey - Math.sin(ta + .5) * 20, a * (1 - ret * .5), 5);
  tache(gx, gy, 50, ret, ap(u, m * .6), 9);
  // 1633
  mono_('1633', 190, 0, ap(u, m * .55) * pulso(u, m * .6, .35, .2), 30);
  // Galileo con su telescopio
  monito(-120, 225, { s: 1.25, a, brazos: .45 });
  f018_telescopio(-70, 120, 1, a, -.55 - .05 * Math.sin(u * 1.4));
  // la casa que lo encierra
  if (casa > 0) { const hx0 = -220, hx1 = 60, hy0 = 30, hy1 = 238;
    trazo([[hx0, hy1], [hx0, hy0], [(hx0 + hx1) / 2, hy0 - 85], [hx1, hy0], [hx1, hy1], [hx0, hy1]], casa, a, 5);
    const w = ap(u, m + .6, .3); rr(-10, 85, 50, 50, 4); ctx.strokeStyle = fg(w); ctx.lineWidth = 3.5; ctx.stroke(); linea(15, 85, 15, 135, w, 2.5); linea(-10, 110, 40, 110, w, 2.5);
    for (let k = 0; k < 4; k++) { const q = Math.abs(Math.sin(u * 2 + k * 1.7)); disco(120 + k * 35, 120 - (k % 2) * 50, 3 + q * 2, w * (.4 + .6 * q)); } }
  } finally { ctx.restore(); }
};

// 3 · Semmelweis: llave de agua y manos que se lavan; la barra de muertes cae; al final las burlas «JA» lo rodean.
G.f018_semmelweis = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), lav = ap(u, m * .3, .3), cae = eio(P_(u, m * .55, m * .95));
  // la llave
  const fx = -120; ctx.beginPath(); ctx.moveTo(-240, -200); ctx.lineTo(fx - 20, -200); ctx.quadraticCurveTo(fx + 10, -200, fx + 10, -170); ctx.lineTo(fx + 10, -150); ctx.strokeStyle = fg(a); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  rr(fx - 40, -222, 34, 16, 5); ctx.fillStyle = fg(a * .6); ctx.fill();
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.6, k / 6); disco(fx + 10 + Math.sin(k * 3) * 6, lerp(-140, -30, q), 5, a * lav * (1 - q * .5)); }
  // las manos que se frotan
  const fr = Math.sin(u * 9) * 14 * lav;
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(fx + 10 + s * (26 + fr * s * .5), -10 + s * fr * .3); ctx.rotate(s * .5); ctx.beginPath(); ctx.ellipse(0, 0, 26, 46, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); }
  for (let k = 0; k < 5; k++) { const q = cic_(u, .8, k / 5); aro(fx + 10 + Math.cos(k * 2.4) * 60, -10 + Math.sin(k * 2.4) * 40 - q * 30, 5 + q * 6, a * lav * (1 - q) * .8, 2.5); }
  // la palangana
  ctx.beginPath(); ctx.moveTo(fx - 110, 60); ctx.quadraticCurveTo(fx + 10, 170, fx + 130, 60); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(fx - 120, 60, fx + 140, 60, a, 5);
  // la barra de las muertes
  const bx = 145, base = 200, H = lerp(330, 40, cae); rr(bx - 45, base - H, 90, H, 8); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(bx - 70, base, bx + 70, base, a, 4); flecha(bx + 80, -90, bx + 80, 60, P_(u, m * .55, m * .85), ap(u, m * .55) * (1 - cae * .3), 6);
  // remate: las burlas
  const J = [[-230, 120, 0], [-10, 120, 1], [-40, -170, 2], [60, 70, 3], [200, -160, 4]];
  for (const [x, y, k] of J) { const t0 = m + .1 + k * .14, e = ap(u, t0, .25); if (e <= 0) continue; const yy = y + Math.sin(u * 5 + k) * 5;
    ctx.save(); ctx.translate(x, yy); ctx.scale(rebote(u, t0, .3), rebote(u, t0, .3)); rr(-42, -26, 84, 52, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(e); ctx.lineWidth = 3.5; ctx.stroke(); T('JA', 0, 1, { z: 32, w: 800, a: e }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Wegener: Sudamérica y África encajan y se separan; un «?!» de burla; al final la palomita.
const f018_SA = [[-30, -150], [10, -135], [45, -100], [62, -60], [40, -20], [18, 30], [2, 90], [-18, 150], [-40, 200], [-55, 160], [-62, 70], [-95, 10], [-110, -60], [-75, -125]];
const f018_AF = [[15, -150], [45, -110], [70, -70], [95, -40], [82, 0], [92, 60], [110, 140], [140, 175], [180, 120], [205, 40], [230, -40], [210, -120], [150, -170], [70, -185]];
G.f018_wegener = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), sep = 85 * eio(P_(u, .3, m * .8)) + 6 * Math.sin(u * 1.5) + (u > m ? (u - m) * 10 : 0), ox = -45, oy = -10;
  const pinta = (P, dx) => { ctx.beginPath(); P.forEach(([x, y], i) => { const X = x + dx + ox, Y = y + oy; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke(); };
  // la silueta de cuando estaban juntos
  ctx.save(); ctx.setLineDash([8, 9]); ctx.beginPath(); f018_SA.forEach(([x, y], i) => i ? ctx.lineTo(x + ox, y + oy) : ctx.moveTo(x + ox, y + oy)); ctx.closePath(); ctx.strokeStyle = fg(a * .3 * pr(sep, 10, 40)); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  pinta(f018_SA, -sep); pinta(f018_AF, sep);
  for (const s of [-1, 1]) flecha(ox + 40 + s * (sep + 120), 230, ox + 40 + s * (sep + 180), 230, eio(P_(u, .4, .9)), a * .8, 5);
  // la burla
  const bu = entre(u, m * .55, m + .3); rr(-80, -232, 100, 62, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(bu); ctx.lineWidth = 4; ctx.stroke(); T('?!', -30, -199, { z: 40 * rebote(u, m * .55, .3), w: 800, a: bu });
  // remate: tenía razón
  palomita(-30, -200, 44, P_(u, m + .3, m + .7), ap(u, m + .3), 10);
  } finally { ctx.restore(); }
};

// bacteria en espiral
function f018_bacteria(x, y, s, a, u, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); for (let i = 0; i <= 20; i++) { const t = i / 20; ctx.lineTo(-22 + t * 44, Math.sin(t * 9 + u * 6) * 6); } ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.lineCap = 'round'; ctx.stroke();
  for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(22, 0); ctx.quadraticCurveTo(34, -8 + k * 16 + Math.sin(u * 8) * 4, 44, -4 + k * 8); ctx.lineWidth = 2 / s; ctx.stroke(); } ctx.restore(); }

// 5 · Barry Marshall: un vaso con bacterias se vacía en el estómago; el estómago duele; al final cae la medalla.
G.f018_marshall = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), tom = eio(P_(u, m * .3, m * .6)), dolor = ap(u, m * .7, .3), med = P_(u, m, m + .5);
  // el vaso: se inclina y se vacía
  const vx = -150, vy = -80; ctx.save(); ctx.translate(vx, vy); ctx.rotate(-tom * 1.9 * -1 * .55);
  ctx.beginPath(); ctx.moveTo(-50, -80); ctx.lineTo(-38, 80); ctx.lineTo(38, 80); ctx.lineTo(50, -80); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  const nivel = lerp(-30, 76, tom); if (nivel < 74) { ctx.save(); ctx.beginPath(); ctx.rect(-60, nivel, 120, 160); ctx.clip(); ctx.beginPath(); ctx.moveTo(-48, -60); ctx.lineTo(-38, 78); ctx.lineTo(38, 78); ctx.lineTo(48, -60); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const by = lerp(-5, 60, hash(i, 1)) + Math.sin(u * 2 + i) * 6; if (by > nivel) f018_bacteria(-18 + (i % 2) * 34, by, .7, a, u + i, i); }
  ctx.restore();
  // el estómago
  const sx = 110, sy = 60; ctx.save(); ctx.translate(sx, sy); ctx.scale(1.25, 1.25);
  ctx.beginPath(); ctx.moveTo(-40, -125); ctx.lineTo(-40, -72); ctx.bezierCurveTo(-125, -50, -120, 85, -20, 95); ctx.bezierCurveTo(50, 102, 95, 62, 100, 22); ctx.lineTo(135, 4); ctx.lineTo(126, -14); ctx.lineTo(94, -2); ctx.bezierCurveTo(75, -22, 30, 12, 12, -22); ctx.bezierCurveTo(2, -42, 0, -62, 0, -125);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / 1.25; ctx.stroke(); ctx.restore();
  // las bacterias que llegan y nadan adentro
  const lleg = eio(P_(u, m * .45, m * .8));
  for (let i = 0; i < 6; i++) { const k = clamp(lleg * 6 - i); if (k <= 0) continue; const an = u * .8 + i * 1.05, rx = sx + 10 + Math.cos(an) * 48, ry = sy + 40 + Math.sin(an) * 34;
    f018_bacteria(lerp(vx + 60, rx, eo(k)), lerp(vy - 60, ry, eo(k)), .8, a, u + i, an + 1.6); }
  // el dolor
  for (const [x, y, r] of [[sx - 120, sy + 20, 0], [sx + 140, sy - 10, 1], [sx + 20, sy + 170, 2]]) { const q = Math.abs(Math.sin(u * 6 + r)); trazo([[x - 14, y - 16], [x + 6, y - 6], [x - 10, y + 4], [x + 12, y + 16]], 1, dolor * (.4 + .6 * q), 4); }
  // remate: la medalla
  if (med > 0) { const my = lerp(-330, -150, eoe(med)), mx = 195; linea(mx - 30, my - 90, mx - 8, my - 40, 1, 7); linea(mx + 30, my - 90, mx + 8, my - 40, 1, 7);
    ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.sin(u * 3) * .08); disco(0, 0, 46, 1, bg(1)); disco(0, 0, 46, .25); aro(0, 0, 46, 1, 5); aro(0, 0, 34, .6, 2.5); mono_('NOBEL', 0, 2, 1, 22); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Dan Shechtman: el patrón de diez puntas que «no podía existir»; su equipo lo saca; al final el patrón florece y sale 2011.
G.f018_shechtman = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), cx = 0, cy = -70, fl = eio(P_(u, m, m + .6)), fuera = eio(P_(u, m * .5, m * .85));
  // el patrón: anillos de 10 puntos
  for (let r = 0; r < 4; r++) { const R = 36 + r * 34, k = ap(u, .15 + r * .18), giro = (r % 2 ? Math.PI / 10 : 0) + u * .15 * (r % 2 ? -1 : 1);
    for (let i = 0; i < 10; i++) { const an = giro + i / 10 * TAU_, pul = .6 + .4 * Math.sin(u * 4 - r); disco(cx + Math.cos(an) * R, cy + Math.sin(an) * R, (9 - r * 1.3) * (1 + fl * .3), a * k * pul); } }
  disco(cx, cy, 13, a);
  // remate: la estrella de diez puntas que florece
  if (fl > 0) { const R = 135 * fl, pts = []; for (let i = 0; i <= 10; i++) { const an = -Math.PI / 2 + u * .2 + i * 3 / 10 * TAU_; pts.push([cx + Math.cos(an) * R, cy + Math.sin(an) * R]); } trazo(pts, fl, fl * .55, 3); }
  mono_('2011', cx, cy + 172, ap(u, m + .4), 30);
  // el equipo y el que sacan
  const gy = 245, GX = [-215, -150, -85];
  for (let i = 0; i < 3; i++) monito(GX[i], gy, { s: .95, a, brazos: i === 2 ? .5 * fuera : .1 * Math.sin(u * 2 + i) });
  ctx.save(); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.setLineDash([9, 9]); ctx.lineDashOffset = u * 15; ctx.beginPath(); ctx.ellipse(-120, gy - 45, lerp(150, 115, fuera), 70, 0, 0, TAU_); ctx.stroke(); ctx.restore();
  const shx = lerp(-25, 190, fuera); monito(shx, gy, { s: .95, a: a * lerp(1, .8, fuera), inc: fuera < 1 ? .25 * Math.sin(fuera * Math.PI) : 0, brazos: .2 });
  flecha(30, gy - 50, 110, gy - 50, P_(u, m * .5, m * .75), ap(u, m * .5) * (1 - ap(u, m + .2) * .7), 5);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f018_aristarco: [['campanilla', .1, .3], ['contador', .35, .3], ['viento', 'm', .3]],
  f018_galileo: [['engranes', .05, .25], ['mazo', .4, .4], ['puerta', 'm', .4]],
  f018_semmelweis: [['burbujas', .15, .35], ['descenso', .45, .3], ['pop', 'm', .3]],
  f018_wegener: [['cremallera', .1, .3], ['error', .35, .25], ['acierto', .63, .35]],
  f018_marshall: [['burbujas', .2, .3], ['latido', .5, .3], ['acierto', 'm', .35]],
  f018_shechtman: [['radar', .05, .3], ['whoosh', .35, .3], ['campanilla', 'm', .35]],
});
