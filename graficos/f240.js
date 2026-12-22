// Gráficos de «7 mitos griegos que explican tu mente» (serie filosofía, bloque D, 12 dic 2026).

const f240_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f240_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };
const f240_ola = (x0, x1, y, amp, fase, al, lw = 4) => { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(x0, x1, i / 40), yy = y + Math.sin(x * .05 + fase) * amp; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } f240_tr(al, lw); ctx.restore(); };

// 1 · Narciso: se inclina sobre el agua y se enamora de su reflejo (corazón entre los dos). Sus amigos lo llaman; en m se van y él se queda solo, encerrado en un aro.
G.f240_narciso = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), wy = 40, NX = -40, s = 1.55, inc = .62 + .03 * Math.sin(u * 1.6), vete = eio(P_(u, m, m + 1));
  // orilla y agua
  linea(-250, wy, -10, wy, a * .7, 4);
  for (let k = 0; k < 3; k++) f240_ola(-10 + k * 10, 240, wy + 14 + k * 46, 4, u * 2 + k, a * (.35 - k * .08), 3);
  // el reflejo (espejo bajo el agua, temblando)
  ctx.save(); ctx.beginPath(); ctx.rect(-10, wy + 4, 260, 230); ctx.clip(); ctx.translate(Math.sin(u * 3) * 3, 2 * wy); ctx.scale(1, -1);
  monito(NX, wy, { s, a: a * .45, inc, brazos: -.2 }); ctx.restore();
  monito(NX, wy, { s, a, inc, brazos: -.2 });
  // ondas donde se juntan las dos caras
  const hx = NX + Math.sin(inc) * 74 * s;
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(hx, wy + 8, 20 + q * 80, 5 + q * 14, 0, 0, TAU_); f240_tr(a * .5 * (1 - q), 2.5); ctx.restore(); }
  // el corazón entre él y su reflejo
  const co = ap(u, .7, .3); if (co > 0) { const hy = wy - 40 + Math.sin(u * 2.5) * 4; f240_corazon(hx + 60, hy - 30, 1.5 * (1 + .1 * Math.max(0, Math.sin(u * 6)))); ctx.fillStyle = fg(.85 * co * (1 - vete * .5)); ctx.fill(); }
  // los amigos que lo llaman y luego se van
  for (let i = 0; i < 2; i++) { const x0 = -205 + i * 62, x = x0 - vete * (90 + i * 40), al = a * ap(u, .15 + i * .1) * (1 - vete);
    monito(x, wy, { s: 1.15, a: al, brazos: (1 - vete) * (.5 + .4 * Math.sin(u * 5 + i * 2)) });
    if (u < m) { const q = cic_(u, 1, i / 2); T('?', x + 10, wy - 130 - q * 20, { z: 40, w: 800, a: al * Math.sin(q * Math.PI) }); } }
  // en m: queda encerrado él solo
  const so = ap(u, m + .3, .4); if (so > 0) { aro(NX + 30, wy - 30, 150 + 6 * Math.sin(u * 2), so * .8, 4, u * .4, u * .4 + TAU_, [12, 12]); }
  } finally { ctx.restore(); }
};

