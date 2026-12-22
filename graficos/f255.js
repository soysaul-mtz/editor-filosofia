// Gráficos de «6 ideas aztecas que NO conoces» (serie filosofía, bloque D, 12 dic 2026). Fuente de los conceptos: Miguel León-Portilla, La filosofía náhuatl.

const f255_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// flor de cuatro pétalos que abre (k de 0 a 1)
const f255_flor = (x, y, r, k, al, giro = 0) => { if (al <= .003 || k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-r * .6 * k, -r * .7 * k, 0, -r * k); ctx.quadraticCurveTo(r * .6 * k, -r * .7 * k, 0, 0); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); f255_tr(al, 3); ctx.restore(); } disco(0, 0, r * .18 * k, al); ctx.restore(); };
// huella de pie (como en los códices)
const f255_huella = (x, y, s, al, rot = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 4, 7, 12, 0, 0, TAU_); ctx.fillStyle = fg(al * .8); ctx.fill(); for (let i = 0; i < 4; i++) disco(-6 + i * 4, -12 + Math.abs(i - 1.5) * 1.5, 2.2, al * .8); ctx.restore(); };

// 1 · Tlamatini: una tea encendida, sin humo, a la izquierda. En m aparece un espejo redondo frente a una persona y en él se dibuja su reflejo, iluminado por la tea.
G.f255_tlamatini = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), esp = ap(u, m, .4), refl = eo(P_(u, m + .3, m + 1)), GY = 200;
  linea(-260, GY, 260, GY, a * .4, 3);
  // la tea (ocote) en su base
  { const TX = -175; linea(TX, GY, TX, -20, a, 9); linea(TX - 30, GY, TX + 30, GY, a, 5); for (let k = 0; k < 3; k++) linea(TX - 12, -10 + k * 18, TX + 12, -16 + k * 18, a * .6, 3);
    const fl = 1 + .12 * Math.sin(u * 11) + .06 * Math.sin(u * 17), sx = Math.sin(u * 7) * 4;
    ctx.beginPath(); ctx.moveTo(TX - 26, -24); ctx.bezierCurveTo(TX - 34, -70 * fl, TX + sx - 6, -95 * fl, TX + sx, -125 * fl); ctx.bezierCurveTo(TX + sx + 10, -95 * fl, TX + 34, -70 * fl, TX + 26, -24); ctx.closePath(); ctx.fillStyle = fg(.2 * a); ctx.fill(); f255_tr(a, 4.5);
    ctx.beginPath(); ctx.moveTo(TX - 10, -30); ctx.quadraticCurveTo(TX + sx, -90 * fl, TX + 10, -30); ctx.fillStyle = fg(.7 * a); ctx.fill();
    for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(TX, -70, 60 + q * 70, a * .3 * (1 - q), 2.5); } }
  // la persona
  monito(150, GY, { s: 1.6, a, brazos: esp > 0 ? .2 : .1 * Math.sin(u * 3) });
  // el espejo (de obsidiana) frente a ella
  if (esp > 0) { const EX = 20, EY = 40, R = 78 * back(esp); linea(EX, EY + R, EX, GY, esp, 5); disco(EX, EY, R + 14, 1, bg(1)); aro(EX, EY, R + 14, esp, 4); aro(EX, EY, R, esp, 5); disco(EX, EY, R, esp * .1);
    for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_; disco(EX + Math.cos(g) * (R + 14), EY + Math.sin(g) * (R + 14), 4, esp); }
    // el reflejo
    if (refl > 0) { ctx.save(); ctx.beginPath(); ctx.arc(EX, EY, R - 4, 0, TAU_); ctx.clip(); monito(EX - 10, EY + 70, { s: 1.15, a: refl, brazos: .2 }); ctx.restore(); }
    // rayos de la tea al espejo
    for (let k = 0; k < 4; k++) { const q = cic_(u, 1, k / 4); disco(lerp(-150, EX - R, q), lerp(-70, EY - 20 + k * 12, q), 4, esp * Math.sin(q * Math.PI) * .8); } }
  } finally { ctx.restore(); }
};

