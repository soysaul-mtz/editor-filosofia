// Gráficos de «6 ideas de filósofos que NO conoces» (serie filosofía, bloque D, 12 dic 2026).

const f243_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f243_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };
// gato sentado de perfil (mira a la izquierda), con cola que se mueve
const f243_gato = (x, y, s, al, u) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(10, -34, 34, 34, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(al, 4);
  const cy = -84; ctx.beginPath(); ctx.arc(-14, cy, 26, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(al, 4);
  ctx.beginPath(); ctx.moveTo(-34, cy - 14); ctx.lineTo(-36, cy - 42); ctx.lineTo(-18, cy - 24); ctx.moveTo(-4, cy - 24); ctx.lineTo(4, cy - 44); ctx.lineTo(10, cy - 16); f243_tr(al, 4);
  disco(-24, cy - 2, 3.5, al); disco(-6, cy - 2, 3.5, al); linea(-40, cy + 8, -58, cy + 4, al * .6, 2); linea(-40, cy + 12, -58, cy + 14, al * .6, 2);
  const c = Math.sin(u * 3) * 20; ctx.beginPath(); ctx.moveTo(40, -12); ctx.bezierCurveTo(80, -10, 70 + c * .5, -60, 90 + c, -80); f243_tr(al, 4); ctx.restore(); };
// escarabajo visto desde arriba
const f243_escarabajo = (x, y, s, al, u) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) { const yy = -10 + k * 12, mv = Math.sin(u * 14 + k * 2 + sd) * 4; linea(sd * 12, yy, sd * 26, yy - 6 + k * 6 + mv, al, 2.5); }
  ctx.beginPath(); ctx.ellipse(0, 4, 13, 18, 0, 0, TAU_); ctx.fillStyle = fg(.6 * al); ctx.fill(); f243_tr(al, 2.5); disco(0, -18, 7, al); linea(-3, -22, -10, -34, al, 2); linea(3, -22, 10, -34, al, 2); ctx.restore(); };

// 1 · La banalidad del mal: en la pared, la sombra de un monstruo con cuernos. Al encender la luz se encoge: era un hombrecito en su escritorio, sellando papeles. En m, su foco se apaga y aparecen más como él.
G.f243_arendt = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 170, rev = eio(P_(u, m * .55, m * .55 + .6)), apaga = ap(u, m, .3), mas = eo(P_(u, m + .2, m + .9));
  linea(-240, suelo, 240, suelo, a * .5, 3);
  // la sombra del monstruo
  const ms = lerp(.8, .2, rev), sal1 = a * (1 - rev);
  if (sal1 > .01) { ctx.save(); ctx.translate(0, suelo); ctx.scale(ms * 1.3, ms); const r = 1 + .02 * Math.sin(u * 4); ctx.scale(r, r); ctx.beginPath();
    ctx.moveTo(-120, 0); ctx.lineTo(-110, -150); ctx.lineTo(-170, -230); ctx.lineTo(-90, -190); ctx.lineTo(-60, -250); ctx.lineTo(-40, -200); ctx.lineTo(40, -200); ctx.lineTo(60, -250); ctx.lineTo(90, -190); ctx.lineTo(170, -230); ctx.lineTo(110, -150); ctx.lineTo(120, 0); ctx.closePath();
    ctx.fillStyle = fg(.12 * sal1); ctx.fill(); f243_tr(sal1, 5); disco(-40, -150, 10, sal1); disco(40, -150, 10, sal1); trazo([[-50, -100], [-30, -85], [-10, -100], [10, -85], [30, -100], [50, -85]], 1, sal1, 4); ctx.restore(); }
  // el hombrecito sellando
  const al2 = a * rev; if (al2 > .01) {
    const fila = mas > 0 ? [-185, -15, 155] : [-15], ez = lerp(1.35, 1, mas); ctx.save(); ctx.translate(0, suelo); ctx.scale(ez, ez); ctx.translate(0, -suelo);
    fila.forEach((x, i) => { const ali = x === -15 ? al2 : al2 * mas, gol = Math.max(0, Math.sin(u * 7 + i * 1.3)); if (ali <= .01) return;
      rr(x - 10, suelo - 70, 110, 10, 3); ctx.fillStyle = fg(ali); ctx.fill(); linea(x + 10, suelo - 60, x + 10, suelo, ali, 4); linea(x + 90, suelo - 60, x + 90, suelo, ali, 4);
      disco(x - 40, suelo - 118, 14, ali); linea(x - 40, suelo - 104, x - 40, suelo - 60, ali, 5); linea(x - 40, suelo - 60, x - 20, suelo - 60, ali, 5); linea(x - 20, suelo - 60, x - 20, suelo, ali, 5);
      const hx = x + 40, hy = suelo - 84 - gol * 26; linea(x - 40, suelo - 94, hx, hy, ali, 5); rr(hx - 10, hy - 24, 20, 24, 3); ctx.fillStyle = fg(ali); ctx.fill(); rr(hx - 16, hy, 32, 8, 2); ctx.fill();
      for (let k = 0; k < 3; k++) { rr(x + 50 + k * 3, suelo - 80 - k * 6, 40, 4, 1); ctx.fill(); }
      // el foco de pensar, que se apaga
      if (x === -15) { const fy = suelo - 175; foco(x - 40, fy, .9, ali * lerp(1, .45, apaga), 1 - apaga); if (apaga > 0) tache(x - 40, fy, 30, P_(u, m + .1, m + .4), ali, 5); } });
    ctx.restore();
  }
  } finally { ctx.restore(); }
};

