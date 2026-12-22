// Gráficos de «6 enigmas de la lógica que NO conoces» (serie filosofía f008, 12 dic 2026).

// caja en perspectiva sencilla (abierta o cerrada)
function f008_caja(x, y, w, h, a, abierta, tapa = 0) {
  if (a <= .003) return; const k = w * .22;
  ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + k, y - h - k * .7); ctx.lineTo(x + w / 2 + k, y - h - k * .7); ctx.lineTo(x + w / 2 + k, y - k * .7); ctx.lineTo(x + w / 2, y); ctx.lineTo(x - w / 2, y); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((abierta ? .05 : .16) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(x - w / 2, y - h, x + w / 2, y - h, a, 4.5); linea(x + w / 2, y - h, x + w / 2, y, a, 4.5); linea(x + w / 2, y - h, x + w / 2 + k, y - h - k * .7, a, 4.5);
  if (abierta) { ctx.save(); ctx.translate(x - w / 2 + k, y - h - k * .7); ctx.rotate(-1.1 - tapa * .2); rr(0, -6, w, 12, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
}

// 1 · Newcomb: la caja abierta con MIL, la cerrada con un millón o nada; una bola de cristal ya predijo. La mano duda entre las dos.
G.f008_newcomb = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), rem = ap(u, m, .35);
  // la bola de cristal del adivino
  const ox = 0, oy = -150; aro(ox, oy, 62, a, 5); ctx.save(); ctx.beginPath(); ctx.arc(ox, oy, 58, 0, TAU_); ctx.clip();
  for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const q = i / 30, an = q * 5 + u * 2 + k * 2.1, r = q * 50; ctx.lineTo(ox + Math.cos(an) * r, oy + Math.sin(an) * r * .7); } ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(ox - 50, oy + 70); ctx.lineTo(ox + 50, oy + 70); ctx.lineTo(ox + 34, oy + 50); ctx.lineTo(ox - 34, oy + 50); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + (i - 2.5) * .45, q = .5 + .5 * Math.sin(u * 4 + i); linea(ox + Math.cos(an) * 74, oy + Math.sin(an) * 74, ox + Math.cos(an) * (86 + 8 * q), oy + Math.sin(an) * (86 + 8 * q), a * .6, 3); }
  // las dos cajas
  const L = -150, R = 150, y = 150;
  f008_caja(L, y, 150, 110, a, true, Math.sin(u * 2) * .5 + .5);
  mono_('MIL', L + 15, y - 55, a, 34);
  f008_caja(R, y, 150, 110, a, false);
  T('?', R + 15, y - 50 + Math.sin(u * 3) * 4, { z: 70, w: 800, a: a * (.6 + .4 * Math.sin(u * 3)) });
  mono_('¿MILLÓN?', R + 15, y + 40, ap(u, .5) * .9 * (1 - rem), 26);
  // la línea punteada del adivino a la caja cerrada (ya decidió)
  ctx.save(); ctx.setLineDash([6, 9]); ctx.lineDashOffset = -u * 30; ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox + 40, oy + 60); ctx.lineTo(R, y - 140); ctx.stroke(); ctx.restore();
  // la mano que duda: va de «solo una» a «las dos»
  const dud = .5 + .5 * Math.sin((u - m) * 3.2);
  monito(0, 235, { s: 1.15, a, inc: rem ? lerp(-.18, .18, dud) : .05 * Math.sin(u * 2), brazos: rem ? .8 : .2 });
  if (rem > 0) { const q = dud; aro(L, y - 55, 100, rem * (1 - q) * .9, 4, 0, TAU_, [10, 8]); aro(R + 15, y - 55, 100, rem * .9, 4, 0, TAU_, [10, 8]);
    mono_('LAS DOS', L, y + 70, rem * (1 - q) + .15 * rem, 26); mono_('SOLO UNA', R + 15, y + 70, rem * q + .15 * rem, 26); }
  } finally { ctx.restore(); }
};

