// Gráficos de «Cómo se despidieron 5 grandes pensadores» (serie filosofía, bloque D, 12 dic 2026).

const f253_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// gallo de perfil (mira a la izquierda), pies en (x, y)
const f253_gallo = (x, y, s, al, pico = 0) => {
  if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  linea(-10, 0, -6, -40, al, 4); linea(14, 0, 10, -40, al, 4); linea(-10, 0, -22, 2, al, 3); linea(14, 0, 2, 2, al, 3);
  // cola
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(30, -70); ctx.quadraticCurveTo(70 + k * 6, -150 + k * 18, 80 + k * 4, -70 + k * 12); f253_tr(al * (1 - k * .12), 4); }
  // cuerpo
  ctx.beginPath(); ctx.moveTo(-40, -80); ctx.quadraticCurveTo(-50, -30, 0, -38); ctx.quadraticCurveTo(45, -40, 40, -80); ctx.quadraticCurveTo(10, -70, -20, -95); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f253_tr(al, 4.5);
  ctx.beginPath(); ctx.moveTo(-10, -62); ctx.quadraticCurveTo(10, -50, 25, -66); f253_tr(al * .6, 3);
  // cuello y cabeza (con picoteo)
  ctx.save(); ctx.translate(-30, -95); ctx.rotate(pico * .5);
  linea(0, 0, -6, -40, al, 5); disco(-10, -52, 16, 1, bg(1)); aro(-10, -52, 16, al, 4); disco(-15, -55, 3, al);
  trazo([[-25, -56], [-42, -50], [-25, -46]], 1, al, 3.5, true);
  for (let k = 0; k < 3; k++) aro(-18 + k * 9, -70, 6, al, 3, Math.PI, TAU_);
  ctx.beginPath(); ctx.ellipse(-22, -36, 5, 9, 0, 0, TAU_); f253_tr(al, 3);
  ctx.restore(); ctx.restore();
};

// 1 · Sócrates: la copa de cicuta a la izquierda; al decir «gallo» entra el gallo, picoteando. En m aparece la vara de Asclepio (el dios de la medicina) y brilla: la ofrenda va hacia ella.
G.f253_socrates = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), GY = 190, gallo = ap(u, m * .5, .4), vara = ap(u, m, .45);
  linea(-260, GY, 260, GY, a * .4, 3);
  // la copa
  { const cx = -190, cy = 40, inc = Math.sin(u * 1.2) * .04; ctx.save(); ctx.translate(cx, cy); ctx.rotate(inc);
    ctx.beginPath(); ctx.moveTo(-75, -60); ctx.quadraticCurveTo(-70, 20, 0, 25); ctx.quadraticCurveTo(70, 20, 75, -60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f253_tr(a, 5);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-75, -60); ctx.quadraticCurveTo(-70, 20, 0, 25); ctx.quadraticCurveTo(70, 20, 75, -60); ctx.closePath(); ctx.clip(); ctx.beginPath(); for (let i = 0; i <= 30; i++) { const x = -80 + i * 160 / 30; ctx.lineTo(x, -38 + Math.sin(x * .06 + u * 3) * 5); } ctx.lineTo(80, 40); ctx.lineTo(-80, 40); ctx.closePath(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.restore();
    linea(0, 25, 0, 110, a, 5); linea(-50, 150, 50, 150, a, 5); ctx.beginPath(); ctx.moveTo(-50, 150); ctx.quadraticCurveTo(0, 130, 50, 150); f253_tr(a, 4);
    for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3); ctx.beginPath(); ctx.moveTo(-20 + k * 20, -70 - q * 90); ctx.bezierCurveTo(-35 + k * 20, -90 - q * 90, -5 + k * 20, -110 - q * 90, -20 + k * 20, -130 - q * 90); f253_tr(a * .5 * Math.sin(q * Math.PI), 3); }
    ctx.restore(); }
  // el gallo
  if (gallo > 0) { const pk = Math.max(0, Math.sin(u * 4)) ** 6; f253_gallo(lerp(30, 10, gallo), GY, 1.45 * lerp(.6, 1, back(gallo)), gallo, pk); }
  // la vara de Asclepio
  if (vara > 0) { const vx = 220, top = GY - 340 + 20; ctx.save(); ctx.translate(vx, 0);
    linea(0, GY, 0, lerp(GY, top, eo(vara)), vara, 6);
    const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, y = lerp(GY - 30, top + 40, t); pts.push([Math.sin(t * 9.5 + u * 1.5) * 22, y]); } trazo(pts, eo(P_(u, m + .1, m + .8)), vara, 4.5);
    disco(Math.sin(9.5 + u * 1.5) * 22, top + 34, 8, vara * ap(u, m + .7));
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, (GY + top) / 2, 60 + q * 80, vara * .35 * (1 - q), 3); } ctx.restore();
    for (let k = 0; k < 4; k++) { const q = cic_(u, .7, k / 4); disco(lerp(70, 180, q), GY - 120 - Math.sin(q * Math.PI) * 50, 4, vara * Math.sin(q * Math.PI)); } }
  } finally { ctx.restore(); }
};