// 2 · La gata de Montaigne: el monito juega con su gata con un estambre. Al principio él es el centro y ella gira a su alrededor; en m se invierte: ella al centro y él dando vueltas.
G.f243_gata = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .05), voltea = eio(P_(u, m - .2, m + .7)), R = 150, cy = 30, g = u * 1.1;
  // la órbita
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, cy + 40, R + 20, 60, 0, 0, TAU_); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -u * 30; f243_tr(a * .45, 3); ctx.restore();
  const ox = Math.cos(g) * (R + 20), oy = cy + 40 + Math.sin(g) * 60;
  // quién está al centro
  const hx = lerp(0, ox, voltea), hy = lerp(cy + 90, oy + 50, voltea), gx = lerp(ox, 0, voltea), gy = lerp(oy + 50, cy + 90, voltea);
  const hs = lerp(1.6, 1.1, voltea), gs = lerp(.85, 1.35, voltea);
  // el estambre entre los dos
  const bx = lerp(hx, gx, .55), by = Math.max(hy, gy) - 20 + Math.sin(u * 5) * 8; ctx.beginPath(); ctx.moveTo(hx + 18 * hs, hy - 40 * hs); ctx.quadraticCurveTo((hx + bx) / 2, by + 40, bx, by); f243_tr(a * .7, 2.5);
  aro(bx, by, 16, a, 3.5); aro(bx, by, 10, a * .6, 2, u * 3, u * 3 + 4);
  // el que está atrás se dibuja primero
  const gatoAtras = gy < hy;
  if (gatoAtras) f243_gato(gx, gy, gs, a, u);
  monito(hx, hy, { s: hs, a, brazos: .4 + .3 * Math.sin(u * 5) });
  if (!gatoAtras) f243_gato(gx, gy, gs, a, u);
  // el aro del centro
  const cx0 = lerp(hx, gx, voltea), cy0 = lerp(hy, gy, voltea) - 70; for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(voltea > .5 ? gx : hx, (voltea > .5 ? gy : hy) - 60, 70 + q * 40, a * .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 3 · Cultiva tu jardín: arriba, el mundo con rayos y tormenta; abajo, un monito riega su parcela. En m la tormenta se va y su jardín florece.
G.f243_jardin = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 170, calma = eio(P_(u, m, m + .7)), flor = P_(u, m + .2, d - .2);
  // el mundo revuelto
  const al1 = a * lerp(1, .25, calma); globo(-110, -140, 62, u * 1.5, al1);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.3, k / 3), g = k * 2.1 + u * .5, x = -110 + Math.cos(g) * 95, y = -140 + Math.sin(g) * 75; if (Math.sin(q * Math.PI) < .3) continue; trazo([[x, y - 20], [x - 10, y], [x + 4, y], [x - 6, y + 22]], 1, al1 * (1 - calma), 4); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1, k / 2); aro(-110, -140, 70 + q * 40, al1 * .4 * (1 - q) * (1 - calma), 3); }
  // la parcela
  linea(-240, suelo, 240, suelo, a * .6, 4); rr(-10, suelo - 6, 230, 22, 6); ctx.fillStyle = fg(.12 * a); ctx.fill(); f243_tr(a, 3.5);
  // el monito con su regadera
  const X = -90; monito(X, suelo, { s: 1.5, a, inc: .12, brazos: .1 });
  ctx.save(); ctx.translate(X + 40, suelo - 80); ctx.rotate(.35 + .08 * Math.sin(u * 3)); rr(0, -18, 54, 36, 6); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(a, 4); linea(54, -10, 90, -34, a, 4); aro(26, -26, 14, a, 3.5, Math.PI, TAU_); ctx.restore();
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.6, k / 6), x = X + 125 + k * 4 + q * 20, y = suelo - 110 + q * 100; disco(x, y, 3.5, a * .8 * (1 - q * .5)); }
  // las plantas que crecen y florecen
  for (let i = 0; i < 4; i++) { const x = 40 + i * 52, h = lerp(18, 70 + (i % 2) * 24, eo(clamp(P_(u, .4, m) * .4 + flor * .8 - i * .05))), sw = Math.sin(u * 2 + i) * 4;
    linea(x, suelo - 6, x + sw, suelo - 6 - h, a, 4); ctx.save(); ctx.beginPath(); ctx.ellipse(x + sw * .5 - 10, suelo - 6 - h * .5, 10, 5, -.6, 0, TAU_); f243_tr(a * .8, 3); ctx.restore();
    const fo = ap(u, m + .3 + i * .2, .35); if (fo > 0) { const fx = x + sw, fy = suelo - 6 - h; for (let p = 0; p < 5; p++) { const g = p / 5 * TAU_ + u * .5; ctx.save(); ctx.beginPath(); ctx.ellipse(fx + Math.cos(g) * 12 * fo, fy + Math.sin(g) * 12 * fo, 9 * fo, 6 * fo, g, 0, TAU_); ctx.fillStyle = fg(.25 * fo); ctx.fill(); f243_tr(a * fo, 2.5); ctx.restore(); } disco(fx, fy, 5 * fo, a); } }
  // el sol que sale
  const so = ap(u, m + .2, .4); if (so > 0) { disco(150, -150, 30, so); for (let k = 0; k < 10; k++) { const g = k / 10 * TAU_ + u * .6; linea(150 + Math.cos(g) * 42, -150 + Math.sin(g) * 42, 150 + Math.cos(g) * 56, -150 + Math.sin(g) * 56, so, 3.5); } }
  } finally { ctx.restore(); }
};

