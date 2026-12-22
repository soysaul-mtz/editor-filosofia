// Gráficos de las 10 frases (ref. @pedroeloy.oficial, 4 dic 2026). Aquí m = segundo (local) en que la voz dice quién lo dijo; la frase ocupa de 0 a m.

// 1 · Jesucristo: gana el mundo entero y él se va deshaciendo.
G.f_jesus = (u, d, m) => {
  const g = eio(P_(u, .15, m * .62)), r = lerp(48, 165, g), gx = 75, gy = -55;
  globo(gx, gy, r, u * .9, ap(u, .05), 5);
  for (let i = 0; i < 14; i++) { const an = i / 14 * TAU_ + u * .3, k = ap(u, m * .35 + i * .02, .3) * (.35 + .3 * Math.sin(u * 6 + i)); linea(gx + Math.cos(an) * (r + 16), gy + Math.sin(an) * (r + 16), gx + Math.cos(an) * (r + 38), gy + Math.sin(an) * (r + 38), k, 3); }
  const pier = eio(P_(u, m * .5, m * .98)), mx = -195, my = 240;
  monito(mx, my, { s: 1.5, a: ap(u, .1) * (1 - pier * .9), brazos: .7 * (1 - pier) });
  for (let i = 0; i < 18; i++) { const k = P_(u, m * .5 + i * .025, m * .5 + i * .025 + .95); if (k <= 0 || k >= 1) continue; disco(mx + (hash(i, 1) - .5) * 50 + (hash(i, 2) - .5) * 150 * k, my - hash(i, 3) * 130 - k * 170, 6 * (1 - k * .6), Math.sin(k * Math.PI) * .85); }
  aro(mx, my - 111, 23, pier * .7, 3, u, u + TAU_, [6, 8]); linea(mx, my - 86, mx, my - 36, pier * .5, 3, [6, 8]);
  T('?', mx, my - 190 - Math.sin(u * 4) * 5, { z: 70, w: 800, a: ap(u, m * .8, .25) });
};

