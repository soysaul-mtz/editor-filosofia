// Gráficos de «7 ideas de Epicteto que NO conoces» (serie filosofía, f086, 12 dic 2026).

// helpers
function f086_bz(p, t) { const s = 1 - t; return [s * s * s * p[0][0] + 3 * s * s * t * p[1][0] + 3 * s * t * t * p[2][0] + t * t * t * p[3][0], s * s * s * p[0][1] + 3 * s * s * t * p[1][1] + 3 * s * t * t * p[2][1] + t * t * t * p[3][1]]; }
function f086_curva(p, a, lw) { if (a <= .003) return; ctx.save(); ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.bezierCurveTo(p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1]); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
function f086_brazo(x0, y0, x1, y1, a) { if (a <= .003) return; linea(x0, y0, x1, y1, a, 7); disco(x1, y1, 16, 1, bg(1)); aro(x1, y1, 16, a, 5); }
// casita (icono de «algo tuyo»)
function f086_casa(x, y, s, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(0, -28); ctx.lineTo(26, -4); ctx.lineTo(26, 26); ctx.lineTo(-26, 26); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  rr(-7, 8, 14, 18, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
// lámpara de aceite: tipo 0 = hierro, 1 = barro
function f086_lamp(x, y, s, a, tipo, llama, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (tipo === 0) {
    ctx.beginPath(); ctx.moveTo(-50, -6); ctx.bezierCurveTo(-50, -34, 30, -34, 40, -14); ctx.lineTo(78, -30); ctx.lineTo(70, -14); ctx.bezierCurveTo(50, 8, -20, 14, -50, -6); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-58, -12, 16, 14, 0, -1.9, 1.9, true); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    disco(-8, -30, 7, a); for (let i = 0; i < 4; i++) linea(-34 + i * 16, -20, -26 + i * 16, -4, a * .45, 2.5);
    rr(-24, 8, 48, 10, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.ellipse(0, -10, 46, 24, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(36, -22); ctx.quadraticCurveTo(64, -26, 70, -18); ctx.quadraticCurveTo(62, -6, 38, -2); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    aro(0, -14, 9, a * .8, 3); for (let i = 0; i < 7; i++) disco(-30 + i * 9, 2 + Math.sin(i) * 3, 2.2, a * .5);
  }
  const lx = tipo === 0 ? 76 : 68, ly = tipo === 0 ? -34 : -24;
  if (llama > .01) { const fl = Math.sin(u * 13) * .5 + Math.sin(u * 7.3) * .3, h = 30 * llama; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.bezierCurveTo(lx + 12, ly - h * .4, lx + 6 + fl * 3, ly - h * .8, lx + fl * 4, ly - h); ctx.bezierCurveTo(lx - 6 + fl * 3, ly - h * .8, lx - 12, ly - h * .4, lx, ly); ctx.fillStyle = fg(.95 * a * llama); ctx.fill(); }
  ctx.restore();
}
// máscara de teatro
function f086_mascara(x, y, s, a, triste = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 38, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 11, -8, 7, 5, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 2.5; ctx.stroke(); }
  if (triste) aro(0, 24, 12, a, 4, 3.6, 5.8); else aro(0, 6, 13, a, 4, .5, 2.64);
  ctx.restore();
}

// 1 · Las dos asas: una jarra con dos asas. La mano toma el asa de espinas («ofensa») y se quema; en m toma el asa lisa («hermano») y levanta la jarra.
G.f086_asas = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), r1 = eio(P_(u, m * .18, m * .42)), pica = ap(u, m * .42, .12) * (1 - ap(u, m * .8, .2)), r1b = eio(P_(u, m * .6, m * .85));
  const sac = pica * Math.sin(u * 55) * 6, r2 = eio(P_(u, m, m + .4)), sube = eio(P_(u, m + .45, m + 1.1)), lab2 = ap(u, m, .3);
  const jx = sac, jy = -sube * 44 + Math.sin(u * 2.6) * 4, giro = Math.sin(u * 1.8) * .02 * (1 - sube);
  const L = [[-40, -150], [-150, -175], [-178, -40], [-110, -28]], R = L.map(([x, y]) => [-x, y]);
  ctx.save(); ctx.translate(jx, jy); ctx.rotate(giro);
  const cuerpo = () => { ctx.beginPath(); ctx.moveTo(-42, -185); ctx.lineTo(-38, -140); ctx.bezierCurveTo(-125, -110, -128, 60, -60, 160); ctx.lineTo(-55, 200); ctx.lineTo(55, 200); ctx.lineTo(60, 160); ctx.bezierCurveTo(128, 60, 125, -110, 38, -140); ctx.lineTo(42, -185); ctx.closePath(); };
  // asas detrás del cuerpo
  f086_curva(L, a, 9 + lab2 * 3);
  f086_curva(R, a, 9);
  for (let i = 1; i < 9; i++) { const t = i / 9, p = f086_bz(R, t), q = f086_bz(R, t + .01), tx = q[0] - p[0], ty = q[1] - p[1], n = Math.hypot(tx, ty) || 1, nx = ty / n, ny = -tx / n, k = 16 + 6 * pica;
    linea(p[0] + nx * 4, p[1] + ny * 4, p[0] + nx * k, p[1] + ny * k, a, 4); linea(p[0] - nx * 4, p[1] - ny * 4, p[0] - nx * k, p[1] - ny * k, a * .7, 3); }
  cuerpo(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.save(); cuerpo(); ctx.clip(); for (const [y, k] of [[-60, .4], [-30, .25], [90, .4]]) linea(-140, y, 140, y, a * k, 3);
  for (let i = 0; i < 6; i++) { const x = -110 + ((i * 44 + u * 30) % 264); linea(x, -50, x + 16, -40, a * .3, 2.5); } ctx.restore();
  linea(-54, -185, 54, -185, a, 7);
  palomita(0, 40, 36, P_(u, m + .6, m + .95), a, 8);
  ctx.restore();
  // mano derecha: va al asa de espinas, se pica y se retira
  const pR = f086_bz(R, .5), hR = [jx + pR[0] + 18, jy + pR[1]], al1 = r1 * (1 - r1b);
  if (al1 > .01) { const x1 = lerp(330, hR[0], al1), y1 = lerp(-30, hR[1], al1); f086_brazo(330, -30, x1, y1, a); }
  if (pica > .01) for (let i = 0; i < 7; i++) { const an = i / 7 * TAU_ + u * 3; linea(hR[0] + Math.cos(an) * 26, hR[1] + Math.sin(an) * 26, hR[0] + Math.cos(an) * (40 + 8 * Math.sin(u * 20 + i)), hR[1] + Math.sin(an) * (40 + 8 * Math.sin(u * 20 + i)), pica * .9, 3); }
  tache(pR[0] + jx + 60, pR[1] + jy + 120, 26, P_(u, m * .55, m * .8), a, 7);
  // mano izquierda: toma el asa lisa y levanta
  const pL = f086_bz(L, .5), hL = [jx + pL[0] - 18, jy + pL[1]];
  if (r2 > .01) { const x1 = lerp(-330, hL[0], r2), y1 = lerp(-30, hL[1], r2); f086_brazo(-330, -30, x1, y1, a); }
  // letreros
  mono_('OFENSA', 175, 252, a * ap(u, m * .3) * (1 - lab2 * .5), 24);
  mono_('HERMANO', -175, 252, a * lab2, 24);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(jx, jy + 20, 150 + q * 90, sube * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 2 · Lo devolví: la casita en la palma se cae por abajo («perdí» se tacha); luego sube flotando a la fuente de arriba («devolví»); después otras cosas suben solas.
G.f086_devolvi = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), px = 0, py = 130, sy = -125;
  const p1 = ap(u, m * .2, .25), cae = ei(P_(u, m * .25, m * .55)), tch = P_(u, m * .5, m * .7), vuelve = ap(u, m * .62, .2), p2 = ap(u, m * .6, .25), sube = eio(P_(u, m * .68, m)), llega = ap(u, m, .2);
  // la fuente de arriba: aro con rayos que giran
  aro(0, sy, 50, a * .9, 5); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .5, r0 = 60, r1 = 72 + 6 * Math.sin(u * 4 + i) + llega * 6; linea(Math.cos(an) * r0, sy + Math.sin(an) * r0, Math.cos(an) * r1, sy + Math.sin(an) * r1, a * .6, 3); }
  disco(0, sy, 18 + 6 * Math.sin(u * 3), a * (.25 + .35 * llega));
  // camino punteado de la palma a la fuente
  ctx.save(); ctx.setLineDash([8, 12]); ctx.lineDashOffset = -u * 30; ctx.beginPath(); ctx.moveTo(px, py - 40); ctx.bezierCurveTo(120, 60, -120, -40, 0, sy + 70); ctx.strokeStyle = fg(a * .35 * p2); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  // la palma (dos manos juntas)
  ctx.beginPath(); ctx.moveTo(-110, py - 10); ctx.bezierCurveTo(-100, py + 70, 100, py + 70, 110, py - 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
  for (const sx of [-1, 1]) { linea(sx * 110, py - 10, sx * 128, py - 34, a, 5); linea(sx * 118, py + 2, sx * 140, py - 18, a * .8, 4); linea(sx * 86, py + 48, sx * 120, py + 95, a, 6); }
  // la casita: primero cae, luego vuelve y sube
  const pt = (q) => { const p = [[px, py - 30], [120, 60], [-120, -40], [0, sy + 60]]; return f086_bz(p, q); };
  if (u < m * .62) { const y = py - 30 + cae * 170; f086_casa(px, y, 1.6, a * (1 - cae)); }
  else if (sube < 1) { const p = pt(sube); f086_casa(p[0], p[1], 1.6 - sube * .5, a * vuelve); }
  // después de m: otras cosas suben solas de la palma
  if (u > m) for (let k = 0; k < 3; k++) { const q = cic_(u - m, .5, k / 3), p = pt(eio(q)), al = a * ap(u, m + k * .3, .2) * Math.sin(q * Math.PI);
    if (k % 3 === 0) f086_casa(p[0], p[1], 1, al); else if (k % 3 === 1) { aro(p[0], p[1], 18, al, 5); disco(p[0], p[1] - 22, 7, al); } else { rr(p[0] - 22, p[1] - 16, 44, 32, 6); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); linea(p[0] - 10, p[1] - 16, p[0] - 10, p[1] - 24, al, 4); linea(p[0] + 10, p[1] - 16, p[0] + 10, p[1] - 24, al, 4); } }
  // letreros
  mono_('PERDÍ', -175, 30, a * p1 * (1 - .5 * tch), 28); tache(-175, 30, 50, tch, a, 6);
  mono_('DEVOLVÍ', 175, 30, a * p2, 28); palomita(175, 80, 22, P_(u, m, m + .3), a, 6);
  } finally { ctx.restore(); }
};