// 4 · Belleza en quien mira: un cuadro en medio y dos que lo ven. De los ojos del de la izquierda salen destellos que lo encienden; el de la derecha lo ve igual de gris. En m: corazón para uno y una raya para el otro.
G.f243_belleza = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 175, mira = ap(u, .5, .5), fin = ap(u, m, .35);
  linea(-240, suelo, 240, suelo, a * .5, 3);
  // el cuadro
  const FX = 0, FY = -60, W = 150, H = 120; rr(FX - W / 2, FY - H / 2, W, H, 6); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(a, 5); rr(FX - W / 2 + 12, FY - H / 2 + 12, W - 24, H - 24, 3); f243_tr(a * .5, 2.5);
  trazo([[-60, -40], [-25, -85], [0, -55], [20, -75], [60, -40]].map(([x, y]) => [x, y + 5]), 1, a * .8, 3.5); disco(35, -95, 10, a * .8);
  linea(FX, FY + H / 2, FX, suelo, a * .5, 3);
  // los dos que miran
  monito(-185, suelo, { s: 1.45, a, brazos: .2 + .15 * Math.sin(u * 3) }); monito(185, suelo, { s: 1.45, a, brazos: -.4 });
  // los destellos que salen del ojo del de la izquierda
  const ox = -175, oy = suelo - 110;
  for (let k = 0; k < 5; k++) { const q = cic_(u, .9, k / 5), x = lerp(ox, FX - W / 2 + 10, q), y = lerp(oy, FY + (k - 2) * 22, q); const s = 7 * Math.sin(q * Math.PI) * mira; linea(x - s, y, x + s, y, a * mira, 3); linea(x, y - s, x, y + s, a * mira, 3); }
  // el lado del cuadro que él ve encendido
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(FX, FY, 90 + q * 40, a * .35 * mira * (1 - q), 2.5, Math.PI * .55, Math.PI * 1.45); }
  // la mirada plana del de la derecha
  ctx.save(); ctx.setLineDash([6, 10]); linea(175, suelo - 110, FX + W / 2 + 6, FY + 10, a * .4 * mira, 2.5); ctx.restore();
  // el veredicto en m
  if (fin > 0) { const s = rebote(u, m) * (1 + .1 * Math.max(0, Math.sin(u * 6))); f243_corazon(-185, -40, 1.9 * s); ctx.fillStyle = fg(.85 * fin); ctx.fill();
    rr(150, -70, 70, 50, 14); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(fin, 4); linea(166, -45, 166 + 38 * eo(P_(u, m + .2, m + .5)), -45, fin, 5); }
  } finally { ctx.restore(); }
};