// 2 · Buda: un momento → un día → una vida → el mundo.
G.f_buda = (u, d, m) => {
  const C = [[-205, 175, 15], [-118, 112, 30], [2, 22, 56], [135, -122, 104]], tt = [.08, m * .21, m * .5, m * .84], N = ['MOMENTO', 'DÍA', 'VIDA', 'MUNDO'], LB = [[-176, 216], [-78, 152], [64, 84], [150, 22]];
  for (let i = 0; i < 3; i++) { const p = eo(P_(u, tt[i + 1] - .45, tt[i + 1])); linea(C[i][0], C[i][1], lerp(C[i][0], C[i + 1][0], p), lerp(C[i][1], C[i + 1][1], p), .55, 3, [8, 9]); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { if (u < tt[i + 1]) continue; const q = (u * 1.5 + j * .5) % 1; disco(lerp(C[i][0], C[i + 1][0], q), lerp(C[i][1], C[i + 1][1], q), 6, Math.sin(q * Math.PI) * .9); }   // chispas que corren por la cadena
  const ult = tt.findLastIndex(x => u >= x), lat = 1 + .1 * Math.sin(u * 5.5);
  for (let i = 0; i < 4; i++) {
    if (u < tt[i]) continue; const [x, y, r0] = C[i], r = r0 * (i === ult ? lat : 1), k = rebote(u, tt[i], .32), q = ((u - tt[i]) * 1.3) % 1;
    disco(x, y, r * k, 1, bg(1)); if (i === 0) disco(x, y, r * k, 1); else if (i === 3) globo(x, y, r * k, u * .8, 1, 5); else { aro(x, y, r * k, 1, 5); disco(x, y, r * .28 * (1 + .2 * Math.sin(u * 5)), .9); }
    aro(x, y, r + 8 + q * 44, .6 * (1 - q), 3);
    T(N[i], LB[i][0], LB[i][1], { f: 'mono', z: 26, w: 600, ls: 3, al: 'left', a: ap(u, tt[i] + .05, .2) * .8 });
  }
};

// 3 · Napoleón: se le cae todo lo que tenía; ya sin nada, es el más peligroso.
G.f_napoleon = (u, d, m) => {
  const tA = m * .52, aura = ap(u, tA, .35);
  for (let i = 0; i < 5; i++) { const t0 = .2 + i * (tA - .2) / 5, k = eio(P_(u, t0, t0 + .45)), a = ap(u, .05 + i * .03) * (1 - k); if (a <= .003) continue; ctx.save(); ctx.translate(-208 + i * 104, 232 + k * 110); ctx.rotate(k * (i % 2 ? 1 : -1) * .9); rr(-26, -26, 52, 52, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(0, 0, 7, a * .8); ctx.restore(); }
  linea(-250, 262, 250, 262, ap(u, .05) * .4, 3);
  for (let i = 0; i < 18; i++) { const an = i / 18 * TAU_ + u * .35, r0 = 158, r1 = r0 + (26 + 24 * Math.sin(u * 9 + i * 2.3)) * aura; linea(Math.cos(an) * r0, 40 + Math.sin(an) * r0, Math.cos(an) * r1, 40 + Math.sin(an) * r1, aura * .85, 4); }
  monito(Math.sin(u * 26) * 2 * aura, 150, { s: 1.9, a: ap(u, .1), lw: 4.5, brazos: -.3 * aura });
  const tr = m * .74, k = rebote(u, tr, .3); if (u >= tr) { ctx.save(); ctx.translate(205, -215); ctx.scale(k, k); trazo([[0, -52], [56, 40], [-56, 40]], 1, 1, 6, true); T('!', 0, 6, { z: 62, w: 800, a: .8 + .2 * Math.sin(u * 10) }); ctx.restore(); }
};

// 4 · Marco Aurelio: los pensamientos caen dentro y el alma se va llenando de su color.
G.f_marco = (u, d, m) => {
  const cy = 55, R = 150, f = eio(P_(u, .3, m * .98)), top = cy + R - f * 2 * R;
  ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R - 6, 0, TAU_); ctx.clip(); ctx.beginPath(); ctx.moveTo(-R, cy + R + 4);
  for (let x = -R; x <= R; x += 12) ctx.lineTo(x, top + Math.sin(x * .045 + u * 5) * 9 * (1 - f * .6)); ctx.lineTo(R, cy + R + 4); ctx.closePath(); ctx.fillStyle = fg(.92); ctx.fill(); ctx.restore();
  aro(0, cy, R, ap(u, .05), 5);
  for (let i = 0; i < 12; i++) { const t0 = .12 + i * (m * .85) / 12, k = P_(u, t0, t0 + .6); if (k <= 0 || k >= 1) continue; const x0 = (hash(i, 4) - .5) * 420, e = ei(k); disco(lerp(x0, x0 * .18, e), lerp(-300, Math.min(cy - 20, top + 10), e), lerp(15, 6, k), Math.sin(k * Math.PI) * .9 + .1); }
  for (let i = 0; i < 3; i++) aro(-150 + i * 150, -288 + (i % 2) * 24, 30 + 4 * Math.sin(u * 3 + i), ap(u, .1 + i * .08) * .5, 3);
};

// 5 · Sócrates: la agenda se llena de pendientes y en medio queda el hueco.
G.f_socrates = (u, d, m) => {
  const n = 6, p = 84, c = 72, cy = -8, h = eio(P_(u, m * .42, m * .92)) * 178;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i - 2.5) * p, y = cy + (j - 2.5) * p, t0 = .02 + hash(i, j, 5) * m * .3, a = ap(u, t0, .16) * clamp((Math.hypot(x, y - cy) - h + 26) / 30); if (a <= .003) continue;
    const k = rebote(u, t0, .2), lleno = hash(i, j, 7) > .38; rr(x - c / 2 * k, y - c / 2 * k, c * k, c * k, 12);
    if (lleno) { ctx.fillStyle = fg(a * (.78 + .14 * Math.sin(u * 4 + i + j))); ctx.fill(); } else { ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(x - 18, y - 8, x + 18, y - 8, a * .8, 3); linea(x - 18, y + 10, x + 6, y + 10, a * .6, 3); }
  }
  aro(0, cy, h, h > 4 ? .9 : 0, 4, u * .8, u * .8 + TAU_, [12, 12]); aro(0, cy, h * .55 * (.9 + .1 * Math.sin(u * 4)), h > 40 ? .3 : 0, 2);
};

// 6 · Gandhi: cambia uno y el cambio se corre a todos.
G.f_gandhi = (u, d, m) => {
  const n = 7, p = 74, onda = eio(P_(u, .22, m * 1.05)) * 340;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i - 3) * p, y = (j - 3) * p - 6, dist = Math.hypot(x, y + 6), a0 = ap(u, .02 + hash(i, j, 2) * .1, .12), on = dist === 0 ? u >= .1 : dist <= onda, k = on ? ap(u, dist === 0 ? .1 : .22 + (dist / 340) * (m * 1.05 - .22) * .9, .18) : 0;
    disco(x, y, lerp(7, dist === 0 ? 20 : 14, k) * (1 + .08 * Math.sin(u * 6 + dist * .03)), a0 * lerp(.3, 1, k));
  }
  aro(0, -6, onda, .55 * (1 - onda / 340) + .05, 3); aro(0, -6, 30 + ((u * 60) % 30), .5 * (1 - ((u * 60) % 30) / 30), 2.5);
};

