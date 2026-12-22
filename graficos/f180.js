// Gráficos de «6 trampas de tu ego que NO conoces» (serie filosofía, bloque C, f180).

// copa de trofeo
const f180_copa = (x, y, s, al) => { if (al <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-46, -60); ctx.lineTo(46, -60); ctx.quadraticCurveTo(46, 10, 0, 18); ctx.quadraticCurveTo(-46, 10, -46, -60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
  aro(-46, -32, 18, al, 4, Math.PI * .5, Math.PI * 1.5); aro(46, -32, 18, al, 4, -Math.PI * .5, Math.PI * .5); linea(0, 18, 0, 42, al, 5); rr(-30, 42, 60, 14, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); };

// 1 · Sesgo de autoservicio: el trofeo manda su flecha directo al monito («YO»); en la segunda frase llega la gráfica que cae y el monito la avienta con flechas a «SUERTE» y «OTROS».
G.f180_autoservicio = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), mx = 0, my = 200;
  monito(mx, my, { s: 1.5, a, brazos: lerp(.6, -.2, ap(u, m, .3)) + .05 * Math.sin(u * 4) });
  // el trofeo y la flecha hacia «YO»
  const c = rebote(u, .15, .4); f180_copa(-160, -80, 1.15 * c, a); const f1 = eo(P_(u, .45, d * .35));
  if (f1 > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const q = i / 30; pts.push([lerp(-150, -30, q), lerp(-10, 70, q) - Math.sin(q * Math.PI) * 30]); } trazo(pts, f1, a, 5); if (f1 >= 1) { mono_('YO', -45, 10 + 3 * Math.sin(u * 4), a, 26); aro(mx, my - 111, 30 + 4 * Math.sin(u * 5), a * .5, 3); } }
  // la gráfica que cae
  const g = rebote(u, m - .1, .4); if (g > 0) { ctx.save(); ctx.translate(150, -70); ctx.scale(g, g); rr(-70, -60, 140, 120, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); trazo([[-50, -35], [-15, -10], [10, -25], [50, 35]], eo(P_(u, m, m + .4)), a, 5); ctx.restore(); }
  // la culpa se va lejos
  const e = eo(P_(u, m + .4, m + .9)); if (e > 0) { flecha(170, 0, 200, 105, e, a, 5); flecha(130, 0, 85, 105, e, a, 5); mono_('SUERTE', 195, 145, a * e, 22); mono_('OTROS', 80, 145, a * e, 22); }
  } finally { ctx.restore(); }
};

// 2 · Ilusión de superioridad: una campana de «normal» con la raya del promedio; caen puntitos (cada uno un conductor) y casi todos se acomodan del lado «mejor». Sale «93 %».
G.f180_superior = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y0 = 170, H = 230, W = 220, f = x => Math.exp(-Math.pow(x / (W * .42), 2) / 2);
  const pts = []; for (let i = 0; i <= 60; i++) { const x = -W + i * 2 * W / 60; pts.push([x, y0 - H * f(x) * .85]); } trazo(pts, eo(P_(u, .1, .6)), a, 4); linea(-W - 10, y0, W + 10, y0, a * .7, 4);
  linea(0, y0, 0, -150, a * ap(u, .3), 3, [10, 10]); mono_('PROMEDIO', 0, -175, a * ap(u, .35), 22);
  // los puntitos: 28 de 30 del lado derecho
  const N = 30, cols = {}; for (let i = 0; i < N; i++) { const der = i % 15 !== 7, c = der ? 1 + (i * 7 % 9) : -(1 + i % 3), t0 = .5 + i * (d * .55 / N), q = eio(P_(u, t0, t0 + .45)); if (q <= 0) continue; cols[c] = (cols[c] || 0) + 1;
    const x = c * 20 - Math.sign(c) * 6, yF = y0 - 14 - (cols[c] - 1) * 22, y = lerp(-140, yF, q) ; disco(x, y + (q >= 1 ? Math.sin(u * 4 + i) * 1.5 : 0), 9, a * ap(u, t0, .1)); }
  const n = ap(u, d * .7, .35); if (n > 0) { ctx.save(); ctx.translate(150, -80); const k = rebote(u, d * .7, .4); ctx.scale(k, k); T('93 %', 0, 0, { z: 70, w: 800, a: a * (.85 + .15 * Math.sin(u * 4)) }); ctx.restore(); flecha(60, -20, 200, -20, P_(u, d * .72, d * .9), a, 5); }
  } finally { ctx.restore(); }
};

