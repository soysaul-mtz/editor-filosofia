// Gráficos de las leyes (ref. @juanking_mentor, 3 dic 2026): 19 leyes. Cada una es G[slug](u, d, m, t). Las piezas comunes están en _piezas.js.

// 1 · Principio de Peter: sube la escalera hasta el escalón donde ya no sabe.
G.peter = (u, d) => {
  const n = 5, sw = 96, sh = 64, x0 = -250, y0 = 210, pts = [[x0, y0]];
  for (let i = 0; i < n; i++) { pts.push([x0 + i * sw, y0 - (i + 1) * sh]); pts.push([x0 + (i + 1) * sw, y0 - (i + 1) * sh]); }
  trazo(pts, P_(u, 0, .45), 1, 4); linea(x0 + (n - 1) * sw - 10, y0 - n * sh - 150, x0 + n * sw + 10, y0 - n * sh - 150, ap(u, .5) * .8, 4, [10, 12]);   // techo
  const t0 = .3, paso = Math.max(.34, (d * .58 - t0) / (n - 1)), k = clamp((u - t0) / paso, 0, n - 1), i = Math.floor(k), f = eio(P_(k - i, .35, 1));
  const x = x0 + (i + .5 + f) * sw, y = y0 - (i + 1 + f) * sh - Math.sin(f * Math.PI) * 46, arriba = t0 + paso * (n - 1), ya = ap(u, arriba + .05, .3);
  monito(x, y, { a: ap(u, .1), inc: ya * (.16 * Math.sin(u * 5.2)), brazos: Math.sin(f * Math.PI) - ya * .6 });
  T('?', x + 4, y - 128 - Math.sin(u * 4) * 5, { z: 78, w: 800, a: ya }); for (let j = 0; j < 3; j++) aro(x, y - 74, 32 + j * 16 + ((u * 30) % 16), ya * .35 * (1 - j / 3), 2, -2.4, -.7);
};

// 2 · La cerca de Chesterton: el mazo se detiene; detrás había algo.
G.chesterton = (u, d) => {
  const y = 150, p = P_(u, 0, .5);
  for (let i = 0; i < 7; i++) { const x = -240 + i * 80, k = eo(P_(p, i * .09, i * .09 + .4)); if (k <= 0) continue; ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 22, y - 150 * k); ctx.lineTo(x, y - 180 * k); ctx.lineTo(x + 22, y - 150 * k); ctx.lineTo(x + 22, y); ctx.closePath(); ctx.fillStyle = bg(.9); ctx.fill(); ctx.stroke(); ctx.restore(); }
  linea(-270, y - 45, -270 + 540 * p, y - 45, 1, 4); linea(-270, y - 115, -270 + 540 * p, y - 115, 1, 4); linea(-290, y, 290, y, .5, 3);
  // lo que la cerca detenía: dos ojos que se asoman
  const rev = ap(u, d * .55, .4); for (const sx of [-1, 1]) { disco(sx * 34, y - 240 - rev * 10, 15 * rev, rev); disco(sx * 34 + Math.sin(u * 1.3) * 5, y - 240 - rev * 10, 6 * rev, 1, bg(1)); }
  aro(0, y - 232, 92 * rev, rev * .7, 4, Math.PI, 6.2832);
  // mazo que viene y se frena
  const gol = eio(P_(u, .35, d * .5)), an = lerp(-1.5, -.55, gol) + (gol >= 1 ? Math.sin(u * 9) * .02 : 0);
  ctx.save(); ctx.translate(250, y + 40); ctx.rotate(an); linea(0, 0, 0, -250, ap(u, .3), 7); rr(-52, -290, 104, 58, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ap(u, .3)); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  T('?', 150, y - 300, { z: 84, w: 800, a: ap(u, d * .42, .25) * (.75 + .25 * Math.sin(u * 5)) });
};

