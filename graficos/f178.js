// Gráficos de «6 verdades de la motivación que NO conoces» (serie filosofía, bloque C, f178).

// llama que parpadea, base en (x, y)
const f178_llama = (x, y, s, al, u) => { if (al <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + .06 * Math.sin(u * 11)));
  const fl = Math.sin(u * 7) * 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -6, -30, -46, -4 + fl * .3, -86); ctx.bezierCurveTo(6 + fl, -56, 34, -40, 26, -14); ctx.bezierCurveTo(22, -2, 10, 0, 0, 0); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.bezierCurveTo(-14, -10, -10, -28, 2 + fl * .2, -44); ctx.bezierCurveTo(14, -26, 14, -10, 0, -4); ctx.fillStyle = fg(.6 * al); ctx.fill(); ctx.restore(); };

// 1 · Las tres necesidades: tres círculos (DECIDIR, CAPAZ, OTROS) que se encienden uno por uno y, donde se cruzan, prende una llama.
G.f178_tres = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), L = ['DECIDIR', 'CAPAZ', 'OTROS'], tt = [d * .5, d * .66, d * .82], D = 92, R = 98;
  L.forEach((txt, i) => { const an = -Math.PI / 2 + i * TAU_ / 3, cx = Math.cos(an) * D + Math.sin(u * 1.3 + i * 2) * 4, cy = 10 + Math.sin(an) * D + Math.cos(u * 1.1 + i) * 4, on = ap(u, tt[i], .35), p = ap(u, .1 + i * .08);
    aro(cx, cy, R, a * p * lerp(.35, 1, on), lerp(3, 5, on), 0, TAU_, on < 1 ? [10, 10] : undefined); if (on > 0) disco(cx, cy, R, .07 * a * on);
    const lx = cx + Math.cos(an) * 46, ly = cy + Math.sin(an) * 46; ctx.save(); ctx.translate(lx, ly); const k = rebote(u, tt[i], .35); ctx.scale(k, k); mono_(txt, 0, 0, a, 24); ctx.restore(); });
  const fz = rebote(u, d * .86, .4); f178_llama(0, 34, 1.05 * fz, a, u);
  } finally { ctx.restore(); }
};

// medalla con listones
const f178_medalla = (x, y, s, al, u) => { if (al <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(u * 2.5) * .08);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 10, 10); ctx.lineTo(sx * 30, 80); ctx.lineTo(sx * 18, 70); ctx.lineTo(sx * 8, 86); ctx.lineTo(sx * -6, 16); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); }
  disco(0, 0, 44, 1, bg(1)); disco(0, 0, 44, .2 * al); aro(0, 0, 44, al, 5); aro(0, 0, 30, al * .7, 3); T('1', 0, 2, { z: 34, w: 800, a: al }); ctx.restore(); };

// 2 · El premio que apaga: un lápiz dibuja feliz en su hoja; llega la medalla; luego dos barras: «ANTES» alta y «DESPUÉS» bajita, y el lápiz casi se detiene.
G.f178_premio = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), baja = eio(P_(u, m, m + .5));
  // la hoja
  const hx = -215, hy = -175, W = 220, Hh = 250; rr(hx, hy, W, Hh, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // el garabato (rápido antes, lento después)
  const tt = u < m ? u * 1.6 : m * 1.6 + (u - m) * .25, f = q => [hx + W / 2 + Math.sin(q * 1.9) * 80 * Math.cos(q * .37), hy + Hh / 2 + Math.sin(q * 2.7 + 1) * 90];
  const pts = []; for (let i = 0; i <= 80; i++) { const q = Math.max(0, tt - 3 + i * 3 / 80); pts.push(f(q)); } trazo(pts, 1, a * .8, 3);
  const [px, py] = f(tt); ctx.save(); ctx.translate(px, py); ctx.rotate(-.6); rr(-8, -86, 16, 76, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(0, 6); ctx.lineTo(8, -10); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill(); ctx.restore();
  // la medalla prometida
  f178_medalla(130, -120, rebote(u, d * .45, .4), a, u);
  // las barras
  const by = 175, bq = ap(u, m - .1); if (bq > 0) { linea(10, by, 235, by, a * bq, 4);
    const h1 = 170 * eo(P_(u, m - .1, m + .3)), h2 = lerp(170, 55, baja) * eo(P_(u, m, m + .3));
    rr(25, by - h1, 60, h1, 6); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    rr(155, by - h2, 60, h2, 6); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    mono_('ANTES', 55, by + 28, a * bq, 22); mono_('DESPUÉS', 185, by + 28, a * bq, 22);
    flecha(232, by - 160, 232, by - 70 + 4 * Math.sin(u * 4), baja, a, 5); }
  } finally { ctx.restore(); }
};

