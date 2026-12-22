// Gráficos de «6 rarezas de tu atención que NO conoces» (serie filosofía, bloque C, f176).

// 1 · Ceguera al cambio: uno pregunta con su mapa (sombrero), otro le explica. Pasa una puerta entre los dos… y del otro lado sale otra persona (sin sombrero, más alta). En la segunda frase: medio círculo lleno, la mitad no lo notó.
G.f176_cambio = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .08), y = 160, pasa = P_(u, d * .25, m * .85), dx = lerp(-330, 330, pasa), cambio = pasa > .5;
  // el que explica (izquierda), con el brazo señalando
  monito(-130, y, { s: 1.5, a, brazos: .6 + .2 * Math.sin(u * 4) });
  // el que pregunta (derecha): antes con sombrero y mapa, después otro
  const s2 = cambio ? 1.7 : 1.45; monito(120, y, { s: s2, a, brazos: cambio ? .1 : .4 });
  const hy = y - 74 * s2 - 15 * s2;
  if (!cambio) { linea(120 - 26, hy + 2, 120 + 26, hy + 2, a, 5); rr(120 - 15, hy - 22, 30, 24, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    ctx.save(); ctx.translate(150, y - 60); rr(-20, -16, 40, 32, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(-6, -16, -6, 16, a * .6, 2); linea(6, -16, 6, 16, a * .6, 2); ctx.restore(); }
  else { aro(120, hy + 10, 7, a, 3); aro(140, hy + 10, 7, a, 3); }   // lentes
  // la puerta que pasa
  if (pasa > 0 && pasa < 1) { rr(dx - 70, y - 270, 140, 280, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke(); disco(dx + 45, y - 130, 8, a);
    for (const k of [-1, 1]) linea(dx + k * 90, y - 140, dx + k * 120, y - 140, a * .5, 3); }
  // remate: la mitad no lo notó
  const r = ap(u, m, .35); if (r > 0) { const cx = 0, cy = -118; aro(cx, cy, 44, a * r, 5); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * eo(P_(u, m, m + .5))); ctx.closePath(); ctx.fillStyle = fg(.55 * a * r); ctx.fill();
    mono_('NO LO NOTÓ', 0, -56, a * r, 22); }
  } finally { ctx.restore(); }
};

// globito de diálogo con garabato (bla bla) o con texto
const f176_globo = (x, y, w, al, txt, rel = 0) => { if (al <= .003) return; rr(x - w / 2, y - 26, w, 52, 18); ctx.fillStyle = bg(1); ctx.fill(); if (rel) { ctx.fillStyle = fg(rel * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 10, y + 26); ctx.lineTo(x - 18, y + 40); ctx.lineTo(x + 4, y + 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  if (txt) mono_(txt, x, y + 1, al, 22); else { const pts = []; for (let i = 0; i <= 16; i++) pts.push([x - w / 2 + 16 + i * (w - 32) / 16, y + Math.sin(i * 1.7) * 7]); trazo(pts, 1, al * .7, 3); } };

// 2 · Efecto cóctel: muchos globitos de ruido alrededor de una cabeza; uno está marcado (la plática que sigues). De pronto un globo dice «TU NOMBRE» y una línea brinca hasta el oído. En la segunda frase un radar gira alrededor de la cabeza.
G.f176_coctel = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), nom = d * .5, salta = ap(u, nom, .3);
  const B = [[-170, -110, 130], [150, -130, 120], [-190, 40, 110], [190, 20, 120], [-120, 170, 120], [140, 170, 110]];
  B.forEach(([x, y, w], i) => { const r = rebote(u, .05 + i * .07, .3); if (r <= 0) return; const sigue = i === 2, nombre = i === 1, jit = Math.sin(u * 7 + i * 2) * 3;
    ctx.save(); ctx.translate(x + jit, y); ctx.scale(r * (nombre ? 1 + .15 * salta : 1), r * (nombre ? 1 + .15 * salta : 1));
    f176_globo(0, 0, nombre && salta > .5 ? 170 : w, a * (sigue ? 1 : nombre ? lerp(.4, 1, salta) : .4), nombre && salta > .5 ? 'TU NOMBRE' : '', sigue ? .2 : nombre ? .25 * salta : 0); ctx.restore(); });
  // la cabeza al centro con su oído
  disco(0, 20, 58, 1, bg(1)); aro(0, 20, 58, a, 5); aro(52, 22, 14, a, 4, -1.4, 1.4);
  // la plática que sigues
  trazo([[-130, 40], [-60, 30]], ap(u, .3), a * .8 * (1 - salta * .5), 4);
  // la línea del nombre
  const ln = eo(P_(u, nom, nom + .35)); if (ln > 0) { trazo([[150, -100], [100, -40], [66, 10]], ln, a, 5); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_; linea(150 + Math.cos(an) * 100, -130 + Math.sin(an) * 40, 150 + Math.cos(an) * 112, -130 + Math.sin(an) * 46, a * entre(u, nom, nom + .7, .1), 3); } }
  T('!', 0, 22, { z: 56, w: 800, a: a * salta * (.7 + .3 * Math.sin(u * 8)) });
  // radar en la segunda frase
  const rd = ap(u, m, .3); if (rd > 0) { const g = u * 3; for (let k = 0; k < 8; k++) aro(0, 20, 90, a * rd * .5 * (1 - k / 8), 4, g - k * .1 - .1, g - k * .1); aro(0, 20, 90, a * rd * .25, 2); }
  } finally { ctx.restore(); }
};