// 3 · Navaja de Hanlon: no fue el diablo, fue el distraído.
G.hanlon = (u, d) => {
  const a1 = ap(u, .15), tx = d * .42, ta = d * .58, x1 = -150, x2 = 150, y = -10, k1 = 1 - .18 * ap(u, tx, .3), a1b = a1 * (1 - .55 * ap(u, tx, .3));
  // cara con cuernos
  ctx.save(); ctx.translate(x1 + Math.sin(u * 5.5) * 5, y + Math.cos(u * 4.2) * 5); ctx.rotate(Math.sin(u * 3.1) * .05); ctx.scale(k1, k1); aro(0, 0, 100, a1b, 5); aro(0, 0, 112 + ((u * 46) % 34), a1b * .4 * (1 - ((u * 46) % 34) / 34), 3); trazo([[-70, -72], [-96, -150], [-34, -94]], 1, a1b, 5); trazo([[70, -72], [96, -150], [34, -94]], 1, a1b, 5);
  linea(-52, -34, -16, -16, a1b, 6); linea(52, -34, 16, -16, a1b, 6); disco(-34, -4, 9, a1b); disco(34, -4, 9, a1b); aro(0, 78, 46, a1b, 5, Math.PI * 1.2, Math.PI * 1.8); ctx.restore();
  tache(x1, y, 118, P_(u, tx, tx + .3), 1, 10);
  // cara distraída: ojos de espiral, se le cae el vaso
  const a2 = ap(u, ta, .3), k2 = rebote(u, ta, .35); if (a2 > 0) {
    ctx.save(); ctx.translate(x2, y + Math.sin(u * 3) * 4); ctx.scale(k2, k2); aro(0, 0, 100, a2, 5);
    for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = fg(a2); ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q < 40; q++) { const an = q * .42 + u * 3 * sx, r = q * .55; q ? ctx.lineTo(sx * 36 + Math.cos(an) * r, -14 + Math.sin(an) * r) : ctx.moveTo(sx * 36, -14); } ctx.stroke(); ctx.restore(); }
    aro(0, 46, 16, a2, 5); ctx.restore();
    const c = eio(P_(u, ta + .3, ta + .9)); ctx.save(); ctx.translate(x2 + 60 + c * 40, y + 150 + c * 60); ctx.rotate(c * 1.7); trazo([[-20, -26], [-14, 26], [14, 26], [20, -26]], 1, a2, 4, true); ctx.restore();
    for (let q = 0; q < 5; q++) disco(x2 + 110 + q * 16, y + 236 + Math.sin(q * 2.1) * 8, 5, a2 * ap(u, ta + .8 + q * .05) * .8);
  }
};

// 4 · Ley de Parkinson: el trabajo se estira hasta llenar el tiempo que le des.
G.parkinson = (u, d) => {
  reloj(0, -150, 96, u * 5.5, ap(u, .1));
  const e = eio(P_(u, .5, d * .92)), w = lerp(150, 520, e), y = 90, h = 110;
  rr(-w / 2, y, w, h, 16); ctx.strokeStyle = fg(ap(u, .25)); ctx.lineWidth = 4; ctx.stroke();
  const fill = (w - 20) * Math.min(1, .55 + .45 * eo(P_(u, .3, .9))) * ap(u, .3); rr(-w / 2 + 10, y + 10, fill, h - 20, 9); ctx.fillStyle = fg(.92 * ap(u, .3)); ctx.fill();
  for (let i = 1; i < 8; i++) { const x = -w / 2 + 10 + i * 66; if (x < -w / 2 + fill) linea(x, y + 22, x, y + h - 22, 1, 3); }
  flecha(-w / 2 - 14, y + h + 44, -w / 2 - 60, y + h + 44, ap(u, .6), .7, 4); flecha(w / 2 + 14, y + h + 44, w / 2 + 60, y + h + 44, ap(u, .6), .7, 4);
};

