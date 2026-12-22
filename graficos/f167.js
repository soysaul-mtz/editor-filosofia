// Gráficos de «Las 6 leyes de la felicidad que NO conoces» (serie filosofía, bloque C, f167).

// regalo de línea, centrado en (x, y), lado l
const f167_regalo = (x, y, l, al, relleno = 0) => { if (al <= .003 || l <= 1) return; ctx.save(); ctx.translate(x, y);
  rr(-l / 2, -l / 2 + l * .2, l, l * .8, 6); ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
  rr(-l * .58, -l / 2, l * 1.16, l * .24, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); linea(0, -l / 2, 0, l / 2, al, 4);
  ctx.beginPath(); ctx.ellipse(-l * .17, -l / 2 - 8, l * .17, 9, -.4, 0, TAU_); ctx.ellipse(l * .17, -l / 2 - 8, l * .17, 9, .4, 0, TAU_); ctx.stroke(); ctx.restore(); };
// carita: boca de -1 (triste) a 1 (feliz)
const f167_cara = (x, y, r, al, boca, relleno = 0) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); if (relleno) disco(x, y, r, relleno * al); aro(x, y, r, al, 4);
  disco(x - r * .33, y - r * .2, r * .1, al); disco(x + r * .33, y - r * .2, r * .1, al);
  ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .4, y + r * .32); ctx.quadraticCurveTo(x, y + r * .32 + boca * r * .4, x + r * .4, y + r * .32); ctx.stroke(); ctx.restore(); };

// 1 · Adaptación hedónica: la línea del ánimo; llega el regalo, se dispara… y en unos meses regresa a la misma altura de antes.
G.f167_adaptacion = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), base = 100, x0 = -120, Hh = 190, f = x => x < x0 - 20 ? 0 : x < x0 ? (x - x0 + 20) / 20 : Math.exp(-(x - x0) / 75);
  // ejes
  linea(-230, 175, 230, 175, a * .7, 3); flecha(-230, 175, 235, 175, 1, a * .7, 3); mono_('MESES', 175, 205, a * ap(u, .4), 24);
  linea(-230, base, 230, base, a * .3, 2, [8, 10]);
  // la línea que se va dibujando
  const rev = lerp(-225, 225, eio(P_(u, .1, d * .88))), pts = [];
  for (let x = -225; x <= rev; x += 6) pts.push([x, base - Hh * f(x) + Math.sin(x * .08 + u * 3) * 1.5]);
  if (pts.length > 1) trazo(pts, 1, a, 5);
  const py = base - Hh * f(rev); disco(rev, py, 10, a); aro(rev, py, 18 + 4 * Math.sin(u * 6), a * .4, 2);
  // el regalo al llegar
  const t0 = .1 + (x0 - 20 + 225) / 450 * (d * .88 - .1), rg = rebote(u, t0, .35), viejo = lerp(1, .45, eio(P_(u, t0 + .6, d * .85)));
  f167_regalo(x0, base - Hh - 60, 64 * rg, a * viejo, .1 * viejo);
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_, q = eo(P_(u, t0, t0 + .7)); disco(x0 + Math.cos(an) * (40 + q * 60), base - Hh - 60 + Math.sin(an) * (40 + q * 60), 4, a * entre(u, t0, t0 + .6, .1)); }
  // al final: igual que antes
  mono_('IGUAL', 175, base - 35, a * ap(u, d * .82), 24);
  } finally { ctx.restore(); }
};

