// Gráficos de «Las 6 leyes de la memoria que NO conoces» (serie filosofía, bloque C, f173).

// tarjetita con una sílaba
const f173_tarjeta = (x, y, txt, al, s = 1, relleno = 0) => { if (al <= .003 || s <= .02) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-48, -26, 96, 52, 8); ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  if (txt) mono_(txt, 0, 1, al, 24); ctx.restore(); };

// 1 · Curva del olvido: tarjetas con sílabas sin sentido arriba; la curva cae y al «1 DÍA» ya quedó abajo de la mitad. Las tarjetas se apagan con ella.
G.f173_olvido = (u, d) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .08), X0 = -190, X1 = 200, Y0 = -40, Y1 = 170, H = Y1 - Y0, f = q => .34 + .66 * Math.exp(-q * 9);   // q: 0→1 del eje
  const avan = eio(P_(u, .25, d * .72)), rem = d * .62;
  // ejes
  linea(X0, Y1, X1 + 10, Y1, a * .8, 4); linea(X0, Y1, X0, Y0 - 20, a * .8, 4);
  mono_('100%', X0 - 2, Y0 - 42, a * ap(u, .2), 22);
  linea(X0, Y0 + H * .5, X1, Y0 + H * .5, a * .35 * ap(u, rem), 2.5, [8, 10]); mono_('50%', X1 - 10, Y0 + H * .5 - 22, a * ap(u, rem), 22);
  const xDia = X0 + (X1 - X0) * .28; linea(xDia, Y1 - 10, xDia, Y1 + 10, a * ap(u, rem), 4); mono_('1 DÍA', xDia, Y1 + 34, a * ap(u, rem), 22);
  // la curva
  const pts = []; for (let i = 0; i <= 60; i++) { const q = i / 60; if (q > avan) break; pts.push([X0 + (X1 - X0) * q, Y1 - H * f(q)]); }
  if (pts.length > 1) trazo(pts, 1, a, 6);
  const qn = Math.max(0, Math.min(avan, 1)), px = X0 + (X1 - X0) * qn, py = Y1 - H * f(qn); disco(px, py, 11, a); aro(px, py, 20 + 4 * Math.sin(u * 6), a * .45, 3);
  // marca del día 1
  const pd = ap(u, rem, .35); if (pd > 0) { const yy = Y1 - H * f(.28); aro(xDia, yy, 22 + 3 * Math.sin(u * 5), a * pd, 4); T('< 50%', xDia + 90, yy - 30, { z: 40, w: 800, a: a * pd * (.75 + .25 * Math.sin(u * 4)) }); }
  // las sílabas: se apagan con la curva
  const S = ['DAX', 'BUP', 'ZOL', 'KEF'], apaga = f(qn);
  S.forEach((s, i) => { const r = rebote(u, .08 + i * .08, .3); const x = -150 + i * 100, y = -125 + Math.sin(u * 2 + i) * 4, al = a * clamp((apaga - .34) / .66 * 1.15 - (i % 2 ? .15 : 0) + .1, .15, 1);
    f173_tarjeta(x, y, s, al, r * .95); });
  } finally { ctx.restore(); }
};

// bloque de estudio
const f173_bloque = (x, y, w, h, al, relleno = .25) => { if (al <= .003) return; rr(x - w / 2, y - h, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); };

// 2 · Repaso espaciado: arriba, toda la pila «de golpe» en la última noche; abajo, un bloquecito cada día. Al final la pila se derrumba y los bloquecitos quedan unidos por una cadena que brilla.
G.f173_espaciado = (u, d) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .08), N = 5, xs = i => -180 + i * 90, rem = d * .62;
  // los días
  for (let i = 0; i < N; i++) { const q = ap(u, .1 + i * .06); mono_('D' + (i + 1), xs(i), 205, a * q * .8, 22); linea(xs(i) - 36, 178, xs(i) + 36, 178, a * q * .6, 3); linea(xs(i) - 36, -10, xs(i) + 36, -10, a * q * .4, 3); }
  mono_('DE GOLPE', 40, -110, a * ap(u, .2), 22); mono_('ESPACIADO', -110, 95, a * ap(u, .35), 22);
  // la pila de golpe (último día), se derrumba en el remate
  const cae = P_(u, rem, rem + .8);
  for (let k = 0; k < 4; k++) { const s = rebote(u, .25 + k * .12, .3); if (s <= 0) continue; const dx = cae * (k - 1.5) * 50 * (1 + k * .3), dy = ei(cae) * (40 + k * 25), giro = cae * (k % 2 ? .6 : -.5);
    ctx.save(); ctx.translate(xs(4) + dx, -10 - k * 40 + dy - 20); ctx.rotate(giro); ctx.scale(s, s); f173_bloque(0, 20, 72, 36, a * lerp(1, .3, cae), .3); ctx.restore(); }
  // los bloquecitos de cada día
  for (let i = 0; i < N; i++) { const s = rebote(u, d * (.15 + i * .08), .3); if (s <= 0) continue; ctx.save(); ctx.translate(xs(i), 178); ctx.scale(s, s); f173_bloque(0, 0, 60, 34, a, lerp(.2, .55, ap(u, rem + .2))); ctx.restore(); }
  // la cadena
  const ca = eo(P_(u, rem + .1, rem + .7)); if (ca > 0) { trazo([[xs(0), 140], [xs(4), 140]], ca, a, 4); for (let i = 0; i < N; i++) if (ca * (N - 1) >= i - .01) disco(xs(i), 140, 7 + 2 * Math.sin(u * 6 + i), a); }
  palomita(xs(4) + 70, 110, 22, P_(u, rem + .6, rem + .9), a, 7);
  tache(xs(4) + 70, -110, 20, P_(u, rem + .4, rem + .7), a, 7);
  } finally { ctx.restore(); }
};

