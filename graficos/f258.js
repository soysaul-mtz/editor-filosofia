// Gráficos de «6 sabios de la Edad Media que NO conoces» (serie filosofía, bloque D, 12 dic 2026).
// Fuentes: Agustín, Confesiones II.4 · Avicena, De anima I.1 («hombre volante») · Averroes, Discurso decisivo · Maimónides, Mishné Torá, Dones a los pobres 10:7–14 · Abelardo, Sic et non (prólogo) · Guillermo de Tocco, vida de Tomás de Aquino (el «buey mudo» y Alberto Magno).

const f258_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f258_pera = (x, y, s, al, rot = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(10, -24, 10, -8, 16, 4); ctx.bezierCurveTo(26, 22, 14, 34, 0, 34); ctx.bezierCurveTo(-14, 34, -26, 22, -16, 4); ctx.bezierCurveTo(-10, -8, -10, -24, 0, -24); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * al); ctx.fill(); f258_tr(al, 3.5); linea(0, -24, 4, -34, al, 3); ctx.restore(); };

// 1 · Las peras de Agustín: un peral; el joven las arranca y las avienta, una por una, a un cerdo. En m aparece la señal de «prohibido» sobre el árbol y el joven brinca contento.
G.f258_peras = (u, d, m) => {
  ctx.save(); ctx.translate(0, -15); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), GY = 190, proh = ap(u, m, .35), TX = -120, TY = -20;
  linea(-220, GY, 220, GY, a * .4, 3);
  // el peral
  linea(TX, GY, TX, TY + 40, a, 9); linea(TX, TY + 90, TX - 45, TY + 50, a, 5); linea(TX, TY + 80, TX + 40, TY + 40, a, 5);
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const g = i / 40 * TAU_, r = 110 + 10 * Math.sin(g * 7 + u); ctx.lineTo(TX + Math.cos(g) * r, TY + Math.sin(g) * r * .78); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.05); ctx.fill(); f258_tr(a, 4.5);
  // el cerdo
  { const PX = 140, PY = GY; ctx.save(); ctx.translate(PX, PY); ctx.beginPath(); ctx.ellipse(0, -55, 70, 45, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a, 4.5);
    for (const x of [-40, -15, 20, 45]) linea(x, -14, x, 0, a, 5);
    ctx.beginPath(); ctx.ellipse(-82, -62, 16, 20, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a, 4); disco(-86, -68, 3, a); disco(-86, -56, 3, a);
    trazo([[-50, -95], [-40, -118], [-28, -98]], 1, a, 4); disco(-55, -70, 4, a);
    const c = Math.sin(u * 6) * 4; trazo([[70, -65], [84, -72 + c], [92, -60], [82, -54], [90, -44 + c]], 1, a, 3.5);
    if (u > .8) { const mast = Math.abs(Math.sin(u * 10)) * 4; linea(-96, -50 + mast, -82, -46, a * .6, 3); }
    ctx.restore(); }
  // las peras: unas en el árbol, otras volando al cerdo
  const N = 6; for (let i = 0; i < N; i++) { const hx = TX - 70 + (i % 3) * 70, hy = TY - 30 + Math.floor(i / 3) * 60, t0 = .5 + i * (m - .7) / N, q = P_(u, t0, t0 + .5);
    if (q <= 0) f258_pera(hx, hy + Math.sin(u * 2 + i) * 3, .95, a); else if (q < 1) f258_pera(lerp(hx, 90, q), lerp(hy, GY - 30, q) - Math.sin(q * Math.PI) * 120, .95, a, q * 6);
    else f258_pera(62 + (i % 3) * 10 - i * 4, GY - 8 - Math.floor(i / 3) * 14, .55, a * .7, i); }
  // el joven
  { const jx = -5, brinco = proh * Math.abs(Math.sin(u * 7)) * 22; monito(jx, GY - brinco, { s: 1.4, a, brazos: proh > 0 ? 1 : .5 * Math.sin(u * 5), inc: proh > 0 ? 0 : .08 * Math.sin(u * 5) }); }
  // prohibido
  if (proh > 0) { const r = 105 * back(proh); aro(TX, TY, r, proh, 9); const g = Math.PI * .25; linea(TX - Math.cos(g) * r, TY - Math.sin(g) * r, TX + Math.cos(g) * r, TY + Math.sin(g) * r, proh, 9); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(TX, TY, r + q * 50, proh * .35 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 2 · El hombre volante: un hombre flota en la nada, brazos y piernas abiertos, con los ojos vendados; pasan partículas de aire sin tocarlo. En m se enciende una luz en su cabeza, que late: «YO».
G.f258_volante = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), luz = ap(u, m, .45), by = Math.sin(u * 1.4) * 12, rot = Math.sin(u * .9) * .08;
  // aire que pasa
  for (let i = 0; i < 26; i++) { const y = -200 + hash(i, 1) * 400, x = ((hash(i, 2) * 520 + u * (40 + hash(i, 3) * 60)) % 520) - 260, al = a * .35 * (.5 + .5 * Math.sin(u * 2 + i)); if (Math.hypot(x, y - by) < 140) continue; linea(x, y, x + 18, y, al, 2.5); }
  ctx.save(); ctx.translate(0, by); ctx.rotate(rot);
  // cuerpo en estrella: nada se toca
  const L = (x0, y0, x1, y1) => linea(x0, y0, x1, y1, a, 6), ab = Math.sin(u * 1.2) * 6;
  disco(0, -95, 28, 1, bg(1)); aro(0, -95, 28, a, 5);
  L(0, -66, 0, 30); L(0, -50, -95, -95 - ab); L(0, -50, 95, -95 + ab); L(0, 30, -70, 125 + ab); L(0, 30, 70, 125 - ab);
  for (const [x, y] of [[-95, -95 - ab], [95, -95 + ab], [-70, 125 + ab], [70, 125 - ab]]) aro(x, y, 10, a * .5, 2.5);
  // la venda
  rr(-32, -104, 64, 16, 6); ctx.fillStyle = fg(.85 * a); ctx.fill(); linea(30, -96, 48, -88 + Math.sin(u * 3) * 4, a, 4); linea(30, -96, 46, -104 + Math.sin(u * 3 + 1) * 4, a, 4);
  // la luz de «yo existo»
  if (luz > 0) { const p = 1 + .15 * Math.sin(u * 5); disco(0, -84, 9 * p * back(luz), luz); for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(0, -84, 30 + q * 150, luz * .5 * (1 - q), 3); } mono_('YO', 0, 175, luz, 30); }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 3 · El Comentador: un libro grande (Aristóteles) y una pluma que le escribe notas en los márgenes. En m salen dos rayos de dos lados distintos y se juntan en el mismo punto: «=».
