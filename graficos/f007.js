// Gráficos de «6 misterios de la mente que NO conoces» (serie filosofía f007, 12 dic 2026).

// cerebro de perfil (centro x, y; escala s)
function f007_cerebro(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); for (let i = 0; i <= 70; i++) { const an = i / 70 * TAU_, r = 1 + .07 * Math.sin(an * 10 + 1) + .02 * Math.sin(u * 3 + an * 4); ctx.lineTo(Math.cos(an) * 80 * r, Math.sin(an) * 58 * r); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.strokeStyle = fg(a * .55); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-50, -20); ctx.bezierCurveTo(-20, -40, 10, -10, 40, -30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, 20); ctx.bezierCurveTo(-10, 0, 20, 30, 55, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, -50); ctx.bezierCurveTo(-20, -30, 0, -20, -5, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 54); ctx.bezierCurveTo(34, 70, 26, 86, 34, 100); ctx.lineWidth = 6; ctx.strokeStyle = fg(a); ctx.stroke();   // tallo
  ctx.restore();
}
// molécula hexagonal chiquita
function f007_hex(x, y, r, giro, a) {
  if (a <= .003) return; const pts = []; for (let i = 0; i < 6; i++) { const an = giro + i / 6 * TAU_; pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]); }
  trazo(pts, 1, a, 3, true); disco(pts[0][0], pts[0][1], 4, a); disco(pts[3][0], pts[3][1], 4, a);
}

// 1 · El problema difícil: el cerebro se enciende por zonas; la química viaja hacia la «experiencia»… y ahí hay un hueco: ¿?
G.f007_dificil = (u, d, m) => {
  ctx.save(); ctx.scale(1.05, 1.05); try {
  const a = ap(u, .1), duda = ap(u, m, .35), bx = -95, by = 75;
  f007_cerebro(bx, by, 1.75, a, u);
  // zonas que se encienden, una tras otra
  const Z = [[-80, -40], [-15, -60], [55, -28], [-40, 32], [40, 40], [95, 6]];
  for (let i = 0; i < Z.length; i++) { const q = cic_(u, .9, i / Z.length), on = ap(u, .2 + i * .15);
    const x = bx + Z[i][0], y = by + Z[i][1]; disco(x, y, 7, a * on * (.4 + .6 * (1 - q))); aro(x, y, 8 + q * 22, a * on * (1 - q) * .7, 2.5); }
  // la «experiencia»: una nube con un sol adentro (lo que se siente)
  const nx = 140, ny = -140, sn = 1.3 * (1 + .03 * Math.sin(u * 2.4));
  ctx.save(); ctx.translate(nx, ny); ctx.scale(sn, sn); ctx.beginPath();
  for (const [cx, cy, r] of [[-40, 10, 40], [0, -18, 48], [44, 6, 40], [10, 30, 38]]) ctx.moveTo(cx + r, cy), ctx.arc(cx, cy, r, 0, TAU_);
  ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(nx, ny); ctx.scale(sn, sn);
  ctx.beginPath(); ctx.moveTo(-80, 20); ctx.bezierCurveTo(-95, -20, -60, -50, -30, -40); ctx.bezierCurveTo(-25, -75, 35, -80, 45, -40); ctx.bezierCurveTo(85, -45, 100, 10, 70, 30); ctx.bezierCurveTo(70, 70, 10, 75, 0, 55); ctx.bezierCurveTo(-30, 75, -80, 60, -80, 20); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
  // adentro: un corazón que late (sentir)
  const lat = 1 + .12 * Math.max(0, Math.sin(u * 7)) * ap(u, .5);
  ctx.save(); ctx.translate(nx, ny + 6); ctx.scale(lat * 1.45, lat * 1.45); ctx.beginPath(); ctx.moveTo(0, 26); ctx.bezierCurveTo(-46, -4, -28, -42, 0, -18); ctx.bezierCurveTo(28, -42, 46, -4, 0, 26); ctx.closePath();
  ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // moléculas que viajan del cerebro hacia la nube y se pierden en el hueco
  for (let k = 0; k < 6; k++) { const q = cic_(u, .45, k / 6), x = lerp(-10, 90, q), y = lerp(10, -60, q) + Math.sin(q * 6 + k) * 22;
    f007_hex(x, y, 13, u * 2 + k, a * ap(u, .4) * Math.sin(q * Math.PI)); }
  // remate: el hueco es un «?»
  T('?', 170, 140 + Math.sin(u * 4) * 5, { z: 140 * rebote(u, m, .4), w: 800, a: duda });
  aro(170, 105, 80, duda * .5, 3, 0, TAU_, [8, 10]);
  } finally { ctx.restore(); }
};

