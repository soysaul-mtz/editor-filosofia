// Gráficos de «6 enigmas de la memoria que NO conoces» (serie filosofía f016, 12 dic 2026).

// arco de recuerdo entre dos puntos, que se va dibujando (p de 0 a 1)
function f016_arco(x0, y0, x1, y1, h, p, a, lw = 4, rayas) {
  if (p <= 0 || a <= .003) return; const N = 40, pts = [];
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push([lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * h]); }
  ctx.save(); if (rayas) ctx.setLineDash(rayas); trazo(pts, p, a, lw); ctx.restore();
}
const f016_pArco = (x0, y0, x1, y1, h, t) => [lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * h];

// 1 · El oficial valiente: general → oficial → niño, eslabones de recuerdo; el general no llega al niño: ¿= ?
G.f016_oficial = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gy = 228;
  const F = [[-190, 1.1], [0, 1.55], [190, 1.95]];
  const cab = i => [F[i][0], gy - 74 * F[i][1] - 22 * F[i][1]];
  for (let i = 0; i < 3; i++) { const [x, s] = F[i], sh = Math.sin(u * 2.4 + i) * .1;
    monito(x, gy, { s, a: a * ap(u, .1 + i * .12), brazos: .1 + sh });
    if (i > 0) { const hy = gy - 74 * s - 15 * s; rr(x - 17 * s, hy - 12 * s - 10, 34 * s, 10, 3); ctx.fillStyle = fg(a); ctx.fill(); linea(x - 22 * s, hy - 10 * s, x + 22 * s, hy - 10 * s, a, 4); }
    if (i === 2) for (let k = 0; k < 3; k++) disco(x - 12 + k * 12, gy - 52 * s, 4.5, a * (.6 + .4 * Math.sin(u * 4 + k))); }
  // recuerdos: general → oficial, oficial → niño
  const [g0, g1] = cab(2), [o0, o1] = cab(1), [n0, n1] = cab(0);
  const p1 = eio(P_(u, .4, m * .42)), p2 = eio(P_(u, m * .5, m * .9));
  f016_arco(g0 - 10, g1, o0 + 10, o1, 70, p1, a, 4.5); f016_arco(o0 - 10, o1, n0 + 10, n1, 70, p2, a, 4.5);
  for (const [x0, y0, x1, y1, p] of [[g0 - 10, g1, o0 + 10, o1, p1], [o0 - 10, o1, n0 + 10, n1, p2]]) if (p >= 1) { const q = cic_(u, .7); const [qx, qy] = f016_pArco(x0, y0, x1, y1, 70, q); disco(qx, qy, 7, a * Math.sin(q * Math.PI)); }
  // remate: del general al niño no hay recuerdo
  const p3 = eio(P_(u, m, m + .6)), rem = ap(u, m + .55, .3);
  f016_arco(g0, g1 - 20, n0, n1 - 20, 175, p3, a * .8, 4, [12, 12]);
  const [tx, ty] = f016_pArco(g0, g1 - 20, n0, n1 - 20, 175, .5); tache(tx, ty, 22, P_(u, m + .55, m + .85), rem, 6);
  T('?', tx, ty + 78 + Math.sin(u * 4) * 5, { z: 64 * rebote(u, m + 1, .4), w: 800, a: ap(u, m + 1) });
  } finally { ctx.restore(); }
};

// cabeza de perfil mirando a la derecha
function f016_cabeza(x, y, s, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 100); ctx.lineTo(-30, 62); ctx.bezierCurveTo(-90, 40, -95, -60, -40, -92); ctx.bezierCurveTo(10, -120, 80, -90, 84, -30);
  ctx.lineTo(102, 6); ctx.lineTo(86, 12); ctx.bezierCurveTo(90, 30, 86, 50, 60, 52); ctx.lineTo(56, 100);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.07 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.stroke(); ctx.restore();
}
// estrella de 5 picos, con temblor (w) y avance (p)
function f016_estrella(x, y, r, w, p, a, sem) {
  const pts = []; for (let i = 0; i <= 50; i++) { const t = i / 50, k = Math.floor(t * 10), f = t * 10 - k, r0 = k % 2 ? r * .45 : r, r1 = k % 2 ? r : r * .45, an0 = -Math.PI / 2 + k * Math.PI / 5, an1 = an0 + Math.PI / 5;
    const px = lerp(Math.cos(an0) * r0, Math.cos(an1) * r1, f), py = lerp(Math.sin(an0) * r0, Math.sin(an1) * r1, f), n = (hash(i, sem) - .5) * w;
    pts.push([x + px + n, y + py + (hash(i, sem + 9) - .5) * w]); }
  trazo(pts, p, a, 4);
}

