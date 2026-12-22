// Gráficos de «7 locuras de Diógenes que NO conoces» (serie filosofía, f084, 12 dic 2026).

// helper: monito sentado mirando a la derecha (pies en y); brazo = ángulo del brazo (0 abajo, 1 señalando arriba)
function f084_sentado(x, y, s, a, brazo = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lw = 5;
  disco(0, -92, 15, a); linea(0, -76, -4, -30, a, lw); linea(-4, -30, 30, -30, a, lw); linea(30, -30, 34, 0, a, lw);
  const an = lerp(.9, -.7, brazo); linea(-2, -64, -2 + Math.cos(an) * 40, -64 + Math.sin(an) * 40, a, lw);
  ctx.restore();
}
// helper: monito que camina
function f084_camina(x, y, s, a, u, vel = 8) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * vel) * .45, lw = 5;
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw);
  linea(0, -24, Math.sin(p) * 26, -24 + Math.cos(p) * 24, a, lw); linea(0, -24, Math.sin(-p) * 26, -24 + Math.cos(-p) * 24, a, lw);
  linea(0, -48, Math.sin(-p) * 20, -48 + Math.cos(-p) * 20, a, lw);
  ctx.restore();
}
// helper: la tinaja (acostada)
function f084_tinaja(x, y, a, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); ctx.ellipse(0, 0, 80, 52, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (const dx of [-40, 0, 40]) { ctx.beginPath(); ctx.ellipse(dx, 0, 8, 50 * Math.sqrt(1 - (dx / 80) ** 2), 0, 0, TAU_); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(70, 0, 14, 40, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
}

// 1 · Quítate de mi sol: Diógenes toma el sol junto a su tinaja; Alejandro llega con su corona y le tapa la luz; en m él señala, Alejandro se hace a un lado y la luz regresa.
G.f084_sol = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 188, sx = 150, sy = -118, dx = -95, llega = eio(P_(u, .15, m * .55)), quita = eio(P_(u, m + .35, m + .9)), senala = ap(u, m, .25) * (1 - ap(u, m + 1.1, .3));
  linea(-210, piso, 210, piso, a * .45, 3);
  f084_tinaja(-150, piso - 40, a, .8);
  // el sol
  disco(sx, sy, 34, a * .9); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .4; linea(sx + Math.cos(an) * 46, sy + Math.sin(an) * 46, sx + Math.cos(an) * (60 + 6 * Math.sin(u * 4 + i)), sy + Math.sin(an) * (60 + 6 * Math.sin(u * 4 + i)), a * .8, 3); }
  // Alejandro: entra por la derecha, se para enfrente, luego se quita
  const ax = lerp(300, 40, llega) + quita * 160, apA = a * clamp(1.5 - Math.abs(ax) / 200);
  // rayos de luz: se cortan en Alejandro mientras tapa
  for (let i = 0; i < 6; i++) { const tx = dx - 30 + i * 18, ty = piso - 150 + i * 22, f = (ax - sx) / (tx - sx), tapa = ax > tx && ax < sx - 40 && apA > .3; const k = tapa ? clamp(f) : 1;
    const q = cic_(u, .8, i / 6); linea(sx, sy, lerp(sx, tx, k), lerp(sy, ty, k), a * (.35 + .15 * Math.sin(q * TAU_)), 3, [10, 10]); }
  const sombra = clamp(1 - Math.abs(ax - 40) / 80) * (llega > .5 ? 1 : 0);
  // Diógenes sentado
  f084_sentado(dx, piso, 1.45, a, senala);
  if (sombra > .05) { ctx.save(); ctx.beginPath(); ctx.ellipse(dx + 10, piso - 70, 70, 90, 0, 0, TAU_); ctx.fillStyle = bg(.45 * sombra); ctx.fill(); ctx.restore(); }
  // Alejandro con capa y corona
  if (apA > .01) { ctx.save(); ctx.globalAlpha = apA;
    ctx.beginPath(); ctx.moveTo(ax, piso - 140); ctx.lineTo(ax + 36, piso - 4); ctx.lineTo(ax - 6, piso - 4); ctx.closePath(); ctx.fillStyle = fg(.18); ctx.fill(); ctx.strokeStyle = fg(.7); ctx.lineWidth = 3; ctx.stroke();
    monito(ax, piso, { s: 1.85, a: 1, brazos: lerp(.4, -.2, quita) });
    const hy = piso - 74 * 1.85 - 30; ctx.beginPath(); ctx.moveTo(ax - 22, hy + 6); ctx.lineTo(ax - 22, hy - 16); ctx.lineTo(ax - 11, hy - 4); ctx.lineTo(ax, hy - 20); ctx.lineTo(ax + 11, hy - 4); ctx.lineTo(ax + 22, hy - 16); ctx.lineTo(ax + 22, hy + 6); ctx.closePath(); ctx.fillStyle = fg(.85); ctx.fill();
    ctx.restore(); }
  // remate: la luz le pega de nuevo
  const brilla = ap(u, m + .8, .3); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(dx, piso - 80, 70 + q * 70, brilla * .5 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 2 · La lámpara: camina de día (sol arriba) con su lámpara encendida y le alumbra la cara a cada persona que pasa; en m sale la pregunta.
G.f084_lampara = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 185, preg = ap(u, m + .1, .3);
  ctx.save(); ctx.beginPath(); ctx.rect(-212, -212, 424, 424); ctx.clip();
  linea(-212, piso, 212, piso, a * .45, 3);
  // el sol de mediodía
  const sx = -150, sy = -150; aro(sx, sy, 34, a * .8, 4); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .3; linea(sx + Math.cos(an) * 44, sy + Math.sin(an) * 44, sx + Math.cos(an) * 58, sy + Math.sin(an) * 58, a * .6, 3); }
  // la gente que pasa (de derecha a izquierda)
  const dx = -95, lx = dx + 72, ly = piso - 104;
  for (let i = 0; i < 3; i++) { const x = 250 - ((u * 70 + i * 95) % 270), vis = clamp((x - 70) / 45) * clamp((245 - x) / 30); if (vis <= 0) continue; const cerca = clamp(1 - Math.abs(x - (lx + 135)) / 60);
    monito(x, piso, { s: 1.45 + hash(i, 2) * .2, a: a * vis * (.55 + .45 * cerca) });
    if (cerca > .3) T('?', x, piso - 205, { z: 40, w: 800, a: a * vis * cerca * .8 }); }
  ctx.restore();
  // Diógenes con la lámpara
  f084_camina(dx, piso, 1.6, a, u, 7);
  linea(dx, piso - 77, lx, ly - 38, a, 5);
  ctx.save(); ctx.translate(lx, ly + Math.sin(u * 7) * 3); ctx.rotate(Math.sin(u * 3.5) * .12); ctx.scale(1.3, 1.3);
  linea(0, -30, 0, -14, a, 3); rr(-20, -14, 40, 52, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-24, -14, 24, -14, a, 4); linea(-24, 38, 24, 38, a, 4);
  const fl = Math.sin(u * 13) * .5; ctx.beginPath(); ctx.moveTo(0, 26); ctx.bezierCurveTo(10, 16, 6, 4, 0, -4 - fl * 3); ctx.bezierCurveTo(-6, 4, -10, 16, 0, 26); ctx.fillStyle = fg(.95 * a); ctx.fill();
  ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(lx, ly + 12, 34 + q * 70, a * .45 * (1 - q), 3); }
  // cono de luz hacia adelante
  ctx.save(); ctx.beginPath(); ctx.moveTo(lx + 20, ly + 10); ctx.lineTo(lx + 190, ly - 80); ctx.lineTo(lx + 190, ly + 90); ctx.closePath(); ctx.fillStyle = fg(.07 * a); ctx.fill(); ctx.restore();
  // remate: la pregunta grande
  if (preg > 0) { T('?', dx, piso - 230 + Math.sin(u * 3) * 6, { z: 90 * back(preg), w: 800, a: preg }); }
  } finally { ctx.restore(); }
};