// 3 · La planta del asilo: una regadera riega una maceta; la planta crece y florece, y el monito que estaba agachado se endereza contento.
G.f178_planta = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .68, crece = eo(P_(u, .3, rem)), flor = rebote(u, rem, .45), feliz = eio(P_(u, rem, rem + .5));
  // maceta
  const mx = 70, my = 200; ctx.beginPath(); ctx.moveTo(mx - 70, my - 80); ctx.lineTo(mx + 70, my - 80); ctx.lineTo(mx + 52, my); ctx.lineTo(mx - 52, my); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(mx - 78, my - 80, mx + 78, my - 80, a, 5);
  // tallo, hojas y flor
  const h = 30 + 190 * crece, sw = Math.sin(u * 1.8) * 6, top = [mx + sw, my - 80 - h]; trazo([[mx, my - 80], [mx + sw * .4, my - 80 - h * .5], top], 1, a, 5);
  for (let k = 0; k < 4; k++) { const q = clamp(crece * 4 - k); if (q <= 0) continue; const hy = my - 100 - k * h * .2, s = k % 2 ? 1 : -1, Lh = 46 * eo(q);
    ctx.save(); ctx.translate(mx + sw * (k / 4) * .5, hy); ctx.rotate(s * -.45); ctx.beginPath(); ctx.ellipse(s * Lh / 2, 0, Lh / 2, Lh / 5, 0, 0, TAU_); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  if (flor > 0) { ctx.save(); ctx.translate(top[0], top[1]); ctx.scale(flor, flor); ctx.rotate(u * .4); for (let k = 0; k < 6; k++) { ctx.save(); ctx.rotate(k * TAU_ / 6); ctx.beginPath(); ctx.ellipse(0, -26, 13, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); } disco(0, 0, 13, a); ctx.restore(); }
  // regadera arriba a la derecha con gotas
  const rg = 1 - ap(u, rem, .4), rx = 215, ry = -120, inc = -.35 + .08 * Math.sin(u * 2); if (rg > 0) { ctx.save(); ctx.translate(rx, ry); ctx.rotate(inc); rr(-40, -30, 80, 60, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * rg); ctx.lineWidth = 5; ctx.stroke(); linea(-40, -10, -90, -40, a * rg, 5); aro(40, 0, 22, a * rg, 4, -1.4, 1.4); ctx.restore();
    for (let k = 0; k < 5; k++) { const q = cic_(u, 1.4, k / 5); disco(lerp(rx - 92, mx + 20, q) + k * 4, lerp(ry - 6, my - 90 - h * .3, q), 5, a * rg * (1 - q * .5)); } }
  // el monito: agachado → derecho y contento
  const ox = -150; monito(ox, 200, { s: 1.5, a, inc: lerp(.45, 0, feliz), brazos: lerp(-.6, .9, feliz) });
  for (let k = 0; k < 4; k++) { const q = cic_(u, .8, k / 4), an = -Math.PI / 2 + (k - 1.5) * .5; disco(ox + Math.cos(an) * (130 + q * 40), 80 + Math.sin(an) * (40 + q * 40), 5, a * feliz * (1 - q)); }
  } finally { ctx.restore(); }
};