// 2 · Ícaro: sube con alas hacia el sol; las plumas se le caen al acercarse. En m cae en picada al mar y salpica.
G.f240_icaro = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), SX = 150, SY = -140, sea = 150;
  // el sol
  disco(SX, SY, 40, a * .9); for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u * .5, r1 = 54, r2 = 72 + 6 * Math.sin(u * 6 + i); linea(SX + Math.cos(g) * r1, SY + Math.sin(g) * r1, SX + Math.cos(g) * r2, SY + Math.sin(g) * r2, a, 4); }
  // el mar
  for (let k = 0; k < 2; k++) f240_ola(-240, 240, sea + k * 30, 5, u * 2.4 + k * 2, a * (.7 - k * .3), 4);
  // trayectoria: sube y luego cae
  const sube = eio(P_(u, .15, m - .1)), cae = ei(P_(u, m - .1, m + .8));
  let x = lerp(-190, 70, sube), y = lerp(120, -70, sube) + Math.sin(u * 5) * 6 * (1 - cae);
  x = lerp(x, 20, cae); y = lerp(y, sea + 20, cae);
  const melt = clamp(sube * 1.25 - .25), rot = .75 + cae * 3.3, af = a * (1 - P_(u, m + .85, m + 1.3));
  // gotas de cera / plumas que caen
  for (let k = 0; k < 8; k++) { const t0 = .15 + (m - .25) * (.35 + k * .08); if (u < t0) continue; const q = clamp((u - t0) / 1.4), fx = lerp(-190, 70, eio(P_(t0, .15, m - .1))) + Math.sin(q * 8 + k) * 14, fy = lerp(120, -70, eio(P_(t0, .15, m - .1))) + q * 260;
    if (fy < sea) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(q * 6 + k); ctx.beginPath(); ctx.ellipse(0, 0, 14, 4, 0, 0, TAU_); f240_tr(a * (1 - q * .6), 3); ctx.restore(); } }
  // Ícaro
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1.45, 1.45);
  const bat = Math.sin(u * 9) * .35 * (1 - cae);
  const ws = lerp(1, .15, melt); if (ws > .16) for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 4, -46); ctx.scale(s * ws, ws * (1 + bat * .8));
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(50, -70, 115, -62); ctx.quadraticCurveTo(80, -40, 96, -26); ctx.quadraticCurveTo(60, -18, 70, -4); ctx.quadraticCurveTo(30, 0, 0, 6); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * af); ctx.fill(); f240_tr(af, 4); linea(20, -10, 80, -44, af * .5, 2.5); linea(20, -2, 60, -14, af * .5, 2.5); ctx.restore(); }
  monito(0, 0, { s: 1, a: af, brazos: .6 }); ctx.restore();
  // la salpicadura
  const sp = P_(u, m + .75, m + 1.6); if (sp > 0) { for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); ctx.save(); ctx.beginPath(); ctx.ellipse(20, sea, 30 + q * 120, 6 + q * 18, 0, 0, TAU_); f240_tr(a * .6 * (1 - q), 3); ctx.restore(); }
    for (let k = 0; k < 7; k++) { const g = -Math.PI / 2 + (k - 3) * .3, q = clamp(sp * 1.6); disco(20 + Math.cos(g) * q * 90, sea - 20 + Math.sin(g) * q * 90 + q * q * 60, 6 * (1 - q * .6), a * (1 - q * .7)); } }
  } finally { ctx.restore(); }
};

// 3 · La caja de Pandora: la tapa se abre y salen los males (manchas con picos que giran y se van). En m, al fondo de la caja se enciende una luz: la esperanza.
G.f240_pandora = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), W = 220, H = 120, x0 = -W / 2, y0 = 70, abre = eio(P_(u, .25, .8)) * .9 + .1 * Math.sin(u * 3) * ap(u, .8), esp = ap(u, m, .4);
  // la luz de adentro (esperanza), detrás de la caja
  if (esp > 0) { const ly = y0 - 8 - esp * 26 + Math.sin(u * 3) * 4; for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(0, ly, 30 + q * 90, esp * .5 * (1 - q), 3); }
    for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .6; linea(Math.cos(g) * 30, ly + Math.sin(g) * 30, Math.cos(g) * (46 + 6 * Math.sin(u * 7 + i)), ly + Math.sin(g) * (46 + 6 * Math.sin(u * 7 + i)), esp, 3.5); }
    disco(0, ly, 20 * rebote(u, m), esp); }
  // los males que escapan
  for (let k = 0; k < 9; k++) { const t0 = .55 + k * (m - .8) / 9, q = P_(u, t0, t0 + 1.6); if (q <= 0 || q >= 1) continue;
    const g = -Math.PI / 2 + (hash(k, 7) - .5) * 2.2, r = eo(q) * 300, x = Math.cos(g) * r * 1.1 + Math.sin(q * 9 + k) * 20, y = y0 - 10 + Math.sin(g) * r * .9, s = 20 + hash(k, 9) * 14, al = a * (1 - q) * ap(u, t0, .15);
    ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 * (k % 2 ? 1 : -1)); ctx.beginPath(); for (let j = 0; j < 14; j++) { const gg = j / 14 * TAU_, rr2 = j % 2 ? s * .5 : s; ctx.lineTo(Math.cos(gg) * rr2, Math.sin(gg) * rr2); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * al); ctx.fill(); f240_tr(al, 3); ctx.restore(); }
  // la caja
  rr(x0, y0, W, H, 8); ctx.fillStyle = bg(1); ctx.fill(); f240_tr(a, 5); linea(x0 + 14, y0 + 30, x0 + W - 14, y0 + 30, a * .45, 3); disco(0, y0 + 60, 9, a); aro(0, y0 + 60, 16, a * .6, 3);
  for (const s of [-1, 1]) { linea(s * (W / 2 - 24), y0 + 4, s * (W / 2 - 24), y0 + H - 4, a * .35, 3); }
  // la tapa (bisagra atrás a la izquierda)
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(-abre * 1.9); rr(0, -38, W, 38, 8); ctx.fillStyle = bg(1); ctx.fill(); f240_tr(a, 5); linea(14, -19, W - 14, -19, a * .45, 3); ctx.restore();
  } finally { ctx.restore(); }
};