// 3 · Sesgo de impacto: gráfica del dolor contra el tiempo; la línea punteada (lo que crees) se queda arriba mucho tiempo; la de verdad baja pronto.
G.f180_impacto = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), X0 = -200, X1 = 220, Y0 = 150, Y1 = -150;
  linea(X0, Y0, X1, Y0, a * .7, 4); linea(X0, Y0, X0, Y1, a * .7, 4); mono_('DOLOR', X0 + 50, Y1 - 10, a * ap(u, .2), 22); mono_('TIEMPO', X1 - 50, Y0 + 32, a * ap(u, .25), 22);
  // el golpe de la mala noticia
  const g = rebote(u, .2, .35); if (g > 0) { ctx.save(); ctx.translate(X0, Y1 + 40); ctx.scale(g, g); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u; linea(Math.cos(an) * 14, Math.sin(an) * 14, Math.cos(an) * 28, Math.sin(an) * 28, a, 3); } ctx.restore(); }
  const cre = x => Y1 + 40 + (Y0 - 20 - Y1 - 40) * Math.pow(clamp((x - X0) / (X1 - X0)), 3), rea = x => Y1 + 40 + (Y0 - 30 - Y1 - 40) * (1 - Math.exp(-(x - X0) / 55));
  const pc = [], pr_ = []; for (let i = 0; i <= 50; i++) { const x = lerp(X0, X1, i / 50); pc.push([x, cre(x)]); pr_.push([x, rea(x)]); }
  const p1 = eo(P_(u, .3, d * .45)); ctx.save(); ctx.setLineDash([12, 10]); trazo(pc, p1, a * .8, 4); ctx.restore(); if (p1 >= 1) mono_('CREES', X1 - 40, cre(X1 - 40) - 34, a, 22);
  const p2 = eio(P_(u, d * .5, d * .85)); trazo(pr_, p2, a, 6); if (p2 > 0) { const i = Math.floor(p2 * 50); disco(pr_[i][0], pr_[i][1], 10, a); }
  if (p2 >= 1) { mono_('REAL', -40, rea(-40) + 36, a, 22); const q = cic_(u, .6); disco(lerp(X0 + 40, X1, q), rea(lerp(X0 + 40, X1, q)), 6, a * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

// 4 · Ilusión de profundidad: un cierre que sube y baja solo y una barra de «SABER» casi llena; al pedir la explicación sale un «?» grande, el cierre se abre y la barra se desploma.
G.f180_profundidad = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .55, abre = eio(P_(u, rem, rem + .6)), Y0 = -170, Y1 = 170;
  const sl = abre > 0 ? lerp(-40, 150, abre) : Math.sin(u * 2.2) * 110, cx = -60;
  // las dos tiras de dientes
  for (let i = 0; i < 18; i++) { const y = Y0 + i * (Y1 - Y0) / 17, s = i % 2 ? 1 : -1, abierto = y < sl ? clamp((sl - y) / 120) : 0, sep = -14 + 70 * abierto;
    rr(cx + s * (sep / 2 + (s > 0 ? 0 : 26)) - (s > 0 ? 0 : 0), y - 7, 26, 14, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); }
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 20; i++) { const y = lerp(Y0, Y1, i / 20), ab = y < sl ? clamp((sl - y) / 120) : 0; pts.push([cx + s * (36 + 50 * ab / 2 * 2), y]); } trazo(pts, 1, a * .6, 3); }
  // el jalador
  ctx.save(); ctx.translate(cx, sl); rr(-22, -18, 44, 36, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-10, 18, 20, 42, 8); ctx.stroke(); ctx.restore();
  // la barra de «SABER»
  const bx = 150, bb = 170, bh = 300, niv = lerp(.9, .22, eio(P_(u, rem + .2, rem + .8))) + .02 * Math.sin(u * 3);
  rr(bx - 30, bb - bh, 60, bh, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(bx - 20, bb - bh * niv + 10, 40, bh * niv - 20, 6); ctx.fillStyle = fg(.4 * a); ctx.fill();
  mono_('SABER', bx, bb + 30, a, 22);
  // el «?»
  const q = rebote(u, rem, .4); if (q > 0) { ctx.save(); ctx.translate(cx + 110, -120); ctx.scale(q, q); ctx.rotate(Math.sin(u * 3) * .1); T('?', 0, 0, { z: 140, w: 800, a }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Disonancia cognitiva: el tablero de clavijas (la tarea aburrida) gira pieza por pieza; abajo, el de «1» y el de «20». En la segunda frase, el de «1» se ilumina con una palomita y el de «20» sigue con «zzz».
G.f180_disonancia = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), cree = eio(P_(u, m, m + .5));
  // tablero de clavijas
  const tx = 0, ty = -110; rr(tx - 140, ty - 80, 280, 160, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, x = tx - 104 + c * 52, y = ty - 46 + r * 46, gi = Math.floor(u * 2.2) % 15, ang = (i <= gi ? Math.PI / 2 : 0) + (i === gi ? eo(cic_(u, 2.2)) * 0 : 0); aro(x, y, 16, a, 3); linea(x - Math.cos(ang) * 12, y - Math.sin(ang) * 12, x + Math.cos(ang) * 12, y + Math.sin(ang) * 12, a, 4); }
  // los dos monitos con su paga
  for (const s of [-1, 1]) { const x = s * 150, y = 220, uno = s < 0; monito(x, y, { s: 1.3, a, brazos: uno ? lerp(0, .8, cree) : -.1, inc: uno ? 0 : .05 * Math.sin(u * 1.5) });
    const pg = rebote(u, uno ? d * .12 : d * .25, .35); if (pg > 0) { ctx.save(); ctx.translate(x + s * 92, y - 70); ctx.scale(pg, pg); rr(-44, -24, 88, 48, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_(uno ? '$1' : '$20', 0, 2, a, 26); ctx.restore(); }
    if (!uno) { for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); mono_('z', x + 30 + q * 30, y - 130 - q * 50, a * ap(u, m) * Math.sin(q * Math.PI), 22 + k * 3); } }
    else if (cree > 0) { aro(x, y - 111, 26 + 4 * Math.sin(u * 5), a * cree * .6, 3); palomita(x, y - 160, 22, cree, a, 7); } }
  } finally { ctx.restore(); }
};

