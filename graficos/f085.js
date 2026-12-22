// Gráficos de «7 ideas de Schopenhauer que NO conoces» (serie filosofía, f085, 12 dic 2026).

// helper: erizo mirando a la derecha (dir = 1) o a la izquierda (dir = -1); y = piso
function f085_erizo(x, y, dir, s, a, u, eriza = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  // púas
  for (let i = 0; i <= 16; i++) { const an = Math.PI + .15 + i / 16 * (Math.PI - .5), L = 26 + 8 * eriza + 3 * Math.sin(u * 6 + i), cx = -8 + Math.cos(an) * 70, cy = -6 + Math.sin(an) * 52;
    linea(cx, cy, cx + Math.cos(an - .35) * L, cy + Math.sin(an - .35) * L, a, 4); }
  // cuerpo
  ctx.beginPath(); ctx.ellipse(-8, -6, 72, 54, 0, Math.PI, TAU_); ctx.quadraticCurveTo(80, -2, 64, -6); ctx.lineTo(-80, -6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  // cara: hocico, ojo y nariz
  ctx.beginPath(); ctx.moveTo(40, -42); ctx.quadraticCurveTo(80, -30, 92, -12); ctx.quadraticCurveTo(70, -4, 46, -6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  disco(92, -13, 6, a); disco(58, -28, 4.5, a);
  for (const fx of [-40, 20]) linea(fx, -6, fx + 4, 2, a, 5);
  ctx.restore();
}
// helper: flecha de arquero
function f085_saeta(x, y, an, L, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an);
  linea(-L, 0, 0, 0, a, 4); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-12, -9); ctx.lineTo(-12, 9); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  for (const sd of [-1, 1]) linea(-L, 0, -L - 12, sd * 10, a, 3);
  ctx.restore();
}
// helper: diana
function f085_diana(x, y, r, a, dash) { for (let k = 0; k < 3; k++) aro(x, y, r * (1 - k * .3), a, 4, 0, TAU_, dash); disco(x, y, r * .14, a); }

// 1 · El dilema del erizo: dos erizos con frío se acercan, se pinchan y se alejan; en m se quedan a la distancia justa con calor entre los dos.
G.f085_erizo = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), piso = 140, t1 = m * .5, pica = Math.sin(pr(u, t1, t1 + .35) * Math.PI), justa = eio(P_(u, m, m + .6));
  // posición: lejos → juntos → rebotan → distancia justa
  const junta = eio(P_(u, .2, t1)), rebota = eo(P_(u, t1, t1 + .4)), gap = lerp(lerp(lerp(250, 165, junta), 232, rebota), 205, justa);
  // nieve
  for (let i = 0; i < 22; i++) { const q = cic_(u, .25 + hash(i, 1) * .2, hash(i, 2)), x = -215 + hash(i, 3) * 430 + Math.sin(u * 2 + i) * 14, y = lerp(-195, piso, q); disco(x, y, 3 + hash(i, 4) * 2.5, a * .6 * (1 - justa * .4)); }
  linea(-215, piso, 215, piso, a * .5, 3);
  const frio = (1 - justa) * (1 - junta * .7), tie = Math.sin(u * 45) * 3 * frio;
  f085_erizo(-gap / 2 + tie, piso, 1, 1.05, a, u, pica);
  f085_erizo(gap / 2 - tie, piso, -1, 1.05, a, u + 1, pica);
  // el piquete
  if (pica > 0) for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_, r = 20 + pica * 40; linea(Math.cos(an) * r * .5, piso - 70 + Math.sin(an) * r * .5, Math.cos(an) * r, piso - 70 + Math.sin(an) * r, pica, 4); }
  // el calor de la distancia justa
  if (justa > 0) { for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(0, piso - 50, 20 + q * 60, justa * .6 * (1 - q), 3); }
    disco(0, piso - 50, 12 + 3 * Math.sin(u * 5), justa * .9);
    linea(-gap / 2 + 90, piso + 40, gap / 2 - 90, piso + 40, justa * .7, 3); for (const sd of [-1, 1]) linea(sd * (gap / 2 - 90), piso + 30, sd * (gap / 2 - 90), piso + 50, justa * .7, 3); }
  } finally { ctx.restore(); }
};