// 3 · El banquete: mesa vista desde arriba; el platón pasa de invitado en invitado; el tuyo (abajo) espera; en m llega, tomas una porción y sigue su camino.
G.f086_banquete = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), R = 150, cy = 10;
  ctx.beginPath(); ctx.arc(0, cy, R, 0, TAU_); ctx.fillStyle = fg(.06 * a); ctx.fill(); aro(0, cy, R, a, 5); aro(0, cy, R - 14, a * .3, 2);
  // invitados
  for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + i * Math.PI / 3, tu = i === 3, x = Math.cos(an) * 205, y = cy + Math.sin(an) * 205;
    aro(Math.cos(an) * 225, cy + Math.sin(an) * 225, 40, a * (tu ? 1 : .55), 5, an - 1.2, an + 1.2); disco(x, y, 22, a * (tu ? 1 : .55));
    const px = Math.cos(an) * 122, py = cy + Math.sin(an) * 122; aro(px, py, 16, a * (tu ? .9 : .35), 3); }
  // tu marca: aro que late
  const q0 = cic_(u, .8); aro(0, cy + 205, 30 + q0 * 22, a * .5 * (1 - q0), 3);
  // el platón: salta de invitado en invitado
  const hops = (k) => { const n = Math.floor(k), f = k - n; return -Math.PI / 2 + (n + eio(clamp(f * 1.7))) * Math.PI / 3; };
  const k1 = P_(u, .05, m) * 3, k2 = 3 + P_(u, m + .9, d) * 1.6, th = u < m + .9 ? hops(k1) : hops(k2);
  const done = u < m + .9 ? Math.floor(k1 + .4) : 3 + Math.floor(k2 - 3 + .4), toma = P_(u, m + .2, m + .7);
  const ox = Math.cos(th) * 70, oy = cy + Math.sin(th) * 70;
  disco(ox, oy, 46, 1, bg(1)); aro(ox, oy, 46, a, 5); aro(ox, oy, 36, a * .4, 2);
  const quedan = Math.max(2, 7 - done - (toma > 0 ? 1 : 0));
  for (let i = 0; i < quedan; i++) { const an = i / 7 * TAU_ + u * .3; disco(ox + Math.cos(an) * 20, oy + Math.sin(an) * 20, 8, a * .9); }
  // tu porción: del platón a tu plato
  if (toma > 0) { const tx = 0, ty = cy + 122, q = eio(toma); disco(lerp(ox, tx, q), lerp(oy + 20, ty, q) - Math.sin(q * Math.PI) * 30, 8, a); }
  if (toma > 0) linea(0, cy + 190, lerp(0, ox, Math.sin(clamp(toma) * Math.PI) * .6), lerp(cy + 190, oy + 30, Math.sin(clamp(toma) * Math.PI) * .6), a * Math.sin(clamp(toma) * Math.PI), 6);
  palomita(52, cy + 150, 18, P_(u, m + .7, m + 1), a, 6);
  // mientras espera: tres puntitos
  if (u < m) for (let i = 0; i < 3; i++) disco(-14 + i * 14, cy + 158, 4, a * (.3 + .6 * Math.abs(Math.sin(u * 3 - i * .6))));
  } finally { ctx.restore(); }
};

