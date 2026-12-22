// Gráficos de «7 lecciones de Sun Tzu que NO conoces» (serie filosofía, bloque C, f156). Ideas de «El arte de la guerra».

// espadas cruzadas centradas en (x, y)
const f156_espadas = (x, y, s, a, abre = 0) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { ctx.save(); ctx.rotate(k * lerp(.75, 1.3, abre)); ctx.translate(0, abre * 30);
    linea(0, -70, 0, 40, a, 6); trazo([[-4, -70], [0, -84], [4, -70]], 1, a, 4); linea(-18, 40, 18, 40, a, 6); linea(0, 40, 0, 62, a, 7); disco(0, 66, 6, a); ctx.restore(); }
  ctx.restore();
};
// monito con lanza; baja = 0 lanza arriba, 1 lanza en el suelo
const f156_soldado = (x, y, s, a, baja = 0, lado = 1) => {
  monito(x, y, { s, a }); const hx = x + lado * 18 * s, hy = y - 40 * s, an = lerp(-Math.PI / 2, lado > 0 ? .25 : Math.PI - .25, baja);
  linea(hx - Math.cos(an) * 30 * s, hy - Math.sin(an) * 30 * s, hx + Math.cos(an) * 80 * s, hy + Math.sin(an) * 80 * s, a, 3.5);
  const tx = hx + Math.cos(an) * 80 * s, ty = hy + Math.sin(an) * 80 * s; trazo([[tx + Math.cos(an + 2.6) * 12 * s, ty + Math.sin(an + 2.6) * 12 * s], [tx + Math.cos(an) * 8 * s, ty + Math.sin(an) * 8 * s], [tx + Math.cos(an - 2.6) * 12 * s, ty + Math.sin(an - 2.6) * 12 * s]], 1, a, 3.5);
};

// 1 · Conoce y conócete: el escáner revela al otro y luego a ti; después se encienden las cien batallas.
G.f156_conocete = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), base = -20, s = 1.5, rem = d * .62;
  const revela = (x, t0, t1, etiq) => { const q = eio(P_(u, t0, t1)), top = base - 95 * s, yq = lerp(base + 6, top, q);
    ctx.save(); ctx.setLineDash([6, 7]); monito(x, base, { s, a: a * .35, lw: 4 }); ctx.restore();
    if (q > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - 70, yq, 140, base + 10 - yq); ctx.clip(); monito(x, base, { s, a }); ctx.restore(); }
    if (q > 0 && q < 1) { linea(x - 60, yq, x + 60, yq, a, 3); for (let k = 0; k < 3; k++) linea(x - 60, yq + 8 + k * 7, x + 60, yq + 8 + k * 7, a * .25 * (1 - k / 3), 2); }
    if (q >= 1) palomita(x + 52, top + 10, 13, P_(u, t1, t1 + .25), a, 5);
    mono_(etiq, x, base + 32, a * ap(u, .2), 24); };
  revela(130, .6, 1.9, 'ÉL'); revela(-130, 1.9, 3.2, 'TÚ');
  // cien batallas: una cuadrícula de 10 × 10 que se enciende en ola
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const x = -90 + c * 20, y = 40 + r * 17, dd = Math.hypot(c - 4.5, r - 4.5) / 6.4, on = eo(P_(u, rem + dd * .6, rem + dd * .6 + .2)), tw = .75 + .25 * Math.sin(u * 5 + r + c);
    aro(x, y, 6, a * .45 * ap(u, .3 + (r * 10 + c) * .006), 2); if (on > 0) disco(x, y, 6 * on, a * tw); }
  mono_('×100', 165, 120, a * ap(u, rem + .3), 30);
  } finally { ctx.restore(); }
};