// 2 · El péndulo: un monito sobre el péndulo va y viene: de un lado la estrella que no alcanza (desear), del otro «Z z» (aburrirse).
G.f085_pendulo = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), px = 0, py = -215, L = 330, amp = .62 * ap(u, .05, .6), th = amp * Math.sin(u * 2.4 - .3), bx = px + Math.sin(th) * L, by = py + Math.cos(th) * L;
  // arco del recorrido
  aro(px, py, L, a * .35, 3, Math.PI / 2 - .7, Math.PI / 2 + .7, [8, 12]);
  // estela
  for (let k = 1; k <= 6; k++) { const t2 = amp * Math.sin((u - k * .05) * 2.4 - .3); disco(px + Math.sin(t2) * L, py + Math.cos(t2) * L, 30 - k * 3, a * .12 * (7 - k) / 6); }
  linea(px, py, bx, by, a, 4); disco(px, py, 8, a); linea(px - 40, py, px + 40, py, a, 5);
  disco(bx, by, 44, 1, bg(1)); aro(bx, by, 44, a, 5); disco(bx, by, 34, a * .25);
  monito(bx, by - 44, { s: 1.05, a, brazos: Math.sin(th) < 0 ? .9 : -.3, inc: -th * .6 });
  // lados: deseo (izquierda) y aburrimiento (derecha)
  const izq = clamp((-Math.sin(th) - .3) / .3), der = clamp((Math.sin(th) - .3) / .3);
  const sx = -225, sy = 20; ctx.save(); ctx.translate(sx, sy); ctx.rotate(u * .8); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 28, an = -Math.PI / 2 + i / 10 * TAU_; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg((.3 + .6 * izq) * a); ctx.fill(); ctx.restore();
  if (izq > 0) aro(sx, sy, 40 + izq * 10, izq * .5, 3);
  for (let i = 0; i < 2; i++) { const q = cic_(u, .7, i / 2); mono_('Z', 220 + q * 25 - i * 30, 20 - q * 60 + i * 30, a * (.35 + .65 * der) * Math.sin(q * Math.PI), 30 - i * 6); }
  mono_('DOLOR', -165, 200, a * (.45 + .55 * izq), 24); mono_('ABURRIMIENTO', 135, 200, a * (.45 + .55 * der), 24);
  } finally { ctx.restore(); }
};

