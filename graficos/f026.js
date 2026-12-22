// Gráficos de «Las 6 historias de la ciencia que NO conoces» (serie filosofía f026, 12 dic 2026).

// monito con cabeza de aro (no quema con el brillo); brazos −1 a 1
function f026_mono(x, y, s, a, o = {}) {
  if (a <= .003) return; const { inc = 0, bi = 0, bd = 0, sentado = false } = o; ctx.save(); ctx.translate(x, y); ctx.rotate(inc); ctx.scale(s, s); const lw = 5 / Math.max(1, s * .8);
  aro(0, -76, 14, a, lw); linea(0, -61, 0, -24, a, lw);
  if (sentado) { linea(0, -24, 22, -24, a, lw); linea(22, -24, 26, 0, a, lw); linea(0, -24, 18, -20, a, lw); linea(18, -20, 30, 0, a, lw); }
  else { linea(0, -24, -13, 0, a, lw); linea(0, -24, 13, 0, a, lw); }
  linea(0, -48, -18, -32 - bi * 30, a, lw); linea(0, -48, 18, -32 - bd * 30, a, lw); ctx.restore();
}

// 1 · El eureka de Arquímedes: tina con agua; entra él, el agua sube y se derrama; remate: un pergamino se escribe solo, casi 200 años después.
G.f026_eureka = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), rem = ap(u, m, .35), tx = -70, ty = 120, tw = 300, th = 130, baja = eio(P_(u, .3, m * .55)), sube = baja * 46, ta = a * (1 - rem * .55);
  // la tina
  ctx.beginPath(); ctx.moveTo(tx - tw / 2 - 10, ty - th); ctx.lineTo(tx - tw / 2 + 10, ty); ctx.quadraticCurveTo(tx, ty + 24, tx + tw / 2 - 10, ty); ctx.lineTo(tx + tw / 2 + 10, ty - th); ctx.strokeStyle = fg(ta); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(tx - tw / 2 + 20, ty + 10, tx - tw / 2 + 10, ty + 40, ta, 5); linea(tx + tw / 2 - 20, ty + 10, tx + tw / 2 - 10, ty + 40, ta, 5);
  // el agua (sube al meterse)
  const wy = ty - 70 - sube; ctx.save(); ctx.beginPath(); ctx.moveTo(tx - tw / 2 + 4, ty); ctx.lineTo(tx + tw / 2 - 4, ty); ctx.lineTo(tx + tw / 2 + 4, Math.max(ty - th, wy));
  for (let k = 0; k <= 30; k++) { const x = lerp(tx + tw / 2, tx - tw / 2, k / 30); ctx.lineTo(x, Math.max(ty - th, wy) + Math.sin(k * .8 + u * 5) * 4); } ctx.closePath(); ctx.fillStyle = fg(.16 * ta); ctx.fill(); ctx.restore();
  // él, que se mete
  const hy = lerp(-150, -10, baja); f026_mono(tx - 20, ty + 10 - lerp(160, 30, baja), 1.7, ta, { bi: .6 * baja + .3, bd: lerp(.3, 1, ap(u, m * .55, .3)) });
  // el agua que se derrama
  for (let k = 0; k < 8; k++) { const q = cic_(u, 1.3, k / 8), sd = k % 2 ? 1 : -1, x = tx + sd * (tw / 2 + 14 + q * 50), y = ty - th + q * q * 170; disco(x, y, 6 * (1 - q * .5), ta * ap(u, m * .45, .3) * (1 - q)); }
  // ¡! del eureka
  T('!', tx + 75, -150 + Math.sin(u * 5) * 6, { z: 90 * rebote(u, m * .6, .35), w: 800, a: ap(u, m * .6) * (1 - rem * .6) });
  // remate: el pergamino, escrito mucho después
  if (rem > 0) { const px = 160, py = -40; ctx.save(); ctx.translate(px, py); ctx.scale(rebote(u, m, .35) * .8, .8);
    rr(-75, -110, 150, 230, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    for (const yy of [-110, 120]) { ctx.beginPath(); ctx.ellipse(0, yy, 85, 14, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); }
    const esc = P_(u, m + .2, d - .2); for (let k = 0; k < 7; k++) { const p = clamp(esc * 7 - k); if (p > 0) linea(-52, -78 + k * 28, -52 + p * (84 + hash(k, 3) * 20), -78 + k * 28, a * .75, 3); }
    ctx.restore(); mono_('200 AÑOS', px, py + 135, a * ap(u, m + .3), 24); }
  } finally { ctx.restore(); }
};