// 3 · El vaso: un niño bebe agua con las manos de la fuente; Diógenes avienta su vaso (se rompe); en m él también bebe con las manos.
G.f084_vaso = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 185, tira = m * .62, vuela = P_(u, tira, tira + .5), rompe = P_(u, tira + .5, tira + 1.1), bebe = ap(u, m, .35);
  linea(-210, piso, 210, piso, a * .45, 3);
  // la fuente: tubo y chorro
  const fx = 95;
  rr(fx + 62, -90, 44, piso + 90, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(fx + 52, -90, fx + 116, -90, a, 6);
  disco(fx + 84, -40, 14, a * .6); linea(fx + 62, -40, fx + 14, -40, a, 9); linea(fx + 16, -40, fx + 16, -28, a, 7);
  for (let i = 0; i < 10; i++) { const q = cic_(u, 2.2, i / 10); disco(fx + 16 + Math.sin(i * 4) * 2, lerp(-24, piso - 100, q), 4.5, a * .85); }
  // el niño: agachado, con las manos juntas bajo el chorro
  ctx.save(); ctx.translate(fx + 10, piso); ctx.scale(1.35, 1.35);
  disco(-22, -88, 14, a); linea(-14, -76, 0, -28, a, 5); linea(0, -28, -12, 0, a, 5); linea(0, -28, 12, 0, a, 5);
  linea(-10, -64, 4, -74, a, 5); aro(6, -74, 10, a, 4, 0, Math.PI); ctx.restore();
  for (let i = 0; i < 3; i++) { const q = cic_(u, 1.3, i / 3); disco(fx + 22 + q * 12, piso - 96 + q * 96, 3.5, a * .6 * (1 - q)); }
  // Diógenes
  const dx = -80;
  if (bebe <= 0) {
    monito(dx, piso, { s: 1.45, a, brazos: u > tira ? lerp(.2, 1, eo(P_(u, tira - .2, tira))) : .2 });
  } else {
    monito(dx, piso, { s: 1.45, a: a * (1 - bebe) });
    ctx.save(); ctx.globalAlpha = bebe; ctx.translate(dx, piso); ctx.scale(1.45, 1.45); disco(4, -72, 15, 1); linea(0, -58, 0, -24, 1, 5); linea(0, -24, -13, 0, 1, 5); linea(0, -24, 13, 0, 1, 5); linea(0, -48, 16, -56, 1, 5); aro(18, -50, 9, 1, 4, 0, Math.PI); ctx.restore();
    for (let i = 0; i < 4; i++) { const q = cic_(u, 1.2, i / 4); disco(dx + 30, piso - 86 - q * 40, 3.5, bebe * .7 * Math.sin(q * Math.PI)); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(dx, piso - 80, 70 + q * 70, bebe * .45 * (1 - q), 3); }
  }
  // el vaso: en la mano, vuela y se rompe
  const v0 = [dx + 24, piso - 112], v1 = [dx - 110, piso - 12];
  if (rompe <= 0) { const q = eo(vuela), x = lerp(v0[0], v1[0], q), y = lerp(v0[1], v1[1], q) - Math.sin(q * Math.PI) * 150; ctx.save(); ctx.translate(x, y); ctx.rotate(-q * 6); ctx.beginPath(); ctx.moveTo(-16, -22); ctx.lineTo(16, -22); ctx.lineTo(11, 22); ctx.lineTo(-11, 22); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  else for (let i = 0; i < 8; i++) { const an = -Math.PI + (i + .5) / 8 * Math.PI, q = eo(rompe); const x = v1[0] + Math.cos(an) * q * (50 + hash(i, 1) * 50), y = v1[1] + Math.sin(an) * q * 60 + q * q * 70; if (y < piso - 4) { ctx.save(); ctx.translate(x, y); ctx.rotate(i + q * 5); ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(9, -3); ctx.lineTo(0, 9); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } else { linea(x - 6, piso - 3, x + 6, piso - 3, a * .7, 3); } }
  } finally { ctx.restore(); }
};

