// Gráficos de «Las 5 trampas de los números que NO conoces» (serie filosofía f024, 12 dic 2026).

// 1 · El problema de Linda: dos círculos (cajera, feminista); la gente elige el cruce; remate: la palomita pasa al círculo entero y el cruce queda chico.
G.f024_linda = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = eio(P_(u, m, m + .5)), ax = -70, bx = 85, cy = 10, RA = 150, RB = 125;
  const latA = 1 + .015 * Math.sin(u * 2), latB = 1 + .015 * Math.sin(u * 2 + 1);
  // relleno de la cajera (crece en el remate)
  ctx.beginPath(); ctx.arc(ax, cy, RA * latA, 0, TAU_); ctx.fillStyle = fg((.05 + .2 * rem) * a); ctx.fill();
  // el cruce (lo que la gente elige)
  ctx.save(); ctx.beginPath(); ctx.arc(ax, cy, RA * latA, 0, TAU_); ctx.clip(); ctx.beginPath(); ctx.arc(bx, cy, RB * latB, 0, TAU_);
  ctx.fillStyle = fg((.28 + .12 * Math.sin(u * 4)) * a * ap(u, m * .45, .3) * (1 - rem * .5)); ctx.fill(); ctx.restore();
  aro(ax, cy, RA * latA, a, 5); aro(bx, cy, RB * latB, a * ap(u, .3), 5);
  mono_('CAJERA', ax - 40, cy + RA + 36, a, 26); mono_('FEMINISTA', bx + 40, cy + RB + 36 + 25, a * ap(u, .3), 26);
  // la elección: palomita en el cruce → tache y la palomita pasa a todo el círculo
  const cx0 = 25, ox = lerp(cx0, ax - 75, rem);
  palomita(ox, cy - 10, 30, P_(u, m * .5, m * .7), a, 8);
  if (rem > 0) tache(cx0, cy, 34, P_(u, m, m + .3), a * .9, 7);
  // remate: el círculo entero late
  aro(ax, cy, RA * latA + 10 + 6 * Math.sin(u * 5), a * ap(u, m + .3) * .5, 3, 0, TAU_, [6, 10]);
  } finally { ctx.restore(); }
};