// 2 · La sombra de Eratóstenes: la Tierra, los rayos del Sol paralelos; en el pozo no hay sombra y en el palo sí; remate: las líneas llegan al centro con el mismo ángulo y la Tierra se mide entera.
G.f026_eratostenes = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), cx = 0, cy = 175, R = 250, A2 = .5, rem = eio(P_(u, m, m + .6));
  // la Tierra: arco arriba; en el remate se completa la vuelta
  aro(cx, cy, R, a, 5, Math.PI * 1.2, Math.PI * 1.8);
  if (rem > 0) aro(cx, cy, R + 14, a * rem, 7, -Math.PI / 2, -Math.PI / 2 + A2 * rem);
  // rayos del Sol (verticales y paralelos)
  for (let k = 0; k < 7; k++) { const x = -180 + k * 60, q = cic_(u, .7, k / 7); linea(x, -200, x, -120, a * .5, 3); disco(x, lerp(-200, -120, q), 5, a * (1 - q)); }
  // el pozo (arriba): luz hasta el fondo, sin sombra
  const p1 = [cx, cy - R]; rr(p1[0] - 20, p1[1] - 4, 40, 54, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(p1[0], p1[1] - 120, p1[0], p1[1] + 40, a * ap(u, .4) * (.6 + .4 * Math.sin(u * 4)), 4); disco(p1[0], p1[1] + 40, 7, a * ap(u, .6));
  // el palo (a un lado): su sombra
  const an = -Math.PI / 2 + A2, sx = cx + Math.cos(an) * R, sy = cy + Math.sin(an) * R, L = 80, tx = sx + Math.cos(an) * L, tyy = sy + Math.sin(an) * L;
  linea(sx, sy, tx, tyy, a, 6); linea(tx, tyy - 120, tx, tyy, a * .5, 3);
  // la sombra: del pie del palo hacia afuera, sobre el suelo
  const sh = ap(u, m * .45, .4) * (1 + .03 * Math.sin(u * 3)), tg = an + Math.PI / 2, sl = L * Math.tan(A2) * sh;
  linea(sx, sy, sx + Math.cos(tg) * sl, sy + Math.sin(tg) * sl, a * .9, 9);
  // remate: al centro, el mismo ángulo
  linea(p1[0], p1[1], cx, cy, a * rem, 3, [8, 8]); linea(sx, sy, cx + (sx - cx) * (1 - rem), cy + (sy - cy) * (1 - rem), a * rem, 3, [8, 8]);
  aro(cx, cy, 46, a * ap(u, m + .5), 4, -Math.PI / 2, an); mono_('7°', cx + 40, cy - 72, a * ap(u, m + .55), 26); disco(cx, cy, 6, a * rem);
  } finally { ctx.restore(); }
};

// manzana
function f026_manzana(x, y, r, a) { if (a <= .003) return; ctx.beginPath(); ctx.moveTo(x, y - r * .7); ctx.bezierCurveTo(x + r * 1.2, y - r * 1.3, x + r * 1.3, y + r * .9, x, y + r); ctx.bezierCurveTo(x - r * 1.3, y + r * .9, x - r * 1.2, y - r * 1.3, x, y - r * .7);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(x, y - r * .7, x + 4, y - r * 1.2, a, 3); }