// 7 · Confucio: la montaña se mueve piedra por piedra.
G.f_confucio = (u, d, m) => {
  const lugar = cx => { const o = []; for (let r = 0; r < 5; r++) for (let j = 0; j < 5 - r; j++) o.push([cx + (j - (4 - r) / 2) * 46, 214 - r * 40]); return o; };
  const A = lugar(-150).reverse(), B = lugar(150), k = P_(u, .22, d * .96) * (15 + 2.4);
  trazo([[-282, 240], [-150, 6], [-18, 240]], ap(u, .05), .3 * (1 - P_(u, .3, m)), 3, true); linea(-285, 240, 285, 240, ap(u, .05) * .5, 3);
  for (let n = 14; n >= 0; n--) { const f = eio(clamp((k - n) / 2.4)), x = lerp(A[n][0], B[n][0], f), y = lerp(A[n][1], B[n][1], f) - Math.sin(f * Math.PI) * (150 + (n % 3) * 30); disco(x, y, 19, 1, bg(1)); aro(x, y, 19, ap(u, .05 + n * .012), 4); if (f > 0 && f < 1) disco(x, y, 6, .9); }
  monito(0, 240, { s: 1.1, a: ap(u, .15), brazos: .6 + .4 * Math.sin(u * 9) });
};

// 8 · Carl Jung: lo de abajo mueve los hilos y arriba le dicen destino.
G.f_jung = (u, d, m) => {
  const ya = -40, a = ap(u, .05), mx = lerp(-190, 170, eio(P_(u, m * .3, m * .95))), cx = 0, cy = 135;
  const pts = []; for (let i = 0; i <= 44; i++) pts.push([-275 + i * 12.5, ya + Math.sin(i * .5 + u * 3) * 5]); trazo(pts, eo(P_(u, 0, .4)), .6, 3);
  const M = [[-150, ya + 26], [-222, 80], [-150, 232], [-10, 285], [150, 240], [226, 96], [150, ya + 26]].map(([x, y], i) => [x + Math.sin(u * 2 + i) * 6, y + Math.cos(u * 1.6 + i * 2) * 5]);
  ctx.save(); ctx.beginPath(); M.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.restore(); trazo(M, eo(P_(u, .1, .7)), a, 5, true);
  for (let i = 0; i < 16; i++) { const an = i / 16 * TAU_ + u * (.6 + hash(i, 1) * .8), r = 40 + hash(i, 2) * 90; disco(cx + Math.cos(an) * r * 1.3, cy + Math.sin(an) * r * .75, 4 + hash(i, 3) * 5, a * .7); }
  T('INCONSCIENTE', cx, cy + 6, { f: 'mono', z: 26, w: 600, ls: 4, a: ap(u, .5) * .85 });
  const hilos = ap(u, m * .3, .4), my = ya - 6; for (const [dx, dy] of [[-30, -52], [0, -120], [30, -52]]) linea(cx + dx * 2.2, cy - 70, mx + dx, my + dy, hilos * .6, 2.5);
  monito(mx, my, { s: 1.25, a: ap(u, .2), inc: Math.sin(u * 7) * .07 * hilos, brazos: .5 + .5 * Math.sin(u * 7) * hilos });
  const td = m * .86; flecha(60, -250, 215, -250, eo(P_(u, td, td + .35)), .9, 5); T('DESTINO', 135, -292, { f: 'mono', z: 30, w: 700, ls: 5, a: ap(u, td, .25) });
};

