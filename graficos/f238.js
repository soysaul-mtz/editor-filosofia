// Gráficos de «6 preguntas filosóficas que no te dejan dormir» (serie filosofía, bloque D, 12 dic 2026).

const f238_trazar = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f238_manzana = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y - 18 * s); ctx.bezierCurveTo(x + 18 * s, y - 34 * s, x + 44 * s, y - 20 * s, x + 38 * s, y + 8 * s); ctx.bezierCurveTo(x + 32 * s, y + 34 * s, x + 12 * s, y + 42 * s, x, y + 32 * s); ctx.bezierCurveTo(x - 12 * s, y + 42 * s, x - 32 * s, y + 34 * s, x - 38 * s, y + 8 * s); ctx.bezierCurveTo(x - 44 * s, y - 20 * s, x - 18 * s, y - 34 * s, x, y - 18 * s); ctx.closePath(); };

// 1 · ¿Por qué hay algo y no nada?: a la izquierda la nada (un círculo punteado vacío); a la derecha algo (una galaxia que gira y crece). En m, entre los dos, un «?» grande que late.
G.f238_nada = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), R = 112, cy = 10, L = -125, Rx = 125, nace = eio(P_(u, .25, m));
  // la nada
  aro(L, cy, R, a * .7, 3.5, u * .15, u * .15 + TAU_, [8, 12]); mono_('NADA', L, cy + R + 44, a * .8, 26);
  // algo: la galaxia que nace de un punto
  aro(Rx, cy, R, a, 4.5); mono_('ALGO', Rx, cy + R + 44, a, 26);
  ctx.save(); ctx.beginPath(); ctx.arc(Rx, cy, R - 4, 0, TAU_); ctx.clip();
  for (let i = 0; i < 90; i++) { const k = i / 90, brazo = i % 2, r = k * (R - 14) * nace, g = k * 5.2 + brazo * Math.PI + u * .9, x = Rx + Math.cos(g) * r + (hash(i, 1) - .5) * 14 * k, y = cy + Math.sin(g) * r * .8 + (hash(i, 2) - .5) * 14 * k; disco(x, y, lerp(4.5, 2, k), a * (.5 + .5 * hash(i, 3)) * ap(u, .25 + k * .6)); }
  disco(Rx, cy, 9 + 3 * Math.sin(u * 5), a); ctx.restore();
  // la pregunta
  const q = ap(u, m, .35); if (q > 0) { const s = rebote(u, m) * (1 + .05 * Math.sin(u * 5)); ctx.save(); ctx.translate(0, cy - 150); ctx.scale(s, s); T('?', 0, 0, { z: 120, w: 800, a: q }); ctx.restore(); flecha(-20, cy - 70, 20, cy - 70, 1, q * .7, 4); }
  } finally { ctx.restore(); }
};