// libro de línea: ab = 0 cerrado, 1 abierto; centrado en (x, y)
const f173_libro = (x, y, s, ab, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const w = 110, h = 150, k = Math.cos((1 - ab) * Math.PI / 2);   // ancho visible de la tapa derecha
  // página izquierda
  rr(-w, -h / 2, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 5; i++) linea(-w + 18, -h / 2 + 28 + i * 24, -18, -h / 2 + 28 + i * 24, al * .5 * ab, 3);
  // tapa derecha que gira sobre el lomo
  const ww = w * k - (1 - k) * w; ctx.beginPath(); ctx.rect(Math.min(0, ww), -h / 2, Math.abs(ww), h); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
  if (ww > 20) for (let i = 0; i < 5; i++) linea(18, -h / 2 + 28 + i * 24, ww - 18, -h / 2 + 28 + i * 24, al * .5, 3);
  else if (ww < -20) { ctx.fillStyle = fg(.15 * al); ctx.fill(); }
  linea(0, -h / 2, 0, h / 2, al, 5); ctx.restore(); };
// cabeza de perfil mirando a la derecha, con el cerebro adentro; br = 0..1 qué tan marcado
const f173_cabeza = (x, y, s, al, br) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 120); ctx.lineTo(-40, 70); ctx.bezierCurveTo(-100, 40, -100, -110, 0, -110); ctx.bezierCurveTo(70, -110, 95, -60, 90, -15); ctx.lineTo(110, 20); ctx.lineTo(90, 28); ctx.lineTo(92, 60); ctx.bezierCurveTo(90, 78, 70, 80, 45, 76); ctx.lineTo(45, 120);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.stroke();
  // surco del cerebro: se marca con br
  const pts = []; for (let i = 0; i <= 40; i++) { const q = i / 40; pts.push([-50 + q * 100, -35 + Math.sin(q * 12) * 16 - q * 10]); }
  trazo(pts, 1, al * (.25 + .75 * br), (2 + 6 * br) / s);
  ctx.restore(); };

// 3 · Efecto de prueba: el libro se cierra; de la cabeza sale la idea una y otra vez (flechas hacia afuera) y cada vez el surco del cerebro se marca más.
G.f173_prueba = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), cierra = eio(P_(u, .2, m * .45)), mueve = eio(P_(u, m * .4, m * .7));
  f173_libro(lerp(0, -150, mueve), lerp(0, 60, mueve), lerp(1.2, .75, mueve), 1 - cierra, a);
  mono_('CERRADO', -150, 175, a * ap(u, m * .55), 22);
  // la cabeza que recuerda
  const ca = ap(u, m * .55, .35), saca = P_(u, m * .6, d * .95), veces = Math.floor(saca * 4 + 1e-6), br = clamp(saca * 1.1);
  f173_cabeza(120, 10, 1.15, a * ca, br);
  if (ca > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); const an = -1.1 + k * .45; flecha(120 + Math.cos(an) * 90, -40 + Math.sin(an) * 90, 120 + Math.cos(an) * (130 + q * 60), -40 + Math.sin(an) * (130 + q * 60), 1, a * ca * (1 - q) * .8, 4); }
  // contador de veces
  for (let k = 0; k < 3; k++) disco(70 + k * 50, 200, 9, a * ap(u, m * .6 + (k + 1) * (d * .95 - m * .6) / 4, .2) * (.8 + .2 * Math.sin(u * 5 + k)));
  palomita(250, -160, 24, P_(u, m + .3, m + .6), a, 8);
  } finally { ctx.restore(); }
};