// 9 · Nelson Mandela: el miedo sigue ahí; el valor es brincarlo.
G.f_mandela = (u, d, m) => {
  const cr = eo(P_(u, .4, m * .5)), tj = m * .68, f = P_(u, tj, tj + .75), j = eio(f), gana = ap(u, tj + .7, .25), base = 240;
  const w = i => Math.sin(u * 7 + i * 1.9) * 12, alto = 250 * (.35 + .65 * cr), T0 = base - alto;
  const P = [[-78, base], [-78, T0 + 40], [-52, T0 - 10 + w(1)], [-26, T0 + 40], [0, T0 - 24 + w(2)], [26, T0 + 40], [52, T0 - 10 + w(3)], [78, T0 + 40], [78, base]];
  ctx.save(); ctx.beginPath(); P.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore(); trazo(P, 1, ap(u, .25), 5, true);
  linea(-46, T0 + 84, -14, T0 + 100, ap(u, .5), 5); linea(46, T0 + 84, 14, T0 + 100, ap(u, .5), 5); disco(-28, T0 + 116, 8, ap(u, .5)); disco(28, T0 + 116, 8, ap(u, .5));
  T('MIEDO', 0, base - 46, { f: 'mono', z: 30, w: 700, ls: 5, a: ap(u, .6) * .85 }); linea(-285, base, 285, base, ap(u, .05) * .5, 3);
  const tiembla = (1 - P_(u, tj - .3, tj)) * Math.sin(u * 30) * 4 * ap(u, .5), x = lerp(-205, 205, j) + tiembla, y = base - Math.sin(f * Math.PI) * 345;
  monito(x, y, { s: 1.35, a: ap(u, .1), inc: Math.sin(f * Math.PI) * .25, brazos: Math.max(Math.sin(f * Math.PI), gana) });
  for (let i = 0; i < 7; i++) { const an = -2.6 + i * .34; linea(205 + Math.cos(an) * 60, base - 100 + Math.sin(an) * 60, 205 + Math.cos(an) * (86 + 8 * Math.sin(u * 8 + i)), base - 100 + Math.sin(an) * (86 + 8 * Math.sin(u * 8 + i)), gana * .8, 4); }
  T('VALOR', 205, base - 250, { f: 'mono', z: 30, w: 700, ls: 5, a: gana });
};

// 10 · Albert Einstein: el pez no sube al árbol; en el agua, nadie le gana.
G.f_einstein = (u, d, m) => {
  const a = ap(u, .05), tx = 150, base = 240;
  linea(tx, base, tx, -60, a, 8); linea(tx, 40, tx + 54, -14, a, 6); linea(tx, 90, tx - 46, 44, a, 6);
  for (const [x, y, r] of [[tx, -150, 96], [tx - 70, -96, 58], [tx + 72, -100, 56]]) { disco(x, y, r, 1, bg(1)); aro(x, y, r + 3 * Math.sin(u * 2 + x), a, 5); }
  linea(-285, base, 285, base, a * .5, 3);
  for (let i = 0; i < 3; i++) { const pts = []; for (let q = 0; q <= 20; q++) pts.push([-275 + q * 11, 150 + i * 30 + Math.sin(q * .9 + u * 4 + i) * 6]); trazo(pts, eo(P_(u, .1 + i * .08, .6)), .5, 3); }
  const tv = m * .9, v = eio(P_(u, tv, tv + .5)), sube = Math.abs(Math.sin(u * 2.6)), px = tx - 62, py = 196 - sube * 105 * ap(u, m * .2, .3);
  const sx = -165 + Math.sin(u * 5) * 46, sy = 172 + Math.cos(u * 5) * 10;
  const x = lerp(lerp(-150, px, eio(P_(u, .25, m * .22))), sx, v), y = lerp(lerp(180, py, eio(P_(u, .25, m * .22))), sy, v) - Math.sin(P_(u, .25, m * .22) * Math.PI) * 120 - Math.sin(v * Math.PI) * 150;
  const an = lerp(-1.57 * eio(P_(u, .3, m * .22)) + Math.sin(u * 14) * .12 * (1 - v), Math.cos(u * 5) > 0 ? 0 : Math.PI, v);
  pez(x, y, an, 1.05, ap(u, .12));
  const tt = m * .7; tache(px + 6, 110, 62, P_(u, tt, tt + .3), 1 - v, 9);
  palomita(-165, 60, 34, P_(u, tv + .4, tv + .65), 1, 9);
};

// efectos de sonido de cada gráfico
Object.assign(SON, {
  f_jesus: [['viento', .42, .3]], f_buda: [['pop', .21, .3], ['pop', .46, .3], ['campanilla', .78, .3]], f_napoleon: [['caida', .12, .3], ['pulso_grave', .42, .4]], f_marco: [['burbujas', .1, .3]],
  f_socrates: [['teclear', .04, .3], ['viento', .36, .3]], f_gandhi: [['encendido', .06, .35]], f_confucio: [['pasos', .08, .3]], f_jung: [['cuerda', .28, .3], ['ojo', .74, .3]],
  f_mandela: [['latido', .1, .4], ['subida', .5, .3], ['acierto', .7, .3]], f_einstein: [['resorte', .18, .3], ['error', .58, .3], ['gota', .76, .35]],
});