// 5 · Efecto Dunning-Kruger: la curva de la confianza.
G.dunning = (u, d) => {
  const f = x => { const a = Math.exp(-Math.pow((x - .16) / .085, 2)) * .95, b = .78 / (1 + Math.exp(-(x - .68) * 9)); return Math.max(a, 0) + b * (x > .2 ? 1 : x / .2); };
  linea(-250, 190, 260, 190, ap(u, 0), 4); linea(-250, 190, -250, -230, ap(u, 0), 4);
  const pts = []; for (let i = 0; i <= 80; i++) { const x = i / 80; pts.push([-250 + x * 500, 190 - f(x) * 370]); }
  const p = eio(P_(u, .25, Math.min(d * .7, 2.2))); trazo(pts, p, 1, 6);
  const q = pts[Math.round(p * 80)]; disco(q[0], q[1], 13, 1); aro(q[0], q[1], 22 + ((u * 40) % 24), .5 * (1 - ((u * 40) % 24) / 24), 2);
  const pk = pts[13]; monito(pk[0], pk[1] - 8, { s: .8, a: ap(u, .55), brazos: 1 }); for (let i = 0; i < 3; i++) linea(pk[0] - 30 + i * 30, pk[1] - 100, pk[0] - 44 + i * 44, pk[1] - 132, ap(u, .7) * .8, 3);
};