// 5 · La vejez con sentido: un viejito con bastón sube por una ladera hacia su bandera. Al llegar, más adelante se enciende otra: sigue caminando.
G.f243_vejez = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), llega = d * .62, sube = eio(P_(u, .2, llega)), sigue = P_(u, llega + .3, d + 1);
  // la ladera
  const ys = (x) => 170 - (x + 240) * .42 + Math.sin(x * .02) * 10; const pts = []; for (let i = 0; i <= 30; i++) { const x = lerp(-240, 240, i / 30); pts.push([x, ys(x)]); } trazo(pts, ap(u, .05, .4), a * .7, 4);
  // banderas
  const B1 = 30, B2 = 190;
  const bandera = (x, al, on) => { if (al <= .01) return; const y = ys(x); linea(x, y, x, y - 110, al, 4); const w = Math.sin(u * 5 + x) * 6; ctx.beginPath(); ctx.moveTo(x, y - 110); ctx.quadraticCurveTo(x + 30, y - 100 + w, x + 56, y - 96); ctx.lineTo(x, y - 76); ctx.closePath(); ctx.fillStyle = fg((.15 + .7 * on) * al); ctx.fill(); f243_tr(al, 3.5);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(x + 20, y - 96, 30 + q * 40, al * .4 * on * (1 - q), 2.5); } };
  bandera(B1, a, ap(u, llega, .3)); bandera(B2, a * ap(u, llega + .15, .35), ap(u, llega + .4, .3));
  // el viejito
  const X = u < llega + .3 ? lerp(-200, B1 - 40, sube) : lerp(B1 - 40, B2 - 50, eio(sigue) * .5), Y = ys(X), paso = Math.sin(u * 5) * (u < llega || u > llega + .3 ? 1 : 0);
  ctx.save(); ctx.translate(X, Y); ctx.rotate(-.2); ctx.scale(1.5, 1.5); const enc = .35;
  disco(14, -70, 14, a); linea(0, -24, 10, -58, a, 5); linea(0, -24, -10 * paso, 0, a, 5); linea(0, -24, 10 * paso, 0, a, 5);
  linea(8, -50, 30, -32, a, 5); linea(30, -32, 34 + 3 * paso, 0, a, 4); aro(26, -34, 6, a, 3, Math.PI, TAU_); ctx.restore();
  } finally { ctx.restore(); }
};

