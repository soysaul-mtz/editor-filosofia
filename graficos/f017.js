// Gráficos de «6 ilusiones de la mente que NO conoces» (serie filosofía f017, 12 dic 2026).

// 1 · Müller-Lyer: dos rayas iguales, una con puntas abiertas (se ve más larga); las guías muestran que miden lo mismo; luego se vuelven esquinas.
G.f017_mullerlyer = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), y0 = -120, y1 = 150, f = eio(P_(u, .3, .9)) * 62, igual = eio(P_(u, m * .5, m * .8)), esq = eio(P_(u, m, m + .6));
  const L = -120, R = 120, br = Math.sin(u * 2) * 3;
  for (const [x, abre] of [[L, 1], [R, -1]]) {
    linea(x, y0 + br, x, y1 - br, a, 7);
    // las puntas: abiertas (afuera) o cerradas (adentro)
    for (const [yy, s] of [[y0 + br, -1], [y1 - br, 1]]) { const dy = s * abre * f * .8; linea(x, yy, x - f, yy + dy, a, 6); linea(x, yy, x + f, yy + dy, a, 6); }
    // remate: se vuelven esquinas (cuarto / edificio)
    if (esq > 0) { for (const sx of [-1, 1]) { const ex = x + sx * f, eyT = y0 + br - abre * f * .8, eyB = y1 - br + abre * f * .8; linea(ex, eyT, ex, lerp(eyT, eyB, esq), a * .55, 3); }
      mono_(abre > 0 ? 'CUARTO' : 'EDIFICIO', x, y1 + 92, ap(u, m + .4), 24); } }
  // guías punteadas: miden lo mismo
  if (igual > 0) { for (const y of [y0 + br, y1 - br]) linea(L - 95, y, lerp(L - 95, R + 95, igual), y, a * .7 * (1 - esq * .6), 3, [10, 10]);
    T('=', 0, (y0 + y1) / 2, { z: 80 * rebote(u, m * .7, .35), w: 800, a: ap(u, m * .7) * (1 - esq * .5) }); }
  } finally { ctx.restore(); }
};

// 2 · El tablero de Adelson: A (oscuro, a la luz) y B (claro, en la sombra) son el mismo gris; al final se apaga todo lo demás y quedan iguales.
G.f017_adelson = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), N = 5, c = 78, x0 = -c * 2.5, y0 = -c * 2.5 - 20, oscuro = .2, claro = .5, som = .6, rem = eio(P_(u, m, m + .5));
  const sa = ap(u, .5, .5);   // la sombra entra
  const sombra = () => { ctx.beginPath(); ctx.moveTo(x0 + c * 1.2, y0 + c * 2); ctx.lineTo(x0 + c * 5, y0 + c * 1.6); ctx.lineTo(x0 + c * 5, y0 + c * 5); ctx.lineTo(x0 + c * .6, y0 + c * 5); ctx.closePath(); };
  for (let r = 0; r < N; r++) for (let k = 0; k < N; k++) { const esA = r === 1 && k === 2, esB = r === 2 && k === 2, osc = (r + k) % 2 === 1;
    const fuera = esA || esB ? 1 : 1 - rem; ctx.fillStyle = fg((osc ? oscuro : claro) * a * fuera * ap(u, .05 + (r + k) * .04)); ctx.fillRect(x0 + k * c, y0 + r * c, c - 1, c - 1); }
  // sombra sobre todo menos lo que ya se apagó (B también cae en ella)
  ctx.save(); sombra(); ctx.clip(); ctx.fillStyle = bg(som * sa); ctx.fillRect(x0, y0, c * 5, c * 5);
  ctx.restore();
  // borde del tablero
  rr(x0 - 6, y0 - 6, c * 5 + 12, c * 5 + 12, 8); ctx.strokeStyle = fg(a * .8 * (1 - rem * .7)); ctx.lineWidth = 4; ctx.stroke();
  // el cilindro que hace la sombra
  const cx = x0 + c * 4.1, cy = y0 + c * 1.1, ca = 1 - rem; ctx.save(); ctx.globalAlpha = 1;
  rr(cx - 42, cy - 110, 84, 110, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a * ca); ctx.fill();
  linea(cx - 42, cy - 110, cx - 42, cy, a * ca, 4); linea(cx + 42, cy - 110, cx + 42, cy, a * ca, 4);
  ctx.beginPath(); ctx.ellipse(cx, cy, 42, 14, 0, 0, Math.PI); ctx.strokeStyle = fg(a * ca); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy - 110, 42, 14, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a * ca); ctx.fill(); ctx.stroke(); ctx.restore();
  // A y B
  const ax = x0 + c * 2.5, ay = y0 + c * 1.5, by = y0 + c * 2.5, la = ap(u, .8);
  mono_('A', ax, ay + 2, la * (.85 + .15 * Math.sin(u * 4)), 30); mono_('B', ax, by + 2, la * (.85 + .15 * Math.sin(u * 4 + 1)), 30);
  // remate: marcos que laten sobre A y B
  if (rem > 0) for (const y of [ay, by]) { rr(ax - c / 2 - 6, y - c / 2 - 6, c + 12, c + 12, 6); ctx.strokeStyle = fg(rem * (.6 + .4 * Math.sin(u * 5))); ctx.lineWidth = 4; ctx.stroke(); }
  T('=', ax + 110, (ay + by) / 2, { z: 80 * rebote(u, m + .4, .35), w: 800, a: ap(u, m + .4) });
  } finally { ctx.restore(); }
};

