// Gráficos de «6 paradojas del dinero que NO conoces» (serie filosofía f021, 12 dic 2026).

// carita: boca de −1 (triste) a 1 (feliz)
function f021_cara(x, y, r, a, boca) { disco(x, y, r, 1, bg(1)); aro(x, y, r, a, 4.5); disco(x - r * .35, y - r * .2, r * .1, a); disco(x + r * .35, y - r * .2, r * .1, a);
  ctx.beginPath(); ctx.moveTo(x - r * .42, y + r * .32); ctx.quadraticCurveTo(x, y + r * .32 + boca * r * .4, x + r * .42, y + r * .32); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); }
// moneda vista de frente
function f021_moneda(x, y, r, a, buena, u) { disco(x, y, r, 1, bg(1)); disco(x, y, r, (buena ? .28 : .08) * a); aro(x, y, r, a, 5); aro(x, y, r * .78, a * .6, 2.5, 0, TAU_, buena ? null : [6, 7]);
  T('$', x, y + 2, { z: r * .9, w: 800, a: a * (buena ? 1 : .55) });
  if (buena) for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .5, l = 12 + 6 * Math.sin(u * 5 + k); linea(x + Math.cos(an) * (r + 10), y + Math.sin(an) * (r + 10), x + Math.cos(an) * (r + 10 + l), y + Math.sin(an) * (r + 10 + l), a * .7, 3); }
  else { trazo([[x - r * .2, y - r * .9], [x - r * .05, y - r * .55], [x - r * .3, y - r * .35]], 1, a * .7, 3); } }

// 1 · Easterlin: el rico con más montón sonríe más que el pobre; luego la gráfica: el dinero del país sube y la felicidad casi no se mueve.
G.f021_easterlin = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), f1 = 1 - ap(u, m, .35), f2 = ap(u, m + .1, .35);
  if (f1 > .01) { const A = a * f1;
    [[-120, 3, -.2], [120, 9, 1]].forEach(([x, n, boca], i) => { const k = eo(P_(u, .2 + i * .3, 1 + i * .6)), nn = Math.round(n * k);
      for (let j = 0; j < nn; j++) { const y = 200 - j * 26; ctx.beginPath(); ctx.ellipse(x, y, 62, 14, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * A); ctx.fill(); ctx.strokeStyle = fg(A); ctx.lineWidth = 4; ctx.stroke(); }
      const cy = 200 - nn * 26 - 60 + Math.sin(u * 3 + i) * 3; f021_cara(x, cy, 42, A, lerp(0, boca, ap(u, 1.2 + i * .5, .5))); }); }
  if (f2 > .01) { const A = a * f2, x0 = -230, y0 = 200, W = 400, H = 400, p = eio(P_(u, m + .2, d * .95));
    linea(x0, y0, x0 + W, y0, A, 4); linea(x0, y0, x0, y0 - H, A, 4);
    // dinero: sube fuerte
    const din = [], fel = []; for (let k = 0; k <= 40; k++) { const t = k / 40 * p, x = x0 + 20 + t * (W - 40); din.push([x, y0 - 30 - Math.pow(t, 1.3) * (H - 70)]); fel.push([x, y0 - 150 - Math.sin(t * 9) * 8 - t * 18]); }
    trazo(din, 1, A, 6); trazo(fel, 1, A * .8, 5);
    if (p > .05) { const [dx, dy] = din[din.length - 1], [fx, fy] = fel[fel.length - 1];
      disco(dx, dy, 9, A); mono_('$', dx + 30, dy - 6, A, 34); f021_cara(fx + 34, fy, 24, A, .3 + .1 * Math.sin(u * 3)); } }
  } finally { ctx.restore(); }
};

