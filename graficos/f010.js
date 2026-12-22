// Gráficos de «6 experimentos mentales que cambiaron la ciencia» (serie filosofía f010, 12 dic 2026).

// piedra irregular de línea
function f010_piedra(x, y, r, a, giro = 0, k = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.beginPath();
  for (let i = 0; i <= 9; i++) { const an = i / 9 * TAU_, rr2 = r * (1 + .14 * Math.sin(i * 2.3 + k)); ctx.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2 * .85); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
}
// torre de Pisa sencilla (base en x, y)
function f010_torre(x, y, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(.07); ctx.strokeStyle = fg(a); ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y0 = -i * 70; rr(-46, y0 - 70, 92, 70, 4); ctx.stroke(); for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(-30 + j * 20, y0 - 30, 6, Math.PI, 0); ctx.lineTo(-24 + j * 20, y0 - 8); ctx.moveTo(-36 + j * 20, y0 - 8); ctx.lineTo(-36 + j * 20, y0 - 30); ctx.strokeStyle = fg(a * .55); ctx.lineWidth = 2.5; ctx.stroke(); } ctx.strokeStyle = fg(a); ctx.lineWidth = 4; }
  ctx.restore();
}

// 1 · Las piedras de Galileo: amarradas, ¿la chica frena o acelera a la grande? Remate: sueltas, caen juntas y tocan el suelo a la vez.
G.f010_galileo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rem = ap(u, m, .3), suelo = 240;
  f010_torre(-210, suelo, a); linea(-280, suelo, 280, suelo, a * .7, 4);
  if (u < m) { // la pareja amarrada, colgando y dudando
    const sw = Math.sin(u * 2.4) * 10, gx = 60 + sw, gy = -40, cx2 = 60 + sw * 1.3, cy2 = -170;
    trazo([[gx, gy - 60], [lerp(gx, cx2, .5) + 8 * Math.sin(u * 5), (gy + cy2) / 2], [cx2, cy2 + 26]], 1, a * .8, 3.5);
    f010_piedra(gx, gy, 70, a, .1, 1); f010_piedra(cx2, cy2, 28, a, -.2, 3);
    const al = .5 + .5 * Math.sin(u * 4.5);
    flecha(cx2 + 70, cy2 + 30, cx2 + 70, cy2 - 40, 1, a * al, 5); mono_('FRENA', cx2 + 150, cy2 - 6, a * al, 24);
    flecha(gx + 110, gy - 30, gx + 110, gy + 80, 1, a * (1 - al), 5); mono_('ACELERA', gx + 150, gy + 110, a * (1 - al), 24);
    T('?', -90, -120 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, d * .3, .4), w: 800, a: ap(u, d * .3) });
  } else { // sueltas: caen igual, una y otra vez
    const q = cic_(u - m, .8), y = lerp(-220, suelo - 60, ei(clamp(q * 1.3))), toca = q > .77;
    f010_piedra(-10, y, 60, rem, q * 2, 1); f010_piedra(170, y + 32, 26, rem, -q * 3, 3);
    linea(-90, y, 230, y, rem * .5, 2.5, [8, 8]);
    if (toca) { const k = (q - .77) / .23; for (let i = 0; i < 6; i++) { const an = Math.PI + i / 5 * Math.PI; for (const x0 of [-10, 170]) linea(x0 + Math.cos(an) * (40 + k * 30), suelo + Math.sin(an) * (10 + k * 20), x0 + Math.cos(an) * (52 + k * 34), suelo + Math.sin(an) * (14 + k * 24), rem * (1 - k), 3); } }
    T('=', 80, -150, { z: 110 * rebote(u, m, .4), w: 800, a: rem });
  }
  } finally { ctx.restore(); }
};

