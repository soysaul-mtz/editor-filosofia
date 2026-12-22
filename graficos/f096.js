// Gráficos de «6 cuentos de sabiduría que NO conoces» (serie filosofía, f096, 12 dic 2026).
// Fuentes: el viejo de la frontera y su caballo (Huainanzi, cap. 18), la rana del pozo (Zhuangzi, cap. 17), el conejo y el tronco (Han Feizi, cap. 49), Nasrudín (cuentos sufíes) y las plumas (cuento judío).

// caballo de línea (pies en y, mira a la derecha); cojo = 0..1 una pata trasera rígida
function f096_caballo(x, y, s, a, u, anda = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * 7) * .35 * anda;
  // patas
  const pata = (px, f) => { linea(px, -70, px + Math.sin(p * f) * 18, -36, a, 5); linea(px + Math.sin(p * f) * 18, -36, px + Math.sin(p * f) * 10, 0, a, 5); };
  pata(-50, 1); pata(-34, -1); pata(42, -1); pata(56, 1);
  // cuerpo
  ctx.beginPath(); ctx.ellipse(0, -88, 72, 32, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // cuello y cabeza
  ctx.beginPath(); ctx.moveTo(48, -110); ctx.lineTo(82, -165); ctx.lineTo(118, -140); ctx.lineTo(112, -126); ctx.lineTo(84, -132); ctx.lineTo(66, -82); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  trazo([[80, -164], [84, -182], [92, -160]], 1, a, 4); disco(96, -148, 4, a);
  for (let i = 0; i < 4; i++) linea(56 + i * 7, -122 - i * 12, 46 + i * 7, -114 - i * 12, a * .8, 3);
  // cola
  const cw = Math.sin(u * 4) * 10; trazo([[-70, -98], [-92, -84 + cw * .4], [-100, -50 + cw]], 1, a, 5);
  ctx.restore();
}
// 1 · El caballo del viejo: una balanza de suerte; cuando el hijo se cae baja el lado «−»; cuando llega la guerra y no se lo llevan, baja el «+»; en m aparece «?» y la balanza no deja de ir y venir.
G.f096_caballo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 215, e1 = eio(P_(u, m * .25, m * .4)), e2 = eio(P_(u, m * .65, m * .8)), duda = ap(u, m, .35);
  const ang = lerp(0, -.28, e1) + lerp(0, .56, e2);
  const giro = duda > 0 ? lerp(.28, Math.sin((u - m) * 3.2 + 1.57) * .28, duda) : ang;
  // la balanza
  const cy = -60, L = 170; linea(0, cy, 0, 90, a, 6); trazo([[-60, 100], [0, 82], [60, 100]], 1, a, 5, true);
  ctx.save(); ctx.translate(0, cy); ctx.rotate(giro); linea(-L, 0, L, 0, a, 6); disco(0, 0, 9, a); ctx.restore();
  for (const sgn of [-1, 1]) { const px = Math.cos(giro) * L * sgn, py = cy + Math.sin(giro) * L * sgn; linea(px, py, px - 45, py + 60, a * .7, 3); linea(px, py, px + 45, py + 60, a * .7, 3);
    ctx.beginPath(); ctx.moveTo(px - 55, py + 60); ctx.quadraticCurveTo(px, py + 95, px + 55, py + 60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    const z = 22; linea(px - z, py + 40, px + z, py + 40, a, 6); if (sgn > 0) linea(px, py + 40 - z, px, py + 40 + z, a, 6); }
  // ¿?
  if (duda > 0) T('?', 0, cy - 85 + Math.sin(u * 4) * 6, { z: 90 * rebote(u, m, .4), w: 800, a: a * duda });
  // el caballo pasa abajo
  f096_caballo(-150, piso, .62, a * .8, u, 1);
  linea(-230, piso, 230, piso, a * .45, 3);
  } finally { ctx.restore(); }
};