// 6 · Ley de Hick: más opciones, más lento decides. Recorta el menú.
G.hick = (u, d, m) => {
  const corta = eio(P_(u, m, m + .45)), n = Math.round(lerp(lerp(2, 9, eio(P_(u, .2, m * .8))), 2, corta));
  disco(0, 170, 16, 1);
  for (let i = 0; i < 9; i++) { const vivo = i < n, an = lerp(-2.7, -.44, i / 8), ex = Math.cos(an) * 250, ey = 170 + Math.sin(an) * 330, a = vivo ? ap(u, .2 + i * .02) : 0; const k = vivo ? 1 : 0; if (!k) continue; linea(0, 170, ex, ey, a * .6, 3); rr(ex - 34, ey - 22, 68, 44, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(ex - 18, ey, ex + 18, ey, a * .7, 3); }
  // reloj de decisión: entre más opciones, más lento gira
  const vel = 9 / Math.max(2, n); aro(0, 170, 54, .35, 4); aro(0, 170, 54, 1, 6, -1.57, -1.57 + ((u * vel) % 6.2832));
  palomita(0, 20, 34, P_(u, m + .5, m + .8), 1, 9);
};

// 7 · Ley de Goodhart: cuando la medida se vuelve el objetivo, deja de medir.
G.goodhart = (u, d) => {
  const meta = ap(u, d * .42, .35), rot = d * .68, ro = ap(u, rot, .25), y = 120;
  aro(0, y, 240, ap(u, .05), 5, Math.PI, 6.2832);
  for (let i = 0; i <= 20; i++) { const an = Math.PI + i / 20 * Math.PI, j = ro * (hash(i, 3) - .5) * 60, r0 = 206 + j * .6, r1 = (i % 5 ? 226 : 240); linea(Math.cos(an + j * .004) * r0, y + Math.sin(an + j * .004) * r0, Math.cos(an) * r1, y + Math.sin(an) * r1 + ro * hash(i, 9) * 30, ap(u, .1 + i * .012) * (1 - ro * .55), 3); }
  const v = lerp(.25, .97, eio(P_(u, .3, d * .5))) + ro * Math.sin(u * 40) * .03, an = Math.PI + v * Math.PI; linea(0, y, Math.cos(an) * 190, y + Math.sin(an) * 190, 1, 7); disco(0, y, 14, 1);
  // la diana cae sobre la aguja
  const tx = Math.cos(Math.PI * 1.97) * 196, ty = y + Math.sin(Math.PI * 1.97) * 196 - (1 - meta) * 120; for (let k = 0; k < 3; k++) aro(tx, ty, (18 + k * 20) * rebote(u, d * .42, .35), meta, 5); disco(tx, ty, 7, meta);
  tache(0, y - 110, 44, P_(u, rot, rot + .3), 1, 9);
};

// 8 · Ley de Hofstadter: la meta se recorre cada vez que llegas.
G.hofstadter = (u, d, m) => {
  const N = 3, t0 = .25, tramo = Math.max(.7, (d - t0 - .2) / N), k = clamp((u - t0) / tramo, 0, N - .001), i = Math.floor(k), f = k - i;
  const W0 = 230, w = W0 + 96 * (i + eio(P_(f, .72, 1))), x0 = -260, y = 60, avance = W0 * .2 + (w - 40) * 0; const lleno = Math.min(w - 12, lerp(i ? W0 + 96 * (i - 1) : 30, W0 + 96 * i - 14, eio(P_(f, 0, .68))) + (i >= N - 1 ? 0 : 0));
  rr(x0, y - 38, w, 76, 38); ctx.strokeStyle = fg(ap(u, .05)); ctx.lineWidth = 4; ctx.stroke(); rr(x0 + 8, y - 30, Math.max(60, lleno), 60, 30); ctx.fillStyle = fg(.92); ctx.fill();
  // banderita de la meta
  const bx = x0 + w, sacude = Math.sin(P_(f, .68, .8) * Math.PI) * 10; linea(bx, y - 38, bx, y - 150, 1, 5); trazo([[bx, y - 150], [bx + 62 + sacude, y - 128], [bx, y - 106]], 1, 1, 5, true);
  for (let j = 0; j < i + (f > .72 ? 1 : 0); j++) { const gx = x0 + W0 + 96 * j; linea(gx, y - 58, gx, y - 104, .4, 3, [6, 8]); }
  reloj(-150, -170, 62, u * 7, ap(u, .2), 4); flecha(bx - 70, y + 90, bx - 6, y + 90, ap(u, t0 + tramo * .7) * (.5 + .5 * Math.sin(u * 6)), .9, 5);
};

// 9 · Pareto: 2 de 10 dan 8 de 10.
G.pareto = (u, d) => {
  const t1 = .04, t2 = Math.min(d * .5, 2.2);
  for (let i = 0; i < 10; i++) { const x = -250, y = 222 - i * 50, on = i < 2, a = ap(u, t1 + i * .03); rr(x, y - 40, 100, 40, 8); if (on) { ctx.fillStyle = fg(a * (.75 + .25 * Math.sin(u * 5))); ctx.fill(); } ctx.strokeStyle = fg(a * (on ? 1 : .45)); ctx.lineWidth = 3; ctx.stroke(); }
  const h = 490 * .8 * eo(P_(u, t2, t2 + .8)); rr(150, -268, 110, 490, 12); ctx.strokeStyle = fg(ap(u, t1)); ctx.lineWidth = 4; ctx.stroke(); rr(158, 214 - h, 94, h, 8); ctx.fillStyle = fg(.92); ctx.fill();
  const pb = eio(P_(u, t2 - .25, t2 + .2)); ctx.save(); ctx.globalAlpha *= .5 + .3 * Math.sin(u * 7); for (let j = 0; j < 4; j++) linea(-150, 222 - 20 - j * 20, lerp(-150, 150, pb), lerp(222 - 20 - j * 20, 200 - j * 110, pb), .7, 2); ctx.restore();
  T('20', -200, -330 + 0, { z: 76, w: 800, a: ap(u, t1 + .2) }); T('80', 205, -330, { z: 76, w: 800, a: ap(u, t2 + .3) });
  T('%', -128, -322, { z: 40, w: 700, a: ap(u, t1 + .2) * .8 }); T('%', 276, -322, { z: 40, w: 700, a: ap(u, t2 + .3) * .8 });
};

// 10 · Navaja de Ockham: de A a B, el camino simple gana.
G.ockham = (u, d) => {
  const A = [-230, 130], B = [230, -110], R = rng(7), pts = [A]; for (let i = 1; i < 26; i++) { const k = i / 26; pts.push([lerp(A[0], B[0], k) + (R() - .5) * 330, lerp(A[1], B[1], k) + (R() - .5) * 330]); } pts.push(B);
  const corte = d * .5, c = ap(u, corte, .3); ctx.save(); ctx.globalAlpha *= 1 - c * .82; trazo(pts, eo(P_(u, .15, corte - .1)), 1, 3); ctx.restore();
  // navaja que cruza
  const n = eio(P_(u, corte - .25, corte + .15)); if (n > 0 && n < 1) linea(lerp(-300, 300, n) - 30, lerp(-280, 280, n) - 60, lerp(-300, 300, n) + 30, lerp(-280, 280, n) + 60, 1, 8);
  trazo([A, B], eo(P_(u, corte + .05, corte + .4)), 1, 9); disco(A[0], A[1], 20, 1); disco(B[0], B[1], 20, 1); aro(B[0], B[1], 30 + ((u * 40) % 30), c * .6 * (1 - ((u * 40) % 30) / 30), 3);
};

// 11 · Ley de Brooks: más gente, más líneas que coordinar, y el avance retrocede.
G.brooks = (u, d, m) => {
  const n = Math.round(lerp(3, 9, eio(P_(u, .3, d * .62)))), R0 = 170, cy = -60, pos = i => { const an = -1.57 + i / n * 6.2832 + u * .12; return [Math.cos(an) * R0, cy + Math.sin(an) * R0]; };
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const p = pos(i), q = pos(j); linea(p[0], p[1], q[0], q[1], .16 + .22 * (.5 + .5 * Math.sin(u * 6 + i * 2 + j)), 2); }
  for (let i = 0; i < n; i++) { const p = pos(i); disco(p[0], p[1], 20, 1, bg(1)); aro(p[0], p[1], 20, 1, 4); disco(p[0], p[1] - 4, 6, 1); }
  // barra de avance que se regresa
  const av = lerp(.62, .2, eio(P_(u, .5, d * .9))); rr(-230, 190, 460, 54, 27); ctx.strokeStyle = fg(1); ctx.lineWidth = 4; ctx.stroke(); rr(-222, 198, 444 * av, 38, 19); ctx.fillStyle = fg(.92); ctx.fill();
  flecha(-222 + 444 * av + 70, 286, -222 + 444 * av + 6, 286, ap(u, .8), .5 + .5 * Math.sin(u * 7), 5);
};