// 4 · Tántalo: metido en el agua hasta el cuello, bajo una rama con fruta. Estira la mano: la rama sube; se agacha a beber: el agua baja. En m, una flecha en círculo: así para siempre.
G.f240_tantalo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), per = Math.max(1.6, m * .55), f = ((u - .2) / per) % 1, ph = u < .2 ? 0 : f;
  const estira = Math.sin(clamp(ph / .5) * Math.PI), bebe = Math.sin(clamp((ph - .5) / .5) * Math.PI);
  const hx = 0, hy = 30 + bebe * 32;   // la cabeza
  const wl = 50 + bebe * 85;           // nivel del agua
  const by = -150 - estira * 75;       // la rama
  // la rama con fruta
  ctx.save(); ctx.beginPath(); ctx.moveTo(-250, by - 40); ctx.quadraticCurveTo(-80, by - 20, 120, by + 10); f240_tr(a, 5); ctx.restore();
  for (let i = 0; i < 3; i++) { const fx = -90 + i * 70, fy = by - 8 + i * 9 + Math.sin(u * 2 + i) * 4; linea(fx, fy - 18, fx, fy, a * .7, 3); disco(fx, fy + 20, 22, 1, bg(1)); aro(fx, fy + 20, 22, a, 4.5); ctx.save(); ctx.beginPath(); ctx.ellipse(fx + 8, fy + 2, 10, 4, -.5, 0, TAU_); f240_tr(a * .7, 2.5); ctx.restore(); }
  // el agua (antes del cuerpo: se ve el cuerpo bajo el agua)
  ctx.save(); ctx.beginPath(); ctx.rect(-240, wl, 480, Math.max(0, 185 - wl)); ctx.clip(); ctx.fillStyle = fg(.07); ctx.fillRect(-240, wl, 480, 260); ctx.restore();
  // el cuerpo
  disco(hx, hy, 26, 1, bg(1)); aro(hx, hy, 26, a, 5); linea(hx, hy + 26, hx, 180, a, 5);
  const ax = hx + 10 + estira * 40, ay = hy + 40 - estira * (hy + 40 - (by + 40)) * .85; linea(hx, hy + 50, ax, ay, a, 5); linea(hx, hy + 50, hx - 40, hy + 100, a, 5);
  // la línea del agua (encima)
  f240_ola(-240, 240, wl, 5, u * 2.6, a, 4.5);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(hx, wl + 2, 30 + q * 70, 4 + q * 10, 0, 0, TAU_); f240_tr(a * .4 * (1 - q), 2.5); ctx.restore(); }
  // en m: el ciclo que no termina
  const ci = ap(u, m, .4); if (ci > 0) { const g0 = u * 1.6, R = 215; aro(0, 20, R, ci * .7, 4, g0, g0 + 5.2 * eo(ci)); const ge = g0 + 5.2 * eo(ci), ex = Math.cos(ge) * R, ey = 20 + Math.sin(ge) * R, ta = ge + Math.PI / 2;
    linea(ex, ey, ex - Math.cos(ta - .5) * 24, ey - Math.sin(ta - .5) * 24, ci, 4); linea(ex, ey, ex - Math.cos(ta + .5) * 24, ey - Math.sin(ta + .5) * 24, ci, 4); }
  } finally { ctx.restore(); }
};