// 2 · ¿Ves el mismo rojo?: dos cabezas miran la misma manzana; cada una la imagina por dentro distinta (una lisa, otra rayada). En m las dos dicen ROJO y se levanta una pared punteada entre ellas.
G.f238_rojo = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), ay = 160, ent = ap(u, .2, .35), mur = eio(P_(u, m, m + .5));
  // la manzana real, abajo al centro
  f238_manzana(0, ay, 1.5); ctx.fillStyle = bg(1); ctx.fill(); f238_trazar(a, 4.5); linea(0, ay - 26, 6, ay - 48, a, 4); ctx.save(); ctx.translate(16, ay - 44); ctx.rotate(-.5); ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, TAU_); f238_trazar(a, 3); ctx.restore();
  // las dos cabezas, de perfil hacia la manzana
  for (const s of [-1, 1]) { const hx = s * 190, hy = 60; monito(hx, hy + 150, { s: 1.55, a, brazos: -.2 }); disco(hx - s * 9, 93, 4, 1, bg(1));
    for (let k = 0; k < 4; k++) { const q = cic_(u, .9, k / 4 + (s > 0 ? .12 : 0)), x = lerp(hx - s * 26, s * 40, q), y = lerp(93, ay - 4, q); disco(x, y, 3.5, a * .5 * Math.sin(q * Math.PI)); }
    // la burbuja: lo que ve por dentro
    const bx = s * 150, by = -130, br = 78; for (let k = 0; k < 3; k++) disco(lerp(hx, bx, .35 + k * .17) + s * 10, lerp(hy - 50, by + br, .35 + k * .17), 5 + k * 2, a * ent);
    if (ent > 0) { disco(bx, by, br, 1, bg(1)); aro(bx, by, br, a * ent, 4);
      ctx.save(); f238_manzana(bx, by + 4, 1.25 * (1 + .04 * Math.sin(u * 3 + s))); if (s < 0) { ctx.fillStyle = fg(.75 * ent); ctx.fill(); } else { ctx.save(); ctx.clip(); for (let k = -10; k < 10; k++) linea(bx + k * 11 - 60, by - 60, bx + k * 11 + 60, by + 60, ent * .8, 3); ctx.restore(); } f238_manzana(bx, by + 4, 1.25 * (1 + .04 * Math.sin(u * 3 + s))); f238_trazar(a * ent, 4); ctx.restore(); } }
  // en m: los dos le dicen ROJO y una pared los separa
  const r1 = ap(u, m - .05, .3); mono_('ROJO', -75, -10, r1, 26); mono_('ROJO', 75, -10, r1, 26);
  if (mur > 0) { linea(0, lerp(110, -225, mur), 0, 110, a, 5, [12, 10]); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, -70, 20 + q * 40, mur * .3 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 3 · El mismo río: el agua corre; el monito está parado dentro. En m el agua cambia y de él se desprende una copia punteada que el río se lleva: ya no es el mismo.
G.f238_rio = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), top = 40, bot = 200, sale = P_(u, m, d + .3);
  // las orillas
  const ori = (y0, sg) => { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(-270, 270, i / 40), y = y0 + sg * 8 * Math.sin(x * .015); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } f238_trazar(a, 5); ctx.restore(); };
  ori(top, 1); ori(bot, -1);
  // el agua: rayitas que corren a la derecha; en m cambian de forma (otra agua)
  const nueva = ap(u, m, .3);
  for (let i = 0; i < 18; i++) { const x = ((hash(i, 1) * 560 + u * 150) % 560) - 280, y = lerp(top + 22, bot - 22, hash(i, 2)), al = a * .7 * clamp((280 - Math.abs(x)) / 40);
    if (nueva < 1) linea(x, y, x + 34, y, al * (1 - nueva), 3.5); if (nueva > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x + 16, y, 7, 0, TAU_); f238_trazar(al * nueva, 3); ctx.restore(); } }
  // el monito dentro del río
  const mx = -40, my = bot - 30; monito(mx, my, { s: 1.55, a, brazos: -.2 });
  ctx.save(); ctx.beginPath(); ctx.rect(mx - 50, my - 38, 100, 60); ctx.fillStyle = bg(.65); ctx.fill(); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(mx, my - 36, 30 + q * 60, 6 + q * 10, 0, 0, TAU_); f238_trazar(a * .5 * (1 - q), 2.5); ctx.restore(); }
  // la copia que se lleva el río
  if (sale > 0) { const gx = lerp(mx, 260, eio(sale)), gy = my - 4 + Math.sin(u * 3) * 6, al = a * (1 - sale * .8); ctx.save(); ctx.translate(gx, gy); ctx.rotate(sale * .5); ctx.scale(1.55, 1.55); ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.arc(0, -74, 15, 0, TAU_); ctx.moveTo(0, -58); ctx.lineTo(0, -24); ctx.lineTo(-13, 0); ctx.moveTo(0, -24); ctx.lineTo(13, 0); ctx.moveTo(-18, -32); ctx.lineTo(0, -48); ctx.lineTo(18, -32); f238_trazar(al, 3); ctx.restore(); }
  // el contador de baños
  const n = u < m ? '1' : '2', cx = 150, cy = -150; aro(cx, cy, 50, a, 4); T(n, cx, cy + 3, { z: 60, w: 800, a: a * (u < m ? 1 : ap(u, m, .25)) });
  if (u >= m) tache(cx, cy, 70, P_(u, m + .5, m + .8), 1, 6);
  } finally { ctx.restore(); }
};