// 2 · El paciente H.M.: los recuerdos entran a la cabeza y se salen por abajo; luego dibuja una estrella en el espejo cada vez mejor.
G.f016_hm = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), hx = -150, hy = -20;
  f016_cabeza(hx, hy, 1.35, a);
  // recuerdos nuevos: cuadritos que bajan, entran y se van por abajo, apagándose
  for (let i = 0; i < 5; i++) { const q = cic_(u, .55, i / 5), y = lerp(-250, 230, q), x = hx + 10 + Math.sin(i * 2.3) * 30, al = a * Math.min(1, q * 4) * (y > 40 ? clamp(1 - (y - 40) / 150) : 1);
    if (y > -220) { rr(x - 15, y - 15, 30, 30, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke(); if (y > 40) linea(x - 10, y, x + 10, y, al * .6, 2.5, [4, 4]); } }
  // el espejo
  const ea = ap(u, m * .8, .3); rr(18, -235, 22, 460, 6); ctx.strokeStyle = fg(ea * .8); ctx.lineWidth = 3.5; ctx.stroke();
  for (let k = 0; k < 14; k++) linea(20, -225 + k * 33, 38, -210 + k * 33, ea * .45, 2);
  // tres intentos, cada uno más limpio
  for (let i = 0; i < 3; i++) { const t0 = m + i * (d - m) * .3, p = eio(P_(u, t0, t0 + (d - m) * .27)), ys = -160 + i * 150;
    f016_estrella(155, ys, 58, [24, 11, 2][i], p, a * ea, 20 + i);
    if (p >= 1) { const k = ap(u, t0 + (d - m) * .27, .25); T('?', hx + 20, hy - 170 + Math.sin(u * 5) * 4, { z: 56 * pulso(u, t0 + (d - m) * .27, .3, .25), w: 800, a: k }); } }
  } finally { ctx.restore(); }
};

// nube de pensamiento
function f016_nube(x, y, s, a, rayas) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (rayas) ctx.setLineDash(rayas);
  ctx.beginPath(); ctx.moveTo(-120, 30); ctx.bezierCurveTo(-150, 0, -130, -60, -85, -55); ctx.bezierCurveTo(-75, -100, -5, -105, 10, -70); ctx.bezierCurveTo(40, -105, 115, -90, 110, -45);
  ctx.bezierCurveTo(155, -35, 150, 40, 110, 45); ctx.bezierCurveTo(100, 80, 30, 85, 15, 60); ctx.bezierCurveTo(-15, 90, -90, 85, -95, 55); ctx.bezierCurveTo(-115, 60, -130, 45, -120, 30); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.stroke(); ctx.restore();
}

