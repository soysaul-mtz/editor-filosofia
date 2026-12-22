// Gráficos de «5 debates que dividieron a la filosofía» (serie filosofía, bloque D, 12 dic 2026).
// Fuentes: Rafael, La escuela de Atenas (1509–1511) · Platón, Teeteto 152a y 161c · Hobbes, De cive (dedicatoria: «el hombre es un lobo para el hombre») · Rousseau, Emilio I y Discurso sobre la desigualdad · Leibniz, Nuevos ensayos II.1.2 (respuesta a Locke) · Edmonds y Eidinow, El atizador de Wittgenstein (Cambridge, 25 oct 1946).

const f259_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// monito con túnica (filósofo griego), pies en (x, y); brazo derecho a un ángulo dado
const f259_griego = (x, y, s, al, brazo, lado = 1) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  disco(0, -118, 17, al); ctx.beginPath(); ctx.moveTo(-8, -98); ctx.lineTo(-32, 0); ctx.lineTo(32, 0); ctx.lineTo(8, -98); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); f259_tr(al, 4.5);
  linea(0, -90, -lado * 22, -54, al, 5); linea(-lado * 22, -54, -lado * 10, -40, al, 4);
  const bx = Math.cos(brazo) * 60 * lado, by = -90 + Math.sin(brazo) * 60; linea(0, -90, bx, by, al, 5.5); disco(bx, by, 5, al); ctx.restore(); };

// 1 · Platón contra Aristóteles: Platón con formas perfectas que flotan arriba; Aristóteles con cosas reales abajo (piedra, hoja). En m aparece el arco de La escuela de Atenas: uno señala al cielo, el otro extiende la mano a la tierra.
G.f259_atenas = (u, d, m) => {
  ctx.save(); ctx.translate(0, -10); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), arco = eio(P_(u, m, m + .6)), GY = 190, gest = eio(P_(u, m + .2, m + .6));
  // el arco
  if (arco > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const g = Math.PI + i / 30 * Math.PI; pts.push([Math.cos(g) * 165, 10 + Math.sin(g) * 165]); } trazo([[-165, GY], ...pts, [165, GY]], arco, arco * .55, 4); trazo([[-190, GY], [-190, 10], ...pts.map(([x, y]) => [x * 1.15, 10 + (y - 10) * 1.1]), [190, 10], [190, GY]], arco, arco * .3, 3); }
  linea(-215, GY, 215, GY, a * .5, 3);
  // Platón y Aristóteles
  f259_griego(-70, GY, 1.4, a, lerp(-.4, -1.45, gest), 1);
  f259_griego(70, GY, 1.4, a, lerp(-.4, -.05, gest), -1);
  if (gest > 0) { flecha(-60, GY - 225, -60, GY - 315, gest, gest * .8, 4); }
  if (gest > 0) { for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); linea(70 - 84 - 20, GY - 120 + q * 90, 70 - 84 + 20, GY - 120 + q * 90, gest * .5 * (1 - q), 3); } }
  // las ideas (formas perfectas) sobre Platón
  { const fa = a * ap(u, 1.8, .3) * (1 - arco * .4), cy = -100 + Math.sin(u * 2) * 8; aro(-175, cy, 26, fa, 4); trazo([[-135, cy + 22], [-109, cy - 22], [-83, cy + 22]], 1, fa, 4, true); rr(-205, cy + 40, 36, 36, 2); f259_tr(fa, 4); for (let k = 0; k < 6; k++) disco(-150 + Math.cos(u + k) * 50, cy + Math.sin(u * 1.3 + k) * 40, 3, fa * .6); }
  // las cosas (piedra, hoja, manzana) junto a Aristóteles
  { const fa = a * ap(u, 4.2, .3) * (1 - arco * .4); ctx.beginPath(); ctx.moveTo(130, GY); ctx.quadraticCurveTo(135, GY - 40, 165, GY - 38); ctx.quadraticCurveTo(205, GY - 30, 207, GY); ctx.closePath(); ctx.fillStyle = fg(.15 * fa); ctx.fill(); f259_tr(fa, 4);
    const hy = GY - 100 + Math.sin(u * 2) * 6; ctx.beginPath(); ctx.moveTo(175, hy - 30); ctx.quadraticCurveTo(205, hy, 175, hy + 30); ctx.quadraticCurveTo(145, hy, 175, hy - 30); f259_tr(fa, 4); linea(175, hy - 26, 175, hy + 40, fa * .7, 3); }
  } finally { ctx.restore(); }
};