// 2 · La ley de los grandes números: una moneda gira; la línea de «águilas» brinca al principio y se aplana en la mitad; remate: 50 % fijo.
G.f024_grandes = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), x0 = -230, x1 = 240, y50 = 60, H = 150, rem = ap(u, m, .4);
  // la moneda
  const sx = Math.cos(u * 9), cxm = -150, cym = -185; ctx.beginPath(); ctx.ellipse(cxm, cym, 52 * Math.max(.08, Math.abs(sx)), 52, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  if (Math.abs(sx) > .4) T(sx > 0 ? 'A' : 'S', cxm, cym + 2, { z: 44 * Math.abs(sx), w: 800, a: a * Math.abs(sx) });
  // contador de volados
  const N = Math.round(lerp(10, 10000, ei(P_(u, .3, m))));
  T(miles(N), 110, -195, { z: 64, w: 800, a }); mono_('VOLADOS', 110, -145, a * .8, 24);
  // ejes y la mitad
  linea(x0, y50 - H, x0, y50 + H, a * .6, 3); linea(x0, y50 + H, x1, y50 + H, a * .6, 3);
  linea(x0, y50, x1, y50, a * (.45 + .5 * rem), 3, [10, 10]);
  mono_('50%', x1 - 30, y50 - 26, a * (.5 + .5 * rem), 26);
  // la línea: oscila fuerte al principio, se calma
  const av = eio(P_(u, .2, m + .3)); ctx.beginPath(); const P = 120;
  for (let k = 0; k <= P * av; k++) { const t = k / P, amp = H * .85 * Math.exp(-t * 4.5), y = y50 - amp * Math.sin(t * 38 + 1) * (.6 + .4 * Math.sin(t * 13)) + Math.sin(u * 3 + k) * 1.2; const x = lerp(x0, x1, t); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  // el 7 de 10 al principio
  mono_('7 DE 10', x0 + 70, y50 - H - 10, a * entre(u, .5, m * .6), 24);
  disco(lerp(x0, x1, av), y50 - H * .85 * Math.exp(-av * 4.5) * Math.sin(av * 38 + 1) * (.6 + .4 * Math.sin(av * 13)), 8, a);
  // remate: la ficha del casino
  const fx = 175, fy = 175, fa = ap(u, m + .3);
  if (fa > 0) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(u * 1.5); ctx.scale(rebote(u, m + .3, .35), rebote(u, m + .3, .35)); aro(0, 0, 44, a * fa, 5); aro(0, 0, 28, a * fa, 3);
    for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_; linea(Math.cos(an) * 34, Math.sin(an) * 34, Math.cos(an) * 44, Math.sin(an) * 44, a * fa, 6); } ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · La tasa base: mil personas (puntos), una enferma; la prueba marca once; remate: de los once, solo uno está enfermo.
G.f024_tasabase = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), C = 40, R = 25, sp = 13.5, x0 = -(C - 1) * sp / 2, y0 = -185, rem = ap(u, m, .35);
  const pos = [[7, 3], [31, 5], [14, 9], [24, 12], [3, 15], [36, 17], [18, 20], [9, 22], [28, 1], [33, 23]], enf = [21, 13];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const al = a * ap(u, .05 + (r * C + c) / 1000 * .5, .2) * (.45 + .1 * Math.sin(u * 2 + c * .3 + r));
    disco(x0 + c * sp, y0 + r * sp, 3.4, al * 1.3 * (1 - rem * .5)); }
  // la enferma
  const ex = x0 + enf[0] * sp, ey = y0 + enf[1] * sp; disco(ex, ey, 10 + Math.sin(u * 5), a * ap(u, .6)); aro(ex, ey, 26 + 6 * Math.sin(u * 4), a * ap(u, .6) * .5, 3);
  // la prueba marca positivos (aros)
  const marca = P_(u, m * .4, m * .85);
  [...pos, enf].forEach(([c, r], i) => { const t = ap(u, m * .4 + i * (m * .045), .2); const x = x0 + c * sp, y = y0 + r * sp, esE = i === pos.length;
    disco(x, y, 15, 1, bg(.85)); disco(x, y, 4, a * t); aro(x, y, 15 * rebote(u, m * .4 + i * (m * .045), .3), a * t * (esE ? 1 : 1 - rem * .4), 4);
    if (rem > 0 && !esE) palomita(x, y - 1, 9, P_(u, m + .1 + i * .04, m + .3 + i * .04), a * .8, 3); });
  mono_('1 EN MIL', -150, 160, a * ap(u, .6), 24);
  mono_('99 %', 150, 160, a * ap(u, m * .4), 24);
  // remate: 1 de 11
  T('1 de 11', 0, 225, { z: 64 * rebote(u, m + .2, .35), w: 800, a: ap(u, m + .2) });
  } finally { ctx.restore(); }
};