// 4 · Efecto de producción: dos renglones de palabras. «SILENCIO» se va borrando; «VOZ ALTA» lleva su onda de sonido abajo y se queda marcado.
G.f173_vozalta = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .6, ancho = [70, 46, 90, 58, 40];
  const renglon = (y, al, lee) => { let x = -140; ancho.forEach((w, i) => { const q = ap(u, .15 + i * .07); rr(x, y - 14, w * q, 28, 8); ctx.fillStyle = fg(al * (i < lee ? .7 : .3)); ctx.fill(); x += w + 16; }); };
  // la boca cerrada y la boca abierta
  const bocaY1 = -110, bocaY2 = 80;
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(-200, bocaY1, 30, 4, 0, 0, TAU_); ctx.stroke();
  const ab = 14 + 10 * Math.abs(Math.sin(u * 9)); ctx.beginPath(); ctx.ellipse(-200, bocaY2, 30, ab, 0, 0, TAU_); ctx.stroke(); ctx.restore();
  mono_('SILENCIO', -200, bocaY1 - 50, a * ap(u, .2), 22); mono_('VOZ ALTA', -200, bocaY2 - 58, a * ap(u, .3), 22);
  const lee = clamp(u / (rem) * 5, 0, 5), borra = eio(P_(u, rem, rem + .7));
  renglon(bocaY1, a * lerp(1, .18, borra), lee); renglon(bocaY2, a, lee);
  // la onda de sonido debajo de «voz alta»
  const pts = []; for (let i = 0; i <= 80; i++) { const q = i / 80, x = -140 + q * 360; pts.push([x, bocaY2 + 60 + Math.sin(q * 40 - u * 12) * 18 * Math.sin(q * Math.PI) * (.6 + .4 * Math.sin(u * 3))]); }
  trazo(pts, eo(P_(u, .2, .8)), a * .8, 3);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); aro(-200, bocaY2, 40 + q * 40, a * (1 - q) * .5, 3, -.6, .6); }
  // remate
  if (borra > 0) { rr(-160, bocaY2 - 36, 400, 130, 16); ctx.strokeStyle = fg(a * borra * (.7 + .3 * Math.sin(u * 5))); ctx.lineWidth = 3; ctx.stroke(); }
  palomita(245, bocaY2 - 60, 22, P_(u, rem + .3, rem + .6), a, 7);
  } finally { ctx.restore(); }
};

// 5 · Primero y último: una fila de nueve tarjetas; las de en medio se deshacen en polvo y solo quedan las orillas. Abajo la curva en U.
G.f173_posicion = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), N = 7, xs = i => -207 + i * 69, borra = eio(P_(u, m - .1, m + .7));
  // curva en U
  const curv = q => { const z = (q - .5) * 2; return .25 + .75 * Math.pow(Math.abs(z), 2.2); };
  const pts = []; for (let i = 0; i <= 40; i++) { const q = i / 40; pts.push([xs(0) + q * (xs(N - 1) - xs(0)), 190 - 150 * curv(q)]); }
  trazo(pts, eio(P_(u, d * .25, m * .95)), a * .9, 5);
  linea(xs(0) - 20, 200, xs(N - 1) + 20, 200, a * .5, 3);
  for (let i = 0; i < N; i++) { const r = rebote(u, .1 + i * .07, .3); if (r <= 0) continue; const orilla = i < 2 || i > N - 3, q = orilla ? 0 : borra * (1 - Math.abs(i - 3) * .12);
    const y = -110 + Math.sin(u * 2 + i) * 3 - q * 20, al = a * (1 - q);
    ctx.save(); ctx.translate(xs(i), y); ctx.scale(r, r); rr(-29, -40, 58, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); if (orilla) { ctx.fillStyle = fg(a * .3 * ap(u, d * .3)); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); T(String(i + 1), 0, 2, { z: 34, w: 800, a: al }); ctx.restore();
    if (q > 0 && q < 1) for (let k = 0; k < 6; k++) { const h = hash(i, k, 3); disco(xs(i) - 24 + h * 48, y + 30 + q * (40 + 60 * hash(i, k, 7)), 3, a * q * (1 - q) * 3); } }
  // las orillas brillan
  const br = ap(u, d * .3); for (const i of [0, N - 1]) aro(xs(i) + (i ? -34 : 34), -110, 78 + 5 * Math.sin(u * 5), a * br * .5, 3);
  mono_('?', 0, -10, a * ap(u, m + .3) * (.6 + .4 * Math.sin(u * 6)), 40);
  } finally { ctx.restore(); }
};