// 2 · La apuesta de Pascal: una balanza; de un lado «todo» (∞), del otro «poco»; para él, se inclina.
G.f008_pascal = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), rem = ap(u, m, .35), pesa1 = ap(u, d * .25, .35), pesa2 = ap(u, d * .5, .35);
  const inc = lerp(0, -.22, eio(P_(u, m - .1, m + .5))) + .025 * Math.sin(u * 2.2) * (1 - rem * .5) + (pesa2 - pesa1) * .03;
  const px = 0, py = -120, L = 150;
  // poste y base
  linea(px, py, px, 200, a, 6); rr(-90, 196, 180, 16, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - 24, py - 6); ctx.lineTo(px, py - 34); ctx.lineTo(px + 24, py - 6); ctx.closePath(); ctx.fillStyle = fg(.4 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // brazo
  const ex = Math.cos(inc) * L, ey = Math.sin(inc) * L;
  linea(px - ex, py - ey, px + ex, py + ey, a, 6); disco(px, py, 10, a);
  // platos colgados
  const P = [[px - ex, py - ey, 'CREER'], [px + ex, py + ey, 'NO CREER']];
  P.forEach(([x, y, lbl], i) => { const yy = y + 130; linea(x, y, x - 70, yy, a * .7, 3); linea(x, y, x + 70, yy, a * .7, 3);
    ctx.beginPath(); ctx.moveTo(x - 90, yy); ctx.quadraticCurveTo(x, yy + 50, x + 90, yy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    mono_(lbl, x, yy + 62, a * .85, 24);
    if (i === 0 && pesa1 > 0) { const s = rebote(u, d * .25, .4); ctx.save(); ctx.translate(x, yy - 34); ctx.scale(s, s); ctx.beginPath(); for (let j = 0; j <= 60; j++) { const t = j / 60 * TAU_, den = 1 + Math.sin(t) ** 2; ctx.lineTo(48 * Math.cos(t) / den, 48 * Math.sin(t) * Math.cos(t) / den); } ctx.closePath(); ctx.strokeStyle = fg(pesa1); ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); }
    else T('−', x, yy - 30, { z: 80 * rebote(u, d * .5, .4), w: 800, a: pesa2 * .8 }); });
  // remate: palomita sobre el lado que pesa más
  palomita(P[0][0], P[0][1] - 60, 26, P_(u, m + .4, m + .75), rem, 7);
  for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6); disco(P[0][0] + Math.cos(k) * (30 + q * 70), P[0][1] + 90 + Math.sin(k) * (20 + q * 40), 4, rem * (1 - q) * .8); }
  } finally { ctx.restore(); }
};

// 3 · El examen sorpresa: el alumno tacha los días de atrás para adelante… y el miércoles cae el examen.
G.f008_examen = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .3), dias = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE'];
  const W = 94, H = 150, x0 = -2 * (W + 10), y0 = -215;
  // las hojas del calendario
  for (let i = 0; i < 5; i++) { const x = x0 + i * (W + 10), y = y0, ai = a * ap(u, .05 + i * .05), sorpresa = i === 2 ? rem : 0, s = i === 2 ? rebote(u, m, .4) * .25 * sorpresa + 1 : 1;
    ctx.save(); ctx.translate(x, y + H / 2); ctx.scale(s, s); ctx.translate(-x, -(y + H / 2));
    rr(x - W / 2, y, W, H, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.06 + sorpresa * .25) * ai); ctx.fill(); ctx.strokeStyle = fg(ai); ctx.lineWidth = 4; ctx.stroke();
    linea(x - W / 2, y + 40, x + W / 2, y + 40, ai * .7, 3); mono_(dias[i], x, y + 21, ai, 26);
    for (const s2 of [-1, 1]) aro(x + s2 * 22, y, 7, ai, 3);
    ctx.restore();
    // de viernes hacia atrás: tachados por el razonamiento del alumno
    const orden = 4 - i, t0 = .4 + orden * (m - .6) / 5; tache(x, y + 96, 28, P_(u, t0, t0 + .3), ai * (i === 2 ? 1 - rem : 1), 6);
  }
  // el alumno pensando, con flechita de razonamiento que va de derecha a izquierda
  monito(-150, 250, { s: 1.6, a, inc: -.05 * Math.sin(u * 2) });
  for (let i = 0; i < 3; i++) disco(-105 + i * 24, 90 - i * 24, 5 + i * 2.5, a * (.5 + .5 * Math.sin(u * 4 + i)) * (1 - rem));
  const fq = P_(u, .4, m - .2); if (fq > 0 && fq < 1) flecha(x0 + 4 * (W + 10), y0 + H + 30, lerp(x0 + 4 * (W + 10), x0, fq), y0 + H + 30, 1, a * .7, 5);
  // remate: la hoja del examen cae sobre el miércoles y el alumno brinca
  const cae = eio(P_(u, m + .1, m + .55)), hx = 90, hy = lerp(-300, 100, cae);
  if (cae > 0) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-.12 + .05 * Math.sin(u * 3)); rr(-80, -60, 160, 200, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 4.5; ctx.stroke();
    mono_('EXAMEN', 0, -30, rem, 26); for (let i = 0; i < 5; i++) linea(-56, 10 + i * 24, 56 - (i % 2) * 30, 10 + i * 24, rem * .7, 3); ctx.restore(); }
  T('!', -150, 60 + Math.sin(u * 6) * 4, { z: 90 * rebote(u, m + .4, .4), w: 800, a: ap(u, m + .4) });
  } finally { ctx.restore(); }
};

