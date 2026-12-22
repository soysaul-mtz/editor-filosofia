// Gráficos de «6 verdades sobre la suerte que NO conoces» (serie filosofía f029, 12 dic 2026).

// llama (forma de gota) con la base en (x, y)
function f029_llama(x, y, s, a, u) {
  if (a <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = Math.sin(u * 9) * 6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-60, -6, -50, -70, -10 + w, -130); ctx.bezierCurveTo(0, -80, 30, -90, 20, -50); ctx.bezierCurveTo(40, -70, 50, -40, 44, -20); ctx.bezierCurveTo(40, -4, 20, 0, 0, 0); ctx.closePath();
  ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, -6); ctx.bezierCurveTo(-20, -12, -16, -40, 0 + w * .5, -62); ctx.bezierCurveTo(10, -36, 24, -30, 4, -6); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3 / s; ctx.stroke();
  ctx.restore();
}

// 1 · La mano caliente: el monito tira a la canasta; arriba una llama de racha que se tacha (ilusión); remate: la llama vuelve, pero chiquita.
G.f029_mano = (u, d, m) => {
  ctx.save(); ctx.translate(0, -15); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1);
  // la canasta
  const hx = 170, hy = -60; rr(hx - 10, hy - 110, 90, 70, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(hx + 80, hy - 40, hx + 80, 180, a, 6);
  ctx.beginPath(); ctx.ellipse(hx, hy, 44, 11, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 5; k++) linea(hx - 40 + k * 20, hy + 6, hx - 28 + k * 14, hy + 52, a * .5, 2.5);
  linea(-230, 180, 230, 180, a * .5, 3);
  // el tirador
  const per = 1.1, q = cic_(u, 1 / per), n = Math.floor(u / per), mete = hash(n, 7) > .35;
  monito(-170, 180, { s: 1.4, a, brazos: q < .15 ? 1 : .4 });
  // el balón
  const bx0 = -150, by0 = 45, tx = mete ? hx : hx - 70, ty = hy, x = lerp(bx0, tx, q), y = lerp(by0, ty, q) - Math.sin(q * Math.PI) * 110;
  if (q < .85 || mete) { const yy = q > .85 ? lerp(ty, 160, (q - .85) / .15) : y; disco(x, yy, 18, a); aro(x, yy, 18, a, 3); }
  // la fila de tiros
  for (let k = 0; k < 10; k++) { const t = k * per + per * .85; if (u < t) continue; const ok = hash(k, 7) > .35, cx = -135 + k * 30, cy = 212;
    if (ok) disco(cx, cy, 9, a); else aro(cx, cy, 9, a * .7, 3); }
  // la llama de la racha
  const ll = ap(u, .25, .3), tach = P_(u, d * .38, d * .5), vuelve = eio(P_(u, m + .3, m + .8));
  const s = lerp(1, .45, vuelve) * (1 + .04 * Math.sin(u * 7));
  f029_llama(-30, -30, s, a * ll * (1 - tach * .6 * (1 - vuelve)), u);
  tache(-30, -95, 62, tach * (1 - vuelve), a, 9);
  if (vuelve > 0) { aro(-30, 10 - 40 * s, 90, a * vuelve * .5, 3, 0, TAU_, [8, 10]); mono_('PEQUEÑA', -30, 70, a * vuelve, 24); }
  } finally { ctx.restore(); }
};

// boleto de lotería
function f029_boleto(x, y, s, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-60, -36, 120, 72, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(-28, -36, -28, 36, a * .6, 2.5, [5, 6]); T('$', 18, 14, { z: 44, w: 800, a });
  ctx.restore();
}

