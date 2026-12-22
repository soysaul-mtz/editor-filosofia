// Gráficos de «6 ideas de Erich Fromm sobre el amor» (serie filosofía, bloque D, 12 dic 2026).

const f239_trazar = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f239_cor = (k) => { const t = k * TAU_; return [16 * Math.pow(Math.sin(t), 3), -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; };
const f239_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const [x, y] = f239_cor(i / 50); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };

// 1 · Amar es un arte: un teclado; cada tecla que se toca suelta una nota y el corazón se va dibujando nota a nota. En m sale un dado (la suerte) y se tacha.
G.f239_arte = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), ky = 110, N = 10, kw = 48, x0 = -N * kw / 2, per = .22, tecla = Math.floor(u / per) % N, dib = P_(u, .2, m);
  // el teclado
  for (let i = 0; i < N; i++) { const on = i === (tecla * 7) % N && u < d - .1, x = x0 + i * kw; rr(x + 2, ky + (on ? 6 : 0), kw - 4, 120, 6); ctx.fillStyle = fg(on ? .5 * a : 0); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  for (let i = 0; i < N - 1; i++) { if (i % 7 === 2 || i % 7 === 6) continue; rr(x0 + (i + 1) * kw - 13, ky, 26, 70, 4); ctx.fillStyle = fg(.85 * a); ctx.fill(); }
  // las notas que suben al corazón
  const cx = 0, cy = -85, S = 7.8;
  for (let k = 0; k < 5; k++) { const q = cic_(u, 1.1, k / 5), i = (k * 3) % N, [tx, ty] = f239_cor(clamp(dib - .05 + k * .01)), x = lerp(x0 + i * kw + kw / 2, cx + tx * S, eo(q)), y = lerp(ky - 10, cy + ty * S, eo(q)), al = a * Math.sin(q * Math.PI) * (dib < 1 ? 1 : .4);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.3); ctx.beginPath(); ctx.ellipse(0, 0, 10, 7, 0, 0, TAU_); ctx.fillStyle = fg(al); ctx.fill(); ctx.restore(); linea(x + 9, y - 2, x + 9, y - 30, al, 3); }
  // el corazón dibujándose
  const pts = []; for (let i = 0; i <= 60; i++) { const [x, y] = f239_cor(i / 60); pts.push([cx + x * S, cy + y * S]); }
  const late = 1 + .05 * Math.max(0, Math.sin(u * 6)) * dib; ctx.save(); ctx.translate(cx, cy); ctx.scale(late, late); ctx.translate(-cx, -cy); trazo(pts, dib, a, 5); if (dib >= 1) { f239_corazon(cx, cy, S); ctx.fillStyle = fg(.18 * ap(u, m, .3)); ctx.fill(); } ctx.restore();
  // la suerte: un dado que rueda y se tacha
  const dd = ap(u, m, .3); if (dd > 0) { const dx = 200, dy = -120; ctx.save(); ctx.translate(dx, dy); ctx.rotate(Math.sin(u * 4) * .2 + (1 - eo(dd)) * 3); rr(-38, -38, 76, 76, 12); ctx.fillStyle = bg(1); ctx.fill(); f239_trazar(dd, 4.5); for (const [px, py] of [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]]) disco(px, py, 6, dd); ctx.restore(); tache(dx, dy, 52, P_(u, m + .4, m + .75), 1, 8); }
  } finally { ctx.restore(); }
};