// 2 · El cañón de Newton: cada disparo cae más lejos alrededor de la Tierra; con la fuerza justa, da la vuelta completa.
G.f010_canon = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), rem = ap(u, m, .3), cx = 0, cy = 50, R = 140, R0 = 228;
  globo(cx, cy, R, u * .4, a);
  // la montaña con el cañón en la punta
  ctx.beginPath(); ctx.moveTo(cx - 75, cy - R + 20); ctx.lineTo(cx - 10, cy - R0 + 4); ctx.lineTo(cx + 10, cy - R0 + 4); ctx.lineTo(cx + 75, cy - R + 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  trazo([[cx - 34, cy - R0 + 46], [cx - 16, cy - R0 + 34], [cx, cy - R0 + 48], [cx + 16, cy - R0 + 34], [cx + 34, cy - R0 + 46]], 1, a * .7, 3);
  ctx.save(); ctx.translate(cx, cy - R0 - 2); ctx.rotate(-.12); rr(-22, -16, 64, 24, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); aro(cx - 8, cy - R0 + 4, 11, a, 4);
  // los disparos: el ángulo donde cae crece cada vez
  const pos = (th, thL) => { const k = thL > 6 ? 0 : (th / thL) ** 2, r = lerp(R0, R + 6, k); return [cx + Math.sin(th) * r, cy - Math.cos(th) * r]; };
  const tiros = [[.2, .55], [d * .22, 1.1], [d * .42, 1.9]];
  tiros.forEach(([t0, thL], i) => { const q = eo(P_(u, t0, t0 + .7)); if (q <= 0) return; const pts = []; for (let j = 0; j <= 30; j++) pts.push(pos(thL * q * j / 30, thL)); trazo(pts, 1, a * (q < 1 ? 1 : .45), 3.5, false);
    const [x, y] = pos(thL * q, thL); disco(x, y, 8, a); if (q >= 1) { const k = P_(u, t0 + .7, t0 + 1.1); aro(x, y, 10 + k * 24, a * (1 - k), 3); }
    if (q > 0 && q < .2) { const k = q / .2; aro(cx + 48, cy - R0 - 10, 10 + k * 24, a * (1 - k), 3.5); } });
  // remate: la órbita
  if (rem > 0) { const q = P_(u, m, m + 1.4), th = q < 1 ? eio(q) * TAU_ : TAU_ + (u - m - 1.4) * 2.6, pts = [];
    const vuelta = Math.min(th, TAU_); for (let j = 0; j <= 60; j++) pts.push(pos(vuelta * j / 60, 99)); trazo(pts, 1, rem, 4.5);
    const [x, y] = pos(th, 99); disco(x, y, 11, rem); aro(x, y, 18, rem * .5, 2.5);
    if (q >= 1) palomita(215, -190, 22, P_(u, m + 1.4, m + 1.7), rem, 6); }
  } finally { ctx.restore(); }
};

// monito corriendo (pies en x, y)
function f010_corre(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.15); const p = Math.sin(u * 12), lw = 5;
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw);
  linea(0, -24, -16 * p, -6, a, lw); linea(-16 * p, -6, -16 * p - 8, 4 * Math.abs(p), a, lw); linea(0, -24, 16 * p, -6, a, lw); linea(16 * p, -6, 16 * p + 6, 2, a, lw);
  linea(0, -48, 18 * p, -36, a, lw); linea(0, -48, -18 * p, -36, a, lw); ctx.restore();
}