// 2 · Efecto de la gratitud: una libreta donde cada semana se anota una cosa; la carita de al lado se va contentando.
G.f167_gratitud = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), lx = -230, ly = -170, lw = 240, lh = 360, N = 5;
  // la libreta con su espiral
  rr(lx, ly, lw, lh, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 7; i++) aro(lx, ly + 30 + i * 50, 10, a * .8, 3, -1.57, 1.57);
  const paso = (d * .82 - .3) / N, k = clamp((u - .3) / paso, 0, N);
  for (let i = 0; i < N; i++) { const y = ly + 55 + i * 65, p = clamp(k - i); if (p <= 0) continue;
    mono_('SEM ' + (i + 1), lx + 58, y, a * .7, 22);
    const largo = lerp(0, 105, eo(p)); linea(lx + 110, y, lx + 110 + largo, y + Math.sin(i) * 2, a, 4);
    if (p >= 1) { ctx.save(); ctx.translate(lx + 222, y); f167_c(0, 0, a); ctx.restore(); } }
  // el lápiz que escribe
  const li = Math.min(N - 1, Math.floor(k)), lp = eo(clamp(k - li)), px = lx + 110 + lerp(0, 105, lp), py = ly + 55 + li * 65;
  if (k < N) { ctx.save(); ctx.translate(px, py - 4); ctx.rotate(-.7 + Math.sin(u * 20) * .05); rr(-8, -80, 16, 70, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); trazo([[-8, -10], [0, 4], [8, -10]], 1, a, 4); ctx.restore(); }
  // la carita que se contenta
  const feliz = k / N, s = 1 + .04 * Math.sin(u * 4);
  f167_cara(150, -10, 78 * s, a, lerp(-.6, 1, eio(feliz)), .1 * feliz);
  for (let j = 0; j < 8; j++) { const an = j / 8 * TAU_ + u * .5, q = cic_(u, 1, j / 8); linea(150 + Math.cos(an) * (100 + q * 20), -10 + Math.sin(an) * (100 + q * 20), 150 + Math.cos(an) * (112 + q * 20), -10 + Math.sin(an) * (112 + q * 20), a * clamp(feliz * 1.6 - .6) * (1 - q), 3); }
  } finally { ctx.restore(); }
};
// corazoncito chico (para la libreta)
const f167_c = (x, y, al) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, 9); ctx.bezierCurveTo(-14, 0, -11, -12, 0, -6); ctx.bezierCurveTo(11, -12, 14, 0, 0, 9); ctx.fillStyle = fg(al * .9); ctx.fill(); ctx.restore(); };