// 4 · El principio del progreso: un diario cuyas hojas pasan solas (contador hasta 12 000); abajo, una escalera de escalones chiquitos; el puntito sube uno y brilla.
G.f178_progreso = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .68;
  // el diario abierto
  const bx = -95, by = -80, Wp = 105, Hp = 130; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx, by - Hp / 2 + 6); ctx.quadraticCurveTo(bx + s * Wp / 2, by - Hp / 2 - 8, bx + s * Wp, by - Hp / 2); ctx.lineTo(bx + s * Wp, by + Hp / 2); ctx.quadraticCurveTo(bx + s * Wp / 2, by + Hp / 2 - 8, bx, by + Hp / 2 + 6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < 4; k++) linea(bx + s * 18, by - 30 + k * 22, bx + s * (Wp - 18), by - 30 + k * 22, a * .4, 2.5); }
  const hojea = 1 - ap(u, rem, .4), ph = cic_(u, 2.2), wq = Math.cos(ph * Math.PI); if (hojea > 0) { ctx.beginPath(); ctx.moveTo(bx, by - Hp / 2 + 6); ctx.lineTo(bx + wq * Wp, by - Hp / 2 - 10 * Math.sin(ph * Math.PI)); ctx.lineTo(bx + wq * Wp, by + Hp / 2 - 10 * Math.sin(ph * Math.PI)); ctx.lineTo(bx, by + Hp / 2 + 6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * hojea); ctx.lineWidth = 3; ctx.stroke(); }
  T(miles(Math.round(cuenta(u, .2, d * .5, 12000) / 10) * 10), bx, by + 120, { z: 56, w: 800, a: a * ap(u, .2) }); mono_('DIARIOS', bx, by + 166, a * ap(u, .3), 22);
  // la escalera de escalones chiquitos
  const S = 7, x0 = 50, y0 = 190, sw = 28, sh = 22; const pts = [[x0, y0]]; for (let i = 0; i < S; i++) { pts.push([x0 + i * sw, y0 - (i + 1) * sh]); pts.push([x0 + (i + 1) * sw, y0 - (i + 1) * sh]); } trazo(pts, eo(P_(u, .2, .8)), a, 4);
  const paso = 4 + eio(P_(u, rem, rem + .45)), i0 = Math.floor(paso), fr = paso - i0, dx = x0 + (i0 + .5 + fr) * sw, dy = y0 - (i0 + 1) * sh - 14 - Math.sin(fr * Math.PI) * 26;
  disco(dx, dy, 11, a);
  const br = ap(u, rem + .4); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .6, r0 = 22 + 4 * Math.sin(u * 5); linea(dx + Math.cos(an) * r0, dy + Math.sin(an) * r0, dx + Math.cos(an) * (r0 + 16 * br), dy + Math.sin(an) * (r0 + 16 * br), a * br, 3); }
  mono_('+1', dx, dy - 62, a * br, 26);
  } finally { ctx.restore(); }
};

// 5 · Trabajo o vocación: una escoba barre el piso; en la segunda frase aparece la cama del enfermo y una línea de latido une la escoba con un corazón.
G.f178_vocacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), on = ap(u, m, .4), lat = eo(P_(u, m + .1, m + .8));
  // piso y escoba
  linea(-230, 200, 230, 200, a * .5, 3); const ang = Math.sin(u * 3.2) * .3, ex = -140, ey = -90;
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang); linea(0, 0, 0, 230, a, 6); ctx.beginPath(); ctx.moveTo(-14, 222); ctx.lineTo(14, 222); ctx.lineTo(40, 286); ctx.lineTo(-40, 286); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); for (let k = -3; k <= 3; k++) linea(k * 6, 230, k * 11, 282, a * .5, 2); ctx.restore();
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.1, k / 6), px = ex + Math.sin(ang) * -280 + (k - 2.5) * 16 + q * 30 * Math.sign(Math.cos(u * 3.2)), py = 196 - q * 30; disco(px, py, 3.5, a * (1 - q) * .7); }
  // la cama con el enfermo
  if (on > 0) { const cx = 120, cy = 150; ctx.save(); ctx.globalAlpha = on; rr(cx - 100, cy - 20, 200, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(cx - 100, cy - 60, cx - 100, cy + 50, a, 5); linea(cx + 100, cy - 30, cx + 100, cy + 50, a, 5);
    disco(cx - 68, cy - 38, 18, a); rr(cx - 46, cy - 44, 130, 26, 12); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    // el corazón que late
    const hx = 120, hy = -70, k = rebote(u, m, .4) * (1 + .1 * Math.max(0, Math.sin(u * 7))); ctx.save(); ctx.translate(hx, hy); ctx.scale(k * 1.6, k * 1.6); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-34, -6, -22, -34, 0, -16); ctx.bezierCurveTo(22, -34, 34, -6, 0, 18); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    // la línea de latido de la escoba al corazón
    const pts = [], x0 = -110, x1 = 60; for (let i = 0; i <= 40; i++) { const q = i / 40, x = lerp(x0, x1, q), y = lerp(-20, hy, q) + (Math.abs(q - .5) < .1 ? -Math.sin((q - .4) / .2 * TAU_) * 40 : 0); pts.push([x, y]); } trazo(pts, lat, a, 4); }
  } finally { ctx.restore(); }
};

