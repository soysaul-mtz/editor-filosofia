// Gráficos de «5 filosofías según lo que te falta» (ref. @zeidarellano, 4 dic 2026). La primera frase («Si te falta X, estudia Y») va de 0 a m; la segunda (la idea) de m a d.

// 1 · Estoicismo: lo que te pasa sigue llegando; tú pones la raya y eliges cómo respondes.
G.fi_estoicismo = (u, d, m) => {
  const calma = ap(u, m + .15, .45), mx = 150, base = 238, tiembla = (1 - calma) * Math.sin(u * 31) * 6 * ap(u, .3);
  for (let i = 0; i < 10; i++) {
    const y = -195 + hash(i, 1) * 380, q = (u * (.8 + hash(i, 2) * .6) + hash(i, 3)) % 1, fin = lerp(mx - 34, -52, calma), x = lerp(-292, fin, eo(q) * .98 + .02), a = Math.min(1, q * 5) * (1 - pr(q, .82, 1));
    flecha(x - 58, y, x, y, 1, a * .85, 4); if (q > .8) aro(fin, y, 8 + (q - .8) * 90, calma * (1 - pr(q, .8, 1)) * .7, 2.5);
  }
  linea(-34, -226, -34, 250, calma, 5, [16, 13]);
  for (let i = 0; i < 3; i++) aro(mx + tiembla, base - 150, 24 + i * 13 + Math.sin(u * 13 + i) * 4, (1 - calma) * ap(u, .2) * .6, 3, u * 6 + i * 2, u * 6 + i * 2 + 3.6);
  monito(mx + tiembla, base, { s: 1.7, a: ap(u, .1), inc: tiembla * .012 });
  aro(mx, base - 96, 118 + 7 * Math.sin(u * 2.4), calma * .5, 3); aro(mx, base - 96, 140 + ((u * 26) % 34), calma * .35 * (1 - ((u * 26) % 34) / 34), 2);
  mono_('LO QUE PASA', -165, -252, calma * .8); mono_('CÓMO RESPONDES', 137, -252, calma * .8);
};

// 2 · Existencialismo: no te encuentras hecho; cada decisión te va dibujando.
G.fi_existencialismo = (u, d, m) => {
  const mx = 155, base = 238, s = 1.75, N = 3, t0 = m + .1, paso = Math.max(.3, (d - t0 - .25) / N), hecho = clamp((u - t0) / paso, 0, N), D = [5, 6];
  const k1 = eo(clamp(hecho)), k2 = eo(clamp(hecho - 1)), k3 = eo(clamp(hecho - 2)), ad = ap(u, .1) * .75;
  ctx.save(); ctx.translate(mx, base + Math.sin(u * 3) * 3); ctx.scale(s, s);
  aro(0, -74, 15, ad * (1 - k3), 3, u, u + 6.2832, D); linea(0, -58, 0, -24, ad * (1 - k2), 3, D); linea(0, -48, -18, -32, ad * (1 - k2), 3, D); linea(0, -48, 18, -32, ad * (1 - k2), 3, D); linea(0, -24, -13, 0, ad * (1 - k1), 3, D); linea(0, -24, 13, 0, ad * (1 - k1), 3, D);
  linea(0, -24, -13 * k1, -24 + 24 * k1, k1, 5); linea(0, -24, 13 * k1, -24 + 24 * k1, k1, 5);
  linea(0, -24, 0, -24 - 34 * k2, k2, 5); linea(0, -48, -18 * k2, -48 + 16 * k2, k2, 5); linea(0, -48, 18 * k2, -48 + 16 * k2, k2, 5);
  disco(0, -74, 15 * k3 * (1 + .15 * Math.sin(pr(hecho, 2, 3) * Math.PI)), k3); ctx.restore();
  T('?', mx, base - 222 - Math.sin(u * 4) * 6, { z: 86, w: 800, a: ap(u, .25) * (1 - k3) });
  // el camino: en cada bifurcación se elige un lado
  let cx = -190; const dir = [1, -1, 1];
  for (let i = 0; i < N; i++) {
    const y = 238 - i * 104, ab = ap(u, .15 + i * .18, .25), e = eio(clamp(hecho - i));
    for (const sd of [-1, 1]) linea(cx, y, cx + sd * 72, y - 104, ab * .35, 3, [7, 8]);
    trazo([[cx, y], [cx + dir[i] * 72, y - 104]], e, 1, 7); disco(cx, y, 11, ab);
    if (e > 0) { const nx = cx + dir[i] * 72 * e, ny = y - 104 * e; disco(nx, ny, 13 * (e < 1 ? 1 : rebote(u, t0 + (i + 1) * paso, .25) || 1), 1); aro(nx, ny, 20 + ((u * 34) % 22), .5 * (1 - ((u * 34) % 22) / 22) * (i === Math.min(N - 1, Math.floor(hecho)) ? 1 : 0), 2.5); }
    cx += dir[i] * 72;
  }
  if (hecho <= 0) disco(-190 + Math.sin(u * 5) * 26, 238 - 26 * Math.abs(Math.sin(u * 5)), 9, ap(u, .3));   // todavía no decide: va de un lado a otro
};