// 4 · Protágoras: maestro y alumno ante el juez; cae el mazo; dos caminos (GANA / PIERDE) llegan los dos a PAGA… y el lazo gira.
G.f008_protagoras = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .1), rem = ap(u, m, .3);
  // maestro y alumno frente a frente
  monito(-195, 20, { s: 1.45, a, brazos: .3 * Math.sin(u * 3) }); mono_('MAESTRO', -195, 50, a * .85, 22);
  monito(195, 20, { s: 1.45, a, brazos: -.2 + .15 * Math.sin(u * 2.4) }); mono_('ALUMNO', 195, 50, a * .85, 22);
  // la base del mazo
  rr(-85, -12, 150, 26, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // el mazo: sube y golpea (pivote a la derecha)
  const g1 = d * .45, sube = eio(P_(u, .2, g1 - .05)), golpe = eo(P_(u, g1 - .05, g1 + .1)), rot = lerp(lerp(.15, -.55, sube), .42, golpe) + .03 * Math.sin(u * 3);
  ctx.save(); ctx.translate(95, -110); ctx.rotate(-rot); linea(0, 0, -95, 0, a, 8);
  rr(-150, -38, 56, 76, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(-140, -38, -140, 38, a * .6, 3); linea(-104, -38, -104, 38, a * .6, 3); ctx.restore();
  if (u > g1) for (let k = 0; k < 7; k++) { const q = P_(u, g1, g1 + .45), an = -Math.PI + k / 6 * Math.PI; linea(-10 + Math.cos(an) * (70 + q * 50), -16 + Math.sin(an) * (22 + q * 40), -10 + Math.cos(an) * (86 + q * 56), -16 + Math.sin(an) * (28 + q * 46), a * (1 - q) * .8, 3.5); }
  // los dos caminos que llegan al mismo lugar
  const c1 = P_(u, m, m + .5), c2 = P_(u, m + .45, m + .95);
  mono_('GANA', -120, 95, ap(u, m), 26); mono_('PIERDE', 120, 95, ap(u, m + .45), 26);
  trazo([[-120, 115], [-120, 145], [-40, 180]], c1, a, 5); trazo([[120, 115], [120, 145], [40, 180]], c2, a, 5);
  if (c1 >= 1) { const k = ap(u, m + .5, .3) * pulso(u, m + .95, .3, .12); ctx.save(); ctx.translate(0, 208); ctx.scale(k, k); rr(-80, -28, 160, 56, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ap(u, m + .5, .3)); ctx.lineWidth = 4.5; ctx.stroke(); mono_('PAGA', 0, 0, ap(u, m + .5, .3), 30); ctx.restore(); }
  // y el alumno decía lo contrario: el lazo gira
  const lz = ap(u, m + 1.1, .4); if (lz > 0) { ctx.save(); ctx.translate(0, 172); ctx.rotate(u * 1.5); aro(0, 0, 100, lz * .55, 3.5, 0, TAU_ * .85, [12, 10]); ctx.restore(); T('?', 175, 170 + Math.sin(u * 4) * 4, { z: 90 * rebote(u, m + 1.1, .4), w: 800, a: lz }); }
  } finally { ctx.restore(); }
};