// 2 · Gresham: moneda buena (brilla) y mala (opaca) valen igual; remate: la buena baja al frasco y la mala se va a la tienda.
G.f021_gresham = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), k = eio(P_(u, m + 1, m + 1.8)), igual = ap(u, m, .3) * (1 - ap(u, m + 1, .3));
  // el frasco (guardar) y la tienda (gastar)
  const fa = ap(u, m + .6, .3) * a, jx = -150, jy = 170;
  rr(jx - 70, jy - 70, 140, 120, 20); ctx.strokeStyle = fg(fa); ctx.lineWidth = 5; ctx.stroke(); rr(jx - 50, jy - 92, 100, 24, 6); ctx.fillStyle = fg(.3 * fa); ctx.fill(); ctx.stroke();
  const tx = 150, ty = 170; linea(tx - 80, ty + 50, tx + 80, ty + 50, fa, 5); linea(tx - 70, ty - 50, tx - 70, ty + 50, fa, 4); linea(tx + 70, ty - 50, tx + 70, ty + 50, fa, 4);
  for (let j = 0; j < 4; j++) { const x = tx - 80 + j * 40; ctx.beginPath(); ctx.moveTo(x, ty - 80); ctx.lineTo(x + 40, ty - 80); ctx.lineTo(x + 40, ty - 50); ctx.quadraticCurveTo(x + 20, ty - 34, x, ty - 50); ctx.closePath(); ctx.fillStyle = fg((j % 2 ? .1 : .45) * fa); ctx.fill(); ctx.strokeStyle = fg(fa); ctx.lineWidth = 3.5; ctx.stroke(); }
  // las monedas
  const bx = lerp(-120, jx, k), by = lerp(-110, jy - 20, ei(k)) + Math.sin(u * 2.5) * 4 * (1 - k), bs = lerp(1, .55, k);
  const mx = lerp(120, tx, k), my = lerp(-110, ty - 10, k) - Math.sin(k * Math.PI) * 90 + Math.sin(u * 2.5 + 1) * 4 * (1 - k), ms = lerp(1, .55, k);
  f021_moneda(bx, by, 78 * bs * rebote(u, .15, .35), a, true, u); f021_moneda(mx, my, 78 * ms * rebote(u, .4, .35), a, false, u);
  T('=', 0, -110, { z: 80 * rebote(u, m, .35), w: 800, a: igual });
  if (k >= 1) { aro(jx, jy - 10, 60 + 10 * Math.sin(u * 5), a * .4, 3); flecha(tx - 40, ty + 75, tx + 60, ty + 75, P_(u, m + 1.8, m + 2.2), a * .7, 4); }
  } finally { ctx.restore(); }
};

// bolsa de lujo
function f021_bolsa(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-50, -60); ctx.bezierCurveTo(-50, -120, 50, -120, 50, -60); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(90, -60); ctx.lineTo(110, 90); ctx.lineTo(-110, 90); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  rr(-18, -40, 36, 26, 5); ctx.fillStyle = fg(.6 * a); ctx.fill(); ctx.restore(); }

// 3 · Veblen: la etiqueta sube de precio y la fila de compradores crece con ella; remate: la bolsa brilla, lo caro se presume.
G.f021_veblen = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), p = eoe(P_(u, .3, m)), rem = ap(u, m, .35);
  const bx = -120, by = 40; f021_bolsa(bx, by + Math.sin(u * 2) * 3, 1.1 * pulso(u, m, .4, .12), a);
  // la etiqueta que cuelga y sube de precio
  const sw = Math.sin(u * 3) * .12; ctx.save(); ctx.translate(bx + 80, by - 70); ctx.rotate(.5 + sw); linea(0, 0, 0, 50, a, 3);
  rr(-70, 50, 140, 64, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(0, 62, 5, a);
  const prec = Math.round(cuenta(u, .3, m, 20000, 100) / 100) * 100; T('$' + miles(prec), 0, 90, { z: 30, w: 800, a }); ctx.restore();
  // la fila de compradores crece con el precio
  const n = 1 + Math.floor(p * 5.99);
  for (let i = 0; i < 6; i++) { if (i >= n) continue; const k = ap(u, .3 + i / 6 * m * .9, .25), x = 230 - (i % 3) * 62, y = i < 3 ? 40 : 200;
    monito(x, y, { s: 1.05, a: a * k, brazos: .2 + .2 * Math.sin(u * 4 + i) }); }
  // flechas: precio sube, ventas suben
  flecha(110, 250, 110, 250 - 120 * p, p > 0 ? 1 : 0, a * .8, 5);
  // remate: destellos alrededor de la bolsa
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .7, r = 150 + 10 * Math.sin(u * 6 + k), x = bx + Math.cos(an) * r, y = by + Math.sin(an) * r * .85, s = (10 + 6 * Math.sin(u * 7 + k)) * rem;
    ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s); ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s); ctx.fillStyle = fg(rem * a); ctx.fill(); }
  } finally { ctx.restore(); }
};