// 3 · Nietzsche: ¿la meta es tuya o te la colgaron?
G.fi_nietzsche = (u, d, m) => {
  const base = 240, a = ap(u, .1), dec = ap(u, m, .3), gy = 20, giro = u * 7 + Math.sin(u * 3.3) * 2.2, ab = a * (1 - dec * .8), t1 = m + (d - m) * .3, t2 = m + (d - m) * .66;
  aro(0, gy, 50, ab, 4); for (let i = 0; i < 4; i++) linea(Math.cos(i * 1.5708) * 40, gy + Math.sin(i * 1.5708) * 40, Math.cos(i * 1.5708) * 50, gy + Math.sin(i * 1.5708) * 50, ab * .7, 3);
  linea(-Math.sin(giro) * 30, gy + Math.cos(giro) * 30, Math.sin(giro) * 36, gy - Math.cos(giro) * 36, ab, 5); disco(Math.sin(giro) * 36, gy - Math.cos(giro) * 36, 7, ab);
  monito(Math.sin(u * 2.2) * 5, base, { s: 1.55, a, inc: Math.sin(u * 2.2) * .04 });
  // la tuya: se dibuja desde ti
  const p1 = eo(P_(u, t1, t1 + .5)), x1 = 180, y1 = -150; linea(26, base - 120, lerp(26, x1 - 40, p1), lerp(base - 120, y1 + 60, p1), p1 * .55, 3, [7, 8]);
  for (let k = 0; k < 3; k++) aro(x1, y1, 22 + k * 24, p1 > 0 ? 1 : 0, 5, -1.57, -1.57 + 6.2832 * clamp(p1 * 1.5 - k * .22)); disco(x1, y1, 8, p1); mono_('TUYA', x1, y1 + 104, ap(u, t1 + .3, .2));
  // la heredada: baja colgada de arriba
  const p2 = eo(P_(u, t2, t2 + .45)), x2 = -180, y2 = lerp(-420, -150, p2) + Math.sin(u * 3) * 5 * p2; if (p2 > 0) { linea(x2 - 30, -330, x2 - 20, y2 - 62, .6, 2.5); linea(x2 + 30, -330, x2 + 20, y2 - 62, .6, 2.5); for (let k = 0; k < 3; k++) aro(x2, y2, 22 + k * 24, 1, 5); disco(x2, y2, 8, 1); }
  mono_('HEREDADA', x2, -46, ap(u, t2 + .3, .2));
  T('?', 0, -215 - Math.sin(u * 4) * 6, { z: 96, w: 800, a: ap(u, m + .1, .25) * (.8 + .2 * Math.sin(u * 6)) });
};