// 3 · Lo que te falta: un pastel de 8 rebanadas con una que falta; la lupa se va al hueco y todo lo demás se apaga.
G.f085_falta = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), R = 190, cx = -20, cy = 20, tr = d * .55, fija = eio(P_(u, tr * .5, tr)), apaga = eio(P_(u, tr, tr + .6)), n = 8, falta = 2;
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i / n * TAU_ + .03, a1 = a0 + TAU_ / n - .06, mid = (a0 + a1) / 2, k = back(ap(u, .1 + i * .06, .25));
    if (i === falta) {
      const pul = .5 + .5 * Math.sin(u * 6); ctx.save(); ctx.beginPath(); ctx.moveTo(cx + Math.cos(mid) * 8, cy + Math.sin(mid) * 8); ctx.arc(cx + Math.cos(mid) * 8, cy + Math.sin(mid) * 8, R, a0, a1); ctx.closePath(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; ctx.strokeStyle = fg(a * (.5 + .5 * apaga * pul)); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      continue; }
    const ox = Math.cos(mid) * 4, oy = Math.sin(mid) * 4; ctx.save(); ctx.translate(cx + ox, cy + oy); ctx.scale(k, k);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0, a1); ctx.closePath(); ctx.fillStyle = fg(lerp(.25, .06, apaga) * a); ctx.fill(); ctx.strokeStyle = fg(a * lerp(1, .3, apaga)); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  }
  // la lupa: pasea por el pastel y luego se queda en el hueco
  const fa = -Math.PI / 2 + (falta + .5) / n * TAU_, hx = cx + Math.cos(fa) * R * .6, hy = cy + Math.sin(fa) * R * .6;
  const pa = u * 1.4, wx = cx + Math.cos(pa) * R * .55, wy = cy + Math.sin(pa) * R * .55, lx = lerp(wx, hx, fija), ly = lerp(wy, hy, fija), lr = lerp(50, 62, apaga) + 3 * Math.sin(u * 5) * apaga;
  disco(lx, ly, lr, 1, bg(.5)); aro(lx, ly, lr, a, 6); linea(lx + lr * .7, ly + lr * .7, lx + lr * 1.6, ly + lr * 1.6, a, 10);
  T('?', hx, hy + 4, { z: 56, w: 800, a: a * apaga });
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(hx, hy, lr + q * 60, apaga * .45 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · Leer es pensar con otro: del libro sube un chorro de letras a la cabeza; en m el libro se cierra y se prende el foco propio.
G.f085_leer = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), cierra = eio(P_(u, m, m + .4)), prende = ap(u, m + .3, .3), hx = 20, hy = -70;
  // la cabeza de perfil (mirando a la derecha)
  ctx.save(); ctx.translate(hx, hy); ctx.beginPath();
  ctx.moveTo(-60, 120); ctx.bezierCurveTo(-120, 60, -130, -60, -60, -110); ctx.bezierCurveTo(0, -150, 100, -120, 105, -40); ctx.lineTo(125, 0); ctx.lineTo(105, 8); ctx.bezierCurveTo(110, 30, 100, 40, 90, 46); ctx.bezierCurveTo(95, 70, 70, 80, 40, 78); ctx.lineTo(40, 120);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  // el libro abajo
  const bx = -150, by = 190, ab = 1 - cierra;
  ctx.save(); ctx.translate(bx, by); ctx.lineJoin = 'round';
  for (const s of [-1, 1]) { const w = 90 * (s > 0 ? 1 : lerp(1, -1, cierra)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(w * .5, -14 * ab - 8, w, -6 * ab); ctx.lineTo(w, 50); ctx.quadraticCurveTo(w * .5, 40, 0, 52); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    if (ab > .5) for (let r = 0; r < 3; r++) linea(s * 14, 10 + r * 12, s * 70, 8 + r * 12, a * .5, 2.5); }
  ctx.restore();
  // el chorro de ideas ajenas: del libro a la cabeza
  const B = (t) => { const P0 = [bx, by - 20], P1 = [bx - 40, 0], P2 = [-120, -80], P3 = [hx - 10, hy - 30], k = 1 - t; return [k * k * k * P0[0] + 3 * k * k * t * P1[0] + 3 * k * t * t * P2[0] + t * t * t * P3[0], k * k * k * P0[1] + 3 * k * k * t * P1[1] + 3 * k * t * t * P2[1] + t * t * t * P3[1]]; };
  for (let i = 0; i < 10; i++) { const q = cic_(u, .7, i / 10), [x, y] = B(q), al = a * ap(u, .2) * Math.sin(q * Math.PI) * (1 - cierra); if (al > .01) { rr(x - 10, y - 4, 20, 8, 3); ctx.fillStyle = fg(al); ctx.fill(); } }
  // dentro de la cabeza: antes, las ideas que llegan dan vueltas; luego, el foco propio
  for (let i = 0; i < 6; i++) { const an = u * 1.6 + i / 6 * TAU_; rr(hx - 10 + Math.cos(an) * 45 - 9, hy - 30 + Math.sin(an) * 30 - 4, 18, 8, 3); ctx.fillStyle = fg(a * .6 * ap(u, .5) * (1 - prende)); ctx.fill(); }
  foco(hx - 10, hy - 30, 1.5 * back(prende), prende, 1 + .3 * Math.sin(u * 6));
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(hx - 10, hy - 30, 80 + q * 80, prende * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · Talento y genio: las flechas de los demás no llegan; la del talento da en la diana lejana; la del genio se va a donde no hay nada… y ahí aparece una diana.
G.f085_genio = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), piso = 220, ax = -215, ay = piso - 95, t1 = d * .18, h1 = d * .45, t2 = d * .56, h2 = d * .78, revela = ap(u, h2, .35);
  linea(-270, piso, 270, piso, a * .45, 3);
  monito(ax - 20, piso, { s: 1.3, a, brazos: .5 });
  aro(ax + 6, ay, 44, a, 4, -1.2, 1.2);
  // la diana lejana (visible)
  const D1 = [200, -150]; f085_diana(D1[0], D1[1], 52, a);
  // las flechas de los demás: caen cortas, clavadas en el piso
  for (let i = 0; i < 3; i++) { const t0 = .1 + i * .12, q = eo(P_(u, t0, t0 + .45)), x1 = -110 + i * 70, x = lerp(ax + 30, x1, q), y = lerp(ay, piso - 10, q) - Math.sin(q * Math.PI) * 60, an = q < 1 ? Math.atan2(piso - 10 - ay + 60 * Math.cos(q * Math.PI) * -1, x1 - ax) : .9;
    if (u > t0) f085_saeta(x, y, lerp(-.4, .9, q), 50, a * .5); }
  // la del talento
  if (u > t1) { const q = eio(P_(u, t1, h1)), x = lerp(ax + 30, D1[0] - 6, q), y = lerp(ay, D1[1], q) - Math.sin(q * Math.PI) * 80; f085_saeta(x, y, lerp(-.75, .35, q), 70, a); }
  const g1 = Math.sin(pr(u, h1, h1 + .3) * Math.PI); if (g1 > 0) aro(D1[0], D1[1], 60 + g1 * 30, g1 * .6, 3);
  // la del genio: hacia la nada (abajo a la derecha)
  const D2 = [205, 95];
  if (u > t2) { const q = eio(P_(u, t2, h2)), x = lerp(ax + 30, D2[0] - 6, q), y = lerp(ay, D2[1], q) - Math.sin(q * Math.PI) * 140; f085_saeta(x, y, lerp(-1, .9, q), 70, a); }
  // la diana que nadie veía
  if (revela > 0) { ctx.save(); ctx.translate(D2[0], D2[1]); ctx.scale(back(revela), back(revela)); f085_diana(0, 0, 60, revela, [8, 8]); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(D2[0], D2[1], 70 + q * 60, revela * .45 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 6 · Tu campo de visión: alumbra con su lámpara hasta la orilla de su burbuja y cree que ahí se acaba el mundo; en el remate la burbuja se abre y aparece todo lo demás.
G.f085_vision = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), tr = d * .58, abre = eio(P_(u, tr, tr + .8)), R = lerp(150, 520, abre), cx = 0, cy = 40;
  // el mundo de afuera (aparece al abrirse)
  for (let i = 0; i < 46; i++) { const x = (hash(i, 1) - .5) * 560, y = (hash(i, 2) - .5) * 520, dd = Math.hypot(x - cx, y - cy); if (dd < 170) continue; const vis = clamp((R - dd) / 40) * a, tipo = i % 4, tw = .6 + .4 * Math.sin(u * 3 + i);
    if (vis <= .01) continue;
    if (tipo === 0) disco(x, y, 4, vis * tw);
    else if (tipo === 1) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = fg(vis * .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(-14, -4); ctx.lineTo(0, -16); ctx.lineTo(14, -4); ctx.lineTo(14, 10); ctx.closePath(); ctx.stroke(); ctx.restore(); }
    else if (tipo === 2) { linea(x, y + 14, x, y - 2, vis * .8, 3); aro(x, y - 10, 11, vis * .8, 3); }
    else monito(x, y + 18, { s: .38, a: vis * .8 }); }
  // la burbuja
  aro(cx, cy, R, a * lerp(.9, 0, abre), 5, 0, TAU_, abre > 0 ? [14, 14] : undefined);
  // el monito con su lámpara
  const mx = -60, my = cy + 70, ang = Math.sin(u * 1.4) * .5 - .2;
  monito(mx, my, { s: 1.1, a });
  const lx = mx + 22, ly = my - 52, Lc = lerp(140, 300, abre);
  ctx.save(); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.arc(lx, ly, Lc, ang - .32, ang + .32); ctx.closePath(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.restore();
  linea(mx, my - 48 * 1.1, lx, ly, a, 4); disco(lx, ly, 6, a);
  // la orilla «del mundo» que él cree: tope donde pega la luz
  if (abre < .5) { const ex = lx + Math.cos(ang) * Lc, ey = ly + Math.sin(ang) * Lc; for (let k = 0; k < 2; k++) { const q = cic_(u, 1.2, k / 2); aro(ex, ey, 8 + q * 20, a * .5 * (1 - q) * (1 - abre * 2), 2.5); } }
  // remate: ondas hacia afuera
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(cx, cy, 180 + q * 120, ap(u, tr + .5, .3) * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 7 · La salud: el corazón late y la barra de felicidad se llena hasta 9 de 10; en m el latido se aplana y la barra se apaga; al final regresa.
G.f085_salud = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), llena = P_(u, .3, m * .9), cae = eio(P_(u, m, m + .4)), vuelve = eio(P_(u, m + (d - m) * .7, d)), vivo = 1 - cae + vuelve * cae;
  // el corazón que late
  const per = .8, ph = cic_(u, 1 / per), lat = vivo * (Math.exp(-ph * 9) * .14 + Math.exp(-Math.abs(ph - .18) * 30) * .08), hs = 1.55 * (1 + lat), hy = -115;
  ctx.save(); ctx.translate(0, hy); ctx.scale(hs, hs); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -6, -46, -58, 0, -30); ctx.bezierCurveTo(46, -58, 60, -6, 0, 30); ctx.closePath(); ctx.fillStyle = fg((.12 + .25 * vivo) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // la línea del latido
  const ly = 40, pts = []; for (let i = 0; i <= 120; i++) { const x = -260 + i * (520 / 120), t = u - (260 - x) / 400, q = cic_(t, 1 / per), v = vivo; let y = 0; if (q > .1 && q < .14) y = -60 * v; else if (q > .14 && q < .18) y = 40 * v; else if (q > .18 && q < .22) y = -16 * v; pts.push([x, ly + y]); }
  trazo(pts, 1, a * .85, 3.5);
  // la barra de 10 partes
  const by = 175, w = 44, gap = 6, x0 = -5 * (w + gap) + gap / 2;
  for (let i = 0; i < 10; i++) { const x = x0 + i * (w + gap), on = i < 9 ? clamp(llena * 9 - i) * (i === 0 ? 1 : vivo) : 0, on2 = i === 0 ? clamp(llena * 9) : on;
    rr(x, by - 32, w, 64, 6); ctx.fillStyle = fg(on2 * .85 * a); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke(); }
  mono_(Math.round(cuenta(u, .3, m * .9, 9 * 1)) * 1 + '/10', 0, by + 64, a * vivo + a * .3 * (1 - vivo), 30);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f085_erizo: [['viento', .05, .25], ['chispa', .32, .35], ['ascenso', 'm', .3]],
  f085_pendulo: [['tictac', .1, .3], ['whoosh', .45, .25]],
  f085_falta: [['pop', .1, .25], ['escaner', .3, .25], ['ojo', .55, .35]],
  f085_leer: [['pagina', .1, .3], ['papel', .35, .25], ['campanilla', 'm', .35]],
  f085_genio: [['whoosh', .18, .3], ['golpe', .45, .35], ['ojo', .78, .35]],
  f085_vision: [['radar', .1, .3], ['despegue', .58, .3]],
  f085_salud: [['latido', .05, .4], ['contador', .1, .25], ['apagado', 'm', .35], ['latido', .92, .35]],
});