// 4 · El hombre de Platón: un hombre = dos pies y sin plumas; en m llega un pollo, se le vuelan las plumas y queda igual: «=».
G.f084_pollo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 180, desplu = P_(u, m + .15, m + .15 + (d - m) * .55), igual = ap(u, m + (d - m) * .65, .3), pa = ap(u, m - .1, .3);
  linea(-210, piso, 210, piso, a * .45, 3);
  // el hombre, con sus dos pies marcados y una pluma tachada
  const hx = -135; monito(hx, piso, { s: 1.6, a, inc: Math.sin(u * 2.4) * .05, brazos: .25 + .25 * Math.sin(u * 3) });
  mono_('2', hx - 50, piso - 18, a * ap(u, .4), 30);
  for (const sd of [-1, 1]) { const q = cic_(u, 1.2, sd > 0 ? .5 : 0); aro(hx + sd * 20, piso - 4, 12 + q * 14, a * ap(u, .4) * .7 * (1 - q * .7), 3); }
  const plx = hx + 10, ply = -125; ctx.save(); ctx.translate(plx, ply); ctx.rotate(.5); ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(20, -8, 0, 40); ctx.quadraticCurveTo(-20, -8, 0, -40); ctx.closePath(); ctx.strokeStyle = fg(a * ap(u, m * .55)); ctx.lineWidth = 4; ctx.stroke(); linea(0, -32, 0, 52, a * ap(u, m * .55), 3); ctx.restore();
  tache(plx, ply, 34, P_(u, m * .7, m * .7 + .3), a, 7);
  // el pollo
  if (pa > 0) { const cx = 115, cy = piso - 80, s = back(pa) * 1.25, salta = Math.abs(Math.sin(u * 5)) * 6 * (1 - desplu);
    ctx.save(); ctx.translate(cx, cy - salta); ctx.scale(s, s);
    linea(-14, 40, -20, 70 + salta, a, 5); linea(14, 40, 20, 70 + salta, a, 5); linea(-20, 70 + salta, -34, 70 + salta, a, 4); linea(20, 70 + salta, 6, 70 + salta, a, 4);
    ctx.beginPath(); ctx.ellipse(0, 0, 70 - desplu * 12, 52 - desplu * 8, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.25 - desplu * .17) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    // cuello y cabeza
    linea(-46, -30, -56, -80, a, 5); disco(-58, -92, 22, 1, bg(1)); aro(-58, -92, 22, a, 5); disco(-64, -96, 4, a);
    ctx.beginPath(); ctx.moveTo(-78, -94); ctx.lineTo(-98, -88); ctx.lineTo(-78, -84); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
    for (let i = 0; i < 3; i++) disco(-70 + i * 11, -116 + Math.abs(i - 1) * 3, 7, a * .8);
    // plumas: pegadas en el cuerpo → vuelan
    for (let i = 0; i < 14; i++) { const an = hash(i, 1) * TAU_, r0 = 30 + hash(i, 2) * 30, q = clamp(desplu * 1.6 - hash(i, 3) * .6); const x = Math.cos(an) * r0 + q * (Math.cos(an) * 180), y = Math.sin(an) * r0 * .7 - q * (120 + hash(i, 4) * 120) + q * q * 60;
      if (q >= 1) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(an + q * 8); ctx.beginPath(); ctx.ellipse(0, 0, 13, 5, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * (1 - q)); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
    // ala que aletea
    ctx.save(); ctx.translate(14, -4); ctx.rotate(Math.sin(u * 14) * .25 * (1 - desplu)); ctx.beginPath(); ctx.ellipse(0, 0, 34, 18, -.2, 0, TAU_); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    ctx.restore(); }
  // el remate: «=»
  if (igual > 0) { const k = back(igual); linea(-15 - 26 * k, -30, -15 + 26 * k, -30, igual, 9); linea(-15 - 26 * k, 0, -15 + 26 * k, 0, igual, 9); }
  } finally { ctx.restore(); }
};