// 3 · La manzana de Newton: el mito (la manzana a la cabeza) se tacha; la manzana cae derecho al suelo a su lado; remate: línea vertical y el «?».
G.f026_manzana = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), gy = 200, mito = entre(u, .2, m - .1, .25);
  // el árbol
  linea(-170, gy, -160, -40, a, 8); for (const [x, y, r] of [[-160, -130, 110], [-240, -70, 60], [-80, -70, 65]]) { disco(x, y, r, 1, bg(1)); aro(x, y, r + 2 * Math.sin(u * 2 + x), a, 5); }
  linea(-250, gy, 250, gy, a, 4);
  // Newton sentado, recargado
  f026_mono(-110, gy, 1.8, a, { sentado: true, inc: -.05, bi: -.2, bd: -.2 });
  // el mito: la manzana punteada hacia la cabeza, con tache
  ctx.save(); ctx.globalAlpha = 1; trazo([[-60, -40], [-80, 10], [-110, 40]], P_(u, .2, .8), a * mito * .7, 3); ctx.restore();
  f026_manzana(-110, 50, 16, a * mito * .6); tache(-110, 50, 34, P_(u, .9, 1.3), a * mito, 6);
  // la manzana de verdad: cae derecho
  const cae = ei(P_(u, m - .1, m + .5)), ax = 60, ay = lerp(-40, gy - 20, cae) + (cae >= 1 ? -Math.abs(Math.sin((u - m - .5) * 9)) * 10 * Math.exp(-(u - m - .5) * 4) : 0);
  linea(ax, -40, ax, gy, a * ap(u, m + .5) * .6, 3, [10, 10]);
  f026_manzana(ax, ay, 20, a * ap(u, .3));
  if (cae > 0 && cae < 1) for (let k = 1; k < 4; k++) linea(ax - 10, ay - 26 - k * 14, ax + 10, ay - 26 - k * 14, a * .4 * (1 - k / 4), 3);
  flecha(ax + 50, 20, ax + 50, 150, P_(u, m + .5, m + .9), a, 5);
  // remate: la pregunta
  T('?', -40, -175 + Math.sin(u * 3) * 6, { z: 100 * rebote(u, m + .7, .4), w: 800, a: ap(u, m + .7) });
  } finally { ctx.restore(); }
};