// 2 · El valor esperado: una balanza; a la izquierda el boleto, a la derecha el premio que se encoge al multiplicarlo por su probabilidad; remate: la balanza cae del lado del boleto.
G.f029_loteria = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .1), encoge = eio(P_(u, d * .25, m * .9)), cae = eio(P_(u, m, m + .6));
  const ang = lerp(lerp(.18, 0, encoge), -.2, cae) + Math.sin(u * 2.5) * .02, px = 0, py = -60, L = 190;
  // el poste
  linea(px, py, px, 170, a, 6); linea(px - 70, 170, px + 70, 170, a, 6); disco(px, py, 10, a);
  const lx = px - Math.cos(ang) * L, ly = py - Math.sin(ang) * L, rx = px + Math.cos(ang) * L, ry = py + Math.sin(ang) * L;
  linea(lx, ly, rx, ry, a, 6);
  for (const [x, y] of [[lx, ly], [rx, ry]]) { linea(x, y, x - 55, y + 90, a * .7, 3); linea(x, y, x + 55, y + 90, a * .7, 3); ctx.beginPath(); ctx.moveTo(x - 70, y + 90); ctx.quadraticCurveTo(x, y + 120, x + 70, y + 90); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); }
  // izquierda: el boleto
  f029_boleto(lx, ly + 56, .9, a);
  // derecha: el premio (bolsa) que se encoge
  const s = lerp(1.25, .22, encoge), bx = rx, by = ry + 88;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.bezierCurveTo(-70, -60, -30, -80, -18, -90); ctx.lineTo(18, -90); ctx.bezierCurveTo(30, -80, 70, -60, 50, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.stroke();
  linea(-22, -92, 22, -92, a, 6 / s); T('$', 0, -28, { z: 52, w: 800, a }); ctx.restore();
  // el «× probabilidad»
  const pr = ap(u, d * .2, .3) * (1 - cae);
  T('×', 150, -200, { z: 60, w: 800, a: a * pr }); mono_('PROBABILIDAD', 150, -150, a * pr, 22);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); linea(150, -130 + q * 30, 150, -120 + q * 30, a * pr * (1 - q), 4); }
  // remate
  const r = ap(u, m + .3, .3); T('−', -150, -175, { z: 110 * rebote(u, m + .3, .35), w: 800, a: a * r });
  } finally { ctx.restore(); }
};

// cisne de perfil mirando a −x; negro = relleno oscuro y borde fuerte
function f029_cisne(x, y, s, a, u, negro) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = Math.sin(u * 3 + x) * 2;
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.bezierCurveTo(-30, 26, 50, 30, 64, -2); ctx.bezierCurveTo(50, -10, 40, -26, 20, -22); ctx.bezierCurveTo(0, -18, -10, -10, -30, 0); ctx.closePath();
  ctx.fillStyle = negro ? bg(1) : fg(.45 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = (negro ? 5 : 3.5) / s; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, -4); ctx.bezierCurveTo(-46, -30 + b, -14, -54, -30, -76); ctx.strokeStyle = negro ? fg(a) : fg(a); ctx.lineWidth = (negro ? 9 : 7) / s; ctx.lineCap = 'round'; ctx.stroke();
  if (negro) { ctx.beginPath(); ctx.moveTo(-24, -4); ctx.bezierCurveTo(-46, -30 + b, -14, -54, -30, -76); ctx.strokeStyle = bg(1); ctx.lineWidth = 3 / s; ctx.stroke(); }
  disco(-32, -80, 9, 1, negro ? bg(1) : fg(.6 * a)); aro(-32, -80, 9, a, 2.5 / s); trazo([[-40, -82], [-56, -76], [-40, -76]], 1, a, 3 / s);
  ctx.restore();
}

// 3 · El cisne negro: una fila de cisnes blancos que pasan y un contador que sube; aparece uno negro; remate: el cisne negro crece y late.
G.f029_cisne = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), llega = P_(u, d * .45, d * .6), crece = eio(P_(u, m, m + .5));
  // el agua
  for (let k = 0; k < 3; k++) { const y = 70 + k * 40; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const x = -260 + i * 520 / 30, yy = y + Math.sin(x * .04 + u * 2 + k) * 5; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.strokeStyle = fg(a * (.5 - k * .12)); ctx.lineWidth = 3; ctx.stroke(); }
  // los blancos desfilan
  const vel = 90, sep = 120, fila = (1 - crece * .7);
  for (let k = 0; k < 8; k++) { const x = 300 - ((u * vel + k * sep) % (sep * 6)); f029_cisne(x, 55, 1, a * fila * clamp((280 - Math.abs(x)) / 40), u + k, false); }
  // contador de blancos
  const n = Math.floor(u * vel / sep) + 3; mono_('BLANCOS: ' + n, 0, -150, a * (1 - crece) * .9, 26);
  // el negro
  if (llega > 0) { const x = lerp(320, 0, eo(llega)), s = lerp(1.2, 2.1, crece); f029_cisne(x, lerp(55, 30, crece), s, a, u, true);
    if (crece > 0) { for (let k = 0; k < 2; k++) aro(x - 10, -40, 150 + k * 30 + cic_(u, .8) * 20, a * crece * (.4 - k * .15), 3); T('!', 170, -110 + Math.sin(u * 4) * 5, { z: 90 * rebote(u, m + .2, .35), w: 800, a: a * ap(u, m + .2) }); } }
  } finally { ctx.restore(); }
};