// 2 · Ganar sin pelear: las espadas se separan sin chocar; el otro lado baja las lanzas y sube la bandera blanca.
G.f156_sinpelear = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), base = 215, rem = d * .55, paz = eio(P_(u, rem, rem + .6));
  linea(-250, base, 250, base, a * .4, 3);
  for (let i = 0; i < 3; i++) { f156_soldado(-215 + i * 55, base - (i % 2) * 6, 1.0, a, 0, 1); f156_soldado(215 - i * 55, base - (i % 2) * 6, 1.0, a, paz, -1); }
  // las espadas en medio: laten, y en el remate se abren y se apagan
  const lat = 1 + .06 * Math.sin(u * 9) * (1 - paz); f156_espadas(0, 40, 1.1 * lat, a * ap(u, .2) * (1 - paz * .85), paz);
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_, q = cic_(u, 1.5); linea(Math.cos(an) * (60 + 20 * q), 40 + Math.sin(an) * (60 + 20 * q), Math.cos(an) * (75 + 25 * q), 40 + Math.sin(an) * (75 + 25 * q), a * .5 * (1 - paz) * (1 - q), 3); }
  // la bandera blanca del otro lado
  const fx = 150, fy = base - 60, h = lerp(0, 150, paz); if (paz > 0) { linea(fx, fy, fx, fy - h, a, 4); const ond = Math.sin(u * 7) * 8; ctx.beginPath(); ctx.moveTo(fx, fy - h); ctx.quadraticCurveTo(fx - 40, fy - h + ond, fx - 80, fy - h + 6); ctx.lineTo(fx - 78, fy - h + 50); ctx.quadraticCurveTo(fx - 40, fy - h + 44 - ond, fx, fy - h + 48); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.35 * a * paz); ctx.fill(); ctx.strokeStyle = fg(a * paz); ctx.lineWidth = 4; ctx.stroke(); }
  // la corona del que ganó sin pelear
  const cr = rebote(u, rem + .4, .4), ac = ap(u, rem + .4); if (ac > 0) { ctx.save(); ctx.translate(-160, -60 + Math.sin(u * 3) * 5); ctx.scale(cr * 1.3, cr * 1.3); trazo([[-40, 20], [-40, -15], [-20, 5], [0, -25], [20, 5], [40, -15], [40, 20]], 1, a * ac, 5, true); disco(0, -25, 5, a * ac); disco(-40, -15, 5, a * ac); disco(40, -15, 5, a * ac); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Aparenta debilidad: se ve la puntita del iceberg; bajo el agua está todo lo demás.
G.f156_aparenta = (u, d, m) => {
  const a = ap(u, .08), wy = -40, bob = Math.sin(u * 1.8) * 5, ve = eio(P_(u, m - .1, m + .7));
  // la puntita: lo que todos ven
  ctx.save(); ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-100, wy); ctx.lineTo(-45, wy - 100); ctx.lineTo(-10, wy - 80); ctx.lineTo(30, wy - 160); ctx.lineTo(110, wy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // lo que no se ve: el cuerpo enorme bajo el agua
  const cuerpo = [[-100, wy], [-180, wy + 55], [-250, wy + 160], [-215, wy + 250], [-90, wy + 300], [60, wy + 310], [200, wy + 260], [250, wy + 150], [180, wy + 55], [110, wy]];
  ctx.beginPath(); cuerpo.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.fillStyle = fg(.1 * a * ve); ctx.fill();
  ctx.save(); ctx.setLineDash([12, 10]); ctx.lineDashOffset = -u * 20; trazo(cuerpo, lerp(.15, 1, ve), a * lerp(.25, 1, ve), 4); ctx.restore();
  ctx.restore();
  // el agua
  for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -280 + i * 14; pts.push([x, wy + k * 26 + Math.sin(x / 34 + u * 2.4 + k * 1.7) * 6]); } trazo(pts, 1, a * (k ? .35 : .75), 3); }
  // burbujas que suben junto al cuerpo
  for (let k = 0; k < 7; k++) { const q = cic_(u, .45, hash(k, 3)), x = -200 + hash(k, 1) * 400, y = lerp(wy + 300, wy + 30, q); aro(x + Math.sin(u * 3 + k) * 6, y, 5 + hash(k, 2) * 5, a * .5 * ve * (1 - q), 2); }
  // lo que ven contra lo que hay
  mono_('LO QUE VEN', 170, wy - 120, a * ap(u, .4) * (1 - ve * .5), 22); mono_('LO QUE TIENES', 0, wy + 200, a * ve, 26);
};