// 3 · Los falsos recuerdos: una escena contada (punteada) del niño perdido entre la gente; a 1 de cada 4 se le vuelve recuerdo.
G.f016_falsos = (u, d, m) => {
  ctx.save(); ctx.scale(1.14, 1.14); try {
  const a = ap(u, .1), cy = -72, cree = ap(u, m + .3, .4), dib = P_(u, .3, m * .8);
  f016_nube(0, cy, 1.62, a, cree > .5 ? null : [10, 9]);
  // adentro: gente alta y el niño perdido
  ctx.save(); ctx.translate(0, cy + 10);
  for (let i = 0; i < 4; i++) { const x = [-140, -70, 80, 150][i], k = ap(u, .3 + i * .15); monito(x, 78, { s: 1.25, a: a * k * lerp(.45, .85, cree), brazos: .1 * Math.sin(u * 2 + i) }); }
  const nk = ap(u, m * .35); monito(5 + Math.sin(u * 1.6) * 10, 78, { s: .8, a: a * nk * lerp(.6, 1, cree), inc: Math.sin(u * 3) * .12, brazos: .6 });
  T('?', 8, -40 + Math.sin(u * 4) * 4, { z: 48, w: 800, a: nk * a });
  ctx.restore();
  // las cuatro personas
  const HX = [-195, -65, 65, 195], hy = 190;
  for (let i = 0; i < 4; i++) { const x = HX[i], cree1 = i === 1 ? cree : 0;
    ctx.beginPath(); ctx.arc(x, hy + 70, 50, Math.PI, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    disco(x, hy, 30, 1, bg(1)); if (cree1 > 0) disco(x, hy, 30, cree1 * .55); aro(x, hy, 30, a, 4.5);
    // la historia les llega a todos (puntitos que bajan)
    const q = cic_(u, .8, i * .25); if (u < m) disco(lerp(x * .4, x, q), lerp(cy + 130, hy - 40, q), 4.5, a * dib * Math.sin(q * Math.PI)); }
  // remate: el que lo «recuerda»
  if (cree > 0) for (let k = 0; k < 3; k++) disco(lerp(HX[1], -30, k / 3 + .1), lerp(hy - 45, cy + 135, k / 3 + .1), 5 + k * 2.5, cree * (.6 + .4 * Math.sin(u * 5 + k)));
  mono_('1 DE 4', 150, hy - 75 + Math.sin(u * 3) * 3, ap(u, m + .7), 28);
  } finally { ctx.restore(); }
};

// 4 · El efecto Mandela: mucha gente «recuerda» la misma frase; al final la palabra LUKE se tacha.
G.f016_mandela = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), bx = 0, by = -140, rem = P_(u, m, m + .4);
  // la gente que lo recuerda
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, x = -200 + c * 100 + (r % 2) * 18 - 9, y = 30 + r * 78, k = ap(u, .2 + i * .06), ny = Math.sin(u * 5 + i) * 4 * (u < m ? 1 : .3);
    disco(x, y + ny, 22, 1, bg(1)); aro(x, y + ny, 22, a * k, 4); ctx.beginPath(); ctx.arc(x, y + 52 + ny, 30, Math.PI + .3, TAU_ - .3); ctx.strokeStyle = fg(a * k * .7); ctx.lineWidth = 3.5; ctx.stroke();
    if (u < m + .4) { const q = cic_(u, .6, hash(i, 3)); disco(lerp(x, bx + (x - bx) * .3, q), lerp(y - 28, by + 70, q), 3.5, a * k * .7 * Math.sin(q * Math.PI) * (1 - rem)); } }
  // el globo de la frase
  rr(bx - 215, by - 70, 430, 140, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  trazo([[bx - 40, by + 70], [bx - 70, by + 110], [bx + 10, by + 70]], 1, a, 5);
  const pa = ap(u, .35, .35), pul = 1 + .03 * Math.sin(u * 3);
  ctx.save(); ctx.translate(bx, by); ctx.scale(pul, pul);
  mono_('«LUKE, YO SOY', 0, -20, a * pa, 34); mono_('TU PADRE»', 0, 28, a * pa, 34);
  // remate: LUKE no está en la película
  if (rem > 0) { linea(-160, -20, lerp(-160, -50, eio(rem)), -20, 1, 6); }
  ctx.restore();
  tache(bx + 175, by - 85, 24, P_(u, m + .3, m + .6), ap(u, m + .3), 7);
  } finally { ctx.restore(); }
};

// 5 · El pico y el final: dos gráficas de frío; la de 1:30 baja al final y es la que eligen repetir.
G.f016_pico = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), X0 = -170, W = 400, ws = W / 90;
  const curva = (t) => t < 8 ? lerp(0, 1, eo(t / 8)) : t <= 60 ? 1 - .04 * Math.sin(t * .5) : lerp(1, .55, eio((t - 60) / 30));
  for (let g = 0; g < 2; g++) { const oy = g ? 160 : -60, H = 130, fin = g ? 90 : 60, t0 = g ? m * .45 : .25, t1 = g ? m * .95 : m * .45, p = eio(P_(u, t0, t1)), dim = g ? 1 : 1 - .55 * ap(u, m, .4);
    linea(X0, oy, X0 + W + 10, oy, a * .6 * dim, 3); linea(X0, oy, X0, oy - H - 10, a * .6 * dim, 3);
    mono_(g ? '1:30' : '1:00', X0 - 50, oy - H / 2, a * dim, 24);
    // copo de hielo que gira
    ctx.save(); ctx.translate(X0 + W + 20, oy - H + 6); ctx.rotate(u * 1.2 + g); for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; linea(-Math.cos(an) * 16, -Math.sin(an) * 16, Math.cos(an) * 16, Math.sin(an) * 16, a * .7 * dim, 3); } ctx.restore();
    const pts = []; const N = 60; for (let i = 0; i <= N; i++) { const t = i / N * fin; pts.push([X0 + t * ws, oy - curva(t) * H]); }
    ctx.save(); ctx.beginPath(); ctx.moveTo(X0, oy); const nP = Math.max(1, Math.floor(p * N)); for (let i = 0; i <= nP; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[nP][0], oy); ctx.closePath(); ctx.fillStyle = fg(.12 * a * dim); ctx.fill(); ctx.restore();
    trazo(pts, p, a * dim, 5);
    if (p >= 1) { const [ex, ey] = pts[N]; disco(ex, ey, 9 * pulso(u, t1, .4, .4), a * dim); aro(ex, ey, 9 + cic_(u, 1.2) * 20, a * dim * (1 - cic_(u, 1.2)) * .7, 2.5); } }
  // remate: la palomita a la más larga
  palomita(X0 + W + 40, 115, 30, P_(u, m + .1, m + .45), ap(u, m + .1), 8);
  } finally { ctx.restore(); }
};