// 6 · Dormir para recordar: el monito duerme bajo la luna y las tarjetas del día entran a un cajón que se cierra. En el remate se ve el desvelo: el reloj marca las 3 y las tarjetas se salen.
G.f173_dormir = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), des = eio(P_(u, m - .1, m + .4));
  // la cama
  const cy = 150; rr(-230, cy - 20, 270, 40, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(-230, cy - 60, -230, cy + 60, a, 6); linea(40, cy - 20, 40, cy + 60, a, 6);
  // el que duerme (o el que se desvela, sentado)
  const sent = des;
  disco(-190, lerp(cy - 40, cy - 110, sent), 20, 1, bg(1)); aro(-190, lerp(cy - 40, cy - 110, sent), 20, a, 5);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-170, cy - 30); ctx.bezierCurveTo(-120, lerp(cy - 70, cy - 60, sent), -10, lerp(cy - 60, cy - 40, sent), 20, cy - 25); ctx.lineTo(20, cy - 20); ctx.lineTo(-170, cy - 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (sent > .3) { linea(-190, cy - 88, -190, cy - 40, a * sent, 5); for (let k = 0; k < 3; k++) { const q = cic_(u, 1.4, k / 3); linea(-215 - q * 12, cy - 110 - 18 + k * 18, -228 - q * 12, cy - 110 - 22 + k * 18, a * sent * (1 - q), 3); } }
  // zetas
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); T('z', -150 + q * 50, cy - 80 - q * 110, { z: 26 + q * 18, w: 800, a: a * (1 - des) * Math.sin(q * Math.PI) }); }
  // luna o reloj
  const lx = -60, ly = -85; if (des < 1) { const al = a * (1 - des), bb = 1 + .04 * Math.sin(u * 2); disco(lx, ly, 42 * bb, al * .85); disco(lx + 20, ly - 14, 36 * bb, 1, bg(1)); for (let k = 0; k < 4; k++) { const tw = .4 + .6 * Math.abs(Math.sin(u * 2 + k * 1.7)); disco(lx + [-70, 50, 80, -100][k], ly + [-40, -60, 20, 30][k], 4, al * tw); } }
  if (des > 0) { reloj(lx, ly, 44 * rebote(u, m - .1, .35), Math.PI * 2 * 3 / 12 * 12 + Math.sin(u * 20) * .05, a * des); mono_('3:00', lx + 90, ly, a * des, 26); for (let k = 0; k < 2; k++) { const q = cic_(u, 2, k / 2); aro(lx, ly, 50 + q * 14, a * des * (1 - q) * .6, 3); } }
  // el cajón
  const kx = 170, ky = 20, abre = des;
  rr(kx - 80, ky - 50, 160, 100, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // tarjetas que entran
  for (let k = 0; k < 4; k++) { const t0 = .25 + k * (m * .65) / 4, q = eio(P_(u, t0, t0 + .6)); if (q <= 0) continue;
    const sale = eo(P_(u, m + k * .15, m + .8 + k * .15));
    let x = lerp(kx - 60 + k * 40, kx, q), y = lerp(-140, ky - 55, q), s = lerp(.8, .5, q), al = a * lerp(1, .2, q);
    if (sale > 0) { x = kx + (k - 1.5) * 55 * sale; y = ky - 50 - sale * (40 + k * 18); al = a * (1 - sale * .8) * .9; s = .55; }
    if (q < 1 || sale > 0) f173_tarjeta(x + (sale > 0 ? 0 : 0), y, '', al, s, .2); }
  // la tapa del cajón
  const tapa = 1 - abre; ctx.save(); ctx.strokeStyle = bg(1); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(kx - 40, ky - 50); ctx.lineTo(kx + 40, ky - 50); ctx.stroke(); ctx.restore(); linea(kx - 44, ky - 44, kx + 44, ky - 44, a * .6, 3);
  if (abre > 0) for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * .35; linea(kx + Math.cos(an) * 110, ky + Math.sin(an) * 110, kx + Math.cos(an) * 130, ky + Math.sin(an) * 130, a * abre * (.5 + .5 * Math.sin(u * 12 + k)), 3); }
  if (tapa > .9) { const br = ap(u, m * .9, .3); aro(kx, ky, 100 + 4 * Math.sin(u * 5), a * br * .45 * (1 - des), 3); }
  disco(kx, ky + 15, 7, a);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f173_olvido: [['pop', .05, .3], ['descenso', .3, .3], ['sello', .62, .3]],
  f173_espaciado: [['pop', .15, .3], ['caida', .62, .35], ['acierto', .75, .3]],
  f173_prueba: [['puerta', .12, .3], ['subida', 'm', .25], ['acierto', .85, .3]],
  f173_vozalta: [['pagina', .05, .3], ['radar', .3, .25], ['acierto', .62, .3]],
  f173_posicion: [['pop', .05, .3], ['rasgar', 'm', .3]],
  f173_dormir: [['papel', .2, .3], ['cierre_metal', .55, .3], ['tictac', 'm', .3]],
});