// carita para la mente que divaga
const f176_cara = (x, y, r, al, boca) => { disco(x, y, r, 1, bg(1)); aro(x, y, r, al, 5); disco(x - r * .33, y - r * .2, r * .1, al); disco(x + r * .33, y - r * .2, r * .1, al);
  ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .4, y + r * .32); ctx.quadraticCurveTo(x, y + r * .32 + boca * r * .4, x + r * .4, y + r * .32); ctx.stroke(); ctx.restore(); };

// 3 · Mente que divaga: una carita frente a su tarea; de su cabeza salen burbujas a otra parte (un avión, una casa). Un aro marca casi la mitad del tiempo. En la segunda frase la sonrisa se cae.
G.f176_divaga = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), triste = eio(P_(u, m, m + .5));
  // el aro del tiempo (47 %)
  const cx = -90, cy = 70, R = 110; aro(cx, cy, R, a * .3, 10);
  const lleno = eo(P_(u, .3, m * .9)) * .47; aro(cx, cy, R, a, 10, -Math.PI / 2, -Math.PI / 2 + TAU_ * lleno);
  f176_cara(cx, cy, 62 * (1 + .03 * Math.sin(u * 3)), a, lerp(.7, -.7, triste));
  mono_('47%', cx + 125, cy + 120, a * ap(u, m * .8), 26);
  // la tarea: una hoja frente a la carita
  rr(-280, cy - 40, 60, 80, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke(); for (let k = 0; k < 3; k++) linea(-270, cy - 20 + k * 20, -232, cy - 20 + k * 20, a * .4, 3);
  // burbujas que se van
  for (let k = 0; k < 3; k++) disco(cx + 70 + k * 28, cy - 80 - k * 30 + Math.sin(u * 3 + k) * 3, 8 + k * 4, a * ap(u, .3 + k * .15));
  // la nube a otra parte
  const nb = rebote(u, .8, .4); if (nb > 0) { ctx.save(); ctx.translate(140, -120 + Math.sin(u * 2) * 5); ctx.scale(nb, nb); ctx.beginPath();
    for (const [x, y, r] of [[-60, 10, 42], [-10, -20, 54], [55, 0, 46], [20, 30, 40]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU_); } ctx.strokeStyle = fg(a); ctx.lineWidth = 9; ctx.stroke(); ctx.fillStyle = bg(1); ctx.fill();
    // casita y avioncito dentro
    const sw = Math.sin(u * 2); trazo([[-55, 20], [-55, -5], [-35, -25], [-15, -5], [-15, 20]], 1, a, 4, true);
    ctx.save(); ctx.translate(35 + sw * 12, -5 - sw * 6); ctx.rotate(-.2); linea(-24, 0, 24, 0, a, 5); linea(-4, 0, -14, -16, a, 4); linea(-4, 0, -14, 16, a, 4); linea(-22, 0, -28, -8, a, 4); ctx.restore(); ctx.restore(); }
  // lágrimita al final
  if (triste > 0) { const q = cic_(u, .8); disco(cx + 28, cy + q * 40, 5, a * triste * (1 - q)); }
  } finally { ctx.restore(); }
};