// busto de persona (hombros + cabeza) con sonrisa que habla
function f007_busto(x, y, s, a, u, habla) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-80, 120); ctx.bezierCurveTo(-80, 40, -40, 20, 0, 20); ctx.bezierCurveTo(40, 20, 80, 40, 80, 120); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -30, 44, 52, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  disco(-15, -40, 5, a); disco(15, -40, 5, a);
  const ab = habla * (.5 + .5 * Math.abs(Math.sin(u * 9)));
  ctx.beginPath(); ctx.moveTo(-18, -8); ctx.quadraticCurveTo(0, 6 + ab * 10, 18, -8); if (ab > .1) ctx.quadraticCurveTo(0, -2, -18, -8); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}

// 2 · El zombi filosófico: dos personas iguales que hablan y ríen; por dentro, una late y la otra es una línea plana.
G.f007_zombi = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), habla = .6 + .4 * Math.sin(u * 2);
  const L = -140, R = 140, y = 40;
  f007_busto(L, y, 1.35, a, u, habla); f007_busto(R, y, 1.35, a, u + .7, habla);
  // «ja ja» saliendo de los dos
  for (const [x, s] of [[L, -1], [R, 1]]) for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); mono_('JA', x + s * (75 + q * 30), y - 100 - q * 60, a * (1 - q) * ap(u, .3), 26); }
  // adentro: el pecho de uno late; el del otro está vacío
  const pts = [], pts2 = [], W = 130;
  for (let i = 0; i <= 40; i++) { const k = i / 40, ph = (k * 2 - u * 1.4) % 1, ph1 = (ph + 1) % 1;
    const beat = ph1 < .08 ? -Math.sin(ph1 / .08 * Math.PI) * 36 : (ph1 < .14 ? Math.sin((ph1 - .08) / .06 * Math.PI) * 14 : 0);
    pts.push([L - W / 2 + k * W, y + 120 + beat]); pts2.push([R - W / 2 + k * W, y + 120]); }
  trazo(pts, ap(u, .3, .5), a, 4); trazo(pts2, ap(u, .3, .5), a * .7, 4);
  // remate: el «=» por fuera y el «?» por dentro
  T('=', 0, 0, { z: 100, w: 800, a: a * (1 - rem) });
  T('?', 0, 0 + Math.sin(u * 4) * 5, { z: 130 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// murciélago que vuela (aleteo 0..1)
function f007_murci(x, y, s, flap, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const w = lerp(-30, 30, flap);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx, 1); ctx.beginPath(); ctx.moveTo(10, -6);
    ctx.bezierCurveTo(40, -30 - w, 90, -40 - w, 120, -10 - w); ctx.quadraticCurveTo(100, -4 - w * .6, 92, 10 - w * .4); ctx.quadraticCurveTo(76, 0 - w * .4, 64, 16 - w * .3); ctx.quadraticCurveTo(46, 4, 34, 18); ctx.quadraticCurveTo(22, 8, 10, 14); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, 6, 16, 24, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  trazo([[-10, -12], [-14, -32], [-3, -18]], 1, a, 3.5); trazo([[10, -12], [14, -32], [3, -18]], 1, a, 3.5); disco(-6, -4, 2.8, 1, bg(1)); disco(6, -4, 2.8, 1, bg(1));
  ctx.restore();
}

// 3 · El murciélago de Nagel: lanza ecos y caza; tú lo estudias con tu libreta, pero hay una burbuja a la que no entras.
G.f007_murcielago = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = ap(u, m, .4), bx = -40 + Math.sin(u * .8) * 20, by = -80 + Math.sin(u * 1.6) * 14;
  // el insecto a la derecha
  const ix = 215 + Math.sin(u * 3) * 10, iy = -150 + Math.cos(u * 2.4) * 16; disco(ix, iy, 8, a); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(ix + s * 4, iy - 12, 6, 12, s * .5 + Math.sin(u * 30) * .3, 0, TAU_); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 2.5; ctx.stroke(); }
  // ecos: salen del murciélago y regresan
  const an0 = Math.atan2(iy - by, ix - bx);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(bx, by, 40 + q * 200, a * (1 - q) * .8, 3.5, an0 - .45, an0 + .45);
    const q2 = cic_(u, .7, k / 3 + .5); aro(ix, iy, 20 + q2 * 160, a * (1 - q2) * .45, 2.5, an0 + Math.PI - .4, an0 + Math.PI + .4, [6, 8]); }
  f007_murci(bx, by, 1.7, .5 + .5 * Math.sin(u * 9), a);
  // la burbuja de «cómo se siente»: punteada, girando, aparece en el remate
  if (rem > 0) { ctx.save(); ctx.translate(bx, by); ctx.rotate(u * .4); aro(0, 0, 150 * rebote(u, m, .45), rem * .85, 4, 0, TAU_, [14, 12]); ctx.restore(); }
  // tú, abajo, con tu libreta llenándose de datos
  const mx = -170, my = 240; monito(mx, my, { s: 1.3, a, brazos: .45 });
  const lx = mx + 40, ly = 90, lw = 140, lh = 130; rr(lx, ly, lw, lh, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const lleno = P_(u, .3, m); for (let i = 0; i < 6; i++) { const q = clamp(lleno * 6 - i); if (q > 0) linea(lx + 16, ly + 20 + i * 18, lx + 16 + (lw - 32) * q * (i % 2 ? .7 : 1), ly + 20 + i * 18, a * .8, 3.5); }
  // remate: intentas entrar y rebotas
  if (rem > 0) { const q = eio(P_(u, m + .1, m + .6)), tx = lerp(lx + lw + 10, bx - 40, q), ty = lerp(ly + 20, by + 120, q); flecha(lx + lw + 10, ly + 20, tx, ty, 1, rem, 5);
    tache(bx - 40, by + 140, 18, P_(u, m + .6, m + .9), rem, 6); T('?', 170, 150 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, m + .6, .4), w: 800, a: ap(u, m + .6) }); }
  } finally { ctx.restore(); }
};