// 12 · Ley de Betteridge: titular con pregunta → NO.
G.betteridge = (u, d, m) => {
  const a = ap(u, .05), k = rebote(u, .05, .35); ctx.save(); ctx.scale(k, k); rr(-235, -210, 470, 400, 18); ctx.fillStyle = bg(.9); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(-205, -160, 205, -160, a * .5, 2); for (let i = 0; i < 2; i++) { rr(-200, -128 + i * 64, i ? 250 : 320, 40, 8); ctx.fillStyle = fg(a * .92 * ap(u, .2 + i * .15)); ctx.fill(); }
  T('?', 128, -62, { z: 110, w: 800, a: ap(u, .5) * (.8 + .2 * Math.sin(u * 6)) });
  for (let i = 0; i < 4; i++) linea(-200, 30 + i * 40, i === 3 ? 20 : 200, 30 + i * 40, a * .35, 5);
  ctx.restore();
  const s = P_(u, Math.min(d * .34, m - .5), Math.min(d * .34, m - .5) + .18); if (s > 0) { ctx.save(); ctx.translate(40, 40); ctx.rotate(-.2); ctx.scale(lerp(2.4, 1, eo(s)), lerp(2.4, 1, eo(s))); rr(-170, -92, 340, 184, 20); ctx.fillStyle = bg(.94 * s); ctx.fill(); ctx.strokeStyle = fg(s); ctx.lineWidth = 9; ctx.stroke(); T('NO', 0, 6, { z: 150, w: 900, a: s, ls: 6 }); ctx.restore(); }
  // humo que sale del titular en la segunda frase
  for (let i = 0; i < 7; i++) { const q = ((u - m) * .5 + i / 7) % 1, a2 = ap(u, m, .3) * Math.sin(q * Math.PI) * .55; aro(-190 + i * 62 + Math.sin(u * 2 + i) * 14, -230 - q * 120, 20 + q * 34, a2, 3); }
};

