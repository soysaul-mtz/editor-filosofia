// Gráficos de «6 ideas de Latinoamérica que te dejan pensando» (serie filosofía, bloque D, 12 dic 2026).

const f249_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f249_libro = (x, y, w, h, abre, al, aleteo = 0) => { ctx.save(); ctx.translate(x, y); for (const s of [-1, 1]) { ctx.save(); ctx.scale(s * lerp(.15, 1, abre), 1); ctx.rotate(aleteo * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(w * .5, -h * .2, w, -h * .08); ctx.lineTo(w, h * .8); ctx.quadraticCurveTo(w * .5, h * .7, 0, h); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(al, 4); for (let k = 1; k < 4; k++) linea(w * .2, h * .18 * k + 4, w * .8, h * .18 * k, al * .45 * abre, 2.5); ctx.restore(); } ctx.restore(); };

// 1 · Nezahualcóyotl: una cuenta de jade, un tejo de oro y una pluma de quetzal; se quiebran uno por uno. En m se apagan y en medio nace una flor que suelta pétalos.
G.f249_neza = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); try {
  const a = ap(u, .05), q1 = P_(u, m * .35, m * .35 + .3), q2 = P_(u, m * .68, m * .68 + .3), q3 = P_(u, m * .9, m * .9 + .3), vete = eio(P_(u, m, m + .5)), flor = eio(P_(u, m + .2, m + .9));
  const ob = (1 - vete) * a, Y = -10;
  // jade: una cuenta redonda que se parte
  { const x = -122, s = 14 * eo(q1); for (const k of [-1, 1]) { ctx.save(); ctx.translate(x + k * s, Y + s * .6); ctx.rotate(k * .2 * q1); ctx.beginPath(); ctx.arc(0, 0, 52, k < 0 ? Math.PI / 2 : -Math.PI / 2, k < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.fillStyle = fg(.12 * ob); ctx.fill(); f249_tr(ob, 4.5); ctx.restore(); }
    aro(x, Y, 16, ob * (1 - q1), 3); if (q1 > 0) trazo([[x, Y - 52], [x + 8, Y - 20], [x - 6, Y + 8], [x + 4, Y + 52]], eo(q1), ob, 3); mono_('JADE', x, Y + 85, ob * ap(u, .3), 22); }
  // oro: un tejo que se rompe
  { const x = 0, s = 16 * eo(q2); for (const k of [-1, 1]) { ctx.save(); ctx.translate(x + k * s, Y + s * .5); ctx.rotate(k * .15 * q2); ctx.beginPath(); ctx.rect(k < 0 ? -60 : 0, -32, 60, 64); ctx.clip(); rr(-60, -32, 120, 64, 8); ctx.fillStyle = fg(.2 * ob); ctx.fill(); f249_tr(ob, 4.5); ctx.restore(); }
    if (q2 > 0) trazo([[x - 4, Y - 32], [x + 6, Y], [x - 4, Y + 32]], eo(q2), ob, 3); mono_('ORO', x, Y + 85, ob * ap(u, .4), 22); }
  // pluma de quetzal que se desgarra
  { const x = 122, sw = Math.sin(u * 2.4) * .08; ctx.save(); ctx.translate(x, Y + 60); ctx.rotate(-.12 + sw);
    linea(0, 0, 0, -140, ob, 3.5); for (let i = 0; i < 9; i++) { const yy = -20 - i * 13, cae = q3 * (i % 3 === 1 ? 1 : 0), w = 30 * Math.sin((i + 1) / 10 * Math.PI); for (const s of [-1, 1]) linea(0 + s * cae * 20, yy + cae * 40, s * (w + cae * 20), yy - 12 + cae * 50, ob * (1 - cae * .6), 3); }
    ctx.restore(); mono_('QUETZAL', x, Y + 85, ob * ap(u, .5), 22); }
  // la flor que nace y suelta pétalos
  if (flor > 0) { const fx = 0, fy = 0, tallo = 150 * flor; linea(fx, fy + 150, fx + Math.sin(u * 2) * 6, fy + 150 - tallo, flor, 4.5);
    ctx.beginPath(); ctx.ellipse(fx + 30, fy + 100, 30 * flor, 10, -.5, 0, TAU_); f249_tr(flor * .8, 3);
    const cx = fx + Math.sin(u * 2) * 6, cy = fy + 150 - tallo;
    for (let i = 0; i < 6; i++) { const g = i / 6 * TAU_ + u * .3; ctx.save(); ctx.translate(cx + Math.cos(g) * 26 * flor, cy + Math.sin(g) * 26 * flor); ctx.rotate(g); ctx.beginPath(); ctx.ellipse(0, 0, 24 * flor, 12 * flor, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(flor, 3.5); ctx.restore(); } disco(cx, cy, 10 * flor, flor);
    for (let k = 0; k < 4; k++) { const q = cic_(u, .45, k / 4), px = cx + 30 + q * 120 + Math.sin(q * 8 + k) * 20, py = cy + q * 200; ctx.save(); ctx.translate(px, py); ctx.rotate(q * 6 + k); ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, TAU_); f249_tr(flor * (1 - q), 2.5); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 2 · Octavio Paz: al principio una calavera tenue y un monito que le da la espalda. En m el monito voltea y baila con un esqueleto bajo papel picado y velas.
G.f249_paz = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), fiesta = eio(P_(u, m, m + .5)), GY = 175;
  linea(-250, GY, 250, GY, a * .45, 3);
  // papel picado
  const pp = ap(u, m + .1, .4); if (pp > 0) { const pts = []; for (let i = 0; i <= 20; i++) { const x = -240 + i * 24; pts.push([x, -175 + Math.sin(i / 20 * Math.PI) * 30]); } trazo(pts, eo(pp), pp * .7, 2.5);
    for (let i = 0; i < 6; i++) { const x = -200 + i * 80, y = -175 + Math.sin((x + 240) / 480 * Math.PI) * 30, sw = Math.sin(u * 3 + i) * .12; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); rr(-26, 0, 52, 60, 3); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(pp, 3); for (let k = 0; k < 3; k++) disco(-13 + k * 13, 24 + (k % 2) * 14, 5, pp * .6); ctx.restore(); } }
  // la calavera
  const cx = lerp(110, 70, fiesta), cy = GY - 1.55 * 74, alc = a * lerp(.35, 1, fiesta);
  const calavera = (x, y, r, al) => { ctx.beginPath(); ctx.arc(x, y - r * .1, r, Math.PI * .85, Math.PI * .15); ctx.lineTo(x + r * .55, y + r * .85); ctx.lineTo(x - r * .55, y + r * .85); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(al, 3.5);
    disco(x - r * .38, y, r * .24, al); disco(x + r * .38, y, r * .24, al); ctx.beginPath(); ctx.moveTo(x, y + r * .25); ctx.lineTo(x - r * .1, y + r * .45); ctx.lineTo(x + r * .1, y + r * .45); ctx.closePath(); f249_tr(al, 2.5); for (let k = -2; k <= 2; k++) linea(x + k * r * .18, y + r * .62, x + k * r * .18, y + r * .85, al * .8, 2); };
  // el esqueleto que baila
  const bt = Math.sin(u * 7) * fiesta, sb = 1.55;
  if (fiesta > 0) { ctx.save(); ctx.translate(cx, GY - Math.abs(bt) * 10); ctx.scale(sb, sb); const al = alc;
    linea(0, -58, 0, -24, al, 3.5); for (let k = 0; k < 3; k++) linea(-10, -52 + k * 8, 10, -52 + k * 8, al * .8, 2.5);
    linea(0, -24, -13 - bt * 6, 0, al, 3.5); linea(0, -24, 13 - bt * 6, 0, al, 3.5); linea(0, -48, -22, -62 + bt * 10, al, 3.5); linea(0, -48, 22, -62 - bt * 10, al, 3.5); ctx.restore(); }
  calavera(cx, fiesta > 0 ? GY - Math.abs(bt) * 10 - sb * 76 : cy - 20, fiesta > 0 ? 17 * sb : 70, alc);
  if (fiesta <= 0) { aro(cx, cy - 20, 100 + 6 * Math.sin(u * 2), a * .2, 2.5, 0, TAU_, [6, 10]); }
  // el monito: primero de espaldas, encogido; luego baila
  const mx = lerp(-120, -60, fiesta), bm = Math.sin(u * 7 + 1.5) * fiesta;
  monito(mx, GY - Math.abs(bm) * 10, { s: 1.55, a, inc: lerp(-.18, 0, fiesta), brazos: lerp(-.6, .9 + bm * .3, fiesta) });
  // velas
  for (const vx of [-195, 195]) { const av = ap(u, m + .3, .3); if (av <= 0) continue; rr(vx - 12, GY - 60, 24, 60, 3); f249_tr(av, 3.5); const fl = 1 + .15 * Math.sin(u * 11 + vx); ctx.beginPath(); ctx.moveTo(vx, GY - 92 * fl); ctx.quadraticCurveTo(vx + 12, GY - 70, vx, GY - 64); ctx.quadraticCurveTo(vx - 12, GY - 70, vx, GY - 92 * fl); ctx.fillStyle = fg(.7 * av); ctx.fill(); }
  } finally { ctx.restore(); }
};