// 4 · El ciego de Molyneux: unas manos tocan una esfera y un cubo; un ojo cerrado se abre y mira los dos con «?». En m: un tache grande (al principio, no).
G.f238_ciego = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), abre = eio(P_(u, m * .45, m * .45 + .5)), oy = -150, oj = 70;
  // la esfera (izquierda)
  const sx = -150, sy = 120, sr = 75; disco(sx, sy, sr, 1, bg(1)); aro(sx, sy, sr, a, 5);
  ctx.save(); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(sx, sy, sr, Math.max(1, sr * .3), 0, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx, sy, Math.max(1, sr * Math.abs(Math.cos(u * .9))), sr, 0, 0, TAU_); ctx.stroke(); ctx.restore();
  // el cubo (derecha), girando
  const cx = 150, cy = 120, h = 58, yaw = u * .7 + .5, pit = .45, V = [];
  for (const X of [-1, 1]) for (const Y of [-1, 1]) for (const Z of [-1, 1]) { const x1 = X * Math.cos(yaw) - Z * Math.sin(yaw), z1 = X * Math.sin(yaw) + Z * Math.cos(yaw), y1 = Y * Math.cos(pit) - z1 * Math.sin(pit); V.push([cx + x1 * h, cy + y1 * h]); }
  [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => linea(V[i][0], V[i][1], V[j][0], V[j][1], a, 4.5));
  // las manos que tocan (antes de ver)
  const toca = 1 - abre; for (const [x, y, s] of [[sx, sy + sr + 4, -1], [cx, cy + 92, 1]]) { for (let k = 0; k < 4; k++) { const dx = (k - 1.5) * 14, mv = Math.sin(u * 5 + k) * 4; linea(x + dx, y + 40, x + dx * 1.2, y + 6 + mv, a * toca, 4); } }
  // el ojo: cerrado y luego abierto
  ctx.save(); ctx.beginPath(); ctx.moveTo(-oj * 1.4, oy); ctx.quadraticCurveTo(0, oy - oj * abre, oj * 1.4, oy); ctx.quadraticCurveTo(0, oy + oj * lerp(.15, 1, abre) * .9, -oj * 1.4, oy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f238_trazar(a, 5); ctx.clip();
  if (abre > .05) { const mir = Math.sin(u * 2.2) * 26 * abre; aro(mir, oy + 4, 30, a, 4); disco(mir, oy + 4, 13, a); } ctx.restore();
  if (abre < .6) for (let k = 0; k < 5; k++) { const x = (k - 2) * 34; linea(x, oy + oj * .13 + 4, x * 1.15, oy + oj * .13 + 22, a * (1 - abre * 1.6), 3.5); }
  // miradas punteadas y la duda
  if (abre > .5) { linea(-30, oy + 40, sx + 30, sy - sr - 10, a * .5 * abre, 3, [8, 10]); linea(30, oy + 40, cx - 30, cy - h - 30, a * .5 * abre, 3, [8, 10]); }
  const du = ap(u, m * .45 + .5, .3) * (1 - ap(u, m, .3) * .6); if (du > 0) T('?', 0, 90, { z: 96, w: 800, a: du * (1 + .0 * Math.sin(u)) });
  tache(0, 90, 58, P_(u, m + .2, m + .55), 1, 9);
  } finally { ctx.restore(); }
};

// 5 · El árbol que cae: en el bosque un árbol se cae; las ondas del ruido salen punteadas y con «?». En m aparece un ojo que mira y las ondas se vuelven firmes: ser es ser percibido.
G.f238_arbol = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), suelo = 200, tc = Math.max(.5, m * .62), cae = ei(P_(u, .25, tc)), ve = eio(P_(u, m, m + .45));
  linea(-270, suelo, 270, suelo, a * .5, 3);
  const arbol = (x, s, al, rot = 0) => { ctx.save(); ctx.translate(x, suelo); ctx.rotate(rot); ctx.scale(s, s); linea(0, 0, 0, -90, al, 6); ctx.beginPath(); ctx.moveTo(0, -230); ctx.lineTo(55, -80); ctx.lineTo(-55, -80); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f238_trazar(al, 4.5); linea(-30, -130, 30, -130, al * .4, 2.5); ctx.restore(); };
  arbol(-210, .7, a * .5); arbol(-140, .55, a * .4); arbol(190, .6, a * .45);
  // el que cae
  const ax = 20; arbol(ax, .9, a, cae * 1.5);
  if (cae >= 1) for (let k = 0; k < 6; k++) { const q = P_(u, tc, tc + .6), an = -Math.PI + k / 5 * Math.PI; disco(ax + 160 + Math.cos(an) * q * 60, suelo - 10 + Math.sin(an) * q * 40, 4, a * (1 - q)); }
  // las ondas del ruido: punteadas (nadie oye) y firmes cuando alguien percibe
  if (cae >= 1) for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3), r = 36 + q * 110; aro(ax + 130, suelo - 20, r, a * (1 - q) * .8, lerp(3, 5, ve), Math.PI * 1.05, Math.PI * 1.95, ve > .5 ? undefined : [8, 10]); }
  const qq = ap(u, tc + .2, .3) * (1 - ve); if (qq > 0) T('?', ax + 130, -110, { z: 90, w: 800, a: qq });
  // el ojo que percibe
  if (ve > 0) { const ex = -60, ey = -170, s = rebote(u, m); ctx.save(); ctx.translate(ex, ey); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -55, 70, 0); ctx.quadraticCurveTo(0, 55, -70, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f238_trazar(ve, 5); aro(8, 4, 22, ve, 4); disco(8 + Math.sin(u * 2) * 4, 4, 10, ve); ctx.restore();
    for (let k = 0; k < 4; k++) { const q = cic_(u, 1, k / 4); disco(lerp(ex + 50, ax + 120, q), lerp(ey + 20, suelo - 40, q), 4, ve * .6 * Math.sin(q * Math.PI)); } }
  } finally { ctx.restore(); }
};