G.f258_comentador = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), junta = eio(P_(u, m, m + .7)), sube = eio(P_(u, m - .2, m + .3)), BY = lerp(40, 120, sube), BS = lerp(1, .7, sube);
  // el libro abierto
  ctx.save(); ctx.translate(0, BY); ctx.scale(BS, BS);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -110); ctx.quadraticCurveTo(s * 90, -130, s * 200, -115); ctx.lineTo(s * 200, 110); ctx.quadraticCurveTo(s * 90, 95, 0, 115); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a, 4.5);
    // el texto (renglones en el centro de cada página)
    for (let k = 0; k < 6; k++) linea(s * 55, -70 + k * 28, s * 140, -70 + k * 28, a * .7, 3);
    // las notas al margen que se van escribiendo
    for (let k = 0; k < 6; k++) { const t0 = .3 + (k + (s > 0 ? 6 : 0)) * (m * .7 / 12), q = P_(u, t0, t0 + .3); if (q <= 0) continue; const x0 = s > 0 ? 152 : -188; linea(x0, -78 + k * 28, x0 + 34 * q, -78 + k * 28, a * .9, 2); linea(s > 0 ? 18 : -48, -66 + k * 28, (s > 0 ? 18 : -48) + 30 * q, -66 + k * 28, a * .6, 2); } }
  linea(0, -110, 0, 115, a, 4);
  // la pluma que escribe
  { const k = Math.floor(u / (m * .7 / 12)) % 12, s = k < 6 ? -1 : 1, row = k % 6, fr = (u / (m * .7 / 12)) % 1, px = (s > 0 ? 152 : -188) + 34 * fr, py = -78 + row * 28, pa = a * (1 - sube);
    ctx.save(); ctx.translate(px, py); ctx.rotate(-.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(30, -60, 20, -140); ctx.quadraticCurveTo(-10, -70, 0, 0); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * pa); ctx.fill(); f258_tr(pa, 3.5); ctx.restore(); }
  ctx.restore();
  // dos rayos que se juntan arriba
  if (junta > 0) { const PY = -130; for (const s of [-1, 1]) { const x0 = s * 200, y0 = -40; flecha(x0, y0, s * 30, PY + 10, junta, junta, 5); }
    const g = ap(u, m + .6, .3); disco(0, PY, 12 * back(g), g); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, PY, 20 + q * 50, g * .4 * (1 - q), 3); }
    T('=', 0, PY - 60, { z: 70, w: 800, a: g }); }
  } finally { ctx.restore(); }
};