// 3 · Bronce contra plata: el podio; la cara de plata se entristece y la de bronce sonríe. En el remate cada uno piensa: el de plata en el oro, el de bronce en el cuarto lugar sin nada.
G.f167_bronce = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .08), piso = 180, emo = eio(P_(u, .8, m - .3)), pien = ap(u, m, .35);
  const bloques = [[0, 150, '1', .45], [-165, 100, '2', 1], [165, 65, '3', 1]];
  bloques.forEach(([x, h, n, k], i) => { const s = eo(P_(u, .05 + i * .1, .45 + i * .1)), hh = h * s; rr(x - 72, piso - hh, 144, hh, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 5; ctx.stroke(); T(n, x, piso - hh / 2 + 4, { z: 48, w: 800, a: a * k * s }); });
  // caras
  const cabeza = (x, h, boca, al, sal_) => { const y = piso - h - 52 - sal_; f167_cara(x, y, 40, al, boca); aro(x, y + 64, 15, al * .8, 4); linea(x - 12, y + 38, x, y + 50, al * .6, 3); linea(x + 12, y + 38, x, y + 50, al * .6, 3); return y; };
  cabeza(0, 150, .4, a * .45 * ap(u, .5), 0);
  const yp = cabeza(-165, 100, lerp(0, -1, emo), a * ap(u, .6), 0);
  const brinco = Math.abs(Math.sin(u * 5)) * 12 * emo, yb = cabeza(165, 65, lerp(0, 1, emo), a * ap(u, .7), brinco);
  // la plata: un nubarrón chiquito
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); linea(-195 + k * 30, yp - 60 + q * 30, -199 + k * 30, yp - 48 + q * 30, a * emo * (1 - q) * .6, 3); }
  // el bronce: brazos arriba (rayitas de gusto)
  for (let k = 0; k < 5; k++) { const an = -Math.PI / 2 + (k - 2) * .4, q = cic_(u, 1.2, k / 5); linea(165 + Math.cos(an) * (52 + q * 14), yb + Math.sin(an) * (52 + q * 14), 165 + Math.cos(an) * (62 + q * 14), yb + Math.sin(an) * (62 + q * 14), a * emo * (1 - q) * .8, 3); }
  // los pensamientos
  const globo = (x, y, gx, gy, al) => { if (al <= .003) return; disco(lerp(x, gx, .35), lerp(y, gy, .35) + 10, 6, al * .8); disco(lerp(x, gx, .62), lerp(y, gy, .62) + 10, 9, al * .8); disco(gx, gy, 52, 1, bg(1)); aro(gx, gy, 52, al, 4); };
  const gp = [-110, -150], gb = [190, -150];
  globo(-165, yp - 45, gp[0], gp[1], a * pien); globo(165, yb - 45, gb[0], gb[1], a * pien);
  if (pien > 0) { const s = rebote(u, m + .1, .35); ctx.save(); ctx.translate(gp[0], gp[1]); ctx.scale(s, s); aro(0, 0, 28, a, 4); T('1', 0, 2, { z: 34, w: 800, a }); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u; linea(Math.cos(an) * 34, Math.sin(an) * 34, Math.cos(an) * 42, Math.sin(an) * 42, a * .7, 3); } ctx.restore();
    const s2 = rebote(u, m + .5, .35); ctx.save(); ctx.translate(gb[0], gb[1]); ctx.scale(s2, s2); T('4°', 0, -6, { z: 34, w: 800, a: a * .8 }); tache(0, -4, 26, P_(u, m + .7, m + 1), a, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Estado de flujo: el carril entre «ansiedad» y «aburrimiento»; la bolita sube justo por en medio y el reloj se desvanece.
G.f167_flujo = (u, d) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), x0 = -200, y0 = 200, L = 400;
  linea(x0, y0, x0 + L + 20, y0, a, 4); flecha(x0, y0, x0, y0 - L - 20, 1, a, 4); flecha(x0, y0, x0 + L + 25, y0, 1, a, 4);
  mono_('HABILIDAD', x0 + L - 80, y0 + 32, a * ap(u, .2), 22); mono_('RETO', x0 - 2, y0 - L - 40, a * ap(u, .2), 22);
  // el carril
  const cp = eo(P_(u, .1, .7)); linea(x0 + 20, y0 - 80, lerp(x0 + 20, x0 + L - 70, cp), lerp(y0 - 80, y0 - L, cp), a * .8, 3); linea(x0 + 80, y0 - 20, lerp(x0 + 80, x0 + L, cp), lerp(y0 - 20, y0 - L + 70, cp), a * .8, 3);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0 + 20, y0 - 80); ctx.lineTo(x0 + L - 70, y0 - L); ctx.lineTo(x0 + L, y0 - L + 70); ctx.lineTo(x0 + 80, y0 - 20); ctx.closePath(); ctx.fillStyle = fg(.07 * a * cp); ctx.fill(); ctx.restore();
  mono_('ANSIEDAD', x0 + 95, y0 - 290, a * ap(u, .5) * .75, 22); mono_('ABURRIMIENTO', x0 + 290, y0 - 60, a * ap(u, .6) * .75, 22);
  ctx.save(); ctx.translate(x0 + 200, y0 - 200); ctx.rotate(-Math.PI / 4); mono_('FLUJO', 0, -4, a * ap(u, .8), 26); ctx.restore();
  // la bolita sube por el carril (con estela)
  const q = eio(P_(u, .5, d * .92)); for (let k = 6; k >= 0; k--) { const qq = Math.max(0, q - k * .025), x = x0 + 50 + qq * (L - 85), y = y0 - 50 - qq * (L - 85) + Math.sin(qq * 30 + u * 4) * 6; disco(x, y, k ? 8 - k : 13, a * (k ? .35 : 1)); }
  // el reloj: gira rápido y se borra
  const se = eio(P_(u, d * .45, d * .85)), rx = 150, ry = 60;
  reloj(rx, ry, 52, u * lerp(3, 25, se), a * lerp(1, .12, se));
  for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_, r = 60 + se * 50; disco(rx + Math.cos(an + u) * r, ry + Math.sin(an + u) * r, 3, a * se * (1 - se) * 2); }
  } finally { ctx.restore(); }
};