// 5 · Ciudadano del mundo: parado sobre el globo con un alfiler en un solo lugar; en el remate el alfiler se va, las fronteras se borran y abre los brazos.
G.f084_mundo = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), cy = 70, R = 195, tr = d * .6, borra = eio(P_(u, tr, tr + .6)), abre = ap(u, tr + .2, .3);
  globo(0, cy, R, u * .6, a, 5);
  // fronteras punteadas
  ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R - 4, 0, TAU_); ctx.clip();
  for (let i = 0; i < 6; i++) { const pts = []; const x0 = ((i * 90 - u * 60) % 540 + 540) % 540 - 270; for (let j = 0; j <= 16; j++) { const t = j / 16; pts.push([x0 + Math.sin(t * 5 + i) * 26, cy - R + t * 2 * R]); } ctx.save(); ctx.setLineDash([6, 10]); trazo(pts, 1, a * .6 * (1 - borra), 3); ctx.restore(); }
  ctx.restore();
  // el alfiler (un solo lugar)
  const pin = 1 - borra, px = 70, py = cy + 30;
  if (pin > .02) { linea(px, py, px, py - 56 * pin, a * pin, 4); disco(px, py - 64 * pin, 14 * pin, a * pin); aro(px, py, 10 + ((u * 40) % 30), a * pin * (1 - ((u * 40) % 30) / 30), 3); }
  // el monito arriba
  monito(0, cy - R + 2, { s: 1.25, a, brazos: lerp(0, 1, abre) });
  // remate: ondas que cubren todo el globo
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); aro(0, cy, lerp(40, R + 60, q), abre * .55 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 6 · Pedirle a una estatua: le extiende la mano a la estatua una y otra vez (el contador sube); en m él se pone firme y fuerte.
G.f084_estatua = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 185, fuerte = ap(u, m + .2, .35);
  linea(-210, piso, 210, piso, a * .45, 3);
  // la estatua en su pedestal
  const ex = 115, pt = piso - 100;
  rr(ex - 70, pt, 140, 110, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(ex - 80, pt, ex + 80, pt, a, 6); linea(ex - 80, piso - 4, ex + 80, piso - 4, a, 6);
  ctx.save(); ctx.translate(ex, pt); ctx.scale(1.35, 1.35);
  disco(0, -74, 17, 1, bg(1)); aro(0, -74, 17, a, 4); rr(-12, -56, 24, 34, 5); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-8, -22, -10, 0, a, 6); linea(8, -22, 10, 0, a, 6); linea(-12, -50, -22, -24, a, 5); linea(12, -50, 30, -70, a, 5);
  ctx.restore();
  // Diógenes con la mano extendida, una y otra vez
  const dx = -125, per = .55, n = Math.floor(u / per), q = (u % per) / per, ext = Math.sin(clamp(q * 1.4) * Math.PI) * (1 - fuerte);
  const sF = 1.45 * lerp(1, 1.12, fuerte);
  monito(dx, piso, { s: sF, a, brazos: lerp(0, 1, fuerte) * .9 });
  if (fuerte < 1) { const sh = [dx, piso - 48 * 1.45], hand = [dx + lerp(20, 95, ext), piso - 48 * 1.45 + lerp(24, -4, ext)]; linea(sh[0], sh[1], hand[0], hand[1], a * (1 - fuerte), 5); aro(hand[0] + 8, hand[1] - 6, 12, a * (1 - fuerte), 4, 0, Math.PI); }
  // el contador de intentos
  mono_('×' + Math.max(1, n + 1), dx, piso - 220, a, 34);
  // silencio de la estatua: «...»
  for (let i = 0; i < 3; i++) disco(ex - 20 + i * 20, pt - 170, 5, a * .6 * (.4 + .6 * Math.abs(Math.sin(u * 3 - i))));
  // remate: fuerte
  if (fuerte > 0) for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * .3; linea(dx + Math.cos(an) * 105, piso - 90 + Math.sin(an) * 125, dx + Math.cos(an) * (120 + 8 * Math.sin(u * 5 + i)), piso - 90 + Math.sin(an) * (142 + 8 * Math.sin(u * 5 + i)), fuerte * .6, 3); }
  } finally { ctx.restore(); }
};