// 2 · Ser amado o saber amar: cinco personas; a cada una le llegan corazoncitos desde afuera (todos quieren recibir). En m la del centro voltea el flujo: ella reparte y se ilumina.
G.f239_seramado = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .05), suelo = 180, xs = [-210, -105, 0, 105, 210], da = eio(P_(u, m, m + .4));
  xs.forEach((x, i) => { const yo = i === 2, al = a * ap(u, .05 + i * .05);
    monito(x, suelo, { s: yo ? 1.25 : 1.05, a: al, brazos: yo ? lerp(-.2, .9, da) : -.2 + .1 * Math.sin(u * 3 + i) });
    // corazoncitos que llegan hacia cada uno
    for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3 + i * .17), dentro = yo ? 1 - da : 1; if (dentro <= .02) continue;
      const hx = x + Math.sin(k * 2 + i) * 50 * (1 - q), hy = lerp(-170, suelo - 100, q); f239_corazon(hx, hy, .9); ctx.fillStyle = fg(al * .8 * Math.sin(q * Math.PI) * dentro); ctx.fill(); }
    if (!yo) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, suelo - 60, 22, 30, 0, 0, TAU_); ctx.restore(); } });
  // la que da: los corazones salen de ella hacia los demás
  if (da > 0) { for (let k = 0; k < 8; k++) { const q = cic_(u, .9, k / 8), j = [0, 1, 3, 4][k % 4], tx = xs[j], hx = lerp(0, tx, q), hy = suelo - 110 - Math.sin(q * Math.PI) * 120; f239_corazon(hx, hy, 1.1); ctx.fillStyle = fg(da * Math.sin(q * Math.PI)); ctx.fill(); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, suelo - 60, 70 + q * 50, da * .4 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 3 · La locura del principio: dos se toman de la mano y un termómetro se dispara al tope con chispas. En m la etiqueta AMOR se tacha y debajo aparece SOLEDAD.
G.f239_locura = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), suelo = 190, sube = eio(P_(u, .2, m * .7)), cambia = ap(u, m, .35);
  // la pareja
  monito(-200, suelo, { s: 1.3, a, brazos: .1 }); monito(-110, suelo, { s: 1.3, a, brazos: .1 }); linea(-177, suelo - 50, -133, suelo - 50, a, 5);
  // las chispas de la intensidad
  for (let k = 0; k < 10; k++) { const q = cic_(u, 1.1, hash(k, 1)), an = -Math.PI / 2 + (hash(k, 2) - .5) * 2.2, r = q * 140, x = -155 + Math.cos(an) * r, y = suelo - 150 + Math.sin(an) * r; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 + k); const al = a * (1 - q) * sube * (1 - cambia * .5); linea(-8, 0, 8, 0, al, 3); linea(0, -8, 0, 8, al, 3); ctx.restore(); }
  // el termómetro
  const tx = 120, top = -210, bot = 120, alto = bot - top;
  rr(tx - 26, top, 52, alto + 10, 26); ctx.fillStyle = bg(1); ctx.fill(); f239_trazar(a, 5); disco(tx, bot + 40, 46, 1, bg(1)); aro(tx, bot + 40, 46, a, 5); disco(tx, bot + 40, 32, a * .9);
  const lv = lerp(.05, .96, sube) + .015 * Math.sin(u * 9) * sube; rr(tx - 12, bot + 10 - lv * alto, 24, lv * alto + 10, 12); ctx.fillStyle = fg(.9 * a); ctx.fill();
  for (let i = 1; i < 8; i++) linea(tx + 30, bot - i * alto / 8, tx + 44, bot - i * alto / 8, a * .6, 3);
  // la etiqueta: AMOR → SOLEDAD
  const lx = -40, ly = top + 50; mono_('AMOR', lx, ly, a * lerp(1, .45, cambia), 26); if (cambia > 0) linea(lx - 42, ly, lx - 42 + 84 * eo(P_(u, m, m + .3)), ly, 1, 4);
  if (cambia > 0) { const s = rebote(u, m + .25); ctx.save(); ctx.translate(lx, ly + 50); ctx.scale(s, s); mono_('SOLEDAD', 0, 0, ap(u, m + .25, .3), 28); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Amor maduro: primero uno se recarga en el otro, que se dobla con el peso (te amo porque te necesito). En m los dos se enderezan, cada uno de pie, tomados de la mano, y arriba late un corazón.
G.f239_maduro = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), suelo = 190, der = eio(P_(u, m - .1, m + .45)), pesa = ap(u, .2, .4) * (1 - der);
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // el que carga (derecha), doblado por el peso
  const xB = lerp(45, 70, der), xA = lerp(-85, -70, der);
  monito(xB, suelo, { s: 1.55, a, inc: .1 * pesa + .05 * Math.sin(u * 5) * pesa + .03 * Math.sin(u * 2.5) * der, brazos: lerp(.3, .15 * Math.sin(u * 3), der) });
  // el que se recarga (izquierda), inclinado sobre el otro
  monito(xA, suelo, { s: 1.55, a, inc: (.5 + .06 * Math.sin(u * 3)) * pesa - .03 * Math.sin(u * 2.5) * der, brazos: lerp(.6 + .2 * Math.sin(u * 4), .15 * Math.sin(u * 3), der) });
  if (pesa > .05) { flecha(xB + 20, suelo - 230, xB + 20, suelo - 165 + 10 * Math.sin(u * 4), 1, a * .7 * pesa, 4); for (let k = 0; k < 3; k++) { const q = cic_(u, 1.5, k / 3); disco(xB + 50, suelo - 130 + q * 40, 4, a * .6 * pesa * (1 - q)); } }
  // de la mano, y el corazón
  if (der > 0) { linea(xA + 27, suelo - 48 * 1.55 + 22, xB - 27, suelo - 48 * 1.55 + 22, der, 5);
    const cy = -150 + 6 * Math.sin(u * 2), s = 4.5 * rebote(u, m + .2) * (1 + .06 * Math.max(0, Math.sin(u * 6))); f239_corazon(0, cy, s); ctx.fillStyle = fg(.25 * der); ctx.fill(); f239_trazar(der, 5);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, cy - 10, 80 + q * 50, der * .35 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 5 · Dar no es perder: una copa grande sirve agua a tres copas chicas, y en vez de vaciarse, su nivel sube. En m se desborda de luz.
G.f239_dar = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), sirve = P_(u, .3, d), vivo = ap(u, m, .4);
  const copa = (x, y, w, h, nivel, al) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x - w, y - h); ctx.quadraticCurveTo(x - w, y, x, y + 6); ctx.quadraticCurveTo(x + w, y, x + w, y - h); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.save(); ctx.clip(); const ny = y + 6 - (h + 6) * nivel; ctx.beginPath(); ctx.moveTo(x - w - 4, ny); for (let i = 0; i <= 20; i++) { const xx = lerp(x - w - 4, x + w + 4, i / 20); ctx.lineTo(xx, ny + 4 * Math.sin(xx * .1 + u * 5)); } ctx.lineTo(x + w + 4, y + 10); ctx.lineTo(x - w - 4, y + 10); ctx.closePath(); ctx.fillStyle = fg(.4 * al); ctx.fill(); ctx.restore();
    f239_trazar(al, 4.5); linea(x, y + 6, x, y + 46, al, 4.5); linea(x - w * .55, y + 46, x + w * .55, y + 46, al, 4.5); ctx.restore(); };
  // la grande, arriba al centro: su nivel sube mientras da
  const GX = 0, GY = -40; copa(GX, GY, 80, 100, lerp(.45, .95, eio(sirve)), a);
  // tres chicas abajo, que se van llenando
  [-180, 0, 180].forEach((x, i) => { copa(x, 165, 48, 62, lerp(.05, .8, eio(P_(u, .4 + i * .3, d))), a * ap(u, .1 + i * .08));
    // el chorro
    const pts = []; for (let k = 0; k <= 20; k++) { const t = k / 20; pts.push([lerp(GX + (i - 1) * 50, x, t), lerp(GY - 60, 110, t) - Math.sin(t * Math.PI) * 90]); }
    for (let k = 0; k < 5; k++) { const q = cic_(u, 1.4, k / 5 + i * .1), [px, py] = pts[Math.floor(q * 20)]; disco(px, py, 4.5, a * ap(u, .3 + i * .1) * .85); } });
  // en m: se desborda de luz
  if (vivo > 0) { for (let i = 0; i < 12; i++) { const g = -Math.PI / 2 + (i - 5.5) * .2, l = 26 + 10 * Math.sin(u * 6 + i); linea(GX + Math.cos(g) * 115, GY - 60 + Math.sin(g) * 70, GX + Math.cos(g) * (115 + l), GY - 60 + Math.sin(g) * (70 + l), vivo * .8, 3.5); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(GX, GY - 30, 120 + q * 50, vivo * .35 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 6 · Uno y dos a la vez: dos círculos se acercan y se enciman; el centro que comparten se enciende (uno) y cada uno conserva su borde (dos). En m laten los dos bordes por separado.
G.f239_unoydos = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), junta = eio(P_(u, .2, m * .85)), R = 125, sep = lerp(230, 140, junta) / 2, cy = 0, dos = ap(u, m, .35);
  const L = -sep, Rr = sep, pl = 1 + .04 * Math.sin(u * 5) * dos, pr2 = 1 + .04 * Math.sin(u * 5 + Math.PI) * dos;
  // la parte compartida
  ctx.save(); ctx.beginPath(); ctx.arc(L, cy, R, 0, TAU_); ctx.clip(); ctx.beginPath(); ctx.arc(Rr, cy, R, 0, TAU_); ctx.fillStyle = fg(.55 * junta * a); ctx.fill(); ctx.restore();
  aro(L, cy, R * pl, a, 5); aro(Rr, cy, R * pr2, a, 5);
  disco(L - 60, cy, 12, a); disco(Rr + 60, cy, 12, a);
  // los bordes de cada uno, marcados en m
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(L, cy, R + 12 + q * 40, dos * .35 * (1 - q), 2.5, Math.PI * .5, Math.PI * 1.5); aro(Rr, cy, R + 12 + q * 40, dos * .35 * (1 - q), 2.5, -Math.PI * .5, Math.PI * .5); }
  const t1 = ap(u, m * .85, .3); T('1', 0, cy + 4, { z: 64, w: 800, a: t1, col: bg(1) });
  mono_('TÚ', L - 60, cy + 46, a * dos, 26); mono_('YO', Rr + 60, cy + 46, a * dos, 26);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f239_arte: [['campanilla', .1, .3], ['error', 'm', .3]],
  f239_seramado: [['pop', .1, .3], ['ascenso', 'm', .35]],
  f239_locura: [['subida', .1, .3], ['tachar', 'm', .35]],
  f239_maduro: [['resorte', .1, .3], ['latido', 'm', .35]],
  f239_dar: [['burbujas', .2, .3], ['campanilla', 'm', .35]],
  f239_unoydos: [['latido', .3, .3], ['acierto', 'm', .35]],
});
