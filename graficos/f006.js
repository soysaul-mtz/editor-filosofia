// Gráficos de «6 misterios del universo que NO conoces» (serie filosofía f006, 12 dic 2026).

// cohete de línea (punta hacia +x antes de girar)
function f006_cohete(x, y, an, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  for (let k = 0; k < 3; k++) { const L = 30 + 14 * Math.sin(u * 20 + k * 2); linea(-40, (k - 1) * 8, -40 - L, (k - 1) * 10, a * .7, 3); }
  ctx.beginPath(); ctx.moveTo(52, 0); ctx.quadraticCurveTo(30, -22, -40, -18); ctx.lineTo(-40, 18); ctx.quadraticCurveTo(30, 22, 52, 0); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  aro(10, 0, 7, a, 3); trazo([[-30, -18], [-48, -34], [-40, -18]], 1, a, 3.5); trazo([[-30, 18], [-48, 34], [-40, 18]], 1, a, 3.5);
  ctx.restore();
}
// gato sentado de línea (pies en x, y)
function f006_gato_(x, y, s, a, u, muerto = false) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  if (!muerto) {
    ctx.beginPath(); ctx.ellipse(0, -45, 38, 48, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(30, -10); ctx.bezierCurveTo(80, -10, 70 + 10 * Math.sin(u * 3), -80, 50 + 12 * Math.sin(u * 3), -95); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-26, -112); ctx.lineTo(-22, -150); ctx.lineTo(-4, -124); ctx.lineTo(4, -124); ctx.lineTo(22, -150); ctx.lineTo(26, -112); ctx.arc(0, -108, 28, -.1, Math.PI + .1); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
    const parpa = Math.sin(u * 2.3) > .93 ? .15 : 1; ctx.save(); ctx.translate(0, -110); ctx.scale(1, parpa); disco(-10, 0, 4.5, a); disco(10, 0, 4.5, a); ctx.restore();
    linea(-30, -100, -48, -104, a * .6, 2); linea(30, -100, 48, -104, a * .6, 2);
  } else {
    ctx.beginPath(); ctx.ellipse(10, -22, 62, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(-58, -26, 24, 0, TAU_); ctx.fill(); ctx.stroke(); trazo([[-74, -44], [-72, -68], [-60, -50]], 1, a, 4); trazo([[-54, -50], [-42, -66], [-40, -44]], 1, a, 4);
    tache(-66, -28, 5, 1, a, 2.5); tache(-50, -28, 5, 1, a, 2.5); linea(72, -20, 110, -14, a, 4.5);
  }
  ctx.restore();
}

// 1 · Fermi: una galaxia llena de estrellas; la Tierra manda señales y nadie contesta.
G.f006_fermi = (u, d, m) => {
  const a = ap(u, .1), duda = ap(u, m, .35), gx = 0, gy = -60;
  // la galaxia en espiral, girando
  for (let arm = 0; arm < 3; arm++) for (let i = 0; i < 46; i++) {
    const k = i / 46, an = arm * TAU_ / 3 + k * 5.2 + u * .18, r = 18 + k * 200, j = (hash(arm, i) - .5) * 30 * k;
    const x = gx + Math.cos(an) * (r + j), y = gy + Math.sin(an) * (r + j) * .55, tw = .45 + .55 * Math.abs(Math.sin(u * 2 + i * 1.7 + arm));
    disco(x, y, 2 + hash(i, arm, 2) * 3.2, a * tw * ap(u, .05 + k * .5));
  }
  disco(gx, gy, 16, a); aro(gx, gy, 30, a * .5, 2.5);
  // estrellas «con planeta»: anillos que laten (debería haber vida)
  for (let i = 0; i < 5; i++) { const an = hash(i, 7) * TAU_ + u * .18, r = 70 + hash(i, 8) * 140, x = gx + Math.cos(an) * r, y = gy + Math.sin(an) * r * .55, q = cic_(u, .8, i / 5); aro(x, y, 6 + q * 22, a * .7 * (1 - q) * ap(u, d * .3), 2.5); }
  // la Tierra abajo, mandando señales hacia arriba
  const ex = 0, ey = 200; globo(ex, ey, 44, u * .8, a);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); aro(ex, ey, 60 + q * 150, a * .6 * (1 - q), 3.5, -2.4, -.74); }
  // remate: ¿dónde están todos?
  T('?', 200, 120 + Math.sin(u * 4) * 6, { z: 120 * rebote(u, m, .4), w: 800, a: duda });
  mono_('¿HOLA?', -180, 160, duda * (.6 + .4 * Math.sin(u * 5)), 28);
};