// 13 · Ley de Brandolini: una mentira pesa poco al soltarla y hacen falta 10 para tumbarla.
G.brandolini = (u, d, m) => {
  const n = Math.round(10 * eio(P_(u, .7, Math.min(m, d * .6)))), inc = lerp(-.3, 0, n / 10) * ap(u, .35, .3), py = 110;
  trazo([[-40, 230], [0, py], [40, 230]], 1, 1, 5, true);
  ctx.save(); ctx.translate(0, py); ctx.rotate(inc); linea(-260, 0, 260, 0, 1, 6);
  const c = eo(P_(u, .15, .45)); disco(-210, -34 - (1 - c) * 260, 30, c); aro(-210, -34 - (1 - c) * 260, 40 + ((u * 30) % 20), c * .4, 2);
  for (let i = 0; i < n; i++) { const col = i % 2, fil = Math.floor(i / 2), k = rebote(u, .7 + i * (Math.min(m, d * .6) - .7) / 10, .25); rr(150 + col * 58 - 4, -14 - (fil + 1) * 44, 54 * k, 40 * k, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
  T('×10', 130, -250, { z: 96, w: 800, a: ap(u, Math.min(m, d * .6) - .25) });
  // segunda frase: se llena de bolitas que nadie contesta
  for (let i = 0; i < 26; i++) { const a = ap(u, m + i * .05, .25) * .55; disco(-270 + hash(i, 1) * 540, -290 + hash(i, 2) * 250 + Math.sin(u * 1.5 + i) * 6, 6 + hash(i, 3) * 12, a); }
};

// 14 · Ley de Cunningham: di algo mal y todos corren a corregirte.
G.cunningham = (u, d, m) => {
  const mal = ap(u, d * .22, .2), y = 10;
  rr(-150, y - 75, 300, 150, 40); ctx.fillStyle = bg(.9); ctx.fill(); ctx.strokeStyle = fg(ap(u, .05)); ctx.lineWidth = 5; ctx.stroke(); trazo([[-60, y + 73], [-90, y + 124], [-20, y + 73]], 1, ap(u, .05), 5);
  T('?', 0, y + 2, { z: 100, w: 800, a: ap(u, .1) * (1 - mal) }); T('2+2=5', 0, y + 4, { z: 78, w: 800, a: mal });
  // grillos al principio, pirañas después
  for (let i = 0; i < 3; i++) T('·', -40 + i * 40, y - 150 - Math.sin(u * 3 + i) * 6, { z: 70, w: 800, a: entre(u, .3, d * .22, .2) * .6 });
  const t0 = Math.min(m - .1, d * .42); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.2832 + .3, k = eo(P_(u, t0 + i * .05, t0 + i * .05 + .4)); if (k <= 0) continue; const r = lerp(520, 235 + (i % 2) * 34, k) + Math.sin(u * 9 + i) * 5, x = Math.cos(an) * r * .95, yy = y + Math.sin(an) * r * .86;
    rr(x - 40, yy - 30, 80, 60, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4; ctx.stroke(); tache(x, yy, 13, 1, k, 5); linea(x - Math.cos(an) * 46, yy - Math.sin(an) * 40, x - Math.cos(an) * 70, yy - Math.sin(an) * 62, k * .6, 3); }
};

// 15 · Ley de Segal: un reloj, seguro; dos relojes, duda.
G.segal = (u, d, m) => {
  const dos = eio(P_(u, d * .26, d * .26 + .45)), x1 = lerp(0, -140, dos), r = lerp(150, 112, dos);
  reloj(x1, -20, r, 1.1 + u * .5, ap(u, .05), 5); reloj(140, -20, 112, 2.9 + u * .9, dos, 5);
  palomita(x1, 190, 26, P_(u, .35, .6) * (1 - dos), 1 - dos, 8);
  T('?', 0, 196 - Math.sin(u * 4) * 6, { z: 110, w: 800, a: ap(u, d * .26 + .4) }); linea(-22, -20, 22, -20, dos * .5, 3, [6, 8]);
  // segunda frase: llegan más relojes (más opiniones) y todo tiembla
  for (let i = 0; i < 4; i++) { const k = rebote(u, m + .1 + i * .12, .3); if (u < m + .1 + i * .12) continue; const px = [-240, 240, -210, 230][i], py = [-240, -250, 250, 240][i]; reloj(px + Math.sin(u * 14 + i) * 3, py, 48 * k, i * 1.7 + u * (1 + i * .4), .8, 3); }
};

// 16 · Ley de Hutber: la mejora arriba, lo que se pierde abajo.
G.hutber = (u, d, m) => {
  linea(-260, 0, 260, 0, ap(u, .05) * .6, 3); const up = [], dn = []; for (let i = 0; i <= 40; i++) { const x = i / 40, y = Math.pow(x, 1.6) * 230 + Math.sin(x * 14) * 8 * x; up.push([-240 + x * 480, -18 - y]); dn.push([-240 + x * 480, 18 + y]); }
  const p = eio(P_(u, .2, Math.min(m, d * .55) - .1)); trazo(up, p, 1, 7); const e = up[Math.round(p * 40)]; flecha(e[0] - 30, e[1] + 20, e[0] + 8, e[1] - 12, p > .1 ? 1 : 0, 1, 7);
  const t2 = Math.min(m, d * .55) - .35, p2 = eio(P_(u, t2, t2 + .8)); ctx.save(); ctx.setLineDash([14, 12]); trazo(dn, p2, .8, 5); ctx.restore(); const e2 = dn[Math.round(p2 * 40)]; if (p2 > .1) flecha(e2[0] - 30, e2[1] - 20, e2[0] + 8, e2[1] + 12, 1, .8, 5);
  aro(e[0], e[1], 16 + ((u * 44) % 30), .6 * (1 - ((u * 44) % 30) / 30), 3); if (p2 > .1) aro(e2[0], e2[1], 16 + ((u * 44 + 15) % 30), .5 * (1 - ((u * 44 + 15) % 30) / 30), 3); T('+', -190, -150 + Math.sin(u * 3.4) * 7, { z: 110 * (1 + .06 * Math.sin(u * 5)), w: 800, a: ap(u, .3) }); T('−', -190, 150, { z: 110, w: 800, a: ap(u, t2 + .1) * .85 });
};

// 17 · Ley de Illich: pasado cierto punto, más horas dan menos.
G.illich = (u, d, m) => {
  linea(-250, 200, 260, 200, ap(u, 0), 4); linea(-250, 200, -250, -220, ap(u, 0), 4);
  const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 60, y = Math.sin(Math.min(1, x / .46) * 1.5708) * (x < .46 ? 1 : 1) * 360 - (x > .46 ? Math.pow((x - .46) / .54, 1.5) * 330 : 0); pts.push([-250 + x * 500, 200 - y]); }
  const p = eio(P_(u, .3, Math.min(d * .5, m))); trazo(pts, p, 1, 7); const q = pts[Math.round(p * 60)]; disco(q[0], q[1], 13, 1);
  linea(-250 + .46 * 500, 200, -250 + .46 * 500, -200, ap(u, d * .18) * .55, 3, [10, 10]);
  reloj(150, -170, 58, u * 8, ap(u, .2), 4);
  // segunda frase: la pila se vacía y el monito se dobla
  const v = 1 - eio(P_(u, m, m + 1.2)), a2 = ap(u, m - .1, .3); rr(-60, 250, 120, 52, 10); ctx.strokeStyle = fg(a2); ctx.lineWidth = 4; ctx.stroke(); rr(60, 264, 10, 24, 3); ctx.fillStyle = fg(a2); ctx.fill(); rr(-53, 257, 106 * Math.max(.06, v), 38, 6); ctx.fillStyle = fg(a2 * .9); ctx.fill();
};

// 18 · Ley de Carlson: cada interrupción reinicia el foco.
G.carlson = (u, d, m) => {
  // arriba: trabajo de corrido; abajo: trabajo interrumpido
  const a = ap(u, .05), w = 440, y1 = -200, y2 = -90, p1 = eo(P_(u, .3, Math.min(m, d * .5)));
  rr(-w / 2, y1 - 24, w, 48, 24); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-w / 2 + 6, y1 - 18, (w - 12) * p1, 36, 18); ctx.fillStyle = fg(.92); ctx.fill();
  const ciclo = .62, k = Math.max(0, u - .3) / ciclo, f = k % 1, p2 = Math.min(.5, .12 + Math.floor(k) * .035) * eo(f) + 0; rr(-w / 2, y2 - 24, w, 48, 24); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-w / 2 + 6, y2 - 18, Math.max(36, (w - 12) * p2), 36, 18); ctx.fillStyle = fg(.6); ctx.fill();
  palomita(w / 2 + 44, y1, 16, P_(u, Math.min(m, d * .5), Math.min(m, d * .5) + .25), 1, 6);
  // celular que vibra
  const vib = Math.sin(u * 60) * 5 * Math.sin(f * Math.PI) * (f < .5 ? 1 : .2); ctx.save(); ctx.translate(-150 + vib, 150); ctx.rotate(-.08 + vib * .01); rr(-62, -112, 124, 224, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-18, -92, 18, -92, a * .6, 4); rr(-44, -50, 88, 44, 10); ctx.fillStyle = fg(a * (f < .4 ? 1 : .25)); ctx.fill(); ctx.restore();
  for (let j = 0; j < 2; j++) aro(-150, 150, 130 + j * 26 + f * 30, a * .4 * (1 - f), 3, -.6, .6), aro(-150, 150, 130 + j * 26 + f * 30, a * .4 * (1 - f), 3, 2.54, 3.74);
  // 2 minutos → 20
  const c = ap(u, m + .3, .25), n = Math.round(lerp(2, 20, eio(P_(u, m + 1.2, m + 2.3)))); T(String(n), 130, 130, { z: 190, w: 800, a: c }); T('MIN', 130, 240, { f: 'mono', z: 40, w: 600, ls: 6, a: c * .8 });
};