// 3 · Vasconcelos: un pergamino se desenrolla sobre una multitud de monitos de distintos tamaños. En m todos levantan los brazos y del libro abierto sube una flama.
G.f249_vasconcelos = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .05), rollo = eio(P_(u, .2, m * .9)), alza = eio(P_(u, m, m + .4)), GY = 185;
  // el pergamino
  const W = 360 * rollo; rr(-W / 2, -185, W, 64, 6); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(a, 4); for (const s of [-1, 1]) { rr(s * W / 2 - 10, -195, 20, 84, 8); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(a, 4); }
  for (let k = 0; k < 2; k++) linea(-W / 2 + 30, -164 + k * 22, W / 2 - 30 - k * 60, -164 + k * 22, a * .45 * rollo, 3);
  // el libro y la flama
  const bx = 0, by = -20; f249_libro(bx, by, 70, 50, lerp(.3, 1, rollo), a);
  if (alza > 0) { const fl = 1 + .1 * Math.sin(u * 9); ctx.beginPath(); ctx.moveTo(bx, by - 100 * alza * fl); ctx.bezierCurveTo(bx + 38, by - 60, bx + 30, by - 10, bx, by - 4); ctx.bezierCurveTo(bx - 30, by - 10, bx - 38, by - 60, bx, by - 100 * alza * fl); ctx.fillStyle = fg(.25 * alza); ctx.fill(); f249_tr(alza, 4);
    for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6), x = bx + Math.sin(k * 2.3 + q * 5) * 30 * q, y = by - 40 - q * 130; disco(x, y, 4 * (1 - q), alza * (1 - q)); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(bx, by - 40, 50 + q * 110, alza * .35 * (1 - q), 3); } }
  // la multitud
  linea(-260, GY, 260, GY, a * .45, 3);
  for (let i = 0; i < 7; i++) { const x = -180 + i * 60, s = .9 + hash(i, 4) * .45, br = lerp(.1 * Math.sin(u * 3 + i), 1.1 + .15 * Math.sin(u * 6 + i), alza); monito(x, GY, { s, a: a * ap(u, .1 + i * .04) * (.6 + .4 * hash(i, 6)), brazos: br }); }
  } finally { ctx.restore(); }
};