// 2 · Séneca: un marco grande donde se dibuja la línea de una vida (sube, baja, sigue). En m el marco brilla y suelta rayos hacia sus tres amigos, abajo.
G.f253_seneca = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), da = ap(u, m, .4), FX = 0, FY = -55, FW = 300, FH = 210, lev = eio(P_(u, m, m + .8)) * 15;
  // amigos
  for (let i = 0; i < 3; i++) { const x = -130 + i * 130; monito(x, 235, { s: 1.05, a: a * ap(u, .2 + i * .08), brazos: da > 0 ? .5 + .3 * Math.sin(u * 3 + i) : -.1 }); }
  // marco
  ctx.save(); ctx.translate(FX, FY - lev);
  if (da > 0) { ctx.save(); ctx.shadowColor = fg(.9); ctx.shadowBlur = 40 * da; rr(-FW / 2 - 20, -FH / 2 - 20, FW + 40, FH + 40, 6); f253_tr(da * .5, 2); ctx.restore(); }
  rr(-FW / 2 - 20, -FH / 2 - 20, FW + 40, FH + 40, 6); ctx.fillStyle = bg(1); ctx.fill(); f253_tr(a, 6); rr(-FW / 2, -FH / 2, FW, FH, 3); f253_tr(a * .6, 3);
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) disco(sx * (FW / 2 + 10), sy * (FH / 2 + 10), 5, a);
  // la línea de la vida
  const pts = []; for (let i = 0; i <= 50; i++) { const t = i / 50; pts.push([-FW / 2 + 20 + t * (FW - 40), 60 - t * 90 + Math.sin(t * 11) * 35 * (1 - t * .4)]); }
  const av = eio(P_(u, .3, m)); trazo(pts, av, a, 4.5);
  for (let k = 0; k < 5; k++) { const t = (k + .5) / 5, i = Math.round(t * 50); if (av >= t) disco(pts[i][0], pts[i][1], 7 * (1 + .2 * Math.sin(u * 5 + k)), a); }
  { const i = Math.round(av * 50); if (av > 0 && av < 1) disco(pts[i][0], pts[i][1], 9, a); }
  ctx.restore();
  // rayos hacia los amigos
  if (da > 0) for (let i = 0; i < 3; i++) { const x = -130 + i * 130, q = cic_(u, .8, i / 3); linea(lerp(-60 + i * 60, x, .0), FY + FH / 2 + 25 - lev, x, 120, da * .35, 2.5, [8, 10]); disco(lerp(-60 + i * 60, x, q), lerp(FY + FH / 2 + 25 - lev, 120, q), 5, da * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

// 3 · Kant: una balanza que se bambolea de un lado a otro, cada vez menos; al decir «Está bien» queda pareja y arriba se traza una palomita. En m todo respira en calma.
G.f253_kant = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), quieta = P_(u, .2, m * .78), ang = .32 * Math.cos(u * 3.4) * (1 - eio(quieta)) + .01 * Math.sin(u * 2), ok = P_(u, m * .78, m * .78 + .5), PY = -40;
  // base
  linea(0, PY, 0, 200, a, 6); linea(-80, 200, 80, 200, a, 6); ctx.beginPath(); ctx.moveTo(-40, 200); ctx.quadraticCurveTo(0, 170, 40, 200); f253_tr(a, 4);
  disco(0, PY, 10, a);
  // brazo
  const L = 200, cx = Math.cos(ang), sy = Math.sin(ang), lx = -L * cx, ly = PY - L * sy, rx = L * cx, ry = PY + L * sy; linea(lx, ly, rx, ry, a, 6);
  for (const [x, y, k] of [[lx, ly, 0], [rx, ry, 1]]) { linea(x, y, x - 55, y + 110, a * .7, 2.5); linea(x, y, x + 55, y + 110, a * .7, 2.5);
    ctx.beginPath(); ctx.moveTo(x - 70, y + 110); ctx.quadraticCurveTo(x, y + 150, x + 70, y + 110); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f253_tr(a, 4.5);
    if (k === 0) { rr(x - 22, y + 82, 44, 30, 5); ctx.fillStyle = fg(.18 * a); ctx.fill(); f253_tr(a, 3.5); } else { disco(x - 14, y + 98, 14, a * .25); aro(x - 14, y + 98, 14, a, 3.5); disco(x + 16, y + 100, 12, a * .25); aro(x + 16, y + 100, 12, a, 3.5); } }
  // la palomita
  if (ok > 0) { palomita(0, -170, 48, eo(ok), 1, 11); for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, -170, 60 + q * 50, ok * .35 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 4 · Chéjov: la botella descorcha (el corcho sale volando) y llena una copa alta de burbujas. En m el nivel baja (se lo bebe) y las burbujas suben despacio y se vuelven estrellas.
G.f253_chejov = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), pop = P_(u, .25, .9), llena = eio(P_(u, .5, m * .95)), bebe = eio(P_(u, m + .4, d * .8)), nivel = llena * (1 - bebe * .9), noche = ap(u, d * .72, .6);
  // botella (se inclina al servir)
  { const inc = lerp(0, -1.05, eio(P_(u, .45, .9))) * (1 - eio(P_(u, m * .95, m + .3))); ctx.save(); ctx.translate(-150, 120); ctx.rotate(inc);
    ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(-38, -130); ctx.quadraticCurveTo(-38, -165, -14, -185); ctx.lineTo(-14, -235); ctx.lineTo(14, -235); ctx.lineTo(14, -185); ctx.quadraticCurveTo(38, -165, 38, -130); ctx.lineTo(38, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); f253_tr(a, 5);
    rr(-30, -110, 60, 50, 6); f253_tr(a * .6, 3);
    if (pop > 0 && pop < 1) for (let k = 0; k < 6; k++) { const g = -Math.PI / 2 + (k - 2.5) * .25; linea(Math.cos(g) * 20, -240 + Math.sin(g) * 20, Math.cos(g) * (30 + pop * 50), -240 + Math.sin(g) * (30 + pop * 50), a * (1 - pop), 3); }
    ctx.restore(); }
  // el corcho volando
  if (pop > 0 && pop < 1) { const x = -150 + pop * 120, y = -130 - Math.sin(pop * Math.PI) * 120 + pop * 40; ctx.save(); ctx.translate(x, y); ctx.rotate(pop * 8); rr(-11, -15, 22, 30, 5); f253_tr(a * (1 - pop * .5), 4); ctx.restore(); }
  // la copa
  const CX = 110, top = -150, bot = 60; ctx.save(); ctx.translate(CX, 0);
  ctx.beginPath(); ctx.moveTo(-50, top); ctx.lineTo(-38, bot - 30); ctx.quadraticCurveTo(0, bot + 10, 38, bot - 30); ctx.lineTo(50, top); f253_tr(a, 5);
  linea(0, bot - 10, 0, 180, a, 5); ctx.beginPath(); ctx.ellipse(0, 185, 60, 12, 0, 0, TAU_); f253_tr(a, 4.5);
  const ly = lerp(bot - 12, top + 20, nivel);
  if (nivel > .01) { ctx.save(); ctx.beginPath(); ctx.moveTo(-50, top); ctx.lineTo(-38, bot - 30); ctx.quadraticCurveTo(0, bot + 10, 38, bot - 30); ctx.lineTo(50, top); ctx.closePath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-60, ly + Math.sin(u * 4) * 3); ctx.lineTo(60, ly - Math.sin(u * 4) * 3); ctx.lineTo(60, bot + 20); ctx.lineTo(-60, bot + 20); ctx.closePath(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.restore(); linea(-46 + (1 - nivel) * 10, ly, 46 - (1 - nivel) * 10, ly, a * .8, 3); }
  // burbujas que suben; tras m salen de la copa y se vuelven estrellas
  for (let k = 0; k < 14; k++) { const q = cic_(u, .45 + hash(k, 2) * .3, hash(k, 3)), x = (hash(k, 4) - .5) * 60 + Math.sin(u * 3 + k) * 4, y0 = bot - 20, alto = noche > 0 ? 420 * noche + (y0 - ly) : (y0 - ly), y = y0 - q * alto;
    if (llena <= .05) continue; const est = noche * clamp((ly - y) / 80), r = lerp(4, 6, est);
    if (est > .3) { for (let j = 0; j < 4; j++) { const g = j * Math.PI / 4 + u; linea(x + Math.cos(g) * r * 1.8, y + Math.sin(g) * r * 1.8, x - Math.cos(g) * r * 1.8, y - Math.sin(g) * r * 1.8, a * est * (1 - q * .6), 2); } }
    else if (y > ly - 4) aro(x, y, r, a * .7, 2.5); }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 5 · Wittgenstein: una línea hecha nudo, enredada y temblando (la duda). En m el nudo se desata, la línea se alisa y se cierra en un sol grande con rayos.
G.f253_wittgenstein = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), suelta = eio(P_(u, m, m + 1.1)), sol = ap(u, m + .9, .5), N = 140;
  const pts = []; for (let i = 0; i <= N; i++) { const t = i / N, g = t * TAU_;
    // nudo: curva enredada con temblor
    const tb = (1 - suelta) * 6 * Math.sin(u * 17 + i * .7), kx = Math.sin(g * 3) * 120 + Math.cos(g * 7 + 1) * 60 + tb, ky = Math.cos(g * 2) * 110 + Math.sin(g * 5 + .5) * 55 - tb;
    // sol: círculo
    const R = 120 * (1 + .03 * Math.sin(u * 3)), cx = Math.cos(g - Math.PI / 2) * R, cy = Math.sin(g - Math.PI / 2) * R;
    pts.push([lerp(kx, cx, suelta), lerp(ky, cy, suelta) - 10]); }
  trazo(pts, eo(P_(u, .05, m * .5)), a, 5);
  if (suelta < 1) for (let k = 0; k < 3; k++) { const q = cic_(u, 1.6, k / 3), i = Math.floor(hash(k, Math.floor(u * 1.6 + k / 3)) * N); disco(pts[i][0], pts[i][1], 4 + q * 6, a * (1 - q) * (1 - suelta) * .6); }
  if (sol > 0) { ctx.save(); ctx.translate(0, -10); for (let i = 0; i < 20; i++) { const g = i / 20 * TAU_ + u * .25, l = (i % 2 ? 40 : 70) * (1 + .12 * Math.sin(u * 4 + i)) * sol; linea(Math.cos(g) * 145, Math.sin(g) * 145, Math.cos(g) * (145 + l), Math.sin(g) * (145 + l), sol, i % 2 ? 3 : 5); }
    disco(0, 0, 118, sol * .1); for (let k = 0; k < 2; k++) { const q = cic_(u, .4, k / 2); aro(0, 0, 230 + q * 40, sol * .3 * (1 - q), 2.5); } ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f253_socrates: [['burbujas', .05, .2], ['pop', .32, .3], ['campanilla', 'm', .35]],
  f253_seneca: [['papel', .1, .25], ['ascenso', 'm', .35]],
  f253_kant: [['cuerda', .1, .2], ['acierto', .58, .35]],
  f253_chejov: [['pop', .05, .35], ['burbujas', .15, .3], ['campanilla', .75, .3]],
  f253_wittgenstein: [['cuerda', .1, .25], ['ascenso', 'm', .35], ['flash', .8, .25]],
});