// rayo
function f026_rayo(x, y, s, a) { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(-14, 4); ctx.lineTo(6, 4); ctx.lineTo(-10, 60); ctx.lineTo(22, -10); ctx.lineTo(2, -10); ctx.lineTo(18, -60); ctx.closePath();
  ctx.fillStyle = fg(.5 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }

// 4 · El papalote de Franklin: nube de tormenta, papalote, el hilo con una llave que suelta chispas; remate: en otro lado, una barra de hierro recibe el rayo y el monito cae (punteado).
G.f026_papalote = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), rem = ap(u, m, .35), fa = a * (1 - rem * .6);
  // nube
  const nx = -40, ny = -200; for (const [x, y, r] of [[-70, 0, 50], [-10, -20, 62], [60, 0, 48], [0, 20, 50]]) { disco(nx + x, ny + y, r, 1, bg(1)); }
  for (const [x, y, r] of [[-70, 0, 50], [-10, -20, 62], [60, 0, 48], [0, 20, 50]]) aro(nx + x, ny + y, r, fa, 4, Math.PI * .9, Math.PI * 2.1);
  linea(nx - 120, ny + 40, nx + 108, ny + 40, fa, 4);
  for (let k = 0; k < 5; k++) { const q = cic_(u, 1.5, k / 5), x = nx - 90 + k * 45; linea(x - q * 8, ny + 55 + q * 60, x - q * 8 - 6, ny + 70 + q * 60, fa * (1 - q) * .7, 3); }
  // el papalote
  const kx = 150 + Math.sin(u * 1.6) * 12, ky = -120 + Math.sin(u * 2.1) * 10;
  ctx.beginPath(); ctx.moveTo(kx, ky - 60); ctx.lineTo(kx + 40, ky); ctx.lineTo(kx, ky + 70); ctx.lineTo(kx - 40, ky); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * fa); ctx.fill(); ctx.strokeStyle = fg(fa); ctx.lineWidth = 4.5; ctx.stroke();
  linea(kx, ky - 60, kx, ky + 70, fa * .6, 2.5); linea(kx - 40, ky, kx + 40, ky, fa * .6, 2.5);
  trazo([[kx, ky + 70], [kx - 10, ky + 100 + Math.sin(u * 4) * 5], [kx + 6, ky + 130], [kx - 6, ky + 160]], 1, fa * .7, 3);
  // el hilo hasta la mano, con la llave
  const hx = -160, hy = 140, lx = lerp(kx, hx, .72), ly = lerp(ky + 70, hy, .72) + 18;
  ctx.beginPath(); ctx.moveTo(kx, ky + 70); ctx.quadraticCurveTo(lerp(kx, hx, .5), lerp(ky, hy, .5) + 50, hx, hy); ctx.strokeStyle = fg(fa * .8); ctx.lineWidth = 2.5; ctx.stroke();
  aro(lx, ly, 14, fa, 4); linea(lx + 12, ly + 6, lx + 40, ly + 20, fa, 4); linea(lx + 34, ly + 17, lx + 30, ly + 27, fa, 4);
  // chispas de la llave
  const ch = ap(u, m * .55, .2); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u * 3, r = 22 + cic_(u, 2.5, k / 6) * 26; linea(lx + Math.cos(an) * r, ly + Math.sin(an) * r, lx + Math.cos(an) * (r + 10), ly + Math.sin(an) * (r + 10), fa * ch, 3); }
  f026_rayo(nx - 60, ny + 110, .9, fa * ap(u, m * .4, .15) * (Math.sin(u * 9) > .2 ? 1 : .4));
  f026_mono(hx - 20, 230, 2, fa, { bd: .9, bi: -.1 });
  // remate: la barra de hierro, el rayo y el que cae
  if (rem > 0) { const bx = 200, by = 230; linea(bx, by, bx, 40, a * rem, 6); disco(bx, 40, 7, a * rem);
    const fl = ap(u, m + .2, .1) * (1 - P_(u, m + .5, m + .9)); f026_rayo(bx - 6, -40, 1.3, a * fl); aro(bx, 40, 40 + 30 * P_(u, m + .2, m + .6), a * fl * .6, 3);
    const cae = eio(P_(u, m + .35, m + .9)); ctx.save(); ctx.setLineDash([7, 7]); f026_mono(bx - 60, by, 1.8, a * rem, { inc: -cae * 1.45, bi: .3, bd: .3 }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// pájaro de perfil con pico de grosor b
function f026_pajaro(x, y, s, b, a, u, k) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(u * 3 + k)) * -4); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 24, -.2, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  trazo([[-30, 4], [-58, 0], [-54, 14], [-28, 12]], 1, a, 3.5, true);
  aro(28, -22, 16, a, 4); disco(32, -26, 3.5, a);
  ctx.beginPath(); ctx.moveTo(42, -28 - b * 6); ctx.lineTo(62 + b * 4, -21); ctx.lineTo(42, -14 + b * 6); ctx.closePath(); ctx.fillStyle = fg(.6 * a); ctx.fill(); ctx.stroke();
  linea(-4, 22, -8, 42, a, 3.5); linea(8, 22, 10, 42, a, 3.5); ctx.restore();
}

// 5 · Los pinzones de Darwin: pájaros con picos distintos, cada uno en su caja (familias distintas); remate: las cajas se vuelven una sola: todos pinzones.
G.f026_pinzones = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), une = eio(P_(u, m, m + .6));
  const P = [[-160, -110, 1.8], [0, -110, .2], [160, -110, 1.2], [-160, 70, .6], [0, 70, 2.4], [160, 70, 0]];
  P.forEach(([x, y, b], i) => { const t0 = .15 + i * .18, al = a * ap(u, t0, .3);
    // su caja (se disuelve en el remate)
    ctx.save(); ctx.setLineDash([8, 8]); rr(x - 72, y - 70, 144, 130, 14); ctx.strokeStyle = fg(al * (1 - une) * .8); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    T('?', x + 50, y - 45, { z: 34, w: 800, a: al * (1 - une) });
    f026_pajaro(x - 6, y, 1.2 * rebote(u, t0, .3), b, al, u, i); });
  // remate: una sola caja
  if (une > 0) { rr(-245 - (1 - une) * 30, -190, 490 + (1 - une) * 60, 345, 22); ctx.strokeStyle = fg(a * une); ctx.lineWidth = 5; ctx.stroke(); }
  mono_('PINZONES', 0, 205, a * ap(u, m + .4), 30);
  palomita(150, 205, 18, P_(u, m + .6, m + .9), a, 6);
  } finally { ctx.restore(); }
};