// 2 · Olbers: el cielo se llena de estrellas hasta brillar; luego solo llega la luz de las cercanas.
G.f006_olbers = (u, d, m) => {
  const a = ap(u, .1), llena = eio(P_(u, .2, m - .1)), real = eio(P_(u, m, m + .6)), R = 260, oy = 200;
  // el domo del cielo
  ctx.save(); ctx.beginPath(); ctx.arc(0, oy, R, Math.PI, 0); ctx.closePath(); ctx.fillStyle = fg(a * .55 * llena * (1 - real)); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.clip();
  // las estrellas: cada vez más; al final, las lejanas quedan apagadas
  const N = 140, visibles = Math.floor(lerp(12, N, llena)), rLuz = lerp(R, 130 + 12 * Math.sin(u * 2), real);
  for (let i = 0; i < N; i++) {
    const an = Math.PI + hash(i, 1) * Math.PI, r = 30 + Math.sqrt(hash(i, 2)) * (R - 30), x = Math.cos(an) * r, y = oy + Math.sin(an) * r;
    if (i >= visibles && real <= 0) continue;
    const lejos = r > rLuz, tw = .5 + .5 * Math.abs(Math.sin(u * 3 + i));
    if (lejos && real > 0) { aro(x, y, 4, a * .45 * real, 2); continue; }
    disco(x, y, 3 + hash(i, 3) * 3, (real > 0 ? 1 : (1 - llena * .55)) * a * tw);
  }
  if (real > 0) { aro(0, oy, rLuz, a * real * .7, 3, Math.PI, TAU_, [10, 10]);
    for (let k = 0; k < 6; k++) { const an = Math.PI + (k + .5) / 6 * Math.PI, q = cic_(u, .7, k / 6), r0 = R - 10, r1 = rLuz + 14, rr2 = lerp(r0, r1, q); linea(Math.cos(an) * rr2, oy + Math.sin(an) * rr2, Math.cos(an) * (rr2 + 22), oy + Math.sin(an) * (rr2 + 22), a * real * .8, 3); } }
  ctx.restore();
  // quien mira el cielo
  monito(0, oy, { s: .95, a, brazos: .5 });
  linea(-R - 15, oy, R + 15, oy, a * .7, 4);
  // sol / luna arriba a la izquierda según el momento
  const sx = -210, sy = -110;
  if (real < 1) { disco(sx, sy, 24, a * (1 - real) * llena); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(sx + Math.cos(an) * 32, sy + Math.sin(an) * 32, sx + Math.cos(an) * 44, sy + Math.sin(an) * 44, a * (1 - real) * llena, 3); } }
  if (real > 0) { ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, 26, 0, TAU_); ctx.arc(sx + 12, sy - 8, 22, 0, TAU_, true); ctx.fillStyle = fg(a * real); ctx.fill('evenodd'); ctx.restore(); }
};

// 3 · Los gemelos: uno se va en cohete casi a la velocidad de la luz; su reloj va lento. Al volver, el de la Tierra es más viejo.
G.f006_gemelos = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), viaje = P_(u, .3, m + .3), vuelve = eio(P_(u, m - .2, m + .4)), viejo = eio(P_(u, m + .2, m + .7));
  const gx = -170, gy = 220;
  linea(-270, gy, 270, gy, a * .6, 4);
  // el gemelo de la Tierra: con el tiempo se encorva y usa bastón
  monito(gx, gy, { s: 1.45, a, inc: -.22 * viejo });
  if (viejo > 0) { linea(gx + 30, gy - 66, gx + 40, gy, a * viejo, 5); linea(gx + 22, gy - 66, gx + 34, gy - 66, a * viejo, 5); }
  // su reloj gira rápido
  reloj(gx, -150, 52, u * 9, a);
  // el viajero: sube al cohete, da la vuelta lejos y regresa
  const vx = 150, enViaje = viaje > 0 && viaje < 1;
  if (enViaje) {
    const ph = 1.5708 - TAU_ * eio(viaje), cx = 140, cy = 30, rx = 120, ry = 90, tx = cx + rx * Math.cos(ph), ty = cy + ry * Math.sin(ph), ang = Math.atan2(-ry * Math.cos(ph), rx * Math.sin(ph));
    const pts = []; for (let i = 0; i <= 40; i++) { const q = 1.5708 - TAU_ * eio(viaje) * i / 40; pts.push([cx + rx * Math.cos(q), cy + ry * Math.sin(q)]); } trazo(pts, 1, a * .35, 2.5);
    f006_cohete(tx, ty, ang, .9, a, u);
  } else monito(vx, gy, { s: 1.45, a: a * (viaje <= 0 ? 1 : ap(u, m + .3, .25)), brazos: .6 * viejo });
  // su reloj gira lento
  reloj(vx, -150, 52, u * 1.2, a);
  for (const [x, lbl] of [[gx, 'TIERRA'], [150, 'NAVE']]) mono_(lbl, x, -232, a * .85, 24);
  } finally { ctx.restore(); }
};