// 4 · La escalera de Maimónides: ocho escalones que se encienden uno por uno con su número. En m, arriba, la persona ayudada se suelta de la mano y se va caminando sola, con su palomita.
G.f258_escalera = (u, d, m) => {
  ctx.save(); ctx.translate(-10, 0); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), N = 8, sube = P_(u, .3, m), sola = eio(P_(u, m, d - .2)), SW = 44, SH = 40, X0 = -215, Y0 = 200;
  for (let i = 0; i < N; i++) { const x = X0 + i * SW, y = Y0 - (i + 1) * SH, on = sube * N > i + .2; ctx.beginPath(); ctx.moveTo(x, Y0 - i * SH); ctx.lineTo(x, y); ctx.lineTo(x + SW, y); f258_tr(a, 5);
    if (on) { rr(x + 3, y + 4, SW - 6, 10, 3); ctx.fillStyle = fg((i === N - 1 ? .9 : .35) * a); ctx.fill(); }
    mono_(String(i + 1), x + SW / 2, y + 30, a * (on ? 1 : .35), 22); }
  linea(X0, Y0, X0 + N * SW, Y0, a * .4, 3); linea(X0 + N * SW, Y0 - N * SH, X0 + N * SW + 120, Y0 - N * SH, a, 5);
  // los dos que suben juntos (uno ayuda al otro con la mano)
  const k = Math.min(N - 1, Math.floor(sube * N)), fr = (sube * N) % 1, top = sube >= 1;
  const px = top ? X0 + N * SW - 20 : X0 + k * SW + SW * .5 + fr * SW * .5, py = top ? Y0 - N * SH : Y0 - (k + 1) * SH;
  monito(px, py, { s: 1.3, a, brazos: top ? .3 + .5 * sola * Math.abs(Math.sin(u * 5)) : .1 });
  const qx = top ? lerp(px - 40, X0 + N * SW + 100, sola) : px - 40, qy = top ? py : Math.min(Y0, py + SH);
  monito(qx, qy, { s: 1.3, a, brazos: .1, inc: Math.sin(u * 8) * .04 * sola });
  linea(px - 14, py - 50, qx + 14, qy - 50, a * (1 - sola), 4);
  if (sola > 0) { palomita(qx, qy - 150, 22, P_(u, m + .5, m + .9), sola, 7); for (let j = 0; j < 3; j++) { const q = cic_(u, 1.2, j / 3); linea(qx - 30 - q * 30, qy - 40 + j * 12, qx - 50 - q * 30, qy - 40 + j * 12, sola * .5 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 5 · Sí y no: dos columnas de tarjetas, «SÍ» y «NO», unidas por rayos que chocan. En m la cadena de Abelardo: ≈ (duda) → ? (pregunta) → ☀ (verdad), que se va encendiendo.
G.f258_sino = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), cad = P_(u, m, d - .2), baja = eio(P_(u, m - .2, m + .3)), CY = lerp(-20, -120, baja), cs = lerp(1, .7, baja);
  ctx.save(); ctx.translate(0, CY); ctx.scale(cs, cs);
  for (const s of [-1, 1]) { mono_(s < 0 ? 'SÍ' : 'NO', s * 170, -150, a, 30);
    for (let k = 0; k < 3; k++) { const y = -100 + k * 80, at = ap(u, .2 + k * .2 + (s > 0 ? .1 : 0), .25); rr(s * 170 - 70, y, 140, 56, 8); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a * at, 4); linea(s * 170 - 50, y + 20, s * 170 + 50, y + 20, a * at * .6, 3); linea(s * 170 - 50, y + 36, s * 170 + 20, y + 36, a * at * .6, 3); } }
  // rayos que chocan entre tarjetas
  for (let k = 0; k < 3; k++) { const y = -72 + k * 80, t0 = .8 + k * .35, p = P_(u, t0, t0 + .3); if (p <= 0) continue; const ch = Math.sin(u * 20 + k) * 6;
    trazo([[-100, y], [-40, y - 14 + ch], [-10, y + 12], [10, y - 12], [40, y + 14 - ch], [100, y]], p, a * .8, 3.5); if (p >= 1) { const q = cic_(u, 1.5, k / 3); aro(0, y, 10 + q * 24, a * .6 * (1 - q), 2.5); } }
  ctx.restore();
  // la cadena
  if (cad > 0) { const Y = 160, xs = [-160, 0, 160], on = (i) => ap(u, m + i * .55, .3);
    { const o = on(0); const pts = []; for (let i = 0; i <= 20; i++) pts.push([xs[0] - 50 + i * 5, Y - 10 + Math.sin(i * .9 + u * 5) * 8]); trazo(pts, o, o, 5); const p2 = pts.map(([x, y]) => [x, y + 20]); trazo(p2, o, o, 5); }
    { const o = on(1); T('?', xs[1], Y + 4, { z: 90 * back(o) + 4 * Math.sin(u * 4), w: 800, a: o }); }
    { const o = on(2); disco(xs[2], Y, 22 * back(o), o); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .6; linea(xs[2] + Math.cos(g) * 34, Y + Math.sin(g) * 34, xs[2] + Math.cos(g) * (50 + 5 * Math.sin(u * 6 + i)), Y + Math.sin(g) * (50 + 5 * Math.sin(u * 6 + i)), o, 4); } }
    flecha(xs[0] + 60, Y, xs[1] - 45, Y, P_(u, m + .4, m + .65), 1, 4); flecha(xs[1] + 45, Y, xs[2] - 65, Y, P_(u, m + .95, m + 1.2), 1, 4); }
  } finally { ctx.restore(); }
};

