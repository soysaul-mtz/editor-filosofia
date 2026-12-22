// Gráficos de «6 hábitos de grandes pensadores que NO conoces» (serie filosofía, bloque C, f168).

// hoja o libreta con relleno negro
const f168_hoja = (x, y, w, h, al, r = 12) => { rr(x, y, w, h, r); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); };
// renglón garabateado (escritura) de largo L
const f168_renglon = (x, y, L, p, al, k = 0) => { if (p <= 0) return; const pts = []; for (let i = 0; i <= 20; i++) { const q = i / 20; pts.push([x + q * L, y + Math.sin(q * 22 + k) * 4]); } trazo(pts, p, al, 3); };

// 1 · Darwin: en su cabeza hay datos a favor (+) y en contra (−). El primer «−» se escapa y se borra; los demás los atrapa al momento en su libreta.
G.f168_darwin = (u, d) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .08), hx = -125, hy = 0;
  // la cabeza de perfil
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(hx - 60, hy + 150); ctx.lineTo(hx - 60, hy + 80); ctx.bezierCurveTo(hx - 120, hy + 30, hx - 110, hy - 120, hx, hy - 120); ctx.bezierCurveTo(hx + 80, hy - 120, hx + 105, hy - 60, hx + 95, hy - 10); ctx.lineTo(hx + 115, hy + 30); ctx.lineTo(hx + 95, hy + 40); ctx.bezierCurveTo(hx + 100, hy + 80, hx + 80, hy + 95, hx + 40, hy + 90); ctx.lineTo(hx + 40, hy + 150); ctx.stroke(); ctx.restore();
  // los «+» que se quedan
  [[-150, -60], [-90, -30], [-140, 10], [-70, 30]].forEach(([x, y], i) => T('+', x + Math.sin(u * 2 + i) * 4, y + Math.cos(u * 2 + i) * 4, { z: 40, w: 800, a: a * ap(u, .1 + i * .08) * .8 }));
  // la libreta
  const lx = 75, ly = -130; f168_hoja(lx, ly, 160, 230, a * ap(u, .2)); for (let i = 0; i < 6; i++) aro(lx, ly + 22 + i * 38, 8, a * .7, 3, -1.57, 1.57);
  // el primero se escapa y se desvanece
  const e = eio(P_(u, .4, 1.8)); T('−', lerp(-95, -60, e), lerp(-80, -190, e), { z: 46, w: 800, a: a * ap(u, .3) * (1 - e) });
  if (e > 0 && e < 1) aro(lerp(-95, -60, e), lerp(-80, -190, e), 20 + e * 30, a * (1 - e) * .4, 2, 0, TAU_, [4, 6]);
  // los demás: salen y caen en la libreta (renglón escrito con «−»)
  const N = 4, t0 = d * .3, paso = (d * .85 - t0) / N;
  for (let i = 0; i < N; i++) { const s = t0 + i * paso, p = eio(P_(u, s, s + paso * .6)), y1 = ly + 35 + i * 50, x0 = -110 + (i % 2) * 40, y0 = -40 + i * 25;
    if (u < s) { T('−', x0 + Math.sin(u * 3 + i) * 3, y0, { z: 46, w: 800, a: a * ap(u, .2 + i * .1) }); continue; }
    if (p < 1) T('−', lerp(x0, lx + 30, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * 70, { z: 46, w: 800, a });
    else { T('−', lx + 30, y1, { z: 36, w: 800, a }); f168_renglon(lx + 50, y1, 90, P_(u, s + paso * .6, s + paso), a, i); } }
  // el lápiz
  const li = clamp(Math.floor((u - t0) / paso), 0, N - 1), lp = clamp(((u - t0) / paso - li - .6) / .4), px = lx + 50 + 90 * lp, py = ly + 35 + li * 50;
  if (u > t0) { ctx.save(); ctx.translate(px + 4, py - 2); ctx.rotate(-.6 + Math.sin(u * 18) * .04); rr(-7, -70, 14, 60, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); trazo([[-7, -10], [0, 3], [7, -10]], 1, a, 4); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 2 · Franklin: hoja de PRO y CONTRA con razones de distinto peso; pasan los días, se tachan las que pesan igual de cada lado y la balanza se inclina.
G.f168_franklin = (u, d) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), x0 = -210, y0 = -185, w = 420, h = 300;
  f168_hoja(x0, y0, w, h, a, 14); linea(0, y0 + 20, 0, y0 + h - 20, a * .6, 3); linea(x0 + 20, y0 + 62, x0 + w - 20, y0 + 62, a * .6, 3);
  mono_('PRO', -105, y0 + 34, a, 26); mono_('CONTRA', 105, y0 + 34, a, 26);
  const pro = [3, 2, 1, 2], con = [2, 3, 1], ys = i => y0 + 100 + i * 50, larg = p => 40 + p * 38;
  const escribe = P_(u, .2, d * .42);
  pro.forEach((p, i) => { const q = clamp(escribe * pro.length - i); rr(-190, ys(i) - 10, larg(p) * eo(q), 20, 6); ctx.fillStyle = fg(.55 * a); ctx.fill(); });
  con.forEach((p, i) => { const q = clamp(escribe * con.length - i); rr(20, ys(i) - 10, larg(p) * eo(q), 20, 6); ctx.fillStyle = fg(.55 * a); ctx.fill(); });
  // días que pasan
  const dia = 1 + Math.min(2, Math.floor(P_(u, .2, d * .6) * 3)); mono_('DÍA ' + dia, 150, y0 - 20, a * ap(u, .3), 24);
  // se tachan los pares del mismo peso: pro[1]↔con[0] (2), pro[2]↔con[2] (1), pro[0]↔con[1] (3)
  const pares = [[1, 0], [2, 2], [0, 1]];
  pares.forEach(([i, j], k) => { const t0 = d * .45 + k * d * .1, p = eio(P_(u, t0, t0 + .3)); if (p <= 0) return;
    linea(-200, ys(i), lerp(-200, -190 + larg(pro[i]) + 10, p), ys(i), a, 6); linea(10, ys(j), lerp(10, 20 + larg(con[j]) + 10, p), ys(j), a, 6);
    const pl = entre(u, t0, t0 + .6, .1); if (pl > 0) linea(-190 + larg(pro[i]) + 15, ys(i), 15, ys(j), a * pl * .6, 2.5, [5, 7]); });
  // la balanza abajo
  const inc = lerp(0, -.22, eio(P_(u, d * .78, d * .95))) + .015 * Math.sin(u * 3), by = 185;
  trazo([[-20, by + 50], [0, by + 10], [20, by + 50]], 1, a, 4, true);
  ctx.save(); ctx.translate(0, by + 10); ctx.rotate(inc); linea(-150, 0, 150, 0, a, 5);
  for (const s of [-1, 1]) { const px = s * 140; linea(px, 0, px - 24, 30, a * .7, 2.5); linea(px, 0, px + 24, 30, a * .7, 2.5); ctx.save(); ctx.translate(px, 30); ctx.rotate(-inc); aro(0, 0, 30, a, 4, 0, Math.PI); ctx.restore(); }
  ctx.restore();
  disco(-140 * Math.cos(inc), by + 10 - 140 * Math.sin(inc) + 24, 9, a * ap(u, d * .78));
  } finally { ctx.restore(); }
};