// 4 · El abuelo: viajas por el portal, separas a tus abuelos… y empiezas a borrarte.
G.f006_abuelo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), cruza = eio(P_(u, .2, d * .35)), separa = eio(P_(u, d * .4, d * .62)), borra = eio(P_(u, d * .62, m + .3)), duda = ap(u, m, .35);
  // el portal en espiral
  const px = -200, py = 40;
  for (let k = 0; k < 4; k++) { ctx.save(); ctx.translate(px, py); ctx.rotate(u * (1.5 + k * .4) * (k % 2 ? -1 : 1)); ctx.beginPath(); ctx.ellipse(0, 0, 40 + k * 18, 70 + k * 28, 0, 0, TAU_ * .8); ctx.strokeStyle = fg(a * (1 - k * .18)); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  // los abuelos, que se toman de la mano y luego se separan
  const ax = -10 - 70 * separa, bx = 150 + 70 * separa, gy = 210;
  monito(ax + 20, gy, { s: 1.4, a, brazos: .2 }); monito(bx, gy, { s: 1.4, a, brazos: .2 });
  for (let i = 0; i < 2; i++) { const cx = (ax + 20 + bx) / 2, cy = 30, s = (1 + .08 * Math.sin(u * 6)) * (1 - separa * .2), rot = separa * (i ? .35 : -.35), dx = separa * (i ? 28 : -28);
    ctx.save(); ctx.translate(cx + dx, cy + separa * 20); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath();
    if (i === 0) { ctx.moveTo(0, 46); ctx.bezierCurveTo(-60, 10, -50, -40, 0, -16); ctx.lineTo(-6, 6); ctx.lineTo(4, 22); ctx.closePath(); } else { ctx.moveTo(0, 46); ctx.bezierCurveTo(60, 10, 50, -40, 0, -16); ctx.lineTo(-6, 6); ctx.lineTo(4, 22); ctx.closePath(); }
    ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); }
  // tú: sales del portal, te metes en medio y te vas borrando
  const tx = lerp(px, (ax + 20 + bx) / 2, cruza), ty = gy;
  if (borra < 1) { monito(tx, ty, { s: 1.25, a: a * (1 - borra) * ap(u, .2), brazos: separa > .2 && separa < 1 ? 1 : 0 }); }
  if (borra > 0) { for (let k = 0; k < 14; k++) { const q = cic_(u, .8, hash(k, 4)); disco(tx + (hash(k, 5) - .5) * 60, ty - 20 - hash(k, 6) * 110 - q * 60, 3.5, a * (1 - q) * Math.min(1, borra * 2) * (1 - pr(u, d - .2, d) * .5)); } ctx.save(); ctx.translate(tx, ty); ctx.scale(1.25, 1.25); ctx.setLineDash([5, 7]); ctx.strokeStyle = fg(a * .35 * borra); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -74, 15, 0, TAU_); ctx.moveTo(0, -58); ctx.lineTo(0, -24); ctx.lineTo(-13, 0); ctx.moveTo(0, -24); ctx.lineTo(13, 0); ctx.stroke(); ctx.restore(); }
  T('?', tx, -110 + Math.sin(u * 4) * 6, { z: 110 * rebote(u, m, .4), w: 800, a: duda });
  } finally { ctx.restore(); }
};

// 5 · El demonio de Laplace: un ojo que ve cada átomo y dibuja su camino antes de que pase.
G.f006_laplace = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rem = ap(u, m, .4), B = { x0: -250, x1: 250, y0: -60, y1: 230 };
  rr(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0, 16); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 4; ctx.stroke();
  // rebote dentro de la caja (posición exacta para cualquier tiempo)
  const rebota = (p, lo, hi) => { const L = hi - lo, q = ((p - lo) % (2 * L) + 2 * L) % (2 * L); return lo + (q < L ? q : 2 * L - q); };
  const pos = (i, t) => [rebota(-200 + hash(i, 1) * 400 + (hash(i, 2) - .5) * 300 * t, B.x0 + 14, B.x1 - 14), rebota(-20 + hash(i, 3) * 230 + (hash(i, 4) - .5) * 240 * t, B.y0 + 14, B.y1 - 14)];
  for (let i = 0; i < 9; i++) {
    const [x, y] = pos(i, u);
    // su camino futuro, ya trazado
    const pts = []; for (let k = 0; k <= 20; k++) pts.push(pos(i, u + k * .08)); trazo(pts, ap(u, .4 + i * .05), a * .45, 2.5);
    disco(x, y, 9, a); aro(x, y, 15, a * .4, 2);
  }
  // el ojo que lo ve todo, con rayos hacia los átomos
  const ex = 0, ey = -170, abre = .75 + .25 * Math.sin(u * 1.2);
  ctx.save(); ctx.translate(ex, ey); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -70 * abre, 90, 0); ctx.quadraticCurveTo(0, 70 * abre, -90, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.clip(); const [tx] = pos(Math.floor(u * .8) % 9, u); const pxx = clamp(tx / 6, -30, 30); aro(pxx, 0, 30, a, 4.5); disco(pxx, 0, 14, a); ctx.restore();
  for (let i = 0; i < 9; i += 2) { const [x, y] = pos(i, u); linea(ex, ey + 40, x, y, a * .12, 2, [4, 8]); }
  // remate: tu camino también ya está dibujado
  if (rem > 0) {
    const mx = lerp(-180, 160, eio(P_(u, m, d))), my = B.y1 - 4;
    ctx.save(); ctx.setLineDash([8, 10]); ctx.strokeStyle = fg(rem * .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx + 20, my - 20); ctx.lineTo(200, my - 20); ctx.stroke(); ctx.restore();
    palomita(215, my - 20, 16, P_(u, m + .2, m + .5), rem, 5);
    monito(mx, my, { s: 1.1, a: rem, brazos: .3 * Math.sin(u * 8) });
  }
  } finally { ctx.restore(); }
};