// 4 · Diderot: la bata nueva brilla; lo viejo del cuarto (punteado) tiembla; remate: cada mueble se cambia por uno nuevo.
G.f021_diderot = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), bri = ap(u, .4, .4);
  // la bata
  ctx.save(); ctx.translate(0, -10 + Math.sin(u * 1.8) * 3); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-28, -130); ctx.lineTo(-95, -105); ctx.lineTo(-140, 10); ctx.lineTo(-100, 25); ctx.lineTo(-78, -30); ctx.lineTo(-82, 150); ctx.lineTo(82, 150); ctx.lineTo(78, -30); ctx.lineTo(100, 25); ctx.lineTo(140, 10); ctx.lineTo(95, -105); ctx.lineTo(28, -130); ctx.lineTo(0, -60); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a * bri); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(0, -60, -20, 150, a * .7, 3.5); linea(-80, 40, 80, 40, a, 7); linea(-10, 40, -30, 90, a, 4); linea(-10, 40, 10, 92, a, 4); ctx.restore();
  for (let k = 0; k < 5; k++) { const an = k / 5 * TAU_ + u * .8, x = Math.cos(an) * 160, y = -10 + Math.sin(an) * 175, s = (9 + 5 * Math.sin(u * 6 + k)) * bri;
    ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s); ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s); ctx.fillStyle = fg(bri * a * .9); ctx.fill(); }
  // los muebles: primero viejos (punteados y temblando), luego nuevos uno por uno
  const M = [
    [-215, 150, (al, r) => { linea(-35, 0, -35, 80, al, 5, r); linea(30, 0, 30, 80, al, 5, r); linea(-40, 0, 40, 0, al, 6, r); linea(-35, 0, -35, -80, al, 5, r); linea(-35, -80, 0, -80, al, 5, r); }],
    [215, 160, (al, r) => { linea(-60, -20, 60, -20, al, 6, r); linea(-50, -20, -50, 70, al, 5, r); linea(50, -20, 50, 70, al, 5, r); linea(-50, 20, 50, 20, al * .6, 3, r); }],
    [-210, -150, (al, r) => { linea(0, -40, 0, 70, al, 4, r); linea(-30, 70, 30, 70, al, 5, r); ctx.save(); if (r) ctx.setLineDash(r); ctx.beginPath(); ctx.moveTo(-34, -20); ctx.lineTo(34, -20); ctx.lineTo(20, -70); ctx.lineTo(-20, -70); ctx.closePath(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); }],
    [210, -150, (al, r) => { ctx.save(); if (r) ctx.setLineDash(r); rr(-55, -45, 110, 90, 6); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); trazo([[-40, 30], [-10, -5], [10, 15], [40, -20]], 1, al * .7, 3); }],
  ];
  M.forEach(([x, y, dib], i) => { const tN = m + .1 + i * .3, nuevo = ap(u, tN, .3), tiem = bri * (1 - nuevo) * Math.sin(u * 14 + i) * 2.5;
    ctx.save(); ctx.translate(x + tiem, y); ctx.scale(.9, .9);
    if (nuevo < 1) dib(a * .5 * (1 - nuevo), [6, 8]);
    if (nuevo > 0) { ctx.scale(lerp(.6, 1, rebote(u, tN, .35)), lerp(.6, 1, rebote(u, tN, .35))); dib(a * nuevo); }
    ctx.restore(); });
  } finally { ctx.restore(); }
};