// 6 · La amnesia infantil: una línea de vida; antes de los 3 años todo es niebla y los primeros pasos aparecen y se borran.
G.f016_infantil = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), y0 = 170, X0 = -230, sp = 58;
  flecha(X0, y0, 250, y0, eio(P_(u, .1, .7)), a, 5);
  for (let i = 0; i <= 8; i++) { const x = X0 + 10 + i * sp, k = ap(u, .2 + i * .06); linea(x, y0 - 12, x, y0 + 12, a * k, 3.5); mono_(String(i), x, y0 + 40, a * k * (i === 3 ? 1 : .7), 24); }
  // la niebla de 0 a 3
  const nx0 = X0 - 5, nx1 = X0 + 10 + 3 * sp, na = ap(u, .5, .4);
  rr(nx0, -230, nx1 - nx0, y0 - 20 + 230, 16); ctx.fillStyle = fg(.06 * na); ctx.fill(); ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 15; ctx.strokeStyle = fg(.5 * na); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 26; i++) { const x = nx0 + 10 + hash(i, 1) * (nx1 - nx0 - 20) + Math.sin(u * .9 + i) * 8, y = -215 + hash(i, 2) * 360 + Math.cos(u * .7 + i) * 8; disco(x, y, 3 + hash(i, 3) * 5, na * .25); }
  // recuerdos después de los 3: marcos que se quedan
  for (let i = 0; i < 4; i++) { const x = X0 + 10 + (3.6 + i * 1.25) * sp, y = 60 - (i % 2) * 120, k = ap(u, .7 + i * .35, .3);
    ctx.save(); ctx.translate(x, y + Math.sin(u * 2 + i) * 4); ctx.rotate((i % 2 ? .06 : -.06)); ctx.scale(rebote(u, .7 + i * .35, .35), rebote(u, .7 + i * .35, .35));
    rr(-38, -32, 76, 64, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 4; ctx.stroke(); disco(-10, -6, 8, a * k * .7); trazo([[-30, 24], [-6, 4], [10, 16], [30, -6]], 1, a * k * .7, 3); ctx.restore();
    linea(x, y + 36, x, y0 - 14, a * k * .3, 2, [4, 6]); }
  // adentro de la niebla: primeros pasos y primera palabra, que se ven y se borran
  const bx = (nx0 + nx1) / 2, pas = ap(u, m * .45, .4), parp = .35 + .3 * Math.sin(u * 3.2);
  monito(bx - 20 + Math.sin(u * 2) * 14, 100, { s: .85, a: pas * parp, inc: Math.sin(u * 4) * .15, brazos: .7 });
  rr(bx - 60, -110, 120, 54, 20); ctx.strokeStyle = fg(pas * parp); ctx.lineWidth = 3.5; ctx.stroke(); mono_('MAMÁ', bx, -83, pas * parp, 24);
  T('?', bx, -10 + Math.sin(u * 4) * 5, { z: 80 * rebote(u, m, .4), w: 800, a: ap(u, m) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f016_oficial: [['pop', .15, .3], ['papel', .45, .3], ['error', .7, .25]],
  f016_hm: [['burbujas', .05, .25], ['tachar', .5, .3], ['tachar', .75, .3]],
  f016_falsos: [['papel', .1, .3], ['ojo', 'm', .3], ['pop', .8, .3]],
  f016_mandela: [['pop', .1, .3], ['notificacion', .3, .25], ['tachar', 'm', .35]],
  f016_pico: [['viento', .05, .3], ['tictac', .4, .25], ['acierto', 'm', .3]],
  f016_infantil: [['pasos', .25, .3], ['viento', .4, .25], ['ojo', 'm', .3]],
});