// manzana: relleno «liso» o «rayado» (para dos maneras de ver el mismo color)
function f007_manzana(x, y, s, a, modo, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(30, -50, 62, -30, 58, 6); ctx.bezierCurveTo(56, 40, 30, 62, 12, 54); ctx.bezierCurveTo(4, 50, -4, 50, -12, 54); ctx.bezierCurveTo(-30, 62, -56, 40, -58, 6); ctx.bezierCurveTo(-62, -30, -30, -50, 0, -30); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill();
  if (modo === 1) { ctx.fillStyle = fg(.55 * a); ctx.fill(); }
  else if (modo === 2) { ctx.save(); ctx.clip(); for (let i = -8; i <= 8; i++) { const o = (u * 12) % 16; linea(i * 16 + o - 70, -70, i * 16 + o + 70, 70, a * .8, 3.5); } ctx.restore(); }
  ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(0, -30, 4, -56, a, 4.5); ctx.beginPath(); ctx.ellipse(18, -50, 16, 7, -.5, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  ctx.restore();
}
// ojo de frente
function f007_ojo(x, y, r, a, mira) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -r * .9, r, 0); ctx.quadraticCurveTo(0, r * .9, -r, 0); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.clip(); aro(mira[0], mira[1], r * .38, a, 4); disco(mira[0], mira[1], r * .18, a); ctx.restore();
}