// 6 · El buey mudo: un buey grande y callado, con la boca cerrada; a su lado los compañeros se burlan. En m abre la boca y sus mugidos salen en ondas enormes que llegan a un globo terráqueo, que se enciende.
G.f258_buey = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), mu = ap(u, m, .3), GY = 200, BX = -90;
  linea(-260, GY, 260, GY, a * .4, 3);
  // el buey
  { ctx.save(); ctx.translate(BX, 0); const r = 1 + .015 * Math.sin(u * 2);
    rr(-130, 0, 220, 120 * r, 50); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08); ctx.fill(); f258_tr(a, 5);
    for (const x of [-105, -70, 30, 60]) linea(x, 110, x, GY, a, 7);
    const cola = Math.sin(u * 3) * 10; trazo([[-128, 20], [-150, 60 + cola], [-148, 100]], 1, a, 4);
    // cabeza
    const hx = 115, hy = 20, boca = mu * (6 + 6 * Math.abs(Math.sin(u * 5))); ctx.save(); ctx.translate(hx, hy); ctx.rotate(-.1 * mu);
    rr(-40, -50, 80, 100, 30); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a, 5);
    ctx.beginPath(); ctx.ellipse(0, 50, 40, 22 + boca, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f258_tr(a, 4.5); disco(-14, 46, 4, a); disco(14, 46, 4, a);
    if (boca > 1) linea(-24, 60, 24, 60, a, 4); else linea(-20, 62, 20, 62, a, 3.5);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 34, -44); ctx.quadraticCurveTo(s * 80, -50, s * 74, -96); f258_tr(a, 6); ctx.beginPath(); ctx.ellipse(s * 52, -20, 18, 9, s * .4, 0, TAU_); f258_tr(a, 3.5); }
    const parp = Math.abs(Math.sin(u * 1.3)) > .96 ? .1 : 1; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 16, -10, 6, 7 * parp, 0, 0, TAU_); ctx.fillStyle = fg(a); ctx.fill(); }
    ctx.restore(); ctx.restore(); }
  // los compañeros que se burlan (antes de m)
  { const bur = a * (1 - mu); for (let i = 0; i < 2; i++) { const x = 160 + i * 60; monito(x, GY, { s: 1, a: bur, inc: Math.sin(u * 9 + i) * .12, brazos: .6 * Math.abs(Math.sin(u * 9 + i)) }); }
    if (bur > .05) mono_('JA', 190, GY - 140 + Math.sin(u * 8) * 4, bur, 26); }
  // las ondas del mugido y el globo
  if (mu > 0) { const OX = BX + 115, OY = 70; for (let k = 0; k < 4; k++) { const q = cic_(u, .6, k / 4); aro(OX, OY, 40 + q * 260, mu * (1 - q), 5 - q * 2, -.9, .9); }
    const g = ap(u, m + .5, .4); globo(205, -150, 60 * back(g), u * .8, g); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(205, -150, 70 + q * 40, g * .4 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f258_peras: [['whoosh', .25, .25], ['pop', .5, .3], ['error', 'm', .3]],
  f258_volante: [['viento', .05, .3], ['zumbido', 'm', .3]],
  f258_comentador: [['papel', .05, .3], ['teclear', .3, .2], ['campanilla', 'm', .3]],
  f258_escalera: [['pasos', .1, .3], ['subida', .4, .25], ['acierto', 'm', .3]],
  f258_sino: [['glitch', .25, .25], ['interruptor', 'm', .3], ['campanilla', .85, .3]],
  f258_buey: [['pasos', .05, .2], ['pulso_grave', 'm', .4], ['golpe_grave', .85, .3]],
});