// 3 · Técnica Feynman: el garabato enredado se desenreda en una cadena simple que entendería un niño; en el remate un eslabón se rompe: ahí no lo entiendes.
G.f168_feynman = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .08), N = 48, lim = eio(P_(u, .2, m - .1)), rompe = ap(u, m, .3);
  const nodos = [[-170, 40], [-60, -70], [60, 30], [170, -80]], camino = q => { const t = q * 3, i = Math.min(2, Math.floor(t)), f = t - i; return [lerp(nodos[i][0], nodos[i + 1][0], f), lerp(nodos[i][1], nodos[i + 1][1], f)]; };
  const pts = []; for (let i = 0; i < N; i++) { const q = i / (N - 1), an = hash(i, 5) * TAU_ + u * (1 - lim) * .8, r = 40 + hash(i, 9) * 130, ex = Math.cos(an) * r, ey = -20 + Math.sin(an) * r * .8, [cx, cy] = camino(q); pts.push([lerp(ex, cx, lim), lerp(ey, cy, lim)]); }
  // el hilo, con el hueco en el remate
  const hueco = [Math.floor(N * .7), Math.floor(N * .77)], sep = rompe * 18;
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
  pts.forEach(([x, y], i) => { const lado = i < hueco[0] ? -1 : i > hueco[1] ? 1 : 0; if (rompe > 0 && lado === 0) return; const xx = x + lado * sep * .7, yy = y + lado * sep * .4; (i === 0 || (rompe > 0 && i === hueco[1] + 1)) ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); });
  ctx.stroke(); ctx.restore();
  // nodos limpios
  nodos.forEach(([x, y], i) => { const s = rebote(u, m * .7 + i * .08, .3); if (s > 0) { disco(x + (i === 3 ? sep * .7 : 0), y + (i === 3 ? sep * .4 : 0), 22 * s, 1, bg(1)); aro(x + (i === 3 ? sep * .7 : 0), y + (i === 3 ? sep * .4 : 0), 22 * s, a, 4); } });
  // el hueco: «?»
  const [gx, gy] = camino(.735); T('?', gx, gy - 70 + Math.sin(u * 5) * 5, { z: 64, w: 800, a: a * rompe });
  if (rompe > 0) for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u, q = cic_(u, 1.5, k / 6); disco(gx + Math.cos(an) * (20 + q * 30), gy + Math.sin(an) * (20 + q * 30), 3, a * rompe * (1 - q)); }
  // el niño que escucha
  monito(-60, 190, { s: .7, a: a * ap(u, .3), brazos: rompe > .5 ? .9 : .2 }); monito(-140, 190, { s: 1, a: a * ap(u, .3), brazos: .5 + .3 * Math.sin(u * 4) });
  } finally { ctx.restore(); }
};