// 6 · El fin de la historia: una línea de vida con muchas vueltas hasta «HOY»; hacia adelante la persona se imagina una raya recta (punteada); la vida real sigue con vueltas.
G.f180_fin = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y0 = 60, f = x => y0 + Math.sin(x * .035) * 55 + Math.sin(x * .09 + 1) * 25;
  const p1 = eo(P_(u, .1, d * .4)), pts = []; for (let i = 0; i <= 50; i++) { const x = lerp(-230, 0, i / 50); pts.push([x, f(x)]); } trazo(pts, p1, a, 5);
  mono_('ANTES', -170, 190, a * ap(u, .3), 22);
  // HOY
  const h = ap(u, d * .35); monito(0, f(0) - 6, { s: 1.1, a: a * h, brazos: .1 * Math.sin(u * 3) }); mono_('HOY', 0, f(0) + 46, a * h, 24);
  // la raya recta que imagina
  const p2 = eo(P_(u, d * .45, d * .7)), yr = f(0); if (p2 > 0) linea(10, yr, lerp(10, 230, p2), yr, a * .8, 4, [12, 10]); if (p2 >= .9) mono_('CREES', 75, yr - 32, a, 22);
  // lo real
  const p3 = eio(P_(u, d * .72, d * .95)), pts2 = []; for (let i = 0; i <= 50; i++) { const x = lerp(0, 230, i / 50); pts2.push([x, yr + 80 * Math.sin(x * .025)]); } if (p3 > 0) trazo(pts2, p3, a, 5); if (p3 > 0) { const i = Math.min(50, Math.floor(p3 * 50)); disco(pts2[i][0], pts2[i][1], 9, a); aro(pts2[i][0], pts2[i][1], 16 + 4 * Math.sin(u * 6), a * .5, 3); }
  for (let k = 0; k < 4; k++) { const x = -200 + k * 55; aro(x, f(x), 6, a * p1 * (.5 + .5 * Math.sin(u * 3 + k)), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f180_autoservicio: [['campanilla', .05, .3], ['caida', 'm', .3], ['whoosh', .7, .3]],
  f180_superior: [['burbujas', .15, .25], ['sello', .7, .35]],
  f180_impacto: [['golpe_grave', .05, .3], ['descenso', .55, .3]],
  f180_profundidad: [['cremallera', .1, .3], ['error', .55, .3], ['descenso', .62, .3]],
  f180_disonancia: [['clic', .15, .25], ['clic', .3, .25], ['acierto', 'm', .35]],
  f180_fin: [['pasos', .1, .25], ['pop', .4, .3], ['vuelta', .75, .3]],
});