// 4 · Parecer tonto: sube una escalera con un gorro de burro mientras dos se ríen («JA»); arriba se le cae el gorro y brilla.
G.f086_tonto = (u, d) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .1), piso = 170, n = 5, sw = 56, sh = 50, x0 = -40;
  // escalera
  const pts = [[x0, piso]]; for (let i = 0; i < n; i++) { pts.push([x0 + i * sw, piso - (i + 1) * sh]); pts.push([x0 + (i + 1) * sw, piso - (i + 1) * sh]); } pts.push([x0 + n * sw, piso]);
  linea(-210, piso, 250, piso, a * .45, 3); trazo(pts, eo(P_(u, 0, .4)), a, 5);
  // sube escalón por escalón
  const k = P_(u, .12 * d, .68 * d) * n, i = Math.min(n - 1, Math.floor(k)), f = k - Math.floor(k), arriba = ap(u, .68 * d, .3);
  const step = (j) => [x0 + j * sw + sw / 2, piso - (j + 1) * sh];
  const A = k <= 0 ? [x0 - 30, piso] : step(Math.max(0, i - (k >= n ? 0 : 0))), B = step(Math.min(n - 1, i + 1));
  let mx, my; if (k >= n) { [mx, my] = step(n - 1); } else if (k <= 0) { mx = x0 - 30; my = piso; } else { const s0 = i === 0 && f < 1 ? [x0 - 30, piso] : step(i - 1), s1 = step(i), q = eio(clamp(f * 1.5)); mx = lerp(s0[0], s1[0], q); my = lerp(s0[1], s1[1], q) - Math.sin(q * Math.PI) * 22; }
  monito(mx, my, { s: 1.15, a, brazos: arriba });
  // gorro de burro: puesto, luego se cae
  const cae = eio(P_(u, .7 * d, .7 * d + .6)), hx = mx + cae * 90, hy = my - 74 * 1.15 - 14 + cae * (piso - my + 74 * 1.15), rot = cae * 2.2;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(0, -54); ctx.lineTo(17, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-10, -16, 10, -16, a * .6, 3); ctx.restore();
  // los que se ríen
  for (const [x, ph] of [[-175, 0], [-120, 1.3]]) { monito(x, piso, { s: 1.05, a: a * .7, inc: Math.sin(u * 9 + ph) * .07, brazos: .2 });
    for (let j = 0; j < 2; j++) { const q = cic_(u, .8, j / 2 + ph / 3); mono_('JA', x + Math.sin(q * 6 + ph) * 12, piso - 110 - q * 120, a * .8 * Math.sin(q * Math.PI) * (1 - arriba * .4), 26); } }
  // remate: brilla arriba
  for (let j = 0; j < 2; j++) { const q = cic_(u, .7, j / 2); aro(mx, my - 50, 50 + q * 70, arriba * .5 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · Mis otros defectos: el crítico le marca un defecto; él levanta un escudo y lo suelta; en m desenrolla una lista larguísima de sus defectos.
G.f086_defectos = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .1), piso = 200, esc = ap(u, m * .22, .25), suelta = eio(P_(u, m * .6, m * .9)), lista = eo(P_(u, m + .1, d * .9));
  linea(-250, piso, 250, piso, a * .45, 3);
  // el crítico con su globo: un solo defecto
  const cx = -170; monito(cx, piso, { s: 1.4, a: a * .75, brazos: .3 + .2 * Math.sin(u * 6), inc: .05 });
  rr(-260, -130, 170, 110, 24); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .15)); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-195, -20); ctx.lineTo(-180, 15); ctx.lineTo(-165, -20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .15)); ctx.stroke();
  tache(-175, -75, 26, P_(u, .25, .7), a * (1 - lista * .5), 7); mono_('×1', -175, -158, a * ap(u, .5) * (1 - lista * .5), 26);
  // él
  const ex = 120; monito(ex, piso, { s: 1.5, a, brazos: lista > 0 ? .35 : 0 });
  // escudo: sale y luego se cae
  if (esc > 0 && suelta < 1) { const sx = ex - 70, sy = piso - 95 + suelta * 60; ctx.save(); ctx.translate(sx, sy); ctx.rotate(-suelta * 1.2); ctx.globalAlpha = 1 - suelta;
    ctx.beginPath(); ctx.moveTo(-34, -40); ctx.lineTo(34, -40); ctx.lineTo(34, 2); ctx.quadraticCurveTo(30, 34, 0, 50); ctx.quadraticCurveTo(-30, 34, -34, 2); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a * esc); ctx.fill(); ctx.strokeStyle = fg(a * esc); ctx.lineWidth = 5; ctx.stroke(); linea(0, -30, 0, 36, a * esc * .6, 3); ctx.restore(); }
  // la lista larga: se desenrolla hacia arriba con muchos ✗
  if (lista > 0) { const top = lerp(piso - 130, -205, lista), lx = ex + 30, w = 120, filas = Math.floor((piso - 130 - top) / 36);
    rr(lx, top, w, piso - 130 - top, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(lx + w / 2, top, w / 2 + 6, 12, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < filas; i++) { const y = piso - 150 - i * 36; tache(lx + 22, y, 8, 1, a * .9, 3.5); linea(lx + 40, y, lx + w - 14 - (i % 3) * 14, y, a * .55, 3); }
    mono_('×' + Math.max(1, filas), lx + w / 2, piso - 108, a, 26); }
  } finally { ctx.restore(); }
};