// rana chiquita (centro x, y)
function f096_rana(x, y, s, a, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (const sg of [-1, 1]) { aro(sg * 16, -22, 11, a, 4); disco(sg * 16, -24, 4.5, a); trazo([[sg * 26, 12], [sg * 44, 22], [sg * 36, 22]], 1, a, 4); }
  const g = .5 + .5 * Math.sin(u * 5); ctx.beginPath(); ctx.ellipse(0, 10, 12 * g, 6 * g, 0, 0, TAU_); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
// tortuga (centro x, y), mira a la izquierda
function f096_tortuga(x, y, s, a, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const px of [-22, 22]) linea(px, 0, px + Math.sin(u * 4) * 4, 16, a, 6);
  ctx.beginPath(); ctx.arc(0, 0, 40, Math.PI, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(-20, -34, -20, 0, a * .5, 2.5); linea(20, -34, 20, 0, a * .5, 2.5); linea(-36, -16, 36, -16, a * .5, 2.5);
  ctx.beginPath(); ctx.ellipse(-52, -8, 14, 10, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); disco(-56, -11, 3, a);
  ctx.restore();
}
// 2 · La rana del pozo: la rana en el fondo ve un circulito de cielo; la tortuga se asoma; en m todo se aleja y el pozo queda chiquito junto a un mar enorme.
G.f096_rana = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), lejos = eio(P_(u, m, m + .8)), tort = ap(u, m * .55, .35), sc = lerp(1, .42, lejos), ox = lerp(0, -140, lejos), oy = lerp(0, 40, lejos);
  // el mar (aparece en m)
  if (lejos > 0) { for (let r = 0; r < 6; r++) { const pts = []; for (let i = 0; i <= 50; i++) { const x = -240 + i * 9.6; pts.push([x, -10 + r * 40 + Math.sin(x / 26 + u * 2.5 + r) * 7]); } trazo(pts, lejos, a * (.65 - r * .07), 3); }
    const sr = 40 * lejos; aro(170, -150, sr, a * lejos, 4); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u * .3; linea(170 + Math.cos(an) * (sr + 10), -150 + Math.sin(an) * (sr + 10), 170 + Math.cos(an) * (sr + 24), -150 + Math.sin(an) * (sr + 24), a * lejos * .7, 3); } }
  ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc);
  // el pozo de ladrillos
  const W = 120, top = -150, bot = 190; ctx.beginPath(); ctx.rect(-W, top, 2 * W, bot - top); ctx.fillStyle = bg(1); ctx.fill();
  for (const s of [-1, 1]) { linea(s * W, top, s * W, bot, a, 6); for (let i = 0; i < 9; i++) { const y = top + 10 + i * 38; linea(s * W, y, s * (W + 40), y, a * .55, 3); linea(s * (W + (i % 2 ? 14 : 28)), y, s * (W + (i % 2 ? 14 : 28)), y + 38, a * .4, 2.5); } linea(s * (W + 40), top, s * (W + 40), bot, a, 5); }
  linea(-W - 40, bot, W + 40, bot, a, 6); rr(-W - 50, top - 18, 2 * W + 100, 18, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // el agua del fondo
  { const pts = []; for (let i = 0; i <= 20; i++) { const x = -W + i * 12; pts.push([x, bot - 20 + Math.sin(x / 15 + u * 3) * 3]); } trazo(pts, 1, a * .6, 3); }
  // el cielito que ve la rana
  aro(0, top - 60, 34, a * (1 - lejos), 3, 0, TAU_, [6, 7]); for (let i = 0; i < 3; i++) disco(-12 + i * 12, top - 62 + (i % 2) * 8, 3 + Math.sin(u * 4 + i), a * (1 - lejos) * .8);
  // rana feliz en el fondo
  f096_rana(0, bot - 45 + Math.abs(Math.sin(u * 3)) * -12 * (1 - lejos), 1.4, a, u);
  // la tortuga en el brocal
  f096_tortuga(W + 10, top - 22, 1.1, a * tort, u);
  ctx.restore();
  } finally { ctx.restore(); }
};