// 3 · El rayo de luz de Einstein: corre junto a una onda de luz que avanza; al alcanzarla, ¿la vería quieta?
G.f010_rayo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), alcanza = eio(P_(u, .3, m));
  // la onda de luz (se desliza; en el remate casi se congela)
  const fase = u * lerp(9, .6, rem) , wy = -100, amp = 85;
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = -270 + i * 4.5, k = (x + 270) / 540, env = Math.sin(k * Math.PI); ctx.lineTo(x, wy - Math.sin(x / 34 - fase) * amp * env); } ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = -270 + i * 4.5, k = (x + 270) / 540, env = Math.sin(k * Math.PI); ctx.lineTo(x, wy - Math.sin(x / 34 - fase) * amp * env); } ctx.strokeStyle = fg(a * .2); ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
  // rayitas de velocidad
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.6 * (1 - rem * .8), k / 6), x = lerp(260, -260, q), y = 70 + hash(k, 2) * 60; linea(x, y, x + 50, y, a * .4 * Math.sin(q * Math.PI), 3); }
  // el muchacho que corre a su lado
  const rx = lerp(-220, 40, alcanza); f010_corre(rx, 235, 2, a, u);
  linea(-270, 232, 270, 232, a * .5, 3);
  ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx + 20, 70); ctx.lineTo(rx + 40, wy + 85); ctx.stroke(); ctx.restore();
  mono_('16 AÑOS', -190, -230, a * .8 * (1 - rem), 24);
  T('?', 200, 130 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// 4 · El elevador de Einstein: dos cajas iguales; una en la Tierra, otra en un cohete. Adentro, la manzana cae igual.
G.f010_elevador = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), rem = ap(u, m, .35), cubre = eio(P_(u, m, m + .5));
  const E = [[-130, 'TIERRA'], [130, 'COHETE']], top = -170, W = 170, H = 280, sac = Math.sin(u * 30) * 2;
  E.forEach(([x, lbl], i) => {
    const dx = i ? sac * (1 - cubre) : 0;
    rr(x - W / 2 + dx, top, W, H, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    // adentro: monito que suelta una manzana que cae (en ciclo)
    monito(x - 30 + dx, top + H - 6, { s: 1.4, a, brazos: .4 });
    const q = cic_(u, .7, .2), my = lerp(top + 120, top + H - 18, ei(clamp(q * 1.25)));
    disco(x + 40 + dx, my, 18, a); linea(x + 40 + dx, my - 18, x + 45 + dx, my - 30, a, 3.5);
    // afuera: el suelo de la Tierra o el fuego del cohete
    if (!i) { ctx.beginPath(); ctx.arc(x, top + H + 300, 300, -Math.PI * .68, -Math.PI * .32); ctx.strokeStyle = fg(a * (1 - cubre * .9)); ctx.lineWidth = 5; ctx.stroke(); }
    else { for (let k = 0; k < 3; k++) { const L = 34 + 20 * Math.sin(u * 22 + k * 2); trazo([[x - 40 + k * 40 - 12, top + H + 4], [x - 40 + k * 40, top + H + 4 + L], [x - 40 + k * 40 + 12, top + H + 4]], 1, a * (1 - cubre * .9), 4); }
      for (let k = 0; k < 6; k++) { const q2 = cic_(u, .9, k / 6); disco(x + W / 2 + 30 + hash(k, 1) * 50, lerp(top - 20, top + H + 20, q2), 3, a * .6 * (1 - cubre)); } }
    mono_(lbl, x, top - 24 + 0, a * .85 * (1 - cubre) + .0, 24);
    // remate: la cortina de «sin ventanas»
    if (cubre > 0) { ctx.save(); ctx.beginPath(); rr(x - W / 2 - 40 + dx, top + H + 6, W + 80, 120 * cubre, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore(); }
  });
  T('=', 0, 0, { z: 100 * rebote(u, m + .3, .4), w: 800, a: ap(u, m + .3) });
  } finally { ctx.restore(); }
};

// diablito (cabeza con cuernos)
function f010_diablo(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  trazo([[-16, -16], [-24, -40], [-6, -22]], 1, a, 4); trazo([[16, -16], [24, -40], [6, -22]], 1, a, 4);
  linea(-12, -6, -4, -2, a, 3); linea(12, -6, 4, -2, a, 3); disco(-8, 2, 3, a); disco(8, 2, 3, a);
  ctx.beginPath(); ctx.arc(0, 8, 9, .2, Math.PI - .2); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, 16); ctx.bezierCurveTo(40, 30, 30 + 6 * Math.sin(u * 4), 50, 46, 50); ctx.stroke(); trazo([[40, 44], [50, 52], [40, 56]], 1, a, 3);
  ctx.restore();
}