// 6 · Tu papel en la obra: escenario con telón; la selección salta entre tres máscaras y una baja sola a su cara; en m el reflector se prende y la actúa.
G.f086_papel = (u, d, m) => {
  ctx.save(); ctx.scale(1.05, 1.05); try {
  const a = ap(u, .1), piso = 210, luz = ap(u, m, .3), elige = P_(u, .1, m * .5), baja = eio(P_(u, m * .5, m * .9));
  // telón
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 265, -255); ctx.lineTo(sx * 175, -255); ctx.bezierCurveTo(sx * 185, -100, sx * (215 + 10 * Math.sin(u * 1.3)), 60, sx * 205, piso); ctx.lineTo(sx * 265, piso); ctx.closePath(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let i = 1; i < 3; i++) { const x0 = sx * (175 + i * 30); ctx.beginPath(); ctx.moveTo(x0, -250); ctx.bezierCurveTo(x0 + sx * 6, -80, x0 + sx * (10 + 6 * Math.sin(u * 1.3 + i)), 80, x0 + sx * 4, piso); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 2.5; ctx.stroke(); } }
  for (let i = 0; i < 9; i++) { const x = -260 + i * 65; aro(x + 32, -255, 32, a * .7, 4, 0, Math.PI); }
  linea(-265, piso, 265, piso, a, 5);
  // reflector
  if (luz > 0) { ctx.beginPath(); ctx.moveTo(-20, -240); ctx.lineTo(20, -240); ctx.lineTo(115, piso); ctx.lineTo(-115, piso); ctx.closePath(); ctx.fillStyle = fg(.12 * luz); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, piso, 115, 16, 0, 0, TAU_); ctx.fillStyle = fg(.2 * luz); ctx.fill(); }
  // tres máscaras colgando; la elegida baja
  const elegida = 2, sel = Math.min(2, Math.floor(elige * 7) % 3), fijo = elige >= 1;
  const s = 1.7, hy = piso - 74 * s;
  for (let i = 0; i < 3; i++) { const x = -110 + i * 110, ch = i === elegida, yB = -150 + Math.sin(u * 2 + i) * 6;
    const y = ch ? lerp(yB, hy + 2, baja) : yB - eio(P_(u, m * .55, m * .9)) * 160, xx = ch ? lerp(x, 0, baja) : x, al = a * (ch ? 1 : 1 - eio(P_(u, m * .55, m * .9)));
    if (!(ch && baja >= 1)) linea(xx, -250, xx, y - 38, al * .5, 2);
    const marca = !fijo ? (sel === i ? 1 : 0) : (ch && baja < .1 ? 1 : 0);
    if (marca) aro(xx, y, 50, al * .8, 3);
    if (!(ch && baja >= 1)) f086_mascara(xx, y, 1.15, al, i === 1); }
  // el actor
  const act = luz, br = act * (.5 + .5 * Math.sin(u * 5)), inc = act * Math.sin(u * 2.5) * .12;
  monito(0, piso, { s, a, brazos: br, inc });
  if (baja >= 1) { const hx = Math.sin(inc) * 74 * s, hy2 = piso - Math.cos(inc) * 74 * s; f086_mascara(hx, hy2, 1.0, a); }
  // aplausos: chispas abajo
  if (luz > 0) for (let i = 0; i < 10; i++) { const q = cic_(u, .9, hash(i, 3)), x = (hash(i, 1) - .5) * 360, y = piso + 20 - q * 70; linea(x - 5, y, x + 5, y, luz * .6 * Math.sin(q * Math.PI), 3); linea(x, y - 5, x, y + 5, luz * .6 * Math.sin(q * Math.PI), 3); }
  } finally { ctx.restore(); }
};