// 19 · Ley de Moore: se duplica, se duplica, se duplica.
G.moore = (u, d, m) => {
  const paso = Math.max(.4, (Math.min(m, d * .5) - .3) / 5), gen = clamp(Math.floor((u - .3) / paso), 0, 6), f = P_((u - .3) / paso - gen, 0, .5), n = Math.pow(2, gen), S = 380;
  rr(-S / 2, -S / 2 - 30, S, S, 26); ctx.strokeStyle = fg(ap(u, .05)); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 8; i++) for (const sx of [-1, 1]) { linea(sx * S / 2, -S / 2 + 12 + i * 44, sx * (S / 2 + 26), -S / 2 + 12 + i * 44, ap(u, .1) * .7, 4); linea(-S / 2 + 36 + i * 44, sx * S / 2 - 30, -S / 2 + 36 + i * 44, sx * (S / 2 + 26) - 30, ap(u, .1) * .7, 4); }
  const cols = Math.ceil(Math.sqrt(n)), fil = Math.ceil(n / cols), cel = (S - 60) / Math.max(cols, fil); for (let i = 0; i < n; i++) { const cx = -S / 2 + 30 + (i % cols + .5) * cel + (S - 60 - cols * cel) / 2, cy = -S / 2 + (Math.floor(i / cols) + .5) * cel + (S - 60 - fil * cel) / 2, nuevo = i >= n / 2 && gen > 0; disco(cx, cy, cel * .3 * (nuevo ? back(f) : 1), 1); }
  T('×2', 0, 246, { z: 86, w: 800, a: ap(u, .4) * (.7 + .3 * Math.sin(P_((u - .3) / paso - gen, 0, 1) * Math.PI)) });
  // segunda frase: escalones chiquitos que suman
  for (let i = 0; i < 12; i++) { const k = ap(u, m + .1 + i * .09, .2); linea(-264 + i * 44, 320 - i * 5 - i * i * .9, -264 + i * 44 + 40, 320 - i * 5 - i * i * .9, k, 5); }
};

// efectos de sonido de cada gráfico
Object.assign(SON, {
  peter: [['pasos', .12, .3]], chesterton: [['golpe', .5, .3]], hanlon: [['tachar', .42, .4]], parkinson: [['tictac', .1, .3]], dunning: [['subida', .1, .3]],
  hick: [['tijeras', 'm', .4]], goodhart: [['error', .68, .3]], hofstadter: [['resorte', .4, .3]], pareto: [['encendido', .45, .35]], ockham: [['tijeras', .47, .4]],
  brooks: [['descenso', .4, .3]], betteridge: [['sello', .34, .5]], brandolini: [['caida', .08, .35]], cunningham: [['multitud', .42, .3]], segal: [['tictac', .26, .35]],
  hutber: [['descenso', .5, .3]], illich: [['apagado', 'm', .35]], carlson: [['notificacion', .15, .35]], moore: [['pop', .15, .3]],
});