// 4 · Las libretas de Da Vinci: en la hoja se dibuja la cabeza del pájaro carpintero con su lengua que le da la vuelta al cráneo; en el remate, la lista de pendientes se palomea.
G.f168_leonardo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), x0 = -240, y0 = -200, w = 480, h = 380, pa = 1 + .01 * Math.sin(u * 1.5);
  ctx.save(); ctx.scale(pa, pa); f168_hoja(x0, y0, w, h, a, 10); ctx.restore();
  // el pájaro
  const bx = -110, by = 0, dib = eo(P_(u, .2, d * .45));
  ctx.save(); ctx.translate(bx, by);
  const cab = []; for (let i = 0; i <= 30; i++) { const an = Math.PI * .15 + i / 30 * Math.PI * 1.55; cab.push([Math.cos(an) * -70, Math.sin(an) * -70]); } trazo(cab, dib, a, 5);
  trazo([[60, -30], [170, -8], [60, 15]], dib, a, 5); disco(20, -22, 8, a * ap(u, d * .3)); linea(30, -42, 0, -60, a * ap(u, d * .3) * .6, 3);
  trazo([[-40, 70], [-20, 130], [30, 150]], dib, a * .6, 4); // cuello
  // la lengua que rodea el cráneo
  const len = []; for (let i = 0; i <= 40; i++) { const q = i / 40, an = -.1 - q * Math.PI * 1.5, r = 92 - q * 5; len.push([Math.cos(an) * r + 30 * (1 - q), Math.sin(an) * r * .95 + 5]); }
  const lp = eio(P_(u, d * .3, m - .3)); len.unshift([150, -8]); trazo(len, lp, a, 3);
  ctx.restore();
  // escritura en espejo / lista de pendientes
  const L = 4, lista = ap(u, m - .2);
  for (let i = 0; i < L; i++) { const y = y0 + 80 + i * 70, x = 60;
    f168_renglon(x + 50, y, 110 - (i % 2) * 25, P_(u, .4 + i * .25, .9 + i * .25), a * .8, i);
    if (lista > 0) { rr(x, y - 16, 32, 32, 6); ctx.strokeStyle = fg(a * lista); ctx.lineWidth = 4; ctx.stroke(); palomita(x + 16, y + 1, 11, P_(u, m + .1 + i * .4, m + .3 + i * .4), a, 5); } }
  mono_('PENDIENTES', 130, y0 + 32, a * lista, 22);
  } finally { ctx.restore(); }
};