// 2 · Protágoras contra Sócrates: una regla enorme y un monito parado junto a ella; las cosas (árbol, casa) se miden contra él. En m el monito sale y entra un cerdo a la tarima de la medida: «?».
G.f259_medida = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), GY = 190, cerdo = eio(P_(u, m, m + .5)), RX = -80;
  linea(-200, GY, 200, GY, a * .5, 3);
  // la tarima y la regla
  rr(RX - 60, GY - 20, 120, 20, 4); ctx.fillStyle = fg(.25 * a); ctx.fill(); f259_tr(a, 3.5);
  linea(RX - 90, GY, RX - 90, GY - 330 + 60, a, 5); for (let i = 0; i <= 13; i++) { const y = GY - i * 20; linea(RX - 90, y, RX - 90 + (i % 5 ? 12 : 24), y, a * .8, 3); }
  // el hombre (se va en m)
  { const hx = lerp(RX, RX - 300, cerdo); monito(hx, GY - 20, { s: 1.6, a: a * (1 - cerdo), brazos: .3 }); }
  // la línea de su estatura que mide a las demás cosas
  const hh = lerp(GY - 165, GY - 82, cerdo), lp = eio(P_(u, .4, 1.2)); linea(RX - 90, hh, lerp(RX - 90, 195, lp), hh, a * .6, 3, [10, 10]);
  // árbol y casa, medidos
  { const T1 = 50, al = a * ap(u, .8, .3); linea(T1, GY, T1, GY - 60, al, 6); aro(T1, GY - 110, 52, al, 4.5); const C1 = 145, ca = a * ap(u, 1.4, .3); trazo([[C1 - 40, GY], [C1 - 40, GY - 70], [C1, GY - 110], [C1 + 40, GY - 70], [C1 + 40, GY]], 1, ca, 4.5); rr(C1 - 12, GY - 40, 24, 40, 3); f259_tr(ca, 3); }
  // el cerdo, que entra a la tarima
  if (cerdo > 0) { const px = lerp(RX + 320, RX, cerdo), py = GY - 20, bob = Math.abs(Math.sin(u * 8)) * 4 * (1 - cerdo); ctx.save(); ctx.translate(px, py - bob); ctx.scale(-1, 1);
    ctx.beginPath(); ctx.ellipse(0, -48, 60, 38, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f259_tr(cerdo, 4.5); for (const x of [-34, -12, 18, 38]) linea(x, -14, x, 0, cerdo, 5);
    ctx.beginPath(); ctx.ellipse(-70, -54, 14, 17, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f259_tr(cerdo, 4); disco(-74, -59, 3, cerdo); disco(-74, -49, 3, cerdo); trazo([[-44, -82], [-36, -102], [-24, -86]], 1, cerdo, 4); disco(-46, -60, 4, cerdo);
    const c = Math.sin(u * 6) * 4; trazo([[60, -55], [72, -62 + c], [80, -50], [70, -44], [78, -34 + c]], 1, cerdo, 3.5); ctx.restore();
    const q = ap(u, m + .5, .3); T('?', RX, GY - 180 + Math.sin(u * 4) * 6, { z: 96 * back(q), w: 800, a: q }); }
  } finally { ctx.restore(); }
};