// 7 · Véndeme a ese: Diógenes encadenado en la tarima con el letrero «SE VENDE»; en m señala al rico y el letrero se le va al cuello al rico.
G.f084_amo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 185, senala = ap(u, m, .3), pasa = eio(P_(u, m + (d - m) * .35, m + (d - m) * .75)), suelta = ap(u, m + (d - m) * .75, .3);
  linea(-210, piso, 210, piso, a * .45, 3);
  // tarima
  const tx = -120, tt = piso - 45; rr(tx - 80, tt, 160, 45, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // Diógenes en la tarima
  monito(tx, tt, { s: 1.45, a });
  const sh = [tx, tt - 48 * 1.45];
  // brazo que señala (después de m)
  if (senala > 0) linea(sh[0], sh[1], sh[0] + 90 * senala, sh[1] - 18 * senala, a, 5);
  flecha(sh[0] + 100, sh[1] - 20, sh[0] + 100 + 70 * eo(senala), sh[1] - 20 - 6 * eo(senala), eo(senala), a * (1 - pasa * .7), 5);
  // cadena entre las muñecas (se cae al final)
  const cy0 = tt - 36 + suelta * 34;
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(tx - 25 + i * 10, cy0 + Math.sin(i * 1.2 + u * 3) * 3); ctx.rotate(i % 2 ? .0 : 1.57); ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, TAU_); ctx.strokeStyle = fg(a * (1 - suelta * .6)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  // el rico: panzón con su costal
  const rx = 115, ry = piso;
  ctx.save(); ctx.translate(rx, ry); ctx.scale(1.4, 1.4);
  disco(0, -112, 15, a); ctx.beginPath(); ctx.ellipse(0, -62, 30, 38, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(-12, -26, -14, 0, a, 4); linea(12, -26, 14, 0, a, 4); linea(28, -76, 46, -46, a, 4);
  ctx.beginPath(); ctx.moveTo(40, -44); ctx.quadraticCurveTo(70, -40, 66, -14); ctx.quadraticCurveTo(48, -2, 32, -14); ctx.quadraticCurveTo(30, -38, 40, -44); ctx.closePath(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  linea(-28, -76, -44, -50, a, 4);
  ctx.restore();
  // el letrero: cuelga de Diógenes → vuela al cuello del rico
  const p0 = [tx, tt - 66 * 1.45 + 30], p1 = [rx, ry - 96 * 1.4 + 30], q = pasa;
  const lx = lerp(p0[0], p1[0], q), ly = lerp(p0[1], p1[1], q) - Math.sin(q * Math.PI) * 120, giro = Math.sin(u * 2.5) * .06 + Math.sin(q * Math.PI) * .4;
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(giro);
  linea(-34, -2, 0, -36, a, 3); linea(34, -2, 0, -36, a, 3);
  rr(-74, 0, 148, 58, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  mono_('SE VENDE', 0, 30, a, 24); ctx.restore();
  // remate: Diógenes libre
  for (let k = 0; k < 2; k++) { const qq = cic_(u, .7, k / 2); aro(tx, tt - 70, 70 + qq * 70, suelta * .5 * (1 - qq), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f084_sol: [['pasos', .1, .3], ['whoosh', .62, .3], ['campanilla', .75, .35]],
  f084_lampara: [['pasos', .05, .3], ['horno', .1, .2], ['ojo', 'm', .35]],
  f084_vaso: [['burbujas', .05, .25], ['cristal', .5, .4], ['acierto', 'm', .3]],
  f084_pollo: [['tachar', .3, .3], ['pop', 'm', .3], ['viento', .7, .3]],
  f084_mundo: [['radar', .2, .3], ['ascenso', .6, .35]],
  f084_estatua: [['tic', .2, .25], ['tic', .4, .25], ['ascenso', 'm', .35]],
  f084_amo: [['metal', .1, .25], ['whoosh', .7, .3], ['cierre_metal', .9, .35]],
});