// conejo (centro x, piso y), mira a la derecha
function f096_conejo(x, y, s, a, u, salta) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y - salta); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, -28, 34, 24, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(34, -50, 17, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (const k of [0, 1]) { ctx.save(); ctx.translate(30 + k * 8, -64); ctx.rotate(-.3 + k * .25 + Math.sin(u * 6) * .05); ctx.beginPath(); ctx.ellipse(0, -22, 7, 22, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  disco(40, -52, 3.5, a); aro(-36, -32, 8, a, 3.5);
  ctx.restore();
}
// 3 · El conejo y el tronco: el conejo corre y choca contra el tronco (estrellitas); en m el campesino se sienta junto al tronco con su azadón tirado; el reloj gira y la hierba crece en su milpa.
G.f096_conejo = (u, d, m) => {
  ctx.save(); ctx.scale(1.6, 1.6); ctx.translate(0, -40); try {
  const a = ap(u, .1), piso = 175, tx = -10, corre = P_(u, .1, m * .55), choca = ap(u, m * .55, .15), espera = ap(u, m, .3), crece = eio(P_(u, m, d));
  linea(-170, piso, 170, piso, a * .45, 3);
  // el tronco
  rr(tx - 36, piso - 60, 72, 60, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.ellipse(tx, piso - 60, 36, 10, 0, 0, TAU_); ctx.stroke(); aro(tx, piso - 60, 4, a * .6, 2);
  // el conejo: corre hacia el tronco y cae
  if (choca <= 0) { const cx = lerp(-170, tx - 70, corre), salto = Math.abs(Math.sin(u * 12)) * 30; f096_conejo(cx, piso, 1.1, a, u, salto); }
  else { ctx.save(); ctx.translate(tx - 80, piso); ctx.rotate(Math.PI * .5 * choca); f096_conejo(0, 0, 1.1, a * (1 - .5 * espera), u, 0); ctx.restore();
    for (let i = 0; i < 4; i++) { const an = u * 3 + i / 4 * TAU_, sx = tx - 70 + Math.cos(an) * 40, sy = piso - 100 + Math.sin(an) * 14; T('*', sx, sy + 12, { z: 36, w: 800, a: a * choca * (1 - espera) }); } }
  // el campesino espera sentado (en m)
  if (espera > 0) { const mx = 80, my = piso; ctx.save(); ctx.translate(mx, my); ctx.scale(1.45, 1.45);
    disco(0, -62, 15, a * espera); linea(0, -46, 0, -14, a * espera, 5); linea(0, -14, -24, -14, a * espera, 5); linea(-24, -14, -24, 0, a * espera, 5); linea(0, -36, -18, -24, a * espera, 5); ctx.restore();
    linea(mx + 30, piso, mx + 70, piso - 70, a * espera * .7, 4); linea(mx + 62, piso - 78, mx + 82, piso - 56, a * espera * .7, 5);
    reloj(-115, -80, 45, (u - m) * 8, a * espera); }
  // la milpa sin sembrar: la hierba crece
  for (let i = 0; i < 12; i++) { const x = -165 + i * 30, h = (14 + hash(i, 2) * 30) * crece; if (h < 1) continue; trazo([[x, piso], [x - 6 + Math.sin(u * 2 + i) * 3, piso - h]], 1, a * .6, 3); trazo([[x + 6, piso], [x + 12 + Math.sin(u * 2 + i) * 3, piso - h * .7]], 1, a * .5, 3); }
  } finally { ctx.restore(); }
};

// 4 · La llave de Nasrudín: la casa oscura con la llave que brilla adentro; afuera, el farol con su cono de luz y Nasrudín buscando; en m el cono late y la llave sigue sola en la casa.
G.f096_llave = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 190, rem = ap(u, m, .35);
  linea(-230, piso, 230, piso, a * .45, 3);
  // la casa
  const hx = -135; ctx.beginPath(); ctx.moveTo(hx - 85, piso); ctx.lineTo(hx - 85, piso - 150); ctx.lineTo(hx, piso - 230); ctx.lineTo(hx + 85, piso - 150); ctx.lineTo(hx + 85, piso); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(hx + 25, piso - 85, 40, 85, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // la llave adentro, brillando
  const kx = hx - 30, ky = piso - 80, kb = .5 + .5 * Math.sin(u * 4); aro(kx - 18, ky, 13, a, 4); linea(kx - 5, ky, kx + 30, ky, a, 4.5); linea(kx + 20, ky, kx + 20, ky + 12, a, 4); linea(kx + 30, ky, kx + 30, ky + 14, a, 4);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(kx, ky, 26 + q * 26, a * (.15 + .35 * rem) * (1 - q), 3); }
  // el farol
  const fx = 140; linea(fx, piso, fx, piso - 240, a, 5); linea(fx, piso - 240, fx - 40, piso - 240, a, 4.5); rr(fx - 60, piso - 240, 40, 30, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(fx - 40, piso - 222, 8, a);
  // cono de luz
  ctx.save(); ctx.beginPath(); ctx.moveTo(fx - 54, piso - 210); ctx.lineTo(fx - 26, piso - 210); ctx.lineTo(fx + 60, piso); ctx.lineTo(fx - 140, piso); ctx.closePath(); ctx.fillStyle = fg((.1 + .06 * Math.sin(u * 3) + .06 * rem) * a); ctx.fill(); ctx.restore();
  // Nasrudín agachado, buscando de un lado a otro
  const nx = 10 + Math.sin(u * 1.6) * 40; ctx.save(); ctx.translate(nx, piso); ctx.rotate(.5); ctx.scale(1.3, 1.3);
  disco(0, -74, 15, a); trazo([[-16, -84], [0, -100], [16, -84]], 1, a, 4, true); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5); linea(0, -48, 24, -20 + Math.sin(u * 8) * 6, a, 5); linea(0, -48, 18, -16, a, 5); ctx.restore();
  T('?', nx + 30, piso - 150 + Math.sin(u * 4) * 5, { z: 56, w: 800, a: a * ap(u, .4, .3) });
  } finally { ctx.restore(); }
};

// 5 · Come, abrigo: la mesa; el monito de ropa pobre (parches) no recibe nada (✗); vuelve con abrigo y le sirven el plato; en m la cuchara va del plato al abrigo.
G.f096_abrigo = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(-45, -40); try {
  const a = ap(u, .1), piso = 185, abr = eio(P_(u, m * .5, m * .7)), plato = eio(P_(u, m * .7, m * .92)), cuch = P_(u, m, d), mx = -60;
  linea(-140, piso, 220, piso, a * .45, 3);
  // la mesa
  linea(0, piso - 90, 200, piso - 90, a, 6); linea(25, piso - 90, 25, piso, a, 5); linea(180, piso - 90, 180, piso, a, 5);
  // el plato llega deslizándose
  const px = lerp(200, 60, plato); if (plato > 0) { ctx.beginPath(); ctx.ellipse(px, piso - 100, 40, 9, 0, 0, TAU_); ctx.strokeStyle = fg(a * plato); ctx.lineWidth = 4.5; ctx.stroke(); ctx.beginPath(); ctx.arc(px, piso - 104, 24, Math.PI, 0); ctx.strokeStyle = fg(a * plato); ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 3; i++) { const q = cic_(u, .7, i / 3); trazo([[px - 12 + i * 12, piso - 135 - q * 50], [px - 6 + i * 12, piso - 150 - q * 50], [px - 12 + i * 12, piso - 165 - q * 50]], 1, a * plato * .6 * Math.sin(q * Math.PI), 3); } }
  // ✗ mientras va mal vestido
  tache(60, piso - 160, 22, P_(u, m * .15, m * .3) , a * (1 - abr), 6);
  // el monito
  monito(mx, piso, { s: 1.6, a, brazos: .05 });
  // parches de ropa pobre
  if (abr < 1) { rr(mx - 10, piso - 80, 14, 14, 2); ctx.strokeStyle = fg(a * (1 - abr)); ctx.lineWidth = 2.5; ctx.stroke(); linea(mx - 10, piso - 80, mx + 4, piso - 66, a * (1 - abr) * .6, 2); }
  // el abrigo fino
  if (abr > 0) { const ay = lerp(-140, 0, abr); ctx.save(); ctx.translate(0, ay); ctx.beginPath(); ctx.moveTo(mx - 14, piso - 96); ctx.lineTo(mx - 36, piso - 20); ctx.lineTo(mx + 36, piso - 20); ctx.lineTo(mx + 14, piso - 96); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a * abr); ctx.fill(); ctx.strokeStyle = fg(a * abr); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
    linea(mx, piso - 96, mx, piso - 20, a * abr * .6, 2.5); for (let i = 0; i < 3; i++) disco(mx + 6, piso - 80 + i * 20, 3.5, a * abr); trazo([[mx - 14, piso - 96], [mx, piso - 70], [mx + 14, piso - 96]], 1, a * abr, 3.5); ctx.restore(); }
  // la cuchara: va y viene del plato al abrigo
  if (cuch > 0) { const q = (1 - Math.cos(cic_(u, .9, 0) * TAU_)) / 2, sx = lerp(px - 10, mx + 30, q), sy = lerp(piso - 112, piso - 70, q) - Math.sin(q * Math.PI) * 50; linea(sx, sy, sx + 40, sy - 18, a, 4); ctx.beginPath(); ctx.ellipse(sx - 4, sy + 2, 11, 7, -.4, 0, TAU_); ctx.fillStyle = fg(a * .5); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  } finally { ctx.restore(); }
};