// 7 · La lámpara de barro: un ladrón se lleva la lámpara de hierro; aparece una de barro encendida; en m al ladrón le cae el letrero «LADRÓN» y su lámpara se apaga.
G.f086_lampara = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .1), piso = 185, mesa = 70, tx = -70;
  const llega = eio(P_(u, .1, m * .4)), toma = P_(u, m * .42, m * .5), huye = eio(P_(u, m * .5, m * .8)), nueva = ap(u, m * .78, .35), marca = ap(u, m, .25);
  linea(-230, piso, 230, piso, a * .45, 3);
  // mesa
  linea(tx - 85, mesa, tx + 85, mesa, a, 6); linea(tx - 70, mesa, tx - 70, piso, a, 5); linea(tx + 70, mesa, tx + 70, piso, a, 5);
  // Epicteto, tranquilo, a la izquierda
  monito(-200, piso, { s: 1.25, a: a * .8, inc: Math.sin(u * 1.5) * .03 });
  // el ladrón: entra, toma la lámpara y huye a la derecha
  const lx = lerp(260, tx + 60, llega) + huye * 230, cam = Math.sin(u * 11) * .45 * (llega < 1 || (huye > 0 && huye < 1) ? 1 : .1);
  ctx.save(); ctx.translate(lx, piso); ctx.scale(1.35, 1.35);
  disco(0, -74, 15, a); ctx.beginPath(); ctx.arc(0, -76, 21, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(10, -98); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(-5, -76, 3, 1, bg(1));
  linea(0, -58, 0, -24, a, 5); linea(0, -24, Math.sin(cam) * 26, -24 + Math.cos(cam) * 24, a, 5); linea(0, -24, Math.sin(-cam) * 26, -24 + Math.cos(-cam) * 24, a, 5);
  linea(0, -48, toma > 0 ? 24 : -22, toma > 0 ? -60 : -40, a, 5);
  ctx.restore();
  // la lámpara de hierro: en la mesa, luego en la mano del ladrón
  const enMano = toma >= 1, ix = enMano ? lx + 62 : tx, iy = enMano ? piso - 70 : mesa - 12, apaga = 1 - ap(u, m + .2, .4);
  f086_lamp(ix, iy, enMano ? .7 : 1, a, 0, enMano ? apaga : 1, u);
  // la lámpara de barro
  if (nueva > 0) { f086_lamp(tx - 10, mesa - 14, back(nueva), a, 1, nueva, u); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(tx + 58, mesa - 60, 20 + q * 60, nueva * .45 * (1 - q), 3); } }
  // el letrero
  if (marca > 0) { const yy = piso - 230 + (1 - back(marca)) * -40; rr(lx - 68, yy - 24, 136, 48, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(marca); ctx.lineWidth = 4; ctx.stroke(); mono_('LADRÓN', lx, yy + 1, marca, 24); linea(lx, yy + 24, lx, piso - 125, marca * .6, 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f086_asas: [['chispa', .25, .3], ['error', .3, .3], ['ascenso', 'm', .35]],
  f086_devolvi: [['caida', .2, .3], ['tachar', .35, .3], ['ascenso', .55, .35]],
  f086_banquete: [['tic', .2, .25], ['tic', .35, .25], ['pop', 'm', .35]],
  f086_tonto: [['pasos', .15, .3], ['multitud', .3, .2], ['campanilla', .7, .35]],
  f086_defectos: [['tachar', .1, .3], ['caida', .4, .3], ['papel', 'm', .4]],
  f086_papel: [['cuerda', .1, .3], ['interruptor', 'm', .35], ['aplausos', .75, .3]],
  f086_lampara: [['pasos', .1, .3], ['whoosh', .35, .3], ['sello', 'm', .4]],
});