// 2 · Rostro y corazón: un rostro de frente y, abajo, un corazón que late. En m el rostro abre los ojos y brilla (sabio), y el corazón se vuelve firme como piedra: deja de temblar, se rellena y late lento.
G.f255_rostro = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), sabio = ap(u, m, .4), firme = ap(u, m + .5, .45), FX = -100, HX = 115;
  // el rostro
  { const fy = 0, w = 105, h = 140; ctx.beginPath(); ctx.ellipse(FX, fy, w, h, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f255_tr(a, 5);
    const parp = Math.abs(Math.sin(u * 1.4)) > .97 ? .1 : 1;
    for (const s of [-1, 1]) { const ex = FX + s * 40, ey = fy - 20; if (sabio > 0) { ctx.beginPath(); ctx.ellipse(ex, ey, 22, 12 * parp * sabio + 1, 0, 0, TAU_); f255_tr(a, 4); disco(ex, ey, 6 * sabio * parp, a); } else linea(ex - 20, ey, ex + 20, ey, a, 4); }
    linea(FX, fy - 5, FX - 8, fy + 35, a * .7, 3.5); linea(FX - 8, fy + 35, FX + 6, fy + 38, a * .7, 3.5);
    ctx.beginPath(); ctx.moveTo(FX - 30, fy + 70); ctx.quadraticCurveTo(FX, fy + 70 + 14 * sabio, FX + 30, fy + 70); f255_tr(a, 4);
    if (sabio > 0) for (let i = 0; i < 10; i++) { const g = -Math.PI / 2 + (i - 4.5) * .3, r = 170 + 8 * Math.sin(u * 4 + i); linea(FX + Math.cos(g) * r, fy + Math.sin(g) * r * 1.1, FX + Math.cos(g) * (r + 22), fy + Math.sin(g) * (r + 22) * 1.1, sabio * .6, 3); } }
  // el corazón
  { const tb = (1 - firme) * 6, jx = Math.sin(u * 23) * tb, jy = Math.cos(u * 19) * tb, lat = 1 + (firme > 0 ? .05 : .12) * Math.max(0, Math.sin(u * (firme > 0 ? 3.5 : 8))); ctx.save(); ctx.translate(HX + jx, 30 + jy); ctx.scale(1.35 * lat, 1.35 * lat);
    ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-90, 0, -60, -75, 0, -30); ctx.bezierCurveTo(60, -75, 90, 0, 0, 60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * firme); ctx.fill(); f255_tr(a, lerp(3.5, 6, firme));
    if (firme > 0) { trazo([[-30, -20], [-10, 0], [-24, 22]], firme, firme * .6, 2.5); trazo([[18, -24], [30, 6], [10, 30]], firme, firme * .6, 2.5); }
    ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Flor y canto: un perfil del que salen volutas de la palabra (como en los códices). En m en cada voluta abren flores y una flor grande se abre al frente.
G.f255_flor = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), abre = eo(P_(u, m, m + .8)), PX = -170;
  // el perfil (mira a la derecha)
  ctx.beginPath(); ctx.moveTo(PX - 60, 220); ctx.lineTo(PX - 60, 100); ctx.quadraticCurveTo(PX - 90, -40, PX + 10, -90); ctx.quadraticCurveTo(PX + 70, -100, PX + 80, -20); ctx.lineTo(PX + 108, 20); ctx.lineTo(PX + 82, 30); ctx.quadraticCurveTo(PX + 92, 50, PX + 78, 58); ctx.quadraticCurveTo(PX + 90, 75, PX + 70, 95); ctx.quadraticCurveTo(PX + 40, 115, PX + 10, 110); ctx.lineTo(PX + 10, 220); f255_tr(a, 5);
  disco(PX + 50, -20, 6, a);
  // volutas de la palabra
  for (let k = 0; k < 3; k++) { const q = cic_(u, .35, k / 3), x0 = PX + 100, y0 = 55, L = lerp(0, 1, eo(clamp(q * 3))), al = a * (q < .8 ? 1 : (1 - q) * 5);
    const pts = []; const N = 30; for (let i = 0; i <= N; i++) { const t = i / N, x = x0 + t * (180 + k * 30), y = y0 - 40 - k * 50 + Math.sin(t * 3) * 20 - t * 40; pts.push([x, y]); }
    const end = pts[N], sp = []; for (let i = 0; i <= 20; i++) { const g = i / 20 * TAU_ * .85, r = 28 * (1 - i / 24); sp.push([end[0] + Math.cos(g - 1.5) * r, end[1] - 28 + Math.sin(g - 1.5) * r]); }
    trazo([...pts, ...sp], L, al, 4.5);
    if (abre > 0) for (let j = 1; j <= 2; j++) { const p = pts[Math.round(N * j / 3)]; f255_flor(p[0], p[1] - 4, 16, abre, al, u * .5 + j); } }
  // flor grande al frente
  if (abre > 0) { const fx = 150, fy = 150; linea(fx, 230, fx, fy + 10, abre, 5); ctx.beginPath(); ctx.moveTo(fx, 205); ctx.quadraticCurveTo(fx - 40, 190, fx - 45, 165); ctx.quadraticCurveTo(fx - 15, 172, fx, 205); f255_tr(abre, 3.5);
    f255_flor(fx, fy - 30, 60, abre, abre, Math.sin(u) * .1); for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(fx, fy - 30, 70 + q * 50, abre * .35 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 4 · La tinta negra y roja: un códice plegado en acordeón que se despliega; en sus páginas, glifos y huellas que caminan. En m el códice brilla y se enciende un sol de saber encima.
G.f255_tinta = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), abre = eio(P_(u, .1, m * .8)), sab = ap(u, m, .45), N = 6, PW = 70, PH = 190, Y0 = 40;
  const total = N * PW * lerp(.15, 1, abre), x0 = -total / 2;
  for (let i = 0; i < N; i++) { const pw = PW * lerp(.15, 1, abre), x = x0 + i * pw, sk = (i % 2 ? 1 : -1) * 14 * (1 - abre * .6), al = a;
    ctx.beginPath(); ctx.moveTo(x, Y0 - PH / 2 + (i % 2 ? sk : 0)); ctx.lineTo(x + pw, Y0 - PH / 2 + (i % 2 ? 0 : sk)); ctx.lineTo(x + pw, Y0 + PH / 2 + (i % 2 ? 0 : sk)); ctx.lineTo(x, Y0 + PH / 2 + (i % 2 ? sk : 0)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((i % 2 ? .06 : .1) * al); ctx.fill(); f255_tr(al, 4);
    if (abre < .5) continue; const g = clamp((abre - .5) * 2), cx = x + pw / 2;
    // glifos: «rojo» relleno gris y «negro» en línea
    if (i % 3 === 0) { disco(cx, Y0 - 50, 18 * g, al * .35); aro(cx, Y0 - 50, 18 * g, al, 3.5); disco(cx, Y0 - 50, 5 * g, al); }
    else if (i % 3 === 1) { rr(cx - 20, Y0 - 70, 40 * g, 40 * g, 6); ctx.fillStyle = fg(.35 * al); ctx.fill(); f255_tr(al, 3.5); }
    else { trazo([[cx - 22, Y0 - 32], [cx, Y0 - 72], [cx + 22, Y0 - 32]], g, al, 4, true); }
    for (let k = 0; k < 3; k++) disco(cx - 16 + k * 16, Y0 + 70, 4 * g, al * (k % 2 ? .4 : .9)); }
  // huellas que caminan por el códice
  if (abre > .7) { const t = (u - m * .8) * 1.6; for (let k = 0; k < 14; k++) { const s = t - k * .25; if (s < 0) continue; const xx = x0 + 20 + (s * 60) % (total - 40), yy = Y0 + 20 + (k % 2 ? 10 : -10), fade = clamp(1 - k / 8); f255_huella(xx, yy, 1.1, a * fade, Math.PI / 2); } }
  // el sol del saber
  if (sab > 0) { const sy = -170 + Math.sin(u * 2) * 4; disco(0, sy, 26 * back(sab), sab); for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u * .5; linea(Math.cos(g) * 38, sy + Math.sin(g) * 38, Math.cos(g) * (52 + 6 * Math.sin(u * 5 + i)), sy + Math.sin(g) * (52 + 6 * Math.sin(u * 5 + i)), sab, 3.5); }
    for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6), xx = x0 + (k + .5) * total / 6; disco(lerp(xx, 0, q), lerp(Y0 - PH / 2, sy + 40, q), 3.5, sab * Math.sin(q * Math.PI) * .7); } }
  } finally { ctx.restore(); }
};