// 4 · El espectro invertido: dos ojos miran la misma manzana; cada uno la «ve» distinta, y los dos la llaman ROJO.
G.f007_espectro = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), rem = ap(u, m, .35), ve = ap(u, .5, .4);
  const ax = 0, ay = -140 + Math.sin(u * 1.5) * 6;
  f007_manzana(ax, ay, 1.05, a, 0, u);
  const E = [[-150, 150, 1, 'TÚ'], [150, 150, 2, 'YO']];
  for (const [x, y, modo, lbl] of E) {
    const mira = [clamp((ax - x) / 10, -12, 12), -10]; f007_ojo(x, y, 58, a, mira);
    // rayo de vista punteado y que avanza
    ctx.save(); ctx.setLineDash([8, 10]); ctx.lineDashOffset = -u * 40; ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.lineTo(ax + (x < 0 ? -40 : 40), ay + 50); ctx.stroke(); ctx.restore();
    // lo que ve cada uno, en una burbuja
    const bx = x * 1.05, by = 30; ctx.save(); ctx.beginPath(); ctx.arc(bx, by, 70 * (.6 + .4 * ve), 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore(); aro(bx, by, 70 * (.6 + .4 * ve), a * ve, 3.5);
    disco(lerp(x, bx, .5), lerp(y - 50, by + 70, .5), 6, a * ve * .7);
    f007_manzana(bx, by + 4, .75 * ve, a * ve, modo, u);
    mono_(lbl, x, y + 72, a * .85, 26);
    mono_('ROJO', bx, by - 98, rem * (.7 + .3 * Math.sin(u * 5)), 28);
  }
  T('=', 0, 60, { z: 80 * rebote(u, m, .4), w: 800, a: rem * (1 - ap(u, m + .7)) });
  T('?', 0, 60 + Math.sin(u * 4) * 5, { z: 100 * rebote(u, m + .7, .4), w: 800, a: ap(u, m + .7) });
  } finally { ctx.restore(); }
};