// 5 · El rey Midas: el rey con corona apunta y, una por una, la flor, la copa y la manzana se vuelven oro (sólidas, con destellos). En m un tache cae sobre la manzana: ni comer pudo.
G.f240_midas = (u, d, m) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .05), suelo = 170, T0 = [.45, .45 + (m - .7) * .45, m - .35];
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // el rey
  const kx = -185, ap2 = Math.max(0, T0.filter(t => u > t - .3).length - 1), tx = [-50, 60, 170][ap2];
  monito(kx, suelo, { s: 1.5, a, brazos: .25 });
  const cy = suelo - 74 * 1.5 - 30 + Math.sin(u * 2) * 2; ctx.beginPath(); ctx.moveTo(kx - 24, cy + 14); ctx.lineTo(kx - 26, cy - 14); ctx.lineTo(kx - 12, cy); ctx.lineTo(kx, cy - 20); ctx.lineTo(kx + 12, cy); ctx.lineTo(kx + 26, cy - 14); ctx.lineTo(kx + 24, cy + 14); ctx.closePath(); ctx.fillStyle = fg(.85 * a); ctx.fill(); f240_tr(a, 3);
  // el rayo de su dedo al objeto
  const hxp = kx + 27, hyp = suelo - 48 * 1.5 - 12; if (u > T0[0] - .2 && u < m + .1) { for (let k = 0; k < 5; k++) { const q = cic_(u, 1.6, k / 5); disco(lerp(hxp, tx, q), lerp(hyp, suelo - 60, q) - Math.sin(q * Math.PI) * 30, 4, a * .7 * Math.sin(q * Math.PI)); } }
  // los objetos
  const oro = T0.map(t0 => ap(u, t0, .3));
  const llena = (k) => { ctx.fillStyle = fg(.1 + .75 * oro[k]); ctx.fill(); f240_tr(a, 4); };
  // flor
  ctx.save(); ctx.translate(-50, suelo); linea(0, 0, 0, -70, a, 4); for (let i = 0; i < 6; i++) { const g = i / 6 * TAU_ + u * .3; ctx.beginPath(); ctx.ellipse(Math.cos(g) * 18, -90 + Math.sin(g) * 18, 14, 9, g, 0, TAU_); llena(0); } disco(0, -90, 9, 1, bg(1)); aro(0, -90, 9, a, 3); ctx.restore();
  // copa
  ctx.save(); ctx.translate(60, suelo); ctx.beginPath(); ctx.moveTo(-34, -110); ctx.quadraticCurveTo(-30, -60, 0, -55); ctx.quadraticCurveTo(30, -60, 34, -110); ctx.closePath(); llena(1); linea(0, -55, 0, -12, a, 5); ctx.beginPath(); ctx.ellipse(0, -6, 26, 7, 0, 0, TAU_); llena(1); ctx.restore();
  // manzana
  ctx.save(); ctx.translate(170, suelo - 46); ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(30, -50, 52, -10, 36, 18); ctx.bezierCurveTo(26, 40, 8, 44, 0, 36); ctx.bezierCurveTo(-8, 44, -26, 40, -36, 18); ctx.bezierCurveTo(-52, -10, -30, -50, 0, -30); ctx.closePath(); llena(2); linea(0, -30, 6, -52, a, 4); ctx.restore();
  // destellos de oro
  T0.forEach((t0, k) => { if (oro[k] <= 0) return; const ox = [-50, 60, 170][k], oy = [suelo - 90, suelo - 80, suelo - 50][k];
    for (let j = 0; j < 3; j++) { const q = cic_(u, .9, j / 3 + k * .2), g = hash(j, k) * TAU_, x = ox + Math.cos(g) * (40 + q * 30), y = oy + Math.sin(g) * (40 + q * 30), s = 9 * Math.sin(q * Math.PI) * oro[k]; linea(x - s, y, x + s, y, oro[k], 3); linea(x, y - s, x, y + s, oro[k], 3); } });
  // en m: no puede comer
  tache(170, suelo - 46, 56, P_(u, m + .1, m + .5), 1, 7);
  } finally { ctx.restore(); }
};