// 4 · El mito de la multitarea: dos pantallas, A y B. El punto de atención brinca de una a otra; en cada brinco cae un cuadrito de tiempo perdido que se apila abajo.
G.f176_multitarea = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), xA = -140, xB = 140, y = -80, per = .75, n = Math.floor(Math.max(0, u - .3) / per), f = (Math.max(0, u - .3) % per) / per, lado = n % 2;
  for (const [x, L] of [[xA, 'A'], [xB, 'B']]) { const on = (x === xA) === (lado === 0); rr(x - 90, y - 70, 180, 140, 12); ctx.fillStyle = bg(1); ctx.fill(); if (on) { ctx.fillStyle = fg(.18 * a); ctx.fill(); } ctx.strokeStyle = fg(a * (on ? 1 : .5)); ctx.lineWidth = 5; ctx.stroke(); T(L, x, y + 2, { z: 64, w: 800, a: a * (on ? 1 : .4) }); linea(x - 20, y + 70, x - 30, y + 95, a * .5, 4); linea(x + 20, y + 70, x + 30, y + 95, a * .5, 4); }
  // el punto que brinca
  const de = lado === 0 ? xA : xB, a_ = lado === 0 ? xB : xA, sal_ = P_(f, .55, 1), px = lerp(de, a_, eio(sal_)), py = y - 110 - Math.sin(sal_ * Math.PI) * 70;
  disco(px, py, 14, a); aro(px, py, 24 + 4 * Math.sin(u * 8), a * .4, 3);
  // la pila de tiempo perdido
  const base = 210, cuantos = Math.min(12, n); for (let i = 0; i < cuantos + 1; i++) { const caer = i < cuantos ? 1 : eio(P_(f, .7, 1)); if (caer <= 0) continue; const col = i % 6, fila = Math.floor(i / 6), tx = -105 + col * 42, ty = lerp(y - 90, base - 22 - fila * 34, caer);
    rr(tx - 17, ty - 14, 34, 28, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); }
  linea(-140, base, 140, base, a * .6, 4); mono_('TIEMPO PERDIDO', 0, base + 30, a * ap(u, d * .4), 22);
  reloj(215, 150, 36, u * 6, a * ap(u, .3));
  } finally { ctx.restore(); }
};

// cochecito de línea
const f176_coche = (x, y, s, al, rel = 0) => { if (al <= .003 || s <= .02) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-50, 10); ctx.lineTo(-50, -8); ctx.lineTo(-30, -10); ctx.lineTo(-16, -30); ctx.lineTo(20, -30); ctx.lineTo(34, -10); ctx.lineTo(50, -6); ctx.lineTo(50, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); if (rel) { ctx.fillStyle = fg(rel * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  linea(2, -30, 2, -10, al * .7, 3 / s); for (const k of [-28, 28]) { disco(k, 12, 11, 1, bg(1)); aro(k, 12, 11, al, 4 / s); } ctx.restore(); };

// 5 · Ilusión de frecuencia: te compras un coche (llavecita y palomita). Abajo, una calle llena de coches; en la segunda frase los que son como el tuyo se encienden por todas partes.
G.f176_frecuencia = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), sube = eio(P_(u, m * .55, m * .9)), bx = 0, by = lerp(-20, -175, sube), bs = lerp(2.3, 1.15, sube);
  f176_coche(bx + Math.sin(u * 2.5) * 6, by + Math.abs(Math.sin(u * 9)) * -3, bs * rebote(u, .1, .35), a, .55);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.6, k / 3), yy = by - 20 * bs + k * 18 * bs; linea(bx - 60 * bs - 20 - q * 60, yy, bx - 60 * bs - 40 - q * 60, yy, a * (1 - q) * .7 * (1 - sube), 4); }
  for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u * 1.2, R = 95 * bs; disco(bx + Math.cos(an) * R, by - 10 * bs + Math.sin(an) * R * .55, 4, a * .5 * (1 - sube) * ap(u, m * .35)); }
  palomita(bx + 75 * bs, by - 30 * bs, 18, P_(u, m * .35, m * .35 + .3), a, 7);
  // la calle con 12 coches (4 como el tuyo)
  const mios = [1, 4, 6, 10], cal = ap(u, m * .6, .35);
  for (let i = 0; i < 12; i++) { const c = i % 4, f = Math.floor(i / 4), x = -180 + c * 120 + (f % 2) * 30 + Math.sin(u * 1.5 + i) * 6, y = -40 + f * 95, s = .95 * ap(u, m * .55 + i * .03, .3); if (s <= 0) continue;
    const mio = mios.includes(i), br = mio ? ap(u, m + mios.indexOf(i) * .15, .3) : 0;
    f176_coche(x, y, s, a * (mio ? lerp(.45, 1, br) : .4) * cal, .55 * br);
    if (br > 0) aro(x, y - 8, 64 + 4 * Math.sin(u * 6 + i), a * br * .6, 3); }
  } finally { ctx.restore(); }
};