// 6 · El sueño de Kekulé: zetas de sueño; una serpiente que ondula y se muerde la cola formando un aro; remate: el aro se vuelve el hexágono del benceno.
G.f026_kekule = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), cierra = eio(P_(u, .3, m * .9)), hexa = eio(P_(u, m, m + .6)), R = 160, cy = 20;
  // la serpiente: de línea ondulada a aro
  const N = 60, pts = [];
  for (let k = 0; k <= N; k++) { const t = k / N, an = -Math.PI / 2 + t * TAU_ * .97;
    const xr = lerp(-230 + t * 460, Math.cos(an) * R, cierra), yr = lerp(cy + Math.sin(t * 12 + u * 4) * 40, cy + Math.sin(an) * R, cierra) + Math.sin(t * 20 + u * 5) * 8 * (1 - hexa);
    // hacia el hexágono
    const lado = Math.floor(((an + Math.PI / 2) / TAU_) * 6 + 6) % 6, f = (((an + Math.PI / 2) / TAU_) * 6) % 1, v0 = -Math.PI / 2 + lado * TAU_ / 6, v1 = v0 + TAU_ / 6;
    const hx = lerp(Math.cos(v0), Math.cos(v1), f) * R, hy = cy + lerp(Math.sin(v0), Math.sin(v1), f) * R;
    pts.push([lerp(xr, hx, hexa), lerp(yr, hy, hexa)]); }
  ctx.save(); ctx.globalAlpha = 1; trazo(pts, 1, a * (1 - hexa * .2), 9 - hexa * 4); ctx.restore();
  // la cabeza que muerde la cola
  const [hx, hy] = pts[N], [px, py] = pts[N - 2], ang = Math.atan2(hy - py, hx - px), ha = a * (1 - hexa);
  if (ha > .01) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(8, 0, 22, 15, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ha); ctx.lineWidth = 4; ctx.stroke(); disco(10, -6, 3.5, ha); ctx.restore(); }
  // el hexágono del benceno: enlaces dobles y aro interior
  if (hexa > 0) { for (let k = 0; k < 6; k += 2) { const v0 = -Math.PI / 2 + k * TAU_ / 6, v1 = v0 + TAU_ / 6, r2 = R - 26;
      linea(Math.cos(v0) * r2, cy + Math.sin(v0) * r2, Math.cos(v1) * r2, cy + Math.sin(v1) * r2, a * hexa, 4); }
    for (let k = 0; k < 6; k++) { const v = -Math.PI / 2 + k * TAU_ / 6; disco(Math.cos(v) * R, cy + Math.sin(v) * R, 9, a * hexa); T('C', Math.cos(v) * (R + 38), cy + Math.sin(v) * (R + 38), { z: 30, w: 700, a: a * ap(u, m + .4 + k * .06) }); }
    aro(0, cy, 50 + 4 * Math.sin(u * 3), a * hexa * .4, 3, 0, TAU_, [6, 8]); }
  // las zetas del sueño
  for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3); T('Z', 180 + q * 40, -110 - q * 70, { z: 30 + q * 24, w: 800, a: a * Math.sin(q * Math.PI) * (1 - hexa * .7) }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f026_eureka: [['burbujas', .15, .3], ['campanilla', .4, .25], ['pagina', 'm', .35]],
  f026_eratostenes: [['ascenso', .1, .25], ['clic', .45, .25], ['acierto', 'm', .35]],
  f026_manzana: [['viento', .05, .25], ['tachar', .2, .3], ['golpe', 'm', .35]],
  f026_papalote: [['viento', .05, .3], ['chispa', .35, .35], ['golpe_grave', 'm', .35]],
  f026_pinzones: [['pop', .1, .25], ['pasos', .4, .25], ['acierto', 'm', .35]],
  f026_kekule: [['ojo', .05, .3], ['cuerda', .5, .25], ['campanilla', 'm', .35]],
});