// cabina de teletransporte
function f007_cabina(x, y, a, u, luz) {
  rr(x - 70, y - 210, 140, 220, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a + .12 * luz * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(x - 86, y + 6, 172, 18, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  rr(x - 86, y - 226, 172, 18, 6); ctx.stroke();
  for (let i = 0; i < 4; i++) disco(x - 45 + i * 30, y + 15, 3.5, a * (.4 + .6 * Math.abs(Math.sin(u * 4 + i))));
}

// 5 · El teletransportador de Parfit: te escanean en la Tierra, te arman de nuevo en Marte y el original se borra. ¿Eres tú?
G.f007_teletransporte = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), esc = P_(u, .3, d * .42), arma = eio(P_(u, d * .3, m)), borra = eio(P_(u, d * .45, m - .1)), rem = ap(u, m, .35);
  const L = -140, R = 140, y = 150;
  f007_cabina(L, y, a, u, esc > 0 && esc < 1 ? 1 : 0); f007_cabina(R, y, a, u, arma > 0 && arma < 1 ? 1 : 0);
  mono_('TIERRA', L, y + 60, a * .85, 24); mono_('MARTE', R, y + 60, a * .85, 24);
  // el original: escaneado y luego se desvanece en puntitos
  monito(L, y - 10, { s: 1.6, a: a * (1 - borra) });
  if (borra > 0 && borra < 1) for (let k = 0; k < 18; k++) { const q = borra; disco(L + (hash(k, 1) - .5) * 70 + (hash(k, 3) - .5) * 60 * q, y - 10 - hash(k, 2) * 150 - q * 50, 3, a * (1 - q)); }
  if (esc > 0 && esc < 1) { const sy = lerp(y - 200, y, cic_(esc, 2)); linea(L - 64, sy, L + 64, sy, a, 5); linea(L - 64, sy, L + 64, sy, a * .3, 14); }
  // la señal que viaja de cabina a cabina
  for (let k = 0; k < 5; k++) { const q = cic_(u, .9, k / 5), on = entre(u, .4, m, .2); const x = lerp(L + 80, R - 80, q), yy = y - 110 - Math.sin(q * Math.PI) * 90; disco(x, yy, 5, a * on * Math.sin(q * Math.PI)); }
  ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = fg(a * .3); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(L + 80, y - 110); ctx.quadraticCurveTo(0, y - 290, R - 80, y - 110); ctx.stroke(); ctx.restore();
  // la copia: se arma de abajo hacia arriba
  if (arma > 0) { ctx.save(); ctx.beginPath(); ctx.rect(R - 70, y - 10 - 150 * arma, 140, 160 * arma + 4); ctx.clip(); monito(R, y - 10, { s: 1.6, a, brazos: rem * .3 * Math.sin(u * 5) }); ctx.restore();
    if (arma < 1) { const ly = y - 10 - 150 * arma; linea(R - 60, ly, R + 60, ly, a, 4); } }
  T('?', R, -95 + Math.sin(u * 4) * 5, { z: 100 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// 6 · El cerebro dividido: las dos mitades se separan; una ve la llave y la mano la toma; la otra, que habla, se queda con «?».
G.f007_dividido = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), sep = eio(P_(u, .3, d * .35)), rem = ap(u, m, .35), toma = eio(P_(u, m, m + .6));
  const cy = -72, g = 8 + sep * 30;
  // las dos mitades vistas desde arriba
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * g, cy); ctx.scale(s, 1); ctx.beginPath();
    ctx.moveTo(0, -95); ctx.bezierCurveTo(62, -104, 105, -52, 105, 0); ctx.bezierCurveTo(105, 60, 62, 100, 0, 95); ctx.closePath();
    const on = s > 0 ? .25 + .15 * Math.sin(u * 6) : .08; ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(on * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(14, -58 + i * 48); ctx.bezierCurveTo(44, -76 + i * 48, 62, -34 + i * 48, 88, -52 + i * 48); ctx.stroke(); }
    ctx.restore(); }
  // el puente que se corta
  if (sep < 1) linea(-g, cy, g, cy, a * (1 - sep), 6); tache(0, cy, 14, P_(u, .3, .7), a * (1 - pr(u, d * .3, d * .4)), 5);
  // la mitad derecha «ve» la llave
  const kx = 140, ky = 150;
  ctx.save(); ctx.setLineDash([6, 9]); ctx.lineDashOffset = -u * 30; ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(g + 60, cy + 90); ctx.lineTo(kx, ky - 40); ctx.stroke(); ctx.restore();
  // la llave sobre la mesa
  linea(-260, 215, 260, 215, a * .6, 4);
  const lyy = lerp(ky, ky - 40, toma), lxx = kx; aro(lxx - 28, lyy, 18, a, 5); linea(lxx - 10, lyy, lxx + 40, lyy, a, 5); linea(lxx + 28, lyy, lxx + 28, lyy + 14, a, 5); linea(lxx + 40, lyy, lxx + 40, lyy + 16, a, 5);
  // la mano que baja y la toma
  const hx = kx + 6, hy = lerp(30, lyy - 30, eio(P_(u, d * .3, m))) ;
  linea(hx + 120, -40, hx + 20, hy - 30, a, 6);
  ctx.beginPath(); ctx.ellipse(hx + 10, hy - 10, 30, 22, -.3, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 4; i++) linea(hx - 14 + i * 12, hy + 4, hx - 16 + i * 12, hy + 22 - toma * 10, a, 5);
  palomita(kx + 90, 100, 22, P_(u, m + .5, m + .8), rem, 6);
  // la mitad izquierda habla… y no sabe el nombre
  const gx = -170, gy = 110; ctx.beginPath(); ctx.ellipse(gx, gy, 72, 52, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  trazo([[gx + 30, gy + 44], [gx + 50, gy + 80], [gx + 4, gy + 50]], 1, a, 4.5);
  ctx.save(); ctx.setLineDash([6, 9]); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-g - 60, cy + 90); ctx.lineTo(gx + 20, gy - 52); ctx.stroke(); ctx.restore();
  if (rem <= 0) for (let i = 0; i < 3; i++) disco(gx - 24 + i * 24, gy, 7, a * (.3 + .7 * Math.abs(Math.sin(u * 4 - i * .6))));
  T('?', gx, gy + 4 + Math.sin(u * 4) * 4, { z: 90 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f007_dificil: [['encendido', .1, .3], ['latido', .4, .3], ['pop', 'm', .35]],
  f007_zombi: [['latido', .2, .3], ['pop', 'm', .35]],
  f007_murcielago: [['radar', .1, .3], ['radar', .45, .25], ['error', 'm', .3]],
  f007_espectro: [['ojo', .15, .3], ['pop', 'm', .35]],
  f007_teletransporte: [['escaner', .1, .35], ['glitch', .5, .3], ['flash', 'm', .35]],
  f007_dividido: [['tijeras', .08, .35], ['clic', 'm', .3], ['error', .85, .25]],
});