// oreja (mirando a la izquierda)
function f017_oreja(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-10, 60); ctx.bezierCurveTo(30, 70, 40, 30, 34, 0); ctx.bezierCurveTo(30, -50, -30, -60, -40, -16); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -10); ctx.bezierCurveTo(-6, -32, 22, -26, 16, 6); ctx.bezierCurveTo(12, 24, -2, 22, -4, 34); ctx.lineWidth = 3.5 / s; ctx.stroke(); ctx.restore(); }

// 3 · El efecto McGurk: la bocina dice BA, los labios dicen GA… y en la oreja se oye DA; flecha del ojo a la oreja.
G.f017_mcgurk = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), tB = .35, tG = m * .45, tD = m * .78;
  // la bocina con ondas
  const sx = -185, sy = 120; rr(sx - 30, sy - 26, 26, 52, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx - 4, sy - 26); ctx.lineTo(sx + 26, sy - 52); ctx.lineTo(sx + 26, sy + 52); ctx.lineTo(sx - 4, sy + 26); ctx.closePath(); ctx.stroke();
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.1, k / 3); aro(sx + 30, sy, 30 + q * 60, a * (1 - q) * .8, 3.5, -.7, .7); }
  T('BA', sx + 10, sy - 110, { z: 50 * rebote(u, tB, .35), w: 800, a: ap(u, tB) });
  // los labios: se abren y cierran diciendo «ga»
  const lx = 0, ly = 60, ab = (.5 + .5 * Math.sin(u * 7)) * ap(u, tG - .3), w = 92, h = 16 + 40 * ab;
  ctx.beginPath(); ctx.moveTo(lx - w, ly); ctx.bezierCurveTo(lx - w * .5, ly - h - 22, lx - 10, ly - h - 12, lx, ly - h - 4); ctx.bezierCurveTo(lx + 10, ly - h - 12, lx + w * .5, ly - h - 22, lx + w, ly);
  ctx.bezierCurveTo(lx + w * .5, ly + h + 26, lx - w * .5, ly + h + 26, lx - w, ly); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(lx, ly + 2, w * .62, Math.max(2, h * .7), 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3; ctx.stroke();
  T('GA', lx, ly + 120, { z: 50 * rebote(u, tG, .35), w: 800, a: ap(u, tG) });
  // el ojo que mira los labios
  const ex = 0, ey = -125, ea = ap(u, tG - .2), par = Math.abs(Math.sin(u * 1.3)) > .97 ? .2 : 1;
  ctx.beginPath(); ctx.moveTo(ex - 62, ey); ctx.quadraticCurveTo(ex, ey - 44 * par, ex + 62, ey); ctx.quadraticCurveTo(ex, ey + 44 * par, ex - 62, ey); ctx.strokeStyle = fg(a * ea); ctx.lineWidth = 4.5; ctx.stroke();
  disco(ex, ey + 4, 16 * par, a * ea); trazo([[ex, ey + 46], [ex, ly - 70]], ea, a * ea * .45, 3);
  // la oreja y lo que oye
  const ox = 190, oy = 120; f017_oreja(ox, oy, 1.2, a);
  const dd = ap(u, tD, .3); rr(ox - 62, oy - 150, 124, 74, 24); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(dd); ctx.lineWidth = 4; ctx.stroke();
  T('DA', ox, oy - 112, { z: 50 * rebote(u, tD, .35) * pulso(u, m, .4, .2), w: 800, a: dd });
  // remate: del ojo a la oreja
  flecha(ex + 74, ey + 6, ox - 40, oy - 160, eio(P_(u, m, m + .45)), ap(u, m), 5);
  } finally { ctx.restore(); }
};