// 5 · Nepantla: a la izquierda la pirámide (lo de antes), a la derecha un barco de vela (lo nuevo). Al centro, sobre la raya que los divide, un monito que voltea a un lado y al otro y no da el paso.
G.f255_nepantla = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .05), GY = 170, enm = ap(u, m * .5, .4);
  linea(-235, GY, 235, GY, a * .5, 3);
  // pirámide escalonada
  { const PX = -150; for (let k = 0; k < 5; k++) { const w = 85 - k * 14, h = 34, y = GY - (k + 1) * h; rr(PX - w, y, w * 2, h, 2); ctx.fillStyle = bg(1); ctx.fill(); f255_tr(a * ap(u, .05 + k * .06), 4); }
    rr(PX - 22, GY - 5 * 34 - 40, 44, 40, 3); f255_tr(a, 4); linea(PX, GY, PX, GY - 170, a * .4, 3, [8, 8]); }
  // barco
  { const BX = 150, by = GY - 20 + Math.sin(u * 2) * 5, rk = Math.sin(u * 2) * .04; ctx.save(); ctx.translate(BX, by); ctx.rotate(rk);
    ctx.beginPath(); ctx.moveTo(-85, -30); ctx.lineTo(85, -30); ctx.lineTo(60, 10); ctx.lineTo(-60, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f255_tr(a, 4.5);
    linea(0, -30, 0, -210, a, 4.5); linea(-50, -30, -50, -150, a, 3.5);
    for (const [x, h, w] of [[0, -200, 60], [-50, -145, 40]]) { ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + w + 15 + 6 * Math.sin(u * 3), h + 50, x, h + 100); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f255_tr(a, 3.5); }
    ctx.restore(); for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 20; i++) { const x = 60 + i * 9.5; pts.push([x, GY - 2 + k * 14 + Math.sin(x * .08 + u * 3 + k) * 4]); } trazo(pts, 1, a * .5, 2.5); } }
  // la raya del medio y el monito que voltea
  linea(0, GY + 30, 0, -230, a * .35, 3, [10, 12]);
  { const vol = Math.sin(u * 2.4), x = vol * 6; monito(x, GY, { s: 1.55, a, inc: vol * .12, brazos: .15 * Math.cos(u * 2.4) });
    for (const s of [-1, 1]) { const al = enm * clamp(s * vol * 1.6); flecha(s * 30, GY - 170, s * 85, GY - 170, al > 0 ? 1 : 0, al, 4); } }
  if (enm > 0) mono_('EN MEDIO', 0, GY + 52, enm, 26);
  } finally { ctx.restore(); }
};