// carro de perfil mirando a +x con las ruedas en y
function f029_carro(x, y, s, a, u, an = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-80, -14); ctx.lineTo(-80, -40); ctx.lineTo(-44, -44); ctx.lineTo(-22, -74); ctx.lineTo(34, -74); ctx.lineTo(56, -44); ctx.lineTo(84, -38); ctx.lineTo(84, -14); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(6, -70, 6, -46, a * .7, 3); linea(-40, -44, 52, -44, a * .7, 3);
  for (const wx of [-48, 52]) { disco(wx, -10, 17, 1, bg(1)); aro(wx, -10, 17, a, 4.5); const g = u * 8; linea(wx, -10, wx + Math.cos(g) * 12, -10 + Math.sin(g) * 12, a, 3); }
  ctx.restore();
}

// 4 · La suerte moral: dos carros zigzaguean igual (un «=» entre ellos); al de abajo se le cruza alguien y choca; remate: el mazo cae solo sobre él.
G.f029_moral = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), zz = Math.sin(u * 3.2) * .07, avanza = (t) => lerp(-170, 60, eio(P_(t, .1, d * .62)));
  const y1 = -60, y2 = 130;
  for (const y of [y1, y2]) { linea(-260, y + 12, 260, y + 12, a * .6, 3); for (let k = 0; k < 6; k++) { const x = -260 + ((k * 100 - u * 120) % 600 + 600) % 600; linea(x, y + 40, x + 40, y + 40, a * .3, 3); } }
  const cx = avanza(u);
  // el de arriba: sigue sin problema
  f029_carro(cx + (u > d * .62 ? (u - d * .62) * 60 : 0), y1, 1.05, a, u, zz);
  // el de abajo: lo mismo, pero se le cruza alguien
  const cruza = ap(u, d * .35, .3), golpe = ap(u, d * .6, .12);
  f029_carro(cx, y2, 1.05, a, u * (1 - golpe), zz * (1 - golpe));
  monito(170, y2 + 12, { s: 1.1, a: a * cruza * (1 - golpe * .3), inc: golpe * .5, brazos: golpe ? 1 : .2 });
  if (golpe > 0) for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_; linea(150 + Math.cos(an) * 34, y2 - 50 + Math.sin(an) * 34, 150 + Math.cos(an) * (50 + golpe * 14), y2 - 50 + Math.sin(an) * (50 + golpe * 14), a * golpe * (1 - P_(u, d * .6, d * .9) * .5), 4); }
  // «=»: hicieron lo mismo
  const ig = ap(u, d * .15, .3) * (1 - ap(u, m, .3) * .5); T('=', -200, 60, { z: 80, w: 800, a: a * ig });
  // remate: el mazo cae solo sobre el de abajo
  const mz = P_(u, m + .1, m + .35), gol = ap(u, m + .35, .1), mx = cx + 10, my = y2 - 160;
  if (mz > 0) { ctx.save(); ctx.translate(mx + 110, my); ctx.rotate(lerp(-1.1, .25, eio(mz)) - (gol ? Math.sin(P_(u, m + .35, m + .55) * Math.PI) * .1 : 0));
    linea(0, 0, -120, 0, a, 8); rr(-160, -32, 54, 64, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 3; k++) aro(mx - 20, y2 - 90, 30 + k * 20 + P_(u, m + .35, m + .9) * 30, a * gol * (1 - P_(u, m + .35, m + 1)) * .6, 3); }
  } finally { ctx.restore(); }
};

// casita
function f029_casa(x, y, s, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-50, -60); ctx.lineTo(0, -100); ctx.lineTo(50, -60); ctx.lineTo(50, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke();
  rr(-14, -36, 28, 36, 4); ctx.stroke(); ctx.restore();
}

// dado con la cara de arriba en perspectiva sencilla; puntos = 1 a 6
function f029_dado(x, y, r, ang, pts, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(-r, -r, 2 * r, 2 * r, r * .22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[pts];
  for (const [i, j] of P) disco(i * r * .5, j * r * .5, r * .13, a); ctx.restore();
}

// 5 · El sesgo de resultado: la casa se apuesta a un dado; el dado rueda y sale bien (✓ grande); remate: el ✓ se encoge y un sello ✗ cae sobre la decisión.
G.f029_resultado = (u, d, m) => {
  ctx.save(); ctx.translate(0, -30); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .1), rueda = P_(u, d * .15, d * .5), sale = ap(u, d * .5, .25), sello = P_(u, m, m + .3);
  // la casa en la mesa
  linea(-260, 120, 260, 120, a * .6, 4);
  f029_casa(-150, 120, 1.3, a);
  flecha(-70, 40, 10, 40, ap(u, .2, .4), a * .8, 5);
  // el dado rueda
  const g = rueda < 1 ? u * 14 : 0, cara = rueda < 1 ? 1 + Math.floor(hash(Math.floor(u * 10), 3) * 6) : 6, dx = lerp(40, 130, eo(rueda)), dy = 70 - Math.abs(Math.sin(rueda * Math.PI * 3)) * 70 * (1 - rueda);
  f029_dado(dx, dy, 48, g, Math.min(6, cara), a);
  // sale bien
  const ch = lerp(1, .45, eio(P_(u, m, m + .4)));
  if (sale > 0) palomita(150, -150, 60 * ch, sale, a, 12 * ch);
  // remate: el sello cae sobre la decisión
  if (sello > 0) { const k = lerp(2.2, 1, eo(sello)); ctx.save(); ctx.translate(-150, 0); ctx.scale(k, k); ctx.rotate(-.18);
    aro(0, 0, 70, a * sello, 6); tache(0, 0, 34, clamp(sello * 1.5), a * sello, 9); ctx.restore();
    if (sello >= 1) aro(-150, 0, 70 + P_(u, m + .3, m + .8) * 50, a * (1 - P_(u, m + .3, m + .8)) * .6, 3); }
  } finally { ctx.restore(); }
};