// 5 · El demonio de Maxwell: una caja con moléculas; el diablito abre la puertita y separa las rápidas (con estela) de las lentas. Remate: su pila se gasta.
G.f010_maxwell = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = ap(u, m, .35), x0 = -250, x1 = 250, y0 = -110, y1 = 190, mid = 0;
  rr(x0, y0, x1 - x0, y1 - y0, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // pared con puertita
  const abre = Math.max(0, Math.sin(u * 5)) * ap(u, .3);
  linea(mid, y0, mid, 10, a, 5); linea(mid, 10 + 70 * abre, mid, y1, a, 5);
  if (abre > .05) { linea(mid, 10, mid + 40 * abre, 30, a, 4); }
  // moléculas: con el avance, las rápidas terminan a la derecha y las lentas a la izquierda
  const sep = eio(P_(u, .3, m));
  const reb = (p, lo, hi) => { const L = hi - lo, q = ((p - lo) % (2 * L) + 2 * L) % (2 * L); return lo + (q < L ? q : 2 * L - q); };
  for (let i = 0; i < 16; i++) {
    const rapida = i % 2 === 0, v = rapida ? 150 : 40, ladoD = rapida;
    const lo = lerp(x0 + 14, ladoD ? mid + 14 : x0 + 14, sep), hi = lerp(x1 - 14, ladoD ? x1 - 14 : mid - 14, sep);
    const an = hash(i, 1) * TAU_, px = reb(lerp(lo, hi, hash(i, 2)) + Math.cos(an) * v * u, lo, hi), py = reb(lerp(y0 + 14, y1 - 14, hash(i, 3)) + Math.sin(an) * v * u, y0 + 14, y1 - 14);
    if (rapida) { const qx = reb(lerp(lo, hi, hash(i, 2)) + Math.cos(an) * v * (u - .12), lo, hi), qy = reb(lerp(y0 + 14, y1 - 14, hash(i, 3)) + Math.sin(an) * v * (u - .12), y0 + 14, y1 - 14); if (Math.hypot(px - qx, py - qy) < 40) linea(qx, qy, px, py, a * .5, 5); disco(px, py, 9, a); }
    else aro(px, py, 9, a * .85, 3.5);
  }
  // el diablito arriba de la puerta
  f010_diablo(mid, y0 - 46, 1.3, a, u);
  mono_('FRÍO', -125, y1 + 36, a * .8 * ap(u, d * .3), 24); mono_('CALIENTE', 125, y1 + 36, a * .8 * ap(u, d * .3), 24);
  // remate: la pila del diablito se vacía
  if (rem > 0) { const bx = 160, by = y0 - 60, carga = 1 - eio(P_(u, m + .1, d - .2));
    rr(bx - 40, by - 22, 80, 44, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 4; ctx.stroke(); rr(bx + 40, by - 9, 8, 18, 3); ctx.fillStyle = fg(rem); ctx.fill();
    rr(bx - 34, by - 16, 68 * carga + .1, 32, 5); ctx.fillStyle = fg(.85 * rem); ctx.fill();
    T('−', bx - 80, by + 2, { z: 60 * rebote(u, m, .4), w: 800, a: rem }); }
  } finally { ctx.restore(); }
};