// 4 · La regresión a la media: una pelota sobre la línea del promedio salta muy alto (estrella) y vuelve sola; luego cae muy bajo, el monito regaña y vuelve: parece que el regaño sirvió.
G.f024_regresion = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), ym = 20, x0 = -230, x1 = 230;
  linea(x0, ym, x1, ym, a * .6, 3, [10, 10]); mono_('NORMAL', x1 - 60, ym + 30, a * .7, 22);
  // trayectoria: dias 0..7 → y respecto al promedio
  const dias = [0, .15, -1.9, -.2, .1, 1.7, .15, -.1], av = clamp(u / d) * 7.2, px = k => lerp(x0 + 30, x1 - 30, k / 7);
  const yv = k => { const i = Math.floor(k), f = k - i, y0 = dias[Math.min(7, i)], y1 = dias[Math.min(7, i + 1)]; return ym + lerp(y0, y1, eio(f)) * 110; };
  // la estela
  ctx.beginPath(); for (let k = 0; k <= av * 20; k++) { const q = k / 20; const x = px(q), y = yv(q) - Math.abs(Math.sin(q * Math.PI)) * 18; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.setLineDash([4, 8]); ctx.stroke(); ctx.setLineDash([]);
  // marcas de los días ya pasados
  for (let k = 0; k <= Math.min(7, Math.floor(av)); k++) disco(px(k), yv(k), 5, a * .6);
  // estrella en el día excepcional
  const sxp = px(2), syp = yv(2) - 50, sa = ap(u, 2 / 7.2 * d);
  ctx.save(); ctx.translate(sxp, syp); ctx.rotate(u); ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 12 : 28, an = k / 10 * TAU_ - Math.PI / 2; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.strokeStyle = fg(a * sa); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // la pelota
  const bx = px(av), by = yv(av) - Math.abs(Math.sin(av * Math.PI)) * 18; disco(bx, by, 26, 1, bg(1)); aro(bx, by, 26, a, 5); disco(bx, by, 10, a * .6);
  // el monito que regaña cuando cae (remate en m)
  const ra = ap(u, m * .95, .25); { const ma = a * ap(u, m * .7), br = ra * (.6 + .3 * Math.sin(u * 14)); ctx.save(); ctx.translate(-160, 235); ctx.rotate(.08); ctx.scale(1.9, 1.9); aro(0, -76, 14, ma, 2.6); const lw = 2.6; linea(0, -61, 0, -24, ma, lw); linea(0, -24, -13, 0, ma, lw); linea(0, -24, 13, 0, ma, lw); linea(0, -48, -18, -32, ma, lw); linea(0, -48, 18, -32 - br * 30, ma, lw); ctx.restore(); }
  if (ra > 0) { rr(-120, 60, 90, 64, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ra); ctx.lineWidth = 4; ctx.stroke(); T('!', -75, 93, { z: 44, w: 800, a: a * ra }); }
  // remate: palomita falsa
  palomita(px(6) + 40, ym - 80, 22, P_(u, m + .6, m + .9), a, 6); T('?', px(6) + 80, ym - 100, { z: 50, w: 800, a: ap(u, m + .9) * (.7 + .3 * Math.sin(u * 4)) });
  } finally { ctx.restore(); }
};

// 5 · La ley de Benford: barras del primer dígito, del 1 al 9; el 1 se lleva casi un tercio; remate: las barras parejas de unas cuentas inventadas, y la lupa las tacha.
G.f024_benford = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), B = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6], x0 = -225, bw = 40, gp = 52, yb = 170, k = 11.5, rem = ap(u, m, .35);
  linea(x0 - 20, yb, x0 + 8 * gp + bw + 20, yb, a * .7, 3);
  B.forEach((v, i) => { const h = v * k * eo(P_(u, .2 + i * .08, .7 + i * .08)) * (1 + .02 * Math.sin(u * 3 + i)), x = x0 + i * gp;
    rr(x, yb - h, bw, h, 5); ctx.fillStyle = fg((i === 0 ? .55 : .2) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
    T(String(i + 1), x + bw / 2, yb + 32, { z: 30, w: 700, a: a * .9 });
    // las inventadas: parejas, punteadas
    if (rem > 0) { const hi = 11.1 * k * eo(P_(u, m + i * .04, m + .3 + i * .04)); ctx.save(); ctx.setLineDash([7, 7]); rr(x - 4, yb - hi, bw + 8, hi, 5); ctx.strokeStyle = fg(a * rem * .9); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } });
  T('30%', x0 + bw / 2, yb - 30.1 * k - 40, { z: 44 * rebote(u, m * .6, .35), w: 800, a: ap(u, m * .6) });
  // la lupa revisa
  const la = ap(u, m + .3), lx = lerp(-40, 150, eio(P_(u, m + .3, d - .2))), ly = 85 + Math.sin(u * 3) * 10;
  if (la > 0) { aro(lx, ly, 44, a * la, 6); linea(lx + 32, ly + 32, lx + 75, ly + 75, a * la, 10); disco(lx, ly, 42, .08 * a * la); }
  mono_('INVENTADO', 120, -40, a * ap(u, m + .4), 28);
  linea(30, -40, lerp(30, 210, eio(P_(u, m + .6, m + .9))), -40, a * (P_(u, m + .6, m + .62)), 6);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f024_linda: [['pop', .2, .3], ['clic', .45, .25], ['tachar', 'm', .35]],
  f024_grandes: [['vuelta', .05, .3], ['contador', .3, .3], ['acierto', 'm', .35]],
  f024_tasabase: [['radar', .3, .3], ['escaner', .45, .25], ['golpe', 'm', .35]],
  f024_regresion: [['resorte', .25, .3], ['error', 'm', .3], ['acierto', .9, .25]],
  f024_benford: [['ascenso', .1, .3], ['escaner', 'm', .3], ['tachar', .85, .3]],
});