// pluma (centro x, y, ángulo)
function f096_pluma(x, y, an, s, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  linea(-24, 0, 24, 0, a, 3); ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(0, -16, 24, 0); ctx.quadraticCurveTo(0, 16, -18, 0); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
// 6 · Las plumas al viento: la almohada se abre y el viento se lleva las plumas lejos; en m una mano intenta juntarlas y se le escapan.
G.f096_plumas = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); ctx.translate(0, -15); try {
  const a = ap(u, .1), ax = -110, ay = 40, abre = ap(u, m * .35, .2), sopla = P_(u, m * .35, d), mano = ap(u, m, .35);
  // viento
  for (let i = 0; i < 4; i++) { const q = cic_(u, .6, i / 4), y = -160 + i * 70, x = lerp(-230, 230, q); const pts = []; for (let j = 0; j <= 10; j++) pts.push([x - 70 + j * 7, y + Math.sin(j * .7 + u * 4) * 6]); trazo(pts, 1, a * .4 * Math.sin(q * Math.PI), 3); }
  // la almohada
  rr(ax - 80, ay - 48, 160, 96, 34); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  if (abre > 0) { trazo([[ax + 80, ay - 34], [ax + 60, ay - 17], [ax + 80, ay], [ax + 60, ay + 17], [ax + 80, ay + 34]], abre, a, 4); }
  // las plumas que se van: cada una sale en su momento y se aleja
  for (let i = 0; i < 18; i++) { const t0 = m * .35 + i * .12, q = (u - t0) / 2.6; if (q <= 0) continue; const qq = clamp(q, 0, 1.6),
      x = ax + 70 + qq * (260 + hash(i, 1) * 200), y = ay + (hash(i, 2) - .6) * 360 * Math.min(1, qq) + Math.sin(u * 3 + i) * 14; if (x > 290 || y < -280 || y > 280) continue;
    f096_pluma(x, y, Math.sin(u * 2 + i) * .8, 1, a * Math.max(0, 1 - Math.max(0, x - 200) / 90)); }
  // la mano que intenta juntarlas
  if (mano > 0) { const hx = 90 + Math.sin(u * 3) * 35, hy = 150 + Math.cos(u * 2.3) * 15; ctx.save(); ctx.translate(hx, hy);
    const ab = .5 + .5 * Math.sin(u * 5); rr(-26, -28, 52, 58, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * mano); ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 4; i++) { const fx = -19 + i * 12.5, L = [34, 42, 40, 32][i]; linea(fx, -28, fx + (i - 1.5) * 4 * ab, -28 - L, a * mano, 8); }
    linea(-26, 2, -48 - 6 * ab, -22, a * mano, 8); linea(-14, 30, -14, 90, a * mano, 5); linea(14, 30, 14, 90, a * mano, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f096_caballo: [['caida', .25, .3], ['tic', .6, .3], ['vuelta', 'm', .35]],
  f096_rana: [['gota', .1, .3], ['subida', 'm', .35]],
  f096_conejo: [['pasos', .05, .3], ['golpe', .45, .35], ['tictac', 'm', .3]],
  f096_llave: [['pasos', .1, .25], ['interruptor', 'm', .3]],
  f096_abrigo: [['error', .15, .3], ['whoosh', .45, .3], ['pop', 'm', .35]],
  f096_plumas: [['rasgar', .25, .35], ['viento', .35, .35]],
});