// mano vista desde arriba (dedos hacia arriba)
function f017_mano(x, y, s, a, rayas, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (rayas) ctx.setLineDash(rayas); ctx.lineCap = 'round';
  rr(-38, -30, 76, 80, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.stroke();
  for (const [fx, l] of [[-26, 46], [-9, 58], [8, 56], [24, 44]]) { linea(fx, -30, fx, -30 - l, a, 13 / s); ctx.strokeStyle = bg(1); ctx.lineWidth = 6.5 / s; ctx.beginPath(); ctx.moveTo(fx, -32); ctx.lineTo(fx, -28 - l); ctx.stroke(); }
  linea(-38, 20, -64, -12, a, 13 / s); ctx.strokeStyle = bg(1); ctx.lineWidth = 6.5 / s; ctx.beginPath(); ctx.moveTo(-40, 18); ctx.lineTo(-62, -10); ctx.stroke();
  ctx.restore();
}
// pincel
function f017_pincel(x, y, a, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); linea(0, -14, 0, -90, a, 6); rr(-9, -16, 18, 22, 4); ctx.fillStyle = fg(a * .6); ctx.fill(); for (let k = -2; k <= 2; k++) linea(k * 3, 6, k * 4.5, 22, a, 2.5); ctx.restore(); }

// 4 · La mano de goma: la mano real escondida tras una pared; la de goma enfrente; dos pinceles al mismo tiempo; la de goma se «siente».
G.f017_goma = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), suya = eio(P_(u, m, m + .6)), pin = ap(u, m * .55, .3);
  // la persona (desde arriba): cabeza y hombros abajo
  aro(-20, 225, 38, a, 4.5); ctx.beginPath(); ctx.ellipse(-20, 232, 120, 40, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // brazo real hacia su mano escondida (izquierda)
  ctx.beginPath(); ctx.moveTo(-125, 205); ctx.quadraticCurveTo(-170, 120, -175, 70); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4.5; ctx.stroke();
  // la pared
  rr(-100, -200, 18, 320, 5); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // las dos manos
  f017_mano(-175, 20, 1.05, a, null, -.05);
  const gx = 50, gy = 20; f017_mano(gx, gy, 1.05, a * lerp(.7, 1, suya), suya > .5 ? null : [9, 8], .05);
  if (suya > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(85, 205); ctx.quadraticCurveTo(80, 140, gx + 5, 75); ctx.strokeStyle = fg(suya * .6); ctx.lineWidth = 4; ctx.setLineDash([8, 9]); ctx.lineDashOffset = -u * 20; ctx.stroke(); ctx.restore(); }
  // los pinceles, al mismo tiempo
  const sw = Math.sin(u * 5) * 26;
  f017_pincel(-175 + 10, -50 + sw, a * pin, .35); f017_pincel(gx + 10, -50 + sw, a * pin, .35);
  // remate: la sensación sale de la mano de goma
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(gx, gy - 20, 90 + q * 90, suya * (1 - q) * .7, 3, -2.6, -.5); }
  } finally { ctx.restore(); }
};

// luna con cráteres
function f017_luna(x, y, r, a, relleno = .1) { disco(x, y, r, 1, bg(1)); disco(x, y, r, relleno * a); aro(x, y, r, a, 4.5); for (const [cx, cy, cr] of [[-.35, -.2, .18], [.3, .25, .14], [.15, -.42, .1], [-.1, .4, .09]]) aro(x + cx * r, y + cy * r, cr * r, a * .5, 2.5); }