// 6 · La tierra resbaladiza: un monito camina por la cresta de un monte, con un abismo de cada lado; resbala y se tambalea, caen piedritas. En m se enciende el camino del medio y el paso se vuelve firme.
G.f255_resbaladiza = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), firme = ap(u, m, .5), CY = 10;
  // abismos: rayas que bajan a los lados
  for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const x0 = s * (40 + k * 32); linea(x0, CY + 10 + k * 22, x0 + s * 20, 260, a * (.45 - k * .05), 2.5, [6, 10]); }
  // la cresta
  const cres = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = lerp(-260, 260, t); cres.push([x, CY + Math.sin(t * 7) * 12 - Math.sin(t * Math.PI) * 40]); }
  ctx.beginPath(); ctx.moveTo(-270, 260); cres.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(270, 260); ctx.closePath(); ctx.fillStyle = fg(.05 * a); ctx.fill();
  trazo(cres, 1, a, 5);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 260, CY); ctx.quadraticCurveTo(s * 150, CY + 30, s * 20, 260); f255_tr(a * .55, 3.5); }
  // el camino del medio que se enciende
  if (firme > 0) { const n = Math.round(40 * eo(firme)); ctx.save(); ctx.shadowColor = fg(.9); ctx.shadowBlur = 20; trazo(cres.slice(0, n + 1).map(([x, y]) => [x, y - 8]), 1, firme, 4); ctx.restore(); }
  // el monito que camina
  { const t = clamp(.15 + u / d * .7), i = Math.round(t * 40), [x, y] = cres[i], wob = (1 - firme) * Math.sin(u * 6) * .35, slip = (1 - firme) * Math.max(0, Math.sin(u * 2.1)) ** 8;
    monito(x, y - 6, { s: 1.5, a, inc: wob + slip * .4, brazos: lerp(.9 * Math.abs(Math.sin(u * 6)), .1 * Math.sin(u * 4), firme) });
    // piedritas que caen
    for (let k = 0; k < 4; k++) { const q = cic_(u, .7, k / 4), s = k % 2 ? 1 : -1; disco(x + s * (14 + q * 40), y + q * q * 220, 4, a * (1 - q) * (1 - firme * .7)); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f255_tlamatini: [['horno', .05, .25], ['ojo', 'm', .3], ['campanilla', .7, .3]],
  f255_rostro: [['latido', .15, .3], ['ojo', 'm', .3], ['golpe', .75, .3]],
  f255_flor: [['viento', .1, .2], ['ascenso', 'm', .3]],
  f255_tinta: [['papel', .05, .3], ['pasos', .45, .25], ['campanilla', 'm', .3]],
  f255_nepantla: [['viento', .1, .2], ['vuelta', 'm', .3]],
  f255_resbaladiza: [['caida', .15, .3], ['pasos', .4, .25], ['ascenso', 'm', .3]],
});