// 6 · Metas claras: flechas sueltas caen sin rumbo alrededor de un «?»; luego aparece la diana y una flecha se clava al centro.
G.f178_metas = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .55, diana = eo(P_(u, rem, rem + .5)), cx = 0, cy = 0;
  // la diana
  for (let k = 4; k >= 1; k--) { const r = 45 * k * diana; if (r <= 0) continue; disco(cx, cy, r, 1, bg(1)); if (k % 2) disco(cx, cy, r, .1 * a); aro(cx, cy, r, a, 4); }
  T('?', cx, cy + 4, { z: 120, w: 800, a: a * (1 - diana) * (.8 + .2 * Math.sin(u * 4)) }); aro(cx, cy, 120 + 6 * Math.sin(u * 2), a * (1 - diana) * .5, 3, 0, TAU_, [8, 12]);
  // flechas sin rumbo
  const sx = [[-200, -125, -.4], [190, -135, .5], [-210, 130, -.9], [200, 150, .9], [70, -185, .1]];
  sx.forEach(([x, y, r], i) => { const p = eo(P_(u, .15 + i * d * .07, .15 + i * d * .07 + .3)), q = 1 - ap(u, rem, .4); if (p <= 0 || q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.globalAlpha = q; flecha(-60, 0, 30, 0, p, a * .7, 4); ctx.restore(); });
  // la flecha que da al centro
  const f = eo(P_(u, rem + .45, rem + .75)); if (f > 0) { const x = lerp(-260, cx, f), y = lerp(-140, cy, f), an = Math.atan2(140, 260), tb = f >= 1 ? Math.sin((u - rem - .75) * 30) * .05 * Math.exp(-(u - rem - .75) * 3) : 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(an + tb); linea(-150, 0, 0, 0, a, 6); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-18, -12); ctx.lineTo(-18, 12); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill(); linea(-150, 0, -170, -14, a, 4); linea(-150, 0, -170, 14, a, 4); linea(-135, 0, -155, -14, a, 4); linea(-135, 0, -155, 14, a, 4); ctx.restore();
    const g = ap(u, rem + .75); for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(cx, cy, 20 + q * 200, a * g * (1 - q) * .6, 3); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f178_tres: [['pop', .5, .3], ['pop', .66, .3], ['encendido', .86, .35]],
  f178_premio: [['papel', .1, .25], ['campanilla', .45, .3], ['descenso', 'm', .3]],
  f178_planta: [['gota', .15, .3], ['ascenso', .4, .25], ['acierto', .68, .3]],
  f178_progreso: [['pagina', .1, .3], ['contador', .2, .25], ['chispa', .68, .35]],
  f178_vocacion: [['viento', .05, .2], ['latido', 'm', .35]],
  f178_metas: [['whoosh', .2, .25], ['flash', .55, .3], ['golpe', .66, .35]],
});