// 6 · El gato de Schrödinger: la caja cerrada con el átomo y el frasco; adentro, vivo y muerto a la vez.
G.f006_gato = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), sup = ap(u, m, .5), abre = eio(P_(u, d * .9, d)), bx = 0, by = 60, W = 400, H = 260;
  // la caja vista de frente, con su interior «en rayos X»
  rr(bx - W / 2, by - H / 2, W, H, 12); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // la tapa que se levanta al final
  ctx.save(); ctx.translate(bx - W / 2, by - H / 2); ctx.rotate(-abre * .35); rr(-10, -26, W + 20, 26, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (abre > 0) for (let k = 0; k < 5; k++) linea(bx - 120 + k * 60, by - H / 2 - 10, bx - 140 + k * 70, by - H / 2 - 60 * abre, abre * .6, 3);
  // el átomo y el frasco con veneno, a la derecha
  const ax = 140, ay = by - 50;
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(ax, ay); ctx.rotate(k * 1.05 + u * .5); ctx.beginPath(); ctx.ellipse(0, 0, 42, 14, 0, 0, TAU_); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 2.5; ctx.stroke(); const e = u * 4 + k * 2; disco(Math.cos(e) * 42, Math.sin(e) * 14, 4.5, a); ctx.restore(); }
  disco(ax, ay, 9, a * (Math.sin(u * 13) > .7 ? 1 : .6));
  const fx = 140, fy = by + 80; ctx.beginPath(); ctx.moveTo(fx - 12, fy - 60); ctx.lineTo(fx - 12, fy - 30); ctx.lineTo(fx - 36, fy + 20); ctx.quadraticCurveTo(fx, fy + 36, fx + 36, fy + 20); ctx.lineTo(fx + 12, fy - 30); ctx.lineTo(fx + 12, fy - 60); ctx.closePath(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 4; k++) { const q = cic_(u, .8, k / 4); aro(fx - 14 + hash(k, 1) * 28, lerp(fy + 18, fy - 20, q), 3 + k, a * .6 * (1 - q), 2); }
  linea(ax, ay + 16, fx, fy - 60, a * .4, 2.5, [5, 6]);
  // el gato: primero vivo; en el remate, vivo y muerto encimados (se alternan)
  const gx = -70, gy = by + H / 2 - 14, alt = .5 + .5 * Math.sin(u * 7);
  f006_gato_(gx, gy, 1, a * (1 - sup * (1 - alt) * .85), u, false);
  if (sup > 0) f006_gato_(gx - 10, gy, 1, sup * (.15 + .85 * (1 - alt)), u, true);
  if (sup > 0) { mono_('VIVO', -190, by - 150 - 30, sup * (.4 + .6 * alt), 26); mono_('+', -110, by - 180, sup, 30); mono_('MUERTO', -20, by - 180, sup * (.4 + .6 * (1 - alt)), 26); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f006_fermi: [['radar', .15, .3], ['radar', .5, .25], ['ojo', 'm', .3]],
  f006_olbers: [['ascenso', .1, .3], ['descenso', 'm', .3]],
  f006_gemelos: [['despegue', .1, .35], ['tictac', .4, .25], ['golpe', 'm', .3]],
  f006_abuelo: [['flash', .1, .3], ['rasgar', .45, .3], ['glitch', 'm', .35]],
  f006_laplace: [['escaner', .1, .3], ['contador', .4, .25], ['sello', 'm', .3]],
  f006_gato: [['zumbido', .1, .25], ['glitch', 'm', .3], ['puerta', .9, .3]],
});