// 6 · El periódico de Wiseman: un periódico lleno de fotos; un contador sube; en una página aparece el aviso; remate: un ojo lo encuentra y el contador se detiene.
G.f029_periodico = (u, d, m) => {
  ctx.save(); ctx.translate(0, 35); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), aviso = ap(u, d * .45, .3), ve = ap(u, m, .3);
  // el periódico
  rr(-240, -200, 480, 375, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(0, -200, 0, 180, a * .4, 3);
  for (let k = 0; k < 2; k++) linea(-220 + k * 240, -185, -40 + k * 240, -185, a * .8, 7);
  // las fotos (con su montañita) y las líneas de texto
  const cuenta = Math.min(43, Math.floor(P_(u, .2, m) * 40) + 1);
  const F = [[-220, -160], [-120, -160], [-220, -40], [20, -160], [120, -160], [20, 70], [120, 70]];
  F.forEach(([x, y], k) => { const marcada = k < (cuenta % 8); rr(x, y, 84, 70, 6); ctx.strokeStyle = fg(a * (marcada ? 1 : .6)); ctx.lineWidth = 3.5; ctx.stroke();
    trazo([[x + 10, y + 60], [x + 34, y + 30], [x + 50, y + 46], [x + 62, y + 36], [x + 76, y + 60]], 1, a * .6, 2.5); disco(x + 64, y + 16, 6, a * .5); if (marcada) palomita(x + 70, y + 10, 10, 1, a, 4); });
  for (let k = 0; k < 7; k++) linea(-220, 50 + k * 18, -220 + 160 - hash(k, 2) * 50, 50 + k * 18, a * .35, 3);
  for (let k = 0; k < 3; k++) linea(20, -60 + k * 18, 200 - hash(k, 5) * 40, -60 + k * 18, a * .35, 3);
  // el aviso
  if (aviso > 0) { const k = rebote(u, d * .45, .35); ctx.save(); ctx.translate(110, 0); ctx.scale(k, k); rr(-98, -40, 196, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    mono_('DEJA DE CONTAR', 0, -6, a, 22); mono_('HAY 43', 0, 26, a, 26); ctx.restore(); }
  // el contador (sigue contando hasta que alguien ve el aviso)
  rr(-90, 188, 180, 56, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  T(String(cuenta), 0, 231, { z: 44, w: 800, a: a * (u < m ? .8 + .2 * Math.sin(u * 12) : 1) });
  // remate: el ojo lo encuentra
  if (ve > 0) { const ex = 110, ey = 0; aro(ex, ey, 120 + Math.sin(u * 4) * 5, a * ve, 5); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .3; linea(ex + Math.cos(an) * 132, ey + Math.sin(an) * 132, ex + Math.cos(an) * 150, ey + Math.sin(an) * 150, a * ve * .7, 4); }
    palomita(200, 216, 24, P_(u, m + .3, m + .6), a, 7); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f029_mano: [['golpe', .2, .25], ['tachar', .42, .3], ['chispa', 'm', .3]],
  f029_loteria: [['papel', .1, .25], ['descenso', .35, .25], ['golpe_grave', 'm', .35]],
  f029_cisne: [['gota', .1, .25], ['pulso_grave', .5, .3], ['flash', 'm', .3]],
  f029_moral: [['motor', .05, .25], ['golpe', .6, .3], ['mazo', 'm', .4]],
  f029_resultado: [['caja', .15, .3], ['acierto', .5, .3], ['sello', 'm', .4]],
  f029_periodico: [['pagina', .05, .3], ['notificacion', .45, .3], ['acierto', 'm', .35]],
});