// 4 · Sé como el agua: el mismo chorro llena un frasco redondo, una caja y un cono, y toma la forma de cada uno.
G.f156_agua = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), base = 200, slots = [-165, 0, 165], t0 = .3, per = (d * .92 - t0) / 3;
  const forma = (i) => { const x = slots[i]; ctx.beginPath();
    if (i === 0) { ctx.moveTo(x - 16, base - 170); ctx.lineTo(x - 16, base - 120); ctx.arc(x, base - 62, 62, -Math.PI / 2 - .26, -Math.PI / 2 + .26, true); ctx.lineTo(x + 16, base - 170); }
    else if (i === 1) { ctx.moveTo(x - 60, base - 150); ctx.lineTo(x - 60, base); ctx.lineTo(x + 60, base); ctx.lineTo(x + 60, base - 150); }
    else { ctx.moveTo(x - 68, base - 160); ctx.lineTo(x, base); ctx.lineTo(x + 68, base - 160); } };
  // nivel de cada recipiente
  for (let i = 0; i < 3; i++) { const lv = eio(P_(u, t0 + i * per + .15, t0 + (i + 1) * per)), top = i === 0 ? base - 124 : i === 1 ? base - 150 : base - 160, yl = lerp(base + 2, top + 18, lv);
    if (lv > 0) { ctx.save(); forma(i); ctx.closePath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(slots[i] - 100, base + 10); for (let k = 0; k <= 20; k++) { const x = slots[i] - 100 + k * 10; ctx.lineTo(x, yl + Math.sin(x / 14 + u * 6) * 4); } ctx.lineTo(slots[i] + 100, base + 10); ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.restore(); }
    forma(i); ctx.strokeStyle = fg(a * ap(u, .1 + i * .06)); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); }
  // el chorro: va de un recipiente a otro
  const k = clamp((u - t0) / per, 0, 2.999), i = Math.floor(k), f = k - i, mv = eio(clamp((f) / .2)), sx = i === 0 ? slots[0] : lerp(slots[i - 1], slots[i], mv), fin = sal(u, d * .9, .2);
  const top = -205; ctx.save(); ctx.strokeStyle = fg(a * .9 * fin); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, top + 30); for (let j = 1; j <= 12; j++) ctx.lineTo(sx + Math.sin(j + u * 12) * 2, top + 30 + j * 22); ctx.stroke(); ctx.restore();
  for (let j = 0; j < 5; j++) { const q = cic_(u, 2, j / 5); disco(sx + (hash(j, 1) - .5) * 30, top + 30 + q * 290, 4, a * .6 * fin * (1 - q)); }
  rr(sx - 45, top - 20, 90, 40, 12); ctx.strokeStyle = fg(a * fin); ctx.lineWidth = 4; ctx.stroke();
  } finally { ctx.restore(); }
};