// 6 · ¿Qué es el tiempo?: un reloj de arena grande; el monito al lado con una burbuja que dice ✓ (lo sé). En m la burbuja se vuelve «?» y la arena se revuelve en espiral.
G.f238_tiempo = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), duda = eio(P_(u, m, m + .4)), hx = 90, hy = 30, W = 100, H = 150;
  // el reloj de arena
  ctx.save(); ctx.beginPath(); ctx.moveTo(hx - W, hy - H); ctx.lineTo(hx + W, hy - H); ctx.bezierCurveTo(hx + W, hy - 50, hx + 12, hy - 30, hx + 12, hy); ctx.bezierCurveTo(hx + 12, hy + 30, hx + W, hy + 50, hx + W, hy + H); ctx.lineTo(hx - W, hy + H); ctx.bezierCurveTo(hx - W, hy + 50, hx - 12, hy + 30, hx - 12, hy); ctx.bezierCurveTo(hx - 12, hy - 30, hx - W, hy - 50, hx - W, hy - H); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f238_trazar(a, 5); ctx.restore();
  linea(hx - W - 20, hy - H, hx + W + 20, hy - H, a, 7); linea(hx - W - 20, hy + H, hx + W + 20, hy + H, a, 7);
  // la arena: arriba baja, abajo sube
  const k = clamp(.15 + u / (d + 2)), arriba = (1 - k) * 110, abajo = k * 110;
  ctx.save(); ctx.beginPath(); ctx.moveTo(hx - 70 * (arriba / 110) - 10, hy - 30 - arriba * .9); ctx.lineTo(hx + 70 * (arriba / 110) + 10, hy - 30 - arriba * .9); ctx.lineTo(hx + 8, hy - 18); ctx.lineTo(hx - 8, hy - 18); ctx.closePath(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(hx - 90, hy + H - 4); ctx.lineTo(hx + 90, hy + H - 4); ctx.lineTo(hx + 20, hy + H - 4 - abajo); ctx.lineTo(hx - 20, hy + H - 4 - abajo); ctx.closePath(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.restore();
  // el chorro: recto; en m los granos se revuelven en espiral
  for (let i = 0; i < 16; i++) { const q = cic_(u, 1.6, i / 16), yy = lerp(hy - 16, hy + H - 10 - abajo, q), sp = duda * 40 * Math.sin(q * Math.PI), an = u * 6 + i; disco(hx + Math.cos(an) * sp, yy + Math.sin(an) * sp * .3, 3.5, a * .9); }
  // el monito y su burbuja
  const mx = -170, my = 190; monito(mx, my, { s: 1.4, a, brazos: lerp(.2, -.4, duda) });
  const bx = -150, by = -105; for (let j = 0; j < 3; j++) disco(lerp(mx + 10, bx, .3 + j * .2), lerp(my - 120, by + 60, .3 + j * .2), 5 + j * 2, a);
  disco(bx, by, 62, 1, bg(1)); aro(bx, by, 62, a, 4.5);
  palomita(bx, by + 4, 28, P_(u, .3, .65), a * (1 - duda), 8);
  if (duda > 0) { const s = rebote(u, m); ctx.save(); ctx.translate(bx, by + 4); ctx.scale(s, s); ctx.rotate(Math.sin(u * 3) * .12); T('?', 0, 0, { z: 84, w: 800, a: duda }); ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f238_nada: [['ascenso', .1, .3], ['ojo', 'm', .35]],
  f238_rojo: [['pop', .08, .3], ['golpe', 'm', .35]],
  f238_rio: [['burbujas', .05, .3], ['viento', 'm', .3]],
  f238_ciego: [['ojo', .3, .3], ['error', 'm', .3]],
  f238_arbol: [['caida', .3, .35], ['golpe_grave', .6, .35], ['ojo', 'm', .3]],
  f238_tiempo: [['tictac', .05, .3], ['vuelta', 'm', .35]],
});