// billete
function f021_billete(x, y, a) { rr(x - 70, y - 38, 140, 76, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); aro(x, y, 22, a, 3.5); T('$', x, y + 1, { z: 30, w: 800, a }); }
// boleto con muescas
function f021_boleto(x, y, a) { ctx.beginPath(); ctx.moveTo(x - 75, y - 36); ctx.lineTo(x + 75, y - 36); ctx.lineTo(x + 75, y - 12); ctx.arc(x + 75, y, 12, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(x + 75, y + 36); ctx.lineTo(x - 75, y + 36); ctx.lineTo(x - 75, y + 12); ctx.arc(x - 75, y, 12, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(x + 35, y - 30, x + 35, y + 30, a * .6, 3, [5, 6]); for (let k = 0; k < 3; k++) linea(x - 55, y - 14 + k * 14, x + 15, y - 14 + k * 14, a * .5, 3); }

// 5 · Contabilidad mental: pierdes el billete → 9 de 10 compran la entrada; pierdes la entrada → menos de la mitad compra otra.
G.f021_mental = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1);
  const panel = (x, t0, t1, perdido, quien, frac) => { const k0 = ap(u, x < 0 ? .1 : t0, .3);
    const bob = Math.sin(u * 2.4 + x) * 5;
    if (perdido === 'b') f021_billete(x, -170 + bob, a * k0 * lerp(1, .5, P_(u, t0 + .5, t0 + .9))); else f021_boleto(x, -170 + bob, a * k0 * lerp(1, .5, P_(u, t0 + .5, t0 + .9)));
    tache(x, -170, 44, P_(u, t0 + .4, t0 + .7), a, 7);
    flecha(x, -110, x, -50, P_(u, t0 + .7, t0 + 1), a * .8, 4);
    const k1 = ap(u, t0 + .9, .3); f021_boleto(x, 10 - bob, a * k1);
    // diez personas: se encienden las que sí compran
    for (let i = 0; i < 10; i++) { const cx = x - 92 + (i % 5) * 46, cy = i < 5 ? 110 : 185, on = clamp((frac * cuenta(u, t1, t1 + .9, 1) * 10) - i), al = a * ap(u, t0 + 1, .3);
      aro(cx, cy - 18, 11, al * .5, 3); linea(cx, cy - 6, cx, cy + 20, al * .5, 3); if (on > 0) { disco(cx, cy - 18, 11, al * on); linea(cx, cy - 6, cx, cy + 20, al * on, 6); } }
  };
  panel(-140, m * .2, m * .6, 'b', 0, .88);
  ctx.save(); ctx.setLineDash([8, 10]); ctx.lineDashOffset = -u * 25; ctx.beginPath(); ctx.moveTo(0, -220); ctx.lineTo(0, 220); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  panel(140, m, m + 1.2, 't', 1, .46);
  } finally { ctx.restore(); }
};

// 6 · San Petersburgo: la moneda gira; cada cara duplica el premio (barras que se doblan hasta salirse); ∞; remate: alguien solo ofrece dos monedas.
G.f021_petersburgo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), x0 = -235, y0 = 230, n = Math.floor(eio(P_(u, .4, m)) * 6.99);
  // la moneda girando
  const gx = -170, gy = -110, sq = Math.abs(Math.cos(u * 7)); ctx.beginPath(); ctx.ellipse(gx, gy - Math.abs(Math.sin(u * 3.5)) * 20, 46 * Math.max(.08, sq), 46, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // las barras del premio: 1, 2, 4, 8, 16, 32…
  linea(x0 - 10, y0, 60, y0, a, 4);
  for (let i = 0; i < 7; i++) { if (i > n) continue; const k = eo(P_(u, .4 + i * (m - .4) / 7, .4 + (i + 1) * (m - .4) / 7)), h = Math.min(340, 7 * Math.pow(2, i)) * k, x = x0 + i * 40;
    rr(x, y0 - h, 30, h, 4); ctx.fillStyle = fg((i === 6 ? .5 : .3) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
    if (i === 6 && k > .9) flecha(x + 15, y0 - h + 20, x + 15, y0 - h - 30, 1, a, 5); }
  // ∞
  const inf = ap(u, m, .4); ctx.save(); ctx.translate(140, -105); ctx.scale(rebote(u, m, .45), rebote(u, m, .45)); ctx.beginPath();
  for (let k = 0; k <= 80; k++) { const t = k / 80 * TAU_, x = 100 * Math.cos(t) / (1 + Math.sin(t) ** 2), y = 100 * Math.sin(t) * Math.cos(t) / (1 + Math.sin(t) ** 2); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = fg(inf * a * (.85 + .15 * Math.sin(u * 5))); ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
  // remate: alguien que solo ofrece dos monedas
  const r = ap(u, m + .7, .35), mx = 170, my = 230;
  monito(mx, my, { s: 1.5, a: r, brazos: .5 + .1 * Math.sin(u * 4) });
  for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.ellipse(mx + 60, my - 110 - k * 12, 22, 8, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.4 * r); ctx.fill(); ctx.strokeStyle = fg(r); ctx.lineWidth = 3.5; ctx.stroke(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f021_easterlin: [['subida', .1, .3], ['pop', .3, .25], ['ascenso', 'm', .3]],
  f021_gresham: [['cristal', .05, .3], ['caida', 'm', .3], ['caja', .75, .3]],
  f021_veblen: [['contador', .1, .3], ['pasos', .4, .3], ['chispa', 'm', .35]],
  f021_diderot: [['chispa', .1, .3], ['vuelta', 'm', .3], ['pop', .85, .3]],
  f021_mental: [['tachar', .1, .3], ['tachar', 'm', .3], ['clic', .85, .3]],
  f021_petersburgo: [['vuelta', .05, .3], ['subida', .35, .3], ['campana', 'm', .3]],
});