// 4 · Benito Juárez: dos monitos, cada uno en su círculo. Uno camina hacia el del otro, se detiene en la orilla y regresa. Los círculos se iluminan y entre ellos sube una paloma.
G.f249_juarez = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .05), R = 85, GY = 130, X = 92, r = d * .62, paz = ap(u, r, .4);
  const ida = eio(P_(u, d * .15, d * .38)), vuelta = eio(P_(u, d * .44, d * .6)), px = -X + 45 * ida - 45 * vuelta;
  for (const s of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.ellipse(s * X, GY, R, 38, 0, 0, TAU_); ctx.fillStyle = fg(.05 + .1 * paz); ctx.fill(); f249_tr(a * (.6 + .4 * paz), 4); ctx.restore(); }
  // la raya que no se cruza
  linea(0, GY - 60, 0, GY + 40, a * .5, 3, [8, 8]);
  const duda = entre(u, d * .36, d * .47); if (duda > 0) aro(-6, GY - 30, 24 + 6 * Math.sin(u * 10), duda * .8, 3);
  monito(px, GY, { s: 1.4, a, inc: (ida - vuelta) > 0 && ida < 1 ? .06 * Math.sin(u * 10) : 0, brazos: .1 + .1 * Math.sin(u * 3) });
  monito(X, GY, { s: 1.4, a, brazos: .1 * Math.sin(u * 3 + 2) });
  // la paloma
  if (paz > 0) { const py = lerp(GY - 150, -120, eo(P_(u, r, d))) + Math.sin(u * 3) * 8, al = Math.sin(u * 10) * .5;
    ctx.save(); ctx.translate(0, py); ctx.scale(paz * 1.4, paz * 1.4);
    ctx.beginPath(); ctx.ellipse(0, 0, 30, 13, -.1, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f249_tr(1, 3); disco(28, -10, 9, 1, bg(1)); aro(28, -10, 9, 1, 2.5); trazo([[36, -10], [46, -6], [36, -4]], 1, 1, 2.5);
    trazo([[-28, 0], [-48, -12], [-48, 10], [-28, 4]], 1, 1, 2.5);
    for (const s of [1]) { ctx.beginPath(); ctx.moveTo(-6, -6); ctx.quadraticCurveTo(-10, -40 - al * 30, -36, -50 - al * 40); ctx.quadraticCurveTo(0, -36 - al * 20, 12, -8); f249_tr(1, 3); }
    trazo([[40, -6], [52, -14], [58, -4]], 1, .9, 2.5); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, py, 40 + q * 90, paz * .35 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 5 · José Martí: un monito en una jaula abre un libro y los barrotes se borran; sale libre. En m el libro vuela como pájaro hasta una casita del campo y se enciende su ventana.
G.f249_marti = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), lee = eio(P_(u, .3, m * .55)), libre = eio(P_(u, m * .55, m * .95)), vuela = eio(P_(u, m, d * .85)), GY = 180;
  linea(-260, GY, 260, GY, a * .45, 3);
  // la jaula
  const JX = -110, ab = 1 - libre; rr(JX - 95, -40, 190, GY + 40, 10); f249_tr(a * ab, 4.5);
  for (let i = 1; i < 6; i++) { const x = JX - 95 + i * 31.7, top = -40 + libre * 40 * hash(i, 3); linea(x, top, x, GY, a * ab * (1 - libre * hash(i, 5) * .5), 4); }
  // el monito
  monito(JX + libre * 40, GY, { s: 1.6, a, brazos: lerp(-.2, 1, libre) + .1 * Math.sin(u * 4) });
  // el libro: en sus manos, luego vuela
  const hx = JX + 30 + libre * 40, hy = GY - 1.6 * 50, cxp = 40, cyp = -150, ex = 160, ey = 60;
  const bx = vuela > 0 ? (1 - vuela) ** 2 * hx + 2 * (1 - vuela) * vuela * cxp + vuela ** 2 * ex : hx, by = vuela > 0 ? (1 - vuela) ** 2 * hy + 2 * (1 - vuela) * vuela * cyp + vuela ** 2 * ey : hy - 10;
  if (vuela > 0) { const pts = []; for (let i = 0; i <= 24; i++) { const s = vuela * i / 24; pts.push([(1 - s) ** 2 * hx + 2 * (1 - s) * s * cxp + s * s * ex, (1 - s) ** 2 * hy + 2 * (1 - s) * s * cyp + s * s * ey]); } trazo(pts, 1, .4, 2.5); }
  f249_libro(bx, by - 20, 34, 30, lerp(.3, 1, lee), a, vuela > 0 && vuela < 1 ? Math.sin(u * 14) * .35 : 0);
  // la casita del campo
  const ac = ap(u, m, .4); if (ac > 0) { const CX = 160; ctx.beginPath(); ctx.moveTo(CX - 55, GY); ctx.lineTo(CX - 55, GY - 70); ctx.lineTo(CX, GY - 115); ctx.lineTo(CX + 55, GY - 70); ctx.lineTo(CX + 55, GY); f249_tr(ac, 4);
    const luz = ap(u, d * .85, .3); rr(CX - 18, GY - 62, 36, 30, 4); ctx.fillStyle = fg(.1 + .7 * luz * (.8 + .2 * Math.sin(u * 5))); ctx.fill(); f249_tr(ac, 3);
    for (let k = 0; k < 4; k++) linea(60 + k * 8, GY + 12 + k * 12, 240, GY + 12 + k * 12, ac * .3, 2.5); }
  } finally { ctx.restore(); }
};