// 6 · Casandra: sobre ella un ojo abierto que ve lo que viene; su globo con «!» le habla a tres que voltean la cabeza y dicen que no. En m su globo se cae y se apaga.
G.f240_casandra = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), suelo = 175, CX = -150, cae = eio(P_(u, m, m + .6));
  linea(-250, suelo, 250, suelo, a * .5, 3);
  monito(CX, suelo, { s: 1.55, a, brazos: lerp(.6 + .25 * Math.sin(u * 6), -.4, cae) });
  // el ojo que ve el futuro
  const ex = CX, ey = -150, ab = 26 * eo(ap(u, .15, .35)) * (1 - .9 * Math.max(0, Math.sin(u * 1.3 - 1)) ** 30);
  ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 62, ey); ctx.quadraticCurveTo(ex, ey - ab * 2.2, ex + 62, ey); ctx.quadraticCurveTo(ex, ey + ab * 2.2, ex - 62, ey); ctx.closePath(); f240_tr(a, 4.5); ctx.restore();
  if (ab > 4) { disco(ex, ey, Math.min(22, ab * .85), a); disco(ex + 6, ey - 6, 5, 1, bg(1)); }
  for (let i = 0; i < 7; i++) { const g = -Math.PI + .3 + i / 6 * (Math.PI - .6), r1 = 76, r2 = 92 + 6 * Math.sin(u * 5 + i); linea(ex + Math.cos(g) * r1, ey + Math.sin(g) * r1 * .6, ex + Math.cos(g) * r2, ey + Math.sin(g) * r2 * .6, a * .6 * ap(u, .3), 3); }
  // su globo de diálogo con «!»
  const gb = ap(u, .5, .3) * (1 - cae), gx = -30 + cae * 10, gy = -10 + cae * 150 + Math.sin(u * 4) * 3;
  if (gb > 0) { ctx.save(); ctx.translate(gx, gy); ctx.rotate(cae * .8); rr(-50, -40, 100, 70, 18); ctx.fillStyle = bg(1); ctx.fill(); f240_tr(gb, 4); ctx.beginPath(); ctx.moveTo(-40, 26); ctx.lineTo(-70, 56); ctx.lineTo(-14, 30); f240_tr(gb, 4); T('!', 0, -4, { z: 54, w: 800, a: gb }); ctx.restore(); }
  // los que no le creen: menean la cabeza
  for (let i = 0; i < 3; i++) { const x = 70 + i * 70, no = Math.sin(u * 7 + i) * .12 * ap(u, .9 + i * .15), al = a * ap(u, .2 + i * .08);
    monito(x, suelo, { s: 1.25, a: al, inc: no * .3, brazos: -.4 }); const q = ap(u, 1 + i * .2, .3) * sal(u, d - .3); if (q > 0) tache(x + no * 60, suelo - 160, 14, q, al, 4); }
  } finally { ctx.restore(); }
};