// 6 · Foco en el arma: el asaltante con su pistola; la mirada del testigo (un círculo de luz) se queda pegada en el arma. La cara se vuelve punteada y le sale un «?».
G.f176_arma = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), rem = d * .55, borra = eio(P_(u, rem, rem + .6)), x = -40, y = 200;
  // el cuerpo
  linea(x, y - 150, x, y - 70, a, 6); linea(x, y - 70, x - 25, y, a, 6); linea(x, y - 70, x + 25, y, a, 6); linea(x, y - 135, x - 35, y - 95, a, 6);
  // brazo con la pistola
  linea(x, y - 135, x + 110, y - 150, a, 6); const gx = x + 115, gy = y - 152; ctx.save(); ctx.translate(gx, gy); ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-8, -14); ctx.lineTo(70, -14); ctx.lineTo(70, 6); ctx.lineTo(14, 6); ctx.lineTo(8, 34); ctx.lineTo(-10, 34); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  // la cara: entera al principio, luego punteada con «?»
  const hx = x, hy = y - 190; disco(hx, hy, 40, 1, bg(1)); aro(hx, hy, 40, a * lerp(1, .5, borra), 5, 0, TAU_, borra > .05 ? [8 * borra + 2, 10 * borra] : null);
  disco(hx - 14, hy - 6, 5, a * (1 - borra)); disco(hx + 14, hy - 6, 5, a * (1 - borra)); linea(hx - 12, hy + 16, hx + 12, hy + 16, a * (1 - borra), 4); linea(hx - 40, hy - 18, hx + 40, hy - 18, a * (1 - borra), 6);
  T('?', hx, hy + 2, { z: 54, w: 800, a: a * borra * (.75 + .25 * Math.sin(u * 5)) });
  // la mirada del testigo: ojo a la derecha y un foco de luz en el arma
  const ox = 180, oy = -110; ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ox - 40, oy); ctx.quadraticCurveTo(ox, oy - 30, ox + 40, oy); ctx.quadraticCurveTo(ox, oy + 30, ox - 40, oy); ctx.stroke(); ctx.restore();
  const mira = ap(u, d * .2, .3); disco(ox - 10 * mira, oy + 6 * mira, 11, a);
  const fx = gx + 30 + Math.sin(u * 3) * 4, fy = gy + 4 + Math.cos(u * 2.4) * 3; if (mira > 0) { linea(ox - 30, oy + 12, fx + 50, fy - 20, a * mira * .35, 2.5, [6, 8]); aro(fx, fy, 62 + 4 * Math.sin(u * 5), a * mira, 4); aro(fx, fy, 74, a * mira * .3, 2); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f176_cambio: [['viento', .3, .3], ['ojo', 'm', .3]],
  f176_coctel: [['burbujas', .05, .25], ['notificacion', .5, .35], ['radar', 'm', .3]],
  f176_divaga: [['pop', .15, .3], ['viento', .4, .25], ['descenso', 'm', .3]],
  f176_multitarea: [['clic', .15, .25], ['tictac', .4, .3], ['caida', .7, .3]],
  f176_frecuencia: [['acierto', .2, .3], ['pop', 'm', .3], ['campanilla', .85, .3]],
  f176_arma: [['latido', .15, .3], ['ojo', .55, .3]],
});