// 5 · La ilusión de la Luna: en el horizonte se ve enorme; se encoge a su tamaño real, igual que la de arriba; ? al final.
G.f017_luna = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), hy = 175, enc = eio(P_(u, m * .55, m * .9)), rem = ap(u, m, .3);
  // la de arriba
  const ux = 150, uy = -165, r0 = 44; f017_luna(ux, uy, r0, a * ap(u, .3));
  // la del horizonte: grande y luego del mismo tamaño
  const lx = -95, R = lerp(118, r0, enc), ly = hy - lerp(R * .55, 150, enc); f017_luna(lx, ly + Math.sin(u * 1.5) * 2, R, a, lerp(.16, .1, enc));
  // edificios del horizonte (tapan la parte de abajo)
  const B = [[-260, 70], [-215, 110], [-160, 60], [-110, 90], [-55, 130], [0, 70], [50, 100], [105, 60], [160, 120], [215, 80]];
  for (const [bx, bh] of B) { rr(bx, hy - bh, 50, bh + 8, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < Math.floor(bh / 30); k++) disco(bx + 25, hy - bh + 18 + k * 28, 4, a * (.3 + .3 * (hash(bx, k) > .5 ? Math.abs(Math.sin(u + k)) : 0))); }
  linea(-275, hy + 8, 275, hy + 8, a, 5);
  // las medidas: el mismo ancho
  const ma = ap(u, m * .85, .3);
  for (const [x, y] of [[lx, ly - R - 26], [ux, uy - r0 - 26]]) { linea(x - r0, y, x + r0, y, ma, 3.5); linea(x - r0, y - 10, x - r0, y + 10, ma, 3.5); linea(x + r0, y - 10, x + r0, y + 10, ma, 3.5); }
  // remate: nadie lo explica del todo
  T('?', 30, -80 + Math.sin(u * 4) * 6, { z: 84 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// báscula de resorte con su carátula
function f017_bascula(x, y, a, ang) { linea(x, -190, x, y - 34, a, 4); disco(x, y, 34, 1, bg(1)); aro(x, y, 34, a, 4.5); for (let k = 0; k < 8; k++) { const an = -Math.PI / 2 + (k - 3.5) * .35; linea(x + Math.cos(an) * 24, y + Math.sin(an) * 24, x + Math.cos(an) * 30, y + Math.sin(an) * 30, a * .6, 2); }
  linea(x, y, x + Math.cos(-Math.PI / 2 + ang) * 26, y + Math.sin(-Math.PI / 2 + ang) * 26, a, 4); disco(x, y, 5, a); }

// 6 · Tamaño y peso: dos cajas en dos básculas que marcan igual; la chica «se siente» con flecha gruesa; la grande da un brinco hacia arriba.
G.f017_peso = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), ang = lerp(-1.1, .5, eoe(P_(u, .3, 1.1))) + Math.sin(u * 3) * .03, sien = eio(P_(u, m * .5, m * .8)), brin = P_(u, m, m + .9);
  linea(-250, -190, 250, -190, a * .7, 4);
  const sX = -125, bX = 115, dy = 34;
  f017_bascula(sX, -135, a, ang); f017_bascula(bX, -135, a, ang);
  T('=', -5, -135, { z: 64 * rebote(u, 1.1, .35), w: 800, a: ap(u, 1.1) * (1 - ap(u, m) * .6) });
  // la caja chica
  const syb = -72 + Math.sin(u * 2.2) * 3; linea(sX, -101, sX, syb, a, 3.5);
  rr(sX - 36, syb, 72, 72, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // la caja grande (al final brinca hacia arriba: esperabas más)
  const salto = -70 * Math.sin(brin * Math.PI) * (1 - brin * .5), byb = -68 + salto + Math.sin(u * 2.2 + 1) * 3; linea(bX, -101, bX, byb, a, 3.5);
  rr(bX - 85, byb, 170, 170, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(bX - 85, byb + 60, bX + 85, byb + 60, a * .4, 2.5, [8, 8]);
  // lo que se siente: flecha gruesa abajo de la chica, flechita bajo la grande
  const pul = 1 + .1 * Math.sin(u * 6); flecha(sX, 38, sX, 38 + 180 * sien * pul, sien > 0 ? 1 : 0, a * sien, 12);
  flecha(bX, byb + 182, bX, byb + 182 + 55 * sien, sien > 0 ? 1 : 0, a * sien * (1 - brin * .8), 4);
  // remate: la mano que esperaba más, sube de golpe
  flecha(bX + 125, 150, bX + 125, 150 - 150 * eio(P_(u, m, m + .35)), 1, ap(u, m), 6);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f017_mullerlyer: [['pop', .1, .3], ['escaner', .35, .25], ['ojo', 'm', .3]],
  f017_adelson: [['papel', .1, .3], ['ojo', .45, .25], ['flash', 'm', .3]],
  f017_mcgurk: [['pulso_grave', .06, .3], ['pop', .35, .3], ['campanilla', .6, .3]],
  f017_goma: [['papel', .15, .25], ['papel', .45, .25], ['latido', 'm', .35]],
  f017_luna: [['viento', .05, .25], ['descenso', .45, .3], ['ojo', 'm', .3]],
  f017_peso: [['metal', .1, .3], ['golpe', .4, .3], ['resorte', 'm', .35]],
});