// 5 · Gana antes de pelear: arriba, plan → pelea → ✓; abajo, pelea → «?».
G.f156_antes = (u, d) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .08), y1 = -130, y2 = 140, r1 = [.19 * d, .55 * d], r2 = [.56 * d, .92 * d];
  const plan = (x, y, al, p) => { rr(x - 70, y - 55, 140, 110, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.setLineDash([7, 7]); trazo([[x - 48, y + 30], [x - 20, y - 5], [x + 10, y + 18], [x + 40, y - 28]], p, al, 3.5); ctx.restore(); tache(x + 42, y - 32, 9, P_(p, .9, 1) > 0 ? 1 : 0, al, 4); };
  const interroga = (x, y, al) => { T('?', x, y + 8 + Math.sin(u * 5) * 5, { z: 110, w: 800, a: al }); };
  // fila del que vence
  const q1 = P_(u, r1[0], r1[1]);
  mono_('VENCE', -185, y1 - 80, a * ap(u, .15), 24);
  plan(-150, y1, a * ap(u, .2, .25), P_(u, r1[0] + .1, r1[0] + .9)); palomita(-150 + 85, y1 - 55, 14, P_(u, r1[0] + .9, r1[0] + 1.2), a, 5);
  flecha(-60, y1, 40, y1, eo(P_(u, r1[0] + 1.1, r1[0] + 1.5)), a, 5);
  f156_espadas(130, y1, .75, a * ap(u, r1[0] + 1.4), 0); palomita(215, y1 - 50, 18, P_(u, r1[1] - .2, r1[1] + .1), a, 6);
  // fila del que pierde
  mono_('PIERDE', -185, y2 - 80, a * ap(u, .25) * lerp(.4, 1, ap(u, r2[0] - .2)), 24);
  const sh = Math.sin(u * 20) * 4 * entre(u, r2[0] + .1, r2[0] + 1.2);
  f156_espadas(-150 + sh, y2, .75, a * ap(u, r2[0], .25), 0);
  flecha(-60, y2, 40, y2, eo(P_(u, r2[0] + .9, r2[0] + 1.3)), a * .8, 5);
  interroga(140, y2, a * ap(u, r2[0] + 1.3) * (.75 + .25 * Math.sin(u * 4)));
  // separador entre las dos filas
  linea(-240, 5, 240, 5, a * .3, 2, [8, 10]);
  if (q1 > 0 && q1 < 1) aro(-150, y1, 90 + 10 * Math.sin(u * 6), a * .25, 2);
  } finally { ctx.restore(); }
};

// 6 · Deja una salida: el cerco se cierra y el de adentro se vuelve puro filo; se abre un hueco y se va en calma.
G.f156_salida = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), N = 16, cierra = eio(P_(u, .2, m * .85)), R = lerp(250, 140, cierra), abre = eio(P_(u, m, m + .5)), va = eio(P_(u, m + .5, d * .95));
  // el cerco: soldados como puntos con anillo
  for (let i = 0; i < N; i++) { let an = i / N * TAU_ + u * .1, rr2 = R; const enHueco = Math.abs(((an % TAU_) + TAU_) % TAU_ - (u * .1 % TAU_)) < .01;
    const off = i === 0 ? 1 : i === 1 ? 1 : i === N - 1 ? -1 : 0; if (i === 0) { an += 0; rr2 += abre * 70; } if (i === 1) an += abre * .35; if (i === N - 1) an -= abre * .35;
    const x = Math.cos(an) * rr2, y = Math.sin(an) * rr2 * .9; disco(x, y, 14, a * ap(u, .1 + i * .02) * (i === 0 ? 1 - abre : 1)); aro(x, y, 24, a * .35, 2); }
  // el de adentro: con picos mientras está acorralado, redondo al ver la salida
  const furia = cierra * (1 - abre), pic = 12, sz = 46 + 10 * furia * Math.abs(Math.sin(u * 10)), ang0 = u * .1, cx = Math.cos(ang0) * va * 340, cy = Math.sin(ang0) * va * 340 * .9;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(u * 2 * furia); ctx.beginPath(); for (let k = 0; k < pic * 2; k++) { const an = k / (pic * 2) * TAU_, r = k % 2 ? sz * lerp(1, .55, furia) : sz; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (furia > .5) for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u, q = cic_(u, 2, k / 6); linea(Math.cos(an) * (sz + 10 + q * 30), Math.sin(an) * (sz + 10 + q * 30), Math.cos(an) * (sz + 24 + q * 30), Math.sin(an) * (sz + 24 + q * 30), a * (1 - q), 3); }
  // el camino de salida
  if (abre > 0) { const ex = Math.cos(ang0) * 300, ey = Math.sin(ang0) * 300 * .9; ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; linea(0, 0, ex, ey, a * .6 * abre, 3, [10, 10]); ctx.restore(); flecha(ex - 60, ey, ex - 10, ey, abre, a * (1 - va * .7), 5); }
  } finally { ctx.restore(); }
};