// 5 · La regla de Descartes: un problema grande se parte en piezas; se resuelven en orden, de la más chica a la más grande.
G.f168_descartes = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), parte = eio(P_(u, d * .18, d * .38)), cy = -10;
  const piezas = [[-150, -130, 180, 150], [30, -130, 120, 90], [30, -40, 120, 60], [-150, 20, 90, 110], [-60, 20, 90, 110], [30, 20, 120, 110]];
  const orden = [2, 3, 4, 1, 5, 0], t0 = d * .42, paso = (d * .92 - t0) / 6;
  // grieta antes de partirse
  const gr = entre(u, d * .05, d * .3, .1); trazo([[-150, 20], [-60, 25], [30, 18], [150, 22]], eo(P_(u, .1, d * .25)), a * gr, 3); trazo([[30, -130], [28, -40], [32, 130]], eo(P_(u, .2, d * .3)), a * gr, 3);
  piezas.forEach(([x, y, w, h], i) => { const cx = x + w / 2, cyy = y + h / 2 + cy, dx = cx * .25 * parte, dy = (cyy - cy) * .3 * parte, n = orden.indexOf(i), hecho = ap(u, t0 + n * paso, .25);
    ctx.save(); ctx.translate(cx + dx, cyy + dy); const s = 1 - .12 * parte + .05 * Math.sin(u * 4 + i) * parte * (1 - hecho); ctx.scale(s, s);
    rr(-w / 2, -h / 2, w, h, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.28 * hecho * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    if (parte > .9) mono_(String(n + 1), 0, -h / 2 + 22 > -h / 2 + 22 ? 0 : 0, a * ap(u, d * .38 + n * .05) * (1 - hecho * .5), 26);
    if (hecho > 0) palomita(0, Math.min(26, h / 2 - 16), 12, P_(u, t0 + n * paso, t0 + n * paso + .25), a, 5);
    ctx.restore(); });
  } finally { ctx.restore(); }
};

// 6 · El método socrático: Sócrates (con barba) solo lanza «?»; el otro dice «SÍ», luego «NO», y en el remate las dos ideas chocan.
G.f168_socrates = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), piso = 175, rem = d * .68;
  // Sócrates con barba
  monito(-170, piso, { s: 1.25, a, brazos: .3 + .2 * Math.sin(u * 3) }); trazo([[-182, piso - 95], [-170, piso - 62], [-158, piso - 95]], 1, a, 4, true);
  // el otro
  const choque = ap(u, rem), t = Math.sin(u * 30) * 3 * choque * sal(u, rem + .6, .4);
  monito(150 + t, piso, { s: 1.25, a, brazos: lerp(.1, 1, choque), inc: -.08 * choque });
  // los «?» que viajan de Sócrates al otro
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); if (u < .3) continue; const x = lerp(-130, 100, q), y = piso - 130 - Math.sin(q * Math.PI) * 90; T('?', x, y, { z: 44, w: 800, a: a * Math.sin(q * Math.PI) * .9 }); }
  // las dos ideas del otro
  const idea = (x, y, txt, s, al) => { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-58, -34, 116, 68, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); T(txt, 0, 2, { z: 40, w: 800, a: al }); ctx.restore(); };
  const ac = eio(P_(u, rem, rem + .35)), x1 = lerp(80, 120, ac), x2 = lerp(225, 185, ac);
  idea(x1 - t, -105, 'SÍ', rebote(u, .4, .35), a); idea(x2 + t, -105, 'NO', rebote(u, d * .4, .35), a);
  // el choque
  if (choque > 0) { trazo([[152, -155], [140, -123], [160, -105], [144, -73], [158, -53]], ac, a, 5); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_, q = cic_(u, 1.6, k / 8); linea(152 + Math.cos(an) * (70 + q * 25), -105 + Math.sin(an) * (55 + q * 25), 152 + Math.cos(an) * (80 + q * 25), -105 + Math.sin(an) * (63 + q * 25), a * choque * (1 - q) * .8, 3); }
    T('!', 150, piso - 160 + Math.sin(u * 6) * 4, { z: 50, w: 800, a: a * choque }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f168_darwin: [['viento', .12, .25], ['teclear', .3, .25], ['pagina', .75, .3]],
  f168_franklin: [['teclear', .05, .25], ['tachar', .45, .3], ['golpe', .8, .3]],
  f168_feynman: [['cremallera', .1, .3], ['rasgar', 'm', .35]],
  f168_leonardo: [['papel', .05, .3], ['tachar', .3, .25], ['acierto', 'm', .3]],
  f168_descartes: [['cristal', .18, .3], ['clic', .45, .3], ['acierto', .9, .3]],
  f168_socrates: [['pop', .1, .25], ['pop', .4, .25], ['zumbido', .68, .3]],
});