// 5 · Gastar en otros: uno se compra un regalo a sí mismo, otro se lo da a alguien. Pasa el día (el sol cruza) y la barrita de felicidad del que dio queda más alta.
G.f167_dar = (u, d) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .08), piso = 165, dia = eio(P_(u, .2, d * .9)), da = eio(P_(u, .6, d * .4));
  linea(-250, piso, 250, piso, a * .4, 3);
  // el sol cruza: termina el día
  const an = Math.PI + dia * Math.PI, sx = Math.cos(an) * 190, sy = -40 + Math.sin(an) * 130; ctx.save(); ctx.strokeStyle = fg(a * .2); ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.beginPath(); ctx.ellipse(0, -40, 190, 130, 0, Math.PI, TAU_); ctx.stroke(); ctx.restore();
  aro(sx, sy, 20, a, 4); for (let k = 0; k < 8; k++) { const b = k / 8 * TAU_ + u; linea(sx + Math.cos(b) * 28, sy + Math.sin(b) * 28, sx + Math.cos(b) * 36, sy + Math.sin(b) * 36, a * .7, 3); }
  // izquierda: para sí mismo
  monito(-170, piso, { s: 1, a, brazos: .2 }); f167_regalo(-110, piso - 28, 44, a * ap(u, .3));
  trazo([[-110, piso - 70], [-120, piso - 110], [-150, piso - 120], [-168, piso - 100]], ap(u, .5), a * .6, 3);
  // derecha: le da el regalo a otro
  monito(50, piso, { s: 1, a, brazos: .4 }); monito(200, piso, { s: 1, a, brazos: da > .9 ? .8 : .2 });
  f167_regalo(lerp(85, 165, da), piso - 70 - Math.sin(da * Math.PI) * 40, 44, a * ap(u, .3));
  // barritas de felicidad al final del día
  const barra = (x, v, al) => { rr(x - 16, -80, 32, 110, 8); ctx.strokeStyle = fg(al * .8); ctx.lineWidth = 3; ctx.stroke(); const h = 102 * v; rr(x - 12, 26 - h, 24, Math.max(2, h), 6); ctx.fillStyle = fg(.75 * al); ctx.fill(); };
  const sube = eio(P_(u, d * .5, d * .92)), ab = a * ap(u, d * .45);
  barra(-170, lerp(.25, .42, sube) + .02 * Math.sin(u * 4), ab); barra(50, lerp(.25, .88, sube) + .02 * Math.sin(u * 4 + 1), ab);
  if (sube > .9) for (let k = 0; k < 5; k++) { const b = -Math.PI / 2 + (k - 2) * .45, q = cic_(u, 1.3, k / 5); linea(50 + Math.cos(b) * (70 + q * 15), -20 + Math.sin(b) * (70 + q * 15), 50 + Math.cos(b) * (80 + q * 15), -20 + Math.sin(b) * (80 + q * 15), a * (1 - q) * .8, 3); }
  } finally { ctx.restore(); }
};

// 6 · El estudio de Harvard: vidas que corren desde 1938; en el remate brillan y siguen las que van unidas a otras, y se apagan las que van solas.
G.f167_harvard = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), x0 = -220, x1 = 220, ys = [-118, -64, -10, 44, 98, 152], unida = [1, 1, 0, 1, 1, 0], rem = eio(P_(u, m, m + .8));
  linea(x0, 195, x1, 195, a * .6, 3); mono_('1938', x0 + 10, 225, a * ap(u, .2), 26); mono_('HOY', x1 - 20, 225, a * ap(u, .4), 26);
  const avance = eio(P_(u, .2, m)), xf = lerp(x0, x1 - 60, avance);
  ys.forEach((y, i) => { const solo = !unida[i], fin = solo ? lerp(xf, xf - 80, rem) : lerp(xf, x1, rem), al = a * (solo ? lerp(.8, .25, rem) : lerp(.8, 1, rem)), gr = solo ? 4 : lerp(4, 7, rem);
    const pts = []; for (let x = x0; x <= fin; x += 8) pts.push([x, y + Math.sin(x * .03 + i * 2 + u * 2) * 4]); if (pts.length > 1) trazo(pts, 1, al, gr);
    disco(x0, y, 7, al); if (fin > x0 + 10) { disco(fin, y + Math.sin(fin * .03 + i * 2 + u * 2) * 4, solo ? 6 : 9, al); } });
  // los lazos entre vidas
  const lazos = [[0, 1], [3, 4], [1, 3]];
  lazos.forEach(([i, j], k) => { const n = 4; for (let q = 0; q < n; q++) { const x = lerp(x0 + 60, xf, (q + .5) / n) + k * 18, al = a * ap(u, .5 + q * .3) * lerp(.4, 1, rem); if (x > xf) continue; linea(x, ys[i] + 6, x, ys[j] - 6, al, 2.5); } });
  // brillo en las unidas
  if (rem > 0) [0, 1, 3, 4].forEach((i, k) => { const q = cic_(u, 1, k / 4); aro(x1, ys[i], 10 + q * 18, a * rem * (1 - q) * .6, 3); });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f167_adaptacion: [['campanilla', .28, .3], ['descenso', .55, .3]],
  f167_gratitud: [['teclear', .1, .25], ['ascenso', .8, .3]],
  f167_bronce: [['pop', .08, .3], ['aplausos', .25, .25], ['ojo', 'm', .3]],
  f167_flujo: [['subida', .1, .3], ['tictac', .45, .25], ['campanilla', .85, .3]],
  f167_dar: [['pop', .05, .3], ['whoosh', .15, .25], ['ascenso', .6, .3]],
  f167_harvard: [['papel', .05, .25], ['latido', 'm', .3], ['acierto', .75, .3]],
});