// 7 · Guerra larga, nadie gana: el reloj de arena gira y gira; a los dos lados las reservas se vacían por igual.
G.f156_larga = (u, d) => {
  const a = ap(u, .08), per = 1.3, vuelta = Math.floor(u / per), f = (u % per) / per, gira = eio(P_(f, .82, 1)), rem = d * .72, gasto = eio(P_(u, .2, rem));
  // el reloj de arena
  ctx.save(); ctx.translate(0, -10); ctx.rotate((vuelta + gira) * Math.PI);
  const W = 70, H = 120; trazo([[-W, -H], [W, -H], [8, -6], [8, 6], [W, H], [-W, H], [-8, 6], [-8, -6]], 1, a, 5, true);
  linea(-W - 14, -H, W + 14, -H, a, 6); linea(-W - 14, H, W + 14, H, a, 6);
  const arriba = 1 - (gira > 0 ? 1 : f / .82), y = -H + (H - 10) * (1 - arriba);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-W, -H); ctx.lineTo(W, -H); ctx.lineTo(0, 0); ctx.closePath(); ctx.clip(); rr(-W, y * 1 + 0, 2 * W, -y, 0); ctx.fillStyle = fg(.4 * a); ctx.fillRect(-W, lerp(-H, -8, 1 - arriba), 2 * W, H); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-W, H); ctx.lineTo(W, H); ctx.lineTo(0, 0); ctx.closePath(); ctx.clip(); ctx.fillStyle = fg(.4 * a); ctx.fillRect(-W, lerp(H, 8, 1 - arriba), 2 * W, H); ctx.restore();
  if (gira <= 0) linea(0, 0, 0, H - 4, a * .6, 2.5, [4, 6]);
  ctx.restore();
  // las reservas de los dos lados
  [-1, 1].forEach((s) => { const x = s * 205, y0 = 200, y1 = -130, h = (y0 - y1 - 12) * (1 - gasto);
    rr(x - 30, y1, 60, y0 - y1, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); if (h > 2) { rr(x - 22, y0 - 6 - h, 44, h, 10); ctx.fillStyle = fg(.7 * a * (gasto > .8 ? .5 + .5 * Math.abs(Math.sin(u * 10)) : 1)); ctx.fill(); }
    monito(x, y1 - 10, { s: .8, a, inc: s * -.25 * gasto + Math.sin(u * 2 + s) * .04 });
    tache(x, (y0 + y1) / 2, 26, eo(P_(u, rem, rem + .35)), a, 8); mono_('0', x, y0 + 36, a * ap(u, rem + .2), 28); });
  mono_('×' + (vuelta + 1), 0, 160, a * .8, 26);
};

Object.assign(SON, {
  f156_conocete: [['escaner', .11, .3], ['escaner', .35, .3], ['ascenso', .62, .35]],
  f156_sinpelear: [['metal', .05, .3], ['viento', .55, .3], ['acierto', .66, .3]],
  f156_aparenta: [['burbujas', .1, .3], ['ojo', 'm', .35]],
  f156_agua: [['burbujas', .08, .35], ['burbujas', .45, .3]],
  f156_antes: [['papel', .2, .3], ['acierto', .5, .3], ['metal', .56, .3], ['error', .8, .3]],
  f156_salida: [['pasos', .05, .3], ['latido', .4, .3], ['whoosh', 'm', .3]],
  f156_larga: [['tictac', .05, .3], ['vuelta', .3, .25], ['apagado', .72, .35]],
});