// 6 · El mono infinito: teclea sin parar, la hoja se llena de letras al azar; el reloj de arena del universo se acaba antes del libro.
G.f010_mono = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rem = ap(u, m, .35), mx = -110, my = 60;
  // la máquina de escribir
  rr(mx - 20, my + 70, 220, 80, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) { const pres = hash(Math.floor(u * 9), k + r * 7) > .8; aro(mx + 10 + k * 28 + r * 12, my + 96 + r * 28 + (pres ? 3 : 0), 9, a * (pres ? 1 : .6), 3); }
  rr(mx + 10, my + 50, 160, 22, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // la hoja con letras al azar (sube conforme escribe)
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', n = Math.floor(u * 12), sube = Math.min(5, Math.floor(n / 7));
  rr(mx + 20, my - 160, 150, 210, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let l = 0; l <= sube; l++) { let s = ''; const cuantas = l < sube ? 7 : n % 7; for (let c = 0; c < cuantas; c++) s += ABC[Math.floor(hash(l + 7, c, 3) * 26)]; T(s, mx + 34, my + 30 - (sube - l) * 30, { f: 'mono', z: 22, w: 700, a: a * .9, al: 'left' }); }
  // el mono
  const hx = mx - 70, hy = my - 10, bob = Math.sin(u * 9) * 4;
  ctx.beginPath(); ctx.ellipse(hx - 10, hy + 90, 52, 64, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (const s of [-1, 1]) { disco(hx + s * 44, hy - 30 + bob, 16, 1, bg(1)); aro(hx + s * 44, hy - 30 + bob, 16, a, 4); }
  ctx.beginPath(); ctx.arc(hx, hy - 30 + bob, 42, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(hx + 4, hy - 16 + bob, 26, 20, 0, 0, TAU_); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  disco(hx - 10, hy - 42 + bob, 5, a); disco(hx + 14, hy - 42 + bob, 5, a); ctx.beginPath(); ctx.arc(hx + 4, hy - 16 + bob, 9, .3, Math.PI - .3); ctx.stroke();
  const p1 = Math.sin(u * 18), p2 = Math.sin(u * 18 + 2); linea(hx + 20, hy + 60, mx + 40, my + 90 + p1 * 8, a, 6); linea(hx + 10, hy + 80, mx + 100, my + 100 + p2 * 8, a, 6);
  // remate: el reloj de arena del universo se vacía antes de acabar
  if (rem > 0) { const rx = 195, ry = 10, s = rebote(u, m, .45), q = eio(P_(u, m, d - .2));
    ctx.save(); ctx.translate(rx, ry); ctx.scale(s, s); linea(-50, -110, 50, -110, rem, 6); linea(-50, 110, 50, 110, rem, 6);
    ctx.beginPath(); ctx.moveTo(-40, -110); ctx.quadraticCurveTo(-40, -20, 0, 0); ctx.quadraticCurveTo(-40, 20, -40, 110); ctx.moveTo(40, -110); ctx.quadraticCurveTo(40, -20, 0, 0); ctx.quadraticCurveTo(40, 20, 40, 110); ctx.strokeStyle = fg(rem); ctx.lineWidth = 4.5; ctx.stroke();
    const top = lerp(-80, -8, q); ctx.beginPath(); ctx.moveTo(-34 * (1 - (top + 110) / 110 * .9), top); ctx.lineTo(34 * (1 - (top + 110) / 110 * .9), top); ctx.lineTo(0, -4); ctx.closePath(); ctx.fillStyle = fg(.6 * rem * (1 - q * .9)); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-36, 106); ctx.lineTo(36, 106); ctx.lineTo(0, 106 - 70 * q); ctx.closePath(); ctx.fillStyle = fg(.6 * rem); ctx.fill();
    if (q < 1) linea(0, 0, 0, 106 - 70 * q, rem * .8, 2.5); ctx.restore();
    mono_('13 800', rx, ry - 196, rem * .9, 24); mono_('MILLONES', rx, ry - 168, rem * .9, 24); mono_('DE AÑOS', rx, ry - 140, rem * .9, 24);
    tache(mx + 90, my - 55, 50, P_(u, d - .6, d - .3), rem, 7); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f010_galileo: [['cuerda', .1, .3], ['caida', 'm', .3], ['golpe_grave', .88, .35]],
  f010_canon: [['golpe', .05, .3], ['golpe', .22, .3], ['golpe', .42, .3], ['vuelta', 'm', .35]],
  f010_rayo: [['pasos', .1, .3], ['flash', 'm', .35]],
  f010_elevador: [['despegue', .1, .3], ['puerta', 'm', .3]],
  f010_maxwell: [['puerta', .2, .25], ['burbujas', .4, .25], ['apagado', 'm', .35]],
  f010_mono: [['teclear', .05, .35], ['teclear', .45, .3], ['tictac', 'm', .3]],
});