// 7 · El lecho de Procusto: una cama fija. Al alto le cortan los pies que sobran; al bajito lo estiran. En m, la realidad (un círculo) baja y se aplasta en la cama: tus ideas.
G.f240_procusto = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .05), bx0 = -130, bx1 = 130, by = 90, fase2 = m * .5, real = eio(P_(u, m, m + .8));
  // la cama
  rr(bx0, by, bx1 - bx0, 30, 6); ctx.fillStyle = bg(1); ctx.fill(); f240_tr(a, 5);
  linea(bx0, by - 70, bx0, by + 90, a, 6); linea(bx1, by - 20, bx1, by + 90, a, 6); linea(bx0, by - 70, bx0 + 20, by - 70, a, 5);
  // un cuerpo acostado: cabeza a la izquierda, pies hasta x1
  const cuerpo = (x1, al) => { if (al <= .01) return; const y = by - 16; disco(bx0 + 28, y - 6, 16, al); linea(bx0 + 46, y, x1 - 50, y, al, 5); linea(x1 - 50, y, x1, y - 6, al, 5); linea(x1 - 50, y, x1, y + 6, al, 5); linea(bx0 + 70, y, bx0 + 110, y - 16, al, 4); };
  // 1) el alto: le sobran los pies y se cortan
  const al1 = a * sal(u, fase2 - .1) , corte = P_(u, .5, fase2 * .75);
  if (al1 > 0) { cuerpo(bx1 + 60, al1); linea(bx1, by - 70, bx1, by - 70 + corte * 90, al1 * .9, 3, [8, 8]);
    if (corte >= 1) { const q = P_(u, fase2 * .75, fase2); ctx.save(); ctx.translate(bx1 + 40, by - 16 + q * q * 90); ctx.rotate(q * 2); linea(-30, 0, 30, -6, al1, 5); linea(-30, 0, 30, 6, al1, 5); ctx.restore(); }
    const tj = ap(u, .3) * (1 - corte); if (tj > 0) { const tyy = by - 90 + corte * 60; aro(bx1 + 14, tyy - 18, 10, tj, 3); aro(bx1 - 14, tyy - 18, 10, tj, 3); linea(bx1 + 8, tyy - 10, bx1 - 10, tyy + 30, tj, 3.5); linea(bx1 - 8, tyy - 10, bx1 + 10, tyy + 30, tj, 3.5); } }
  // 2) el bajito: lo estiran con flechas
  const al2 = a * ap(u, fase2, .25) * sal(u, m - .1), est = eio(P_(u, fase2 + .2, m - .2));
  if (al2 > 0) { cuerpo(lerp(bx0 + 125, bx1, est), al2); const fx = lerp(bx0 + 125, bx1, est); flecha(fx + 10, by - 50, fx + 60, by - 50, 1, al2 * (1 - est * .5), 4); flecha(bx0 - 10, by - 50, bx0 - 60, by - 50, 1, al2 * (1 - est * .5), 4); }
  // 3) en m: la realidad se aplasta para caber
  if (real > 0 || u > m - .1) { const al3 = ap(u, m - .1, .3), h = lerp(170, 30, eio(P_(u, m + .45, m + 1.05))), w = lerp(160, 250, eio(P_(u, m + .45, m + 1.05))), cy = lerp(-170, by - h / 2 - 2, eio(P_(u, m - .1, m + .45)));
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, cy, w / 2 + 3 * Math.sin(u * 4), h / 2, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al3); ctx.fill(); f240_tr(al3, 4.5); ctx.restore();
    for (let k = 0; k < 6; k++) { const g = k / 6 * TAU_ + u * .8; disco(Math.cos(g) * w * .3, cy + Math.sin(g) * h * .3, 5, al3 * .8); }
    if (h < 60) for (const s of [-1, 1]) { const q = cic_(u, 1.2); flecha(s * (w / 2 + 70 - q * 30), cy, s * (w / 2 + 14), cy, 1, al3 * .7 * (1 - q), 4); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f240_narciso: [['gota', .1, .3], ['latido', .2, .3], ['pasos', 'm', .3]],
  f240_icaro: [['viento', .1, .3], ['descenso', 'm', .35], ['caida', .85, .35]],
  f240_pandora: [['puerta', .06, .3], ['viento', .2, .3], ['campanilla', 'm', .35]],
  f240_tantalo: [['gota', .2, .3], ['vuelta', 'm', .3]],
  f240_midas: [['chispa', .12, .3], ['chispa', .35, .3], ['error', 'm', .3]],
  f240_casandra: [['ojo', .05, .3], ['error', .3, .25], ['caida', 'm', .3]],
  f240_procusto: [['tijeras', .1, .35], ['resorte', .35, .3], ['golpe', 'm', .35]],
});