// pollito de línea (pies en x, y), mirando a la derecha
function f008_pollo_(x, y, s, a, u, susto) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const pic = Math.max(0, Math.sin(u * 5)) * 6 * (1 - susto);
  linea(-10, -4, -14, 0, a, 4); linea(10, -4, 14, 0, a, 4); linea(-10, -22, -10, -4, a, 4); linea(10, -22, 10, -4, a, 4);
  ctx.beginPath(); ctx.ellipse(0, -55, 50, 38, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-48, -64); ctx.lineTo(-72, -86); ctx.lineTo(-62, -58); ctx.lineTo(-76, -60); ctx.lineTo(-50, -44); ctx.stroke();
  const hx = 40, hy = -100 + pic + susto * -14; ctx.beginPath(); ctx.arc(hx, hy, 24, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  trazo([[hx + 22, hy - 4], [hx + 40, hy + 3], [hx + 22, hy + 8]], 1, a, 4, true);
  trazo([[hx - 8, hy - 22], [hx - 2, hy - 36], [hx + 4, hy - 24], [hx + 10, hy - 34], [hx + 14, hy - 20]], 1, a, 4);
  if (susto > .5) { aro(hx + 6, hy - 4, 7, a, 3); disco(hx + 6, hy - 4, 2.5, a); } else disco(hx + 6, hy - 4, 4.5, a);
  ctx.restore();
}

// 5 · El pollo de Russell: cada mañana sale el sol y caen granos; su confianza sube y sube… y un día se desploma.
G.f008_pollo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .3), N = 7;
  // la gráfica de la confianza (a la derecha)
  const gx0 = -30, gx1 = 250, gy0 = 90, gy1 = -200;
  linea(gx0, gy0, gx1, gy0, a * .7, 3.5); linea(gx0, gy0, gx0, gy1, a * .7, 3.5);
  const dia = clamp(P_(u, .3, m) * N, 0, N), pts = [];
  for (let i = 0; i <= Math.floor(dia); i++) pts.push([gx0 + 10 + i * 34, gy0 - 20 - i * 34]);
  if (rem > 0) { const last = pts[pts.length - 1], cae = eio(P_(u, m, m + .4)); pts.push([last[0] + 20, lerp(last[1], gy0 + 6, cae)]); }
  trazo(pts, 1, a, 5); pts.forEach(([x, y], i) => { if (i <= Math.floor(dia)) disco(x, y, 6, a); });
  T('✓', gx0 + 10 + Math.floor(dia) * 34, gy0 - 64 - Math.floor(dia) * 34, { z: 34, w: 800, a: a * (1 - rem) * .8 });
  // el sol que sale una y otra vez (arriba a la izquierda)
  const ciclo = (dia % 1), sx = -190, sy = lerp(-90, -200, Math.sin(ciclo * Math.PI)) ;
  if (rem <= 0) { disco(sx, sy, 22, a * .9); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(sx + Math.cos(an) * 32, sy + Math.sin(an) * 32, sx + Math.cos(an) * 44, sy + Math.sin(an) * 44, a * .8, 3); } }
  linea(-280, -80, -100, -80, a * .4, 3);
  // los granos que caen del cielo cada día
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.1, k / 6), x = -190 + (hash(k, 1) - .5) * 80; disco(x, lerp(-60, 200, q), 4.5, a * (1 - rem) * ap(u, .3)); }
  // el pollo
  f008_pollo_(-175, 250, 1.55, a, u, rem);
  T('!', -70, 40 + Math.sin(u * 6) * 4, { z: 80 * rebote(u, m + .2, .4), w: 800, a: ap(u, m + .2) });
  mono_('DÍA ' + Math.min(N, Math.floor(dia) + 1), 110, -230 + 30, a * .85, 24);
  } finally { ctx.restore(); }
};