// 3 · Hobbes contra Rousseau: a la izquierda, sin ley, dos lobos que se gruñen; a la derecha (en m) un niño que brilla y una ciudad que le echa humo encima y lo apaga.
G.f259_lobo = (u, d, m) => {
  ctx.save(); ctx.translate(0, -15); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), GY = 190, rou = ap(u, m, .35), humo = eio(P_(u, m + .5, d - .2));
  linea(-5, GY + 20, -5, -130, a * .35, 3, [10, 12]); linea(-215, GY, 215, GY, a * .4, 3);
  // dos lobos de perfil, frente a frente
  const lobo = (x, s) => { const g = Math.max(0, Math.sin(u * 6 + (s > 0 ? 0 : 1.5))) * 6; ctx.save(); ctx.translate(x, GY - 60); ctx.scale(s, 1);
    ctx.beginPath(); ctx.moveTo(-60, 40); ctx.quadraticCurveTo(-70, -20, -30, -50); ctx.lineTo(-24, -92); ctx.lineTo(-6, -60); ctx.lineTo(10, -58); ctx.lineTo(56 + g, -36); ctx.lineTo(54 + g, -22); ctx.lineTo(18, -18 + g); ctx.lineTo(50 + g, -8 + g); ctx.lineTo(10, 4); ctx.quadraticCurveTo(0, 30, 10, 60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); f259_tr(a, 4.5);
    for (let k = 0; k < 3; k++) linea(24 + k * 9 + g, -22, 26 + k * 9 + g, -15, a, 2.5);
    disco(-2, -44, 5, a); linea(-14, -54, 6, -48, a, 3.5); ctx.restore(); };
  lobo(-160, 1); lobo(-62, -1);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 2, k / 3); linea(-110 + (q - .5) * 20, GY - 120 - q * 40, -110 + (q - .5) * 20 + 6, GY - 130 - q * 40, a * .6 * (1 - q), 3); }
  // el niño que nace bueno
  if (rou > 0) { const NX = 60, br = 1 - humo * .85; monito(NX, GY, { s: 1.1, a: rou, brazos: .5 * br });
    for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .5; linea(NX + Math.cos(g) * 40, GY - 82 + Math.sin(g) * 40, NX + Math.cos(g) * (54 + 4 * Math.sin(u * 5 + i)), GY - 82 + Math.sin(g) * (54 + 4 * Math.sin(u * 5 + i)), rou * br * .8, 3); }
    // la ciudad con su humo
    const ca = ap(u, m + .3, .35); for (let i = 0; i < 3; i++) { const x = 120 + i * 32, h = 110 + i * 40 % 70; rr(x, GY - h, 28, h, 2); ctx.fillStyle = bg(1); ctx.fill(); f259_tr(ca, 4); for (let k = 0; k < 3; k++) disco(x + 14, GY - h + 18 + k * 26, 3, ca * .7); }
    for (let k = 0; k < 6; k++) { const q = cic_(u, .5, k / 6); if (humo <= 0) continue; const hx = lerp(150, NX, q), hy = lerp(GY - 170, GY - 90, q) + Math.sin(q * 9 + k) * 10; aro(hx, hy, 14 + q * 18, humo * .5 * Math.sin(q * Math.PI), 4); } }
  } finally { ctx.restore(); }
};