// 4 · Budismo: mientras te aferras, duele; al soltar, llega la calma.
G.fi_budismo = (u, d, m) => {
  const base = 240, ts = m + (d - m) * .45, s = eio(P_(u, ts, ts + .9)), mx = -140, tens = (1 - s) * ap(u, .3), jal = Math.sin(u * 11) * 5 * tens;
  const ox = 150 + jal + s * 70, oy = -130 - Math.abs(Math.sin(u * 5.5)) * 14 * tens - s * 250, hx = mx + 34 + jal * .6, hy = base - 150;
  linea(-285, base, 285, base, ap(u, .05) * .45, 3);
  linea(hx, hy, ox - 44, oy + 40, ap(u, .2) * (1 - s), 4);
  if (s > 0 && s < 1) trazo([[hx, hy], [hx + 40, hy + 60 * s], [hx + 20, lerp(hy, base, s)]], 1, 1 - s, 3);
  disco(ox, oy, 60, 1, bg(1)); aro(ox, oy, 60, ap(u, .15) * (1 - s * .6), 5); mono_('DESEO', ox, oy + 2, ap(u, .3) * (1 - s * .6), 22);
  for (let i = 0; i < 2; i++) aro(ox, oy, 72 + i * 16 + Math.sin(u * 12 + i) * 5, tens * .4, 2.5, -.5, .9);
  monito(mx + jal * .5, base, { s: 1.6, a: ap(u, .1), inc: .2 * tens + jal * .008, brazos: lerp(0, 1, 1 - s) });
  for (let i = 0; i < 4; i++) { const an = -2.5 + i * .45; linea(mx + Math.cos(an) * 52, base - 122 + Math.sin(an) * 52, mx + Math.cos(an) * (72 + 8 * Math.sin(u * 14 + i)), base - 122 + Math.sin(an) * (72 + 8 * Math.sin(u * 14 + i)), tens * .85, 4); }
  const q = (u * .7) % 1; aro(mx, base - 92, 105 + 6 * Math.sin(u * 2.4), s * .55, 3); aro(mx, base - 92, 125 + q * 60, s * .4 * (1 - q), 2.5);
};

// 5 · Absurdismo: la piedra vuelve a rodar y aun así eliges empujar, y por donde pasas queda algo creado.
G.fi_absurdismo = (u, d, m) => {
  const A = [-272, 228], B = [262, -62], an = Math.atan2(B[1] - A[1], B[0] - A[0]), nx = Math.sin(an), ny = -Math.cos(an), R = 50, L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ciclo = 2.1, q = (u / ciclo) % 1, sube = q < .74, p = sube ? lerp(.2, .84, eio(q / .74)) : lerp(.84, .2, ei((q - .74) / .26));
  linea(A[0], A[1], B[0], B[1], ap(u, .05), 5); linea(-285, 228, 285, 228, ap(u, .05) * .4, 3);
  for (let i = 0; i < 3; i++) T('?', -215 + i * 120, -250 + (i % 2) * 44 + Math.sin(u * 2 + i * 2) * 8, { z: 70, w: 800, a: ap(u, .2 + i * .15) * (.2 + .22 * (.5 + .5 * Math.sin(u * 2.3 + i * 2.1))) });
  for (let i = 0; i < 6; i++) { const k = rebote(u, m + .1 + i * .13, .3); if (u < m + .1 + i * .13) continue; const pp = .2 + i * .115, x = lerp(A[0], B[0], pp) - nx * 30, y = lerp(A[1], B[1], pp) - ny * 30; for (let j = 0; j < 4; j++) { const a2 = j * .7854 + u * .8; linea(x - Math.cos(a2) * 11 * k, y - Math.sin(a2) * 11 * k, x + Math.cos(a2) * 11 * k, y + Math.sin(a2) * 11 * k, .9, 3); } }
  const bx = lerp(A[0], B[0], p) + nx * R, by = lerp(A[1], B[1], p) + ny * R, rot = p * L / R;
  disco(bx, by, R, 1, bg(1)); aro(bx, by, R, ap(u, .1), 5); linea(bx, by, bx + Math.cos(rot) * R * .7, by + Math.sin(rot) * R * .7, .7, 4); aro(bx, by, R * .45, .5, 3, rot + 1, rot + 3.2);
  const pm = p - .215, fx = lerp(A[0], B[0], pm), fy = lerp(A[1], B[1], pm); monito(fx, fy, { s: 1.25, a: ap(u, .1), inc: sube ? .34 : .1, brazos: sube ? .35 : 1 });
};

// efectos de sonido de cada gráfico
Object.assign(SON, {
  fi_estoicismo: [['viento', .05, .3], ['cierre_metal', 'm', .35]], fi_existencialismo: [['pop', 'm', .35], ['ascenso', .7, .3]], fi_nietzsche: [['engranes', .05, .25], ['pop', 'm', .3]],
  fi_budismo: [['cuerda', .12, .3], ['campanilla', .72, .3]], fi_absurdismo: [['golpe', .3, .3], ['ascenso', 'm', .3]],
});