// 6 · García Márquez: una línea de la vida llena de puntitos. En m casi todos se apagan; unos pocos suben a un libro abierto, que se llena de renglones y suelta mariposas.
G.f249_gabo = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), LY = 150, sube = eio(P_(u, m, m + .8)), N = 22, linea_ = eo(P_(u, .1, m * .8));
  linea(-240, LY, -240 + 480 * linea_, LY, a, 4); flecha(200, LY, 240, LY, linea_ >= 1 ? 1 : 0, a, 4);
  const BX = 0, BY = -40; f249_libro(BX, BY, 110, 80, ap(u, m, .4), a);
  for (let i = 0; i < N; i++) { const x = -225 + i * 21, t0 = .1 + i / N * m * .7, ai = ap(u, t0, .2), elegido = i % 5 === 2;
    if (elegido) { const tx = BX + (i - 11) * 9, ty = BY + 10, p = eio(P_(u, m + i * .02, m + .7 + i * .02)), y = lerp(LY, ty, p) - Math.sin(p * Math.PI) * 40; disco(lerp(x, tx, p), y, 7, ai); if (p > 0 && p < 1) aro(lerp(x, tx, p), y, 14, ai * .4, 2); }
    else disco(x, LY - 16 + Math.sin(u * 3 + i) * 2, 5, ai * lerp(.9, .15, sube)); }
  // renglones que se escriben
  const esc = P_(u, m + .6, d * .9); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const q = clamp(esc * 4 - k); if (q > 0) linea(BX + s * 20, BY + 12 + k * 14, BX + s * (20 + 70 * q), BY + 10 + k * 14, .6, 2.5); }
  // mariposas
  const mar = ap(u, m + .5, .4); for (let k = 0; k < 4; k++) { const q = cic_(u, .35, k / 4), x = BX + (k - 1.5) * 30 + Math.sin(q * 7 + k) * 60, y = BY - 20 - q * 90, al = mar * Math.sin(q * Math.PI), f = Math.abs(Math.sin(u * 12 + k));
    if (al <= .01) continue; ctx.save(); ctx.translate(x, y); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 12 * f, -6, 12 * f, 10, s * .4, 0, TAU_); ctx.fillStyle = fg(.3 * al); ctx.fill(); f249_tr(al, 2.5); ctx.beginPath(); ctx.ellipse(s * 9 * f, 8, 8 * f, 7, -s * .4, 0, TAU_); f249_tr(al, 2.5); } linea(0, -10, 0, 12, al, 3); ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f249_neza: [['cristal', .2, .3], ['cristal', .4, .25], ['ascenso', 'm', .3]],
  f249_paz: [['campanilla', 'm', .3], ['pasos', .7, .25]],
  f249_vasconcelos: [['papel', .1, .3], ['horno', 'm', .3], ['aplausos', .8, .2]],
  f249_juarez: [['pasos', .15, .25], ['pasos', .45, .25], ['ascenso', .62, .3]],
  f249_marti: [['pagina', .15, .3], ['cierre_metal', .35, .25], ['viento', 'm', .3]],
  f249_gabo: [['tic', .1, .25], ['pagina', 'm', .3], ['campanilla', .8, .3]],
});