// reloj de pared con hora dada en minutos (desde las 12)
function f008_reloj_(x, y, r, min, a, seg) {
  aro(x, y, r, a, 5); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_; linea(x + Math.cos(an) * r * .82, y + Math.sin(an) * r * .82, x + Math.cos(an) * r * .94, y + Math.sin(an) * r * .94, a * .8, i % 3 ? 2.5 : 5); }
  const am = min / 60 * TAU_, ah = min / 720 * TAU_;
  linea(x, y, x + Math.sin(ah) * r * .5, y - Math.cos(ah) * r * .5, a, 7); linea(x, y, x + Math.sin(am) * r * .76, y - Math.cos(am) * r * .76, a, 4.5);
  if (seg !== undefined) linea(x, y, x + Math.sin(seg) * r * .82, y - Math.cos(seg) * r * .82, a * .8, 2.5);
  disco(x, y, 7, a);
}

// 6 · El reloj parado: marca las tres y sí son las tres (palomita)… pero su segundero no se mueve y tiene telaraña. ¿Sabías?
G.f008_reloj = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), atina = ap(u, d * .3, .3);
  // tu reloj: siempre las 3:00
  const x = -60, y = -40, R = 150; f008_reloj_(x, y, R, 180, a, 1.1 + (rem > 0 ? .04 * Math.sin(u * 30) * (1 - pr(u, m, m + .5)) : 0));
  // el tiempo real, en un relojito que sí corre (arriba a la derecha)
  const real = 176 + u * 2.2; f008_reloj_(200, -160, 55, real, a, u * 6); mono_('REAL', 200, -80, a * .8, 22);
  // quien mira
  monito(200, 220, { s: 1.3, a, brazos: .2 });
  ctx.save(); ctx.setLineDash([6, 9]); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(185, 120); ctx.lineTo(x + 100, y + 80); ctx.stroke(); ctx.restore();
  palomita(200, 60, 24, P_(u, d * .3, d * .3 + .35), atina * (1 - rem), 7);
  // remate: telaraña en la esquina y el «?» sobre quien mira
  if (rem > 0) { const cx = x - R * .62, cy = y - R * .62, sw = .03 * Math.sin(u * 2);
    for (let i = 0; i < 5; i++) { const an = Math.PI * .25 + i / 4 * Math.PI * .5 + sw; linea(cx, cy, cx + Math.cos(an) * 90 * rem, cy + Math.sin(an) * 90 * rem, rem * .7, 2.5); }
    for (let j = 1; j <= 3; j++) { ctx.beginPath(); for (let i = 0; i < 5; i++) { const an = Math.PI * .25 + i / 4 * Math.PI * .5 + sw, r = j * 28 * rem; ctx.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } ctx.strokeStyle = fg(rem * .6); ctx.lineWidth = 2.5; ctx.stroke(); }
    mono_('PARADO', x, y + R + 40, rem * (.7 + .3 * Math.sin(u * 5)), 28);
    T('?', 200, 50 + Math.sin(u * 4) * 5, { z: 100 * rebote(u, m + .3, .4), w: 800, a: ap(u, m + .3) }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f008_newcomb: [['caja', .15, .3], ['ojo', .45, .25], ['pop', 'm', .35]],
  f008_pascal: [['golpe', .25, .3], ['golpe', .5, .25], ['acierto', 'm', .3]],
  f008_examen: [['tachar', .3, .3], ['tachar', .55, .25], ['papel', 'm', .35]],
  f008_protagoras: [['mazo', .47, .4], ['pop', 'm', .3]],
  f008_pollo: [['campanilla', .15, .25], ['ascenso', .35, .25], ['caida', 'm', .35]],
  f008_reloj: [['tictac', .1, .3], ['acierto', .3, .3], ['error', 'm', .3]],
});