// 6 · El escarabajo en la caja: tres personas con una caja cada una. Cada quien se asoma solo a la suya (ve su escarabajo); las miradas a las otras chocan con la tapa. En m, la caja de en medio late como un dolor: todos lo nombran, nadie lo ve.
G.f243_escarabajo = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 175, X = [-175, 0, 175], dolor = ap(u, m, .35);
  linea(-250, suelo, 250, suelo, a * .5, 3);
  X.forEach((x, i) => { const al = a * ap(u, .1 + i * .1), bx = x, by = suelo - 90, asoma = Math.max(0, Math.sin((u - .4 - i * .6) * 1.6)) * (u > .4 + i * .6 && u < m ? 1 : 0);
    monito(x - 30, suelo, { s: 1.35, a: al, brazos: .2 });
    // la caja
    rr(bx - 10, by, 70, 54, 5); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(al, 4);
    ctx.save(); ctx.translate(bx - 10, by); ctx.rotate(-asoma * .9); rr(0, -10, 70, 10, 3); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(al, 4); ctx.restore();
    if (asoma > .2) f243_escarabajo(bx + 25, by - 10 - asoma * 20, 1.1, al * asoma, u);
    // el dolor de la caja de en medio
    if (i === 1 && dolor > 0) { const lat = Math.max(0, Math.sin(u * 7)); disco(bx + 25, by + 27, 10 + lat * 6, dolor * .8); for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); rr(bx - 10 - q * 22, by - q * 22, 70 + q * 44, 54 + q * 44, 8 + q * 10); f243_tr(dolor * .45 * (1 - q), 2.5); } }
  });
  // las miradas de los demás a la caja de en medio: chocan
  if (dolor > 0) for (const s of [-1, 1]) { const x0 = s * 175 - 30 + s * -8, y0 = suelo - 112, x1 = 25 + s * 44, y1 = suelo - 70; ctx.save(); ctx.setLineDash([8, 9]); ctx.lineDashOffset = -u * 30; linea(x0, y0, lerp(x0, x1, eo(P_(u, m + .2, m + .6))), lerp(y0, y1, eo(P_(u, m + .2, m + .6))), dolor * .7, 3); ctx.restore(); tache(x1 + s * 4, y1 - 30, 12, P_(u, m + .6, m + .9), dolor, 4); }
  // la palabra que todos dicen: globos con el mismo escarabajo
  X.forEach((x, i) => { const q = ap(u, .3 + i * .3, .3) * (1 - dolor * .4), gx = x - 30, gy = -120 + Math.sin(u * 2 + i) * 4; if (q <= .01) return; rr(gx - 40, gy - 34, 80, 62, 16); ctx.fillStyle = bg(1); ctx.fill(); f243_tr(q, 3.5); linea(gx - 6, gy + 28, gx - 2, gy + 46, q, 3.5); f243_escarabajo(gx, gy - 2, .9, q, u); });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f243_arendt: [['golpe_grave', .05, .3], ['flash', .4, .3], ['sello', .6, .3], ['apagado', 'm', .3]],
  f243_gata: [['pop', .1, .3], ['vuelta', 'm', .35]],
  f243_jardin: [['zumbido', .05, .25], ['gota', .3, .3], ['ascenso', 'm', .35]],
  f243_belleza: [['chispa', .1, .3], ['latido', 'm', .35]],
  f243_vejez: [['pasos', .1, .3], ['campanilla', .62, .35]],
  f243_escarabajo: [['caja', .1, .3], ['latido', 'm', .35]],
});