// 4 · Sentidos contra razón: una cabeza de perfil; desde afuera entran puntos por el ojo y el oído y la van llenando. En m, al centro, se enciende un engrane que ya estaba ahí: la mente misma.
G.f259_sentidos = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), HX = 40, HY = -10, R = 150, mente = ap(u, m, .45), llena = P_(u, .3, m);
  // cabeza (perfil que mira a la izquierda)
  ctx.beginPath(); ctx.arc(HX, HY, R, -Math.PI * .05, Math.PI * 1.08, true); ctx.lineTo(HX - R - 24, HY + 40); ctx.lineTo(HX - R + 6, HY + 52); ctx.quadraticCurveTo(HX - R + 10, HY + 110, HX - 60, HY + 130); ctx.lineTo(HX - 60, HY + 230); f259_tr(a, 5);
  ctx.beginPath(); ctx.moveTo(HX + R * Math.cos(-Math.PI * .05), HY + R * Math.sin(-Math.PI * .05)); ctx.quadraticCurveTo(HX + R + 10, HY + 120, HX + 80, HY + 230); f259_tr(a, 5);
  disco(HX - 105, HY - 20, 7, a); ctx.beginPath(); ctx.arc(HX + 50, HY + 10, 22, -1.3, 1.3); f259_tr(a, 4);
  // lo que entra por los sentidos
  const N = 24; for (let i = 0; i < N; i++) { const t0 = .3 + i * (m - .6) / N, q = P_(u, t0, t0 + .6); if (q <= 0) continue; const por = i % 2, sx = por ? -270 : HX + 50 + 230, sy = por ? HY - 20 + (hash(i, 1) - .5) * 60 : HY + 10 + (hash(i, 1) - .5) * 80,
      ex = HX - 30 + (hash(i, 2) - .5) * 160, ey = HY - 30 + (hash(i, 3) - .5) * 110, mx = por ? HX - 105 : HX + 72, my = por ? HY - 20 : HY + 10;
    const x = q < .5 ? lerp(sx, mx, eo(q * 2)) : lerp(mx, ex, eo((q - .5) * 2)), y = q < .5 ? lerp(sy, my, eo(q * 2)) : lerp(my, ey, eo((q - .5) * 2));
    const sh = i % 3; if (sh === 0) disco(x, y, 7, a * .9); else if (sh === 1) { rr(x - 7, y - 7, 14, 14, 2); f259_tr(a * .9, 3); } else trazo([[x - 8, y + 6], [x, y - 8], [x + 8, y + 6]], 1, a * .9, 3, true); }
  // la mente misma
  if (mente > 0) { engrane(HX - 20, HY - 10, 34 * back(mente), u * 1.5, mente); for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(HX - 20, HY - 10, 55 + q * 70, mente * .45 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 5 · El atizador: dos filósofos frente a frente junto a una chimenea; uno agita el atizador. En m corre un reloj hasta 10 minutos y entre los dos queda un «?» que late.
G.f259_atizador = (u, d, m) => {
  ctx.save(); ctx.translate(0, -10); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), GY = 190, rel = ap(u, m, .35), FX = 0;
  linea(-210, GY, 210, GY, a * .4, 3);
  // la chimenea con su fuego
  { rr(FX - 80, GY - 150, 160, 150, 6); ctx.fillStyle = bg(1); ctx.fill(); f259_tr(a, 4.5); rr(FX - 100, GY - 170, 200, 22, 4); f259_tr(a, 4); rr(FX - 50, GY - 100, 100, 100, 40); f259_tr(a * .7, 3.5);
    for (let k = 0; k < 3; k++) { const fl = 1 + .2 * Math.sin(u * 11 + k * 2), x = FX - 24 + k * 24; ctx.beginPath(); ctx.moveTo(x - 14, GY - 4); ctx.quadraticCurveTo(x - 10, GY - 40 * fl, x, GY - 60 * fl); ctx.quadraticCurveTo(x + 10, GY - 40 * fl, x + 14, GY - 4); ctx.fillStyle = fg(.25 * a); ctx.fill(); f259_tr(a, 3); } }
  // Popper (derecha) y Wittgenstein (izquierda) con el atizador
  monito(165, GY, { s: 1.5, a, inc: -.06 - .04 * Math.sin(u * 7), brazos: .2 });
  { const x = -165, ag = Math.sin(u * 7.5) * .7 * (1 - rel * .6); monito(x, GY, { s: 1.5, a, inc: .05, brazos: 0 });
    const hx = x + 26, hy = GY - 78, g = -1.1 + ag, L = 150, tx = hx + Math.cos(g) * L, ty = hy + Math.sin(g) * L; linea(x, GY - 72, hx, hy, a, 7.5); linea(hx, hy, tx, ty, a, 5); linea(tx, ty, tx + Math.cos(g + 1.2) * 22, ty + Math.sin(g + 1.2) * 22, a, 5);
    if (rel < 1) for (let k = 0; k < 3; k++) aro(hx, hy, L * .9, a * .25 * (1 - rel), 2.5, g - .25 - k * .12, g - .15 - k * .12); }
  // el reloj de los 10 minutos y el «?»
  if (rel > 0) { const RY = -95, n = Math.round(cuenta(u, m, m + 1.3, 10)); ctx.save(); ctx.translate(0, RY); disco(0, 0, 62, 1, bg(1)); reloj(0, 0, 58, cuenta(u, m, m + 1.3, TAU_ * 10 / 60 * 12), rel); ctx.restore(); mono_(n + ' MIN', 0, RY + 92, rel, 26);
    const q = ap(u, m + 1.1, .3); T('?', -110, -110 + Math.sin(u * 4) * 8, { z: 72 * back(q), w: 800, a: q }); T('?', 110, -110 + Math.cos(u * 4) * 8, { z: 72 * back(q), w: 800, a: q }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f259_atenas: [['viento', .05, .2], ['ascenso', 'm', .3]],
  f259_medida: [['tic', .15, .25], ['pasos', 'm', .3], ['pop', .85, .3]],
  f259_lobo: [['golpe', .1, .3], ['campanilla', 'm', .3], ['viento', .85, .25]],
  f259_sentidos: [['burbujas', .1, .25], ['engranes', 'm', .35]],
  f259_atizador: [['horno', .05, .25], ['metal', .25, .3], ['tictac', 'm', .3]],
});
