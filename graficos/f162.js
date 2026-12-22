// Gráficos de «Las 7 trampas de tu mente que NO conoces» (serie filosofía, bloque C, f162).

// dado visto de frente con sus puntos; giro en radianes
const f162_dado = (x, y, s, giro, n, al) => {
  if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(s, s);
  rr(-40, -40, 80, 80, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.stroke();
  const P = { 1: [[0, 0]], 2: [[-18, -18], [18, 18]], 3: [[-18, -18], [0, 0], [18, 18]], 4: [[-18, -18], [18, -18], [-18, 18], [18, 18]], 5: [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]], 6: [[-18, -20], [18, -20], [-18, 0], [18, 0], [-18, 20], [18, 20]] };
  (P[n] || P[1]).forEach(([px, py]) => disco(px, py, 7, al)); ctx.restore();
};

// 1 · Aversión a la pérdida: en la balanza, perder 100 pesa mucho más que ganar 100.
G.f162_perdida = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), rem = d * .62, cae = eio(P_(u, d * .3, rem)), osc = Math.sin((u - rem) * 9) * Math.exp(-(u - rem) * 2.5) * .06 * (u > rem ? 1 : 0);
  const ang = -.36 * cae + osc + .015 * Math.sin(u * 2), px = 0, py = -60, L = 200;
  // el poste y la base
  linea(px, py, px, 205, a, 6); rr(-90, 200, 180, 22, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - 22, py - 10); ctx.lineTo(px + 22, py - 10); ctx.lineTo(px, py + 20); ctx.closePath(); ctx.fillStyle = fg(.8 * a); ctx.fill();
  // el brazo: izquierda baja
  const lx = px - Math.cos(ang) * L, ly = py - Math.sin(ang) * L, rx = px + Math.cos(ang) * L, ry = py + Math.sin(ang) * L;
  linea(lx, ly, rx, ry, a, 6);
  const plato = (x, y, t, pesa, k) => { const h = 110; linea(x, y, x - 70, y + h, a * .7, 3); linea(x, y, x + 70, y + h, a * .7, 3);
    ctx.beginPath(); ctx.moveTo(x - 85, y + h); ctx.quadraticCurveTo(x, y + h + 55, x + 85, y + h); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    const s = rebote(u, .2 + k * .35, .35); if (s > 0) { ctx.save(); ctx.translate(x, y + h - 30); ctx.scale(s, s); rr(-62, -26, 124, 52, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); T(t, 0, 0, { z: 34, w: 800, a }); ctx.restore(); }
    if (pesa) for (let j = 0; j < 3; j++) { const q = cic_(u, 1.4, j / 3); linea(x - 60 + j * 60, y + h + 40 + q * 40, x - 60 + j * 60, y + h + 60 + q * 40, a * cae * (1 - q) * .7, 4); } };
  plato(lx, ly, '−100', true, 0); plato(rx, ry, '+100', false, 1);
  // cómo se siente: dolor grande, alegría chica
  const late = 1 + .1 * Math.sin(u * 8);
  aro(lx, ly + 80, lerp(30, 110, cae) * late, a * cae * .45, 3, 0, TAU_, [8, 9]);
  aro(rx, ry + 80, 40 * late, a * cae * .25, 2.5, 0, TAU_, [6, 8]);
  } finally { ctx.restore(); }
};

// avión de línea centrado, mirando a la derecha
const f162_avion = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 8); ctx.lineTo(-95, 75); ctx.lineTo(-65, 75); ctx.lineTo(15, 12); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -8); ctx.lineTo(-80, -60); ctx.lineTo(-55, -60); ctx.lineTo(10, -10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 120, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-100, -10); ctx.lineTo(-125, -55); ctx.lineTo(-108, -55); ctx.lineTo(-80, -15); ctx.stroke();
  for (let i = 0; i < 5; i++) disco(-40 + i * 25, -4, 4, al * .7); ctx.restore(); };
// coche de línea, ruedas que giran
const f162_coche = (x, y, s, al, giro) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-90, -30, 180, 50, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(-30, -68); ctx.lineTo(35, -68); ctx.lineTo(58, -30); ctx.stroke(); linea(3, -68, 3, -30, al * .7, 3 / s);
  for (const wx of [-50, 50]) { disco(wx, 22, 20, 1, bg(1)); aro(wx, 22, 20, al, 4 / s); linea(wx, 22, wx + Math.cos(giro) * 16, 22 + Math.sin(giro) * 16, al, 3 / s); } ctx.restore(); };

// 2 · Sesgo de disponibilidad: el avión ocupa toda la memoria (noticias, alarmas); el coche ni se nota… hasta que salen las barras de riesgo.
G.f162_disponibilidad = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), bar = eio(P_(u, m, m + .7));
  // la nube de la memoria
  const cy = -95; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU_, r = 1 + .07 * Math.sin(an * 9 + u * 1.5), x = Math.cos(an) * 245 * r, y = cy + Math.sin(an) * 120 * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.closePath(); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.stroke(); ctx.setLineDash([]);
  // el avión: grande y con alarmas
  const ps = lerp(1.05, .85, bar) * (1 + .04 * Math.sin(u * 6) * (1 - bar));
  f162_avion(-70, cy + Math.sin(u * 2) * 6, ps, a);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.1, k / 3); aro(-70, cy, 90 + q * 80, a * .35 * (1 - q) * (1 - bar * .7), 3); }
  T('!', -205, cy - 40, { z: 54, w: 800, a: a * (1 - bar * .6) * (.6 + .4 * Math.sin(u * 9)) }); T('!', 60, cy - 70, { z: 44, w: 800, a: a * (1 - bar * .6) * (.6 + .4 * Math.sin(u * 9 + 2)) });
  // el coche: chiquito, casi no se ve
  f162_coche(165, cy + 45, .55, a * .55, u * 6);
  // remate: el riesgo real
  const base = 245, hAv = 40 * bar, hCo = 150 * bar;
  linea(-230, base, 230, base, a * ap(u, m - .1), 3);
  rr(-130, base - hAv, 120, Math.max(1, hAv), 8); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a * (bar > .02 ? 1 : 0)); ctx.lineWidth = 4; ctx.stroke();
  rr(10, base - hCo, 120, Math.max(1, hCo), 8); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a * (bar > .02 ? 1 : 0)); ctx.stroke();
  f162_avion(-70, base - hAv - 40, .38, a * bar); f162_coche(70, base - hCo - 30, .5, a * bar, u * 8);
  mono_('RIESGO', 190, base - 20, a * bar, 22);
  } finally { ctx.restore(); }
};

// 3 · Efecto IKEA: las piezas llegan, se arma un librero chueco… y su etiqueta de valor sube.
G.f162_ikea = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), rem = d * .6, arma = P_(u, .2, rem - .3);
  const ox = -70, oy = 30, W = 190, H = 280;
  // las piezas: dos laterales, techo, piso y dos repisas chuecas
  const piezas = [[[ox - W / 2, oy - H / 2], [ox - W / 2 + 4, oy + H / 2], -320, 0], [[ox + W / 2, oy - H / 2 + 6], [ox + W / 2, oy + H / 2], 320, 0],
    [[ox - W / 2, oy - H / 2], [ox + W / 2, oy - H / 2 + 6], 0, -300], [[ox - W / 2 + 4, oy + H / 2], [ox + W / 2, oy + H / 2], 0, 300],
    [[ox - W / 2 + 2, oy - 40], [ox + W / 2, oy - 22], -300, -100], [[ox - W / 2 + 3, oy + 50], [ox + W / 2, oy + 42], 300, 100]];
  piezas.forEach(([p0, p1, dx, dy], i) => { const q = eo(clamp(arma * 6 - i)); if (q <= 0) return; const k = 1 - q; linea(p0[0] + dx * k, p0[1] + dy * k, p1[0] + dx * k, p1[1] + dy * k, a, 7);
    if (q > .97 && q < 1) aro(p0[0], p0[1], 14, a * .5, 2); });
  // tornillos que brillan al apretarse
  [[ox - W / 2, oy - 40], [ox + W / 2, oy - 22], [ox - W / 2, oy + 50], [ox + W / 2, oy + 42]].forEach(([x, y], i) => disco(x, y, 6, a * ap(u, .5 + i * .2)));
  // dos libros chuecos
  if (arma > .9) { rr(ox - 60, oy - 85, 22, 50, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.save(); ctx.translate(ox - 20, oy - 60); ctx.rotate(.2); rr(-10, -26, 20, 50, 3); ctx.stroke(); ctx.restore(); }
  // el desarmador que va y viene
  const dx = ox + W / 2 + 40, dyy = oy + 5 + Math.sin(u * 10) * 6 * (1 - ap(u, rem));
  ctx.save(); ctx.translate(dx, dyy); ctx.rotate(-.5 + Math.sin(u * 10) * .2 * (1 - ap(u, rem))); rr(-10, 0, 20, 60, 8); ctx.fillStyle = fg(.4 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(0, 0, 0, -50, a, 4); ctx.restore();
  // la etiqueta de valor: sube
  const val = eio(P_(u, rem - .2, rem + .4)), tx = 170, ty = -150 + Math.sin(u * 2.5) * 5, s = lerp(.8, 1.35, val) * (1 + .05 * Math.sin(u * 7) * val);
  linea(ox + W / 2 - 5, oy - H / 2 + 4, tx - 30, ty + 10, a * .6, 2.5, [6, 6]);
  ctx.save(); ctx.translate(tx, ty); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -30); ctx.lineTo(50, -30); ctx.lineTo(75, 0); ctx.lineTo(50, 30); ctx.lineTo(-60, 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(52, 0, 5, a);
  T('$', -5, 0, { z: 36, w: 800, a: a * (1 - val) }); T('$$$', -5, 0, { z: 36, w: 800, a: a * val }); ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1, k / 3); flecha(tx + 95, ty + 60 - q * 60, tx + 95, ty + 20 - q * 60, 1, a * val * (1 - q), 4); }
  } finally { ctx.restore(); }
};

// gráfica de pastel: 90 % y 10 %; resalta = 0 (los que viven) o 1 (los que mueren)
const f162_pastel = (x, y, r, al, resalta, saca) => {
  const a0 = -1.57, a1 = a0 + TAU_ * .9;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0, a1); ctx.closePath(); ctx.fillStyle = fg((resalta ? .08 : .45) * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
  const mx = Math.cos(a1 + TAU_ * .05) * saca, my = Math.sin(a1 + TAU_ * .05) * saca;
  ctx.beginPath(); ctx.moveTo(x + mx, y + my); ctx.arc(x + mx, y + my, r, a1, a0 + TAU_); ctx.closePath(); ctx.fillStyle = fg((resalta ? .7 : .08) * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.stroke();
};

// 4 · Efecto de encuadre: el mismo pastel en dos marcos; uno dice «vive», otro «muere»; la palomita se va al primero.
G.f162_encuadre = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), rem = d * .7, giro = .03 * Math.sin(u * 2);
  [[-140, 0, 'VIVE 90%'], [140, 1, 'MUERE 10%']].forEach(([x, k, t]) => { const s = rebote(u, .15 + k * .35, .35); if (s <= 0) return;
    ctx.save(); ctx.translate(x, -40); ctx.rotate(giro * (k ? -1 : 1)); ctx.scale(s, s);
    rr(-104, -130, 208, 260, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(-92, -118, 184, 236, 8); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 2; ctx.stroke();
    f162_pastel(0, -20, 68, a, k, k ? 10 + 8 * Math.sin(u * 5) : 0);
    mono_(t, 0, 85, a, 22); ctx.restore(); });
  T('=', 0, -40, { z: 64, w: 800, a: a * ap(u, .9) * (.7 + .3 * Math.sin(u * 4)) });
  // la decisión: no es igual
  const elige = P_(u, rem, rem + .35);
  palomita(-140, 175, 34, elige, a, 9); tache(140, 175, 30, P_(u, rem + .25, rem + .6), a, 9);
  aro(-140, -40, 150 + 10 * Math.sin(u * 5), a * ap(u, rem + .1) * .4, 3, 0, TAU_, [8, 10]);
  } finally { ctx.restore(); }
};

// monito sentado de lado (mirando a la derecha), cadera en (x, y)
const f162_sentado = (x, y, s, a, inc) => { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tx = Math.sin(inc), ty = -Math.cos(inc), sh = [tx * 44, ty * 44];
  linea(0, 0, tx * 56, ty * 56, a, 5); disco(tx * 74, ty * 74, 15, a);
  linea(0, 0, 40, 0, a, 5); linea(40, 0, 44, 42, a, 5); linea(sh[0], sh[1], sh[0] + 26 + inc * 20, sh[1] + 18, a, 5); ctx.restore(); };

// 5 · Sesgo del statu quo: el sillón de siempre y una puerta abierta con algo mejor; se inclina… y se vuelve a sentar.
G.f162_statuquo = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), rem = d * .62, base = 210, intenta = Math.sin(clamp(P_(u, d * .25, rem)) * Math.PI) * .5;
  linea(-260, base, 260, base, a * .45, 3);
  // la puerta abierta a la derecha con luz y una estrella
  const px = 150; rr(px - 55, base - 230, 110, 230, 6); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - 55, base - 230); ctx.lineTo(px - 105, base - 205); ctx.lineTo(px - 105, base + 10); ctx.lineTo(px - 55, base); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 5; k++) { const an = -2.5 + k * .5; linea(px + Math.cos(an) * 30, base - 120 + Math.sin(an) * 30, px + Math.cos(an) * (50 + 6 * Math.sin(u * 5 + k)), base - 120 + Math.sin(an) * (50 + 6 * Math.sin(u * 5 + k)), a * .6, 3); }
  T('+', px, base - 120, { z: 64, w: 800, a: a * (.7 + .3 * Math.sin(u * 4)) });
  // el camino punteado que nadie toma
  linea(-60, base - 10, px - 110, base - 10, a * lerp(.7, .2, ap(u, rem)), 3, [10, 10]);
  // el sillón
  const sx = -145; rr(sx - 75, base - 170, 40, 170, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(sx - 75, base - 80, 160, 50, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  rr(sx + 50, base - 110, 34, 80, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  linea(sx - 60, base - 30, sx - 60, base, a, 5); linea(sx + 70, base - 30, sx + 70, base, a, 5);
  f162_sentado(sx - 20, base - 82, 1.25, a, intenta + .03 * Math.sin(u * 2));
  // remate: se vuelve a hundir; ondas de «cómodo»
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(sx, base - 60, 90 + q * 70, a * ap(u, rem) * (1 - q) * .35, 3, Math.PI, TAU_); }
  } finally { ctx.restore(); }
};

// 6 · Punto ciego del sesgo: su lupa ve el «!» de cada quien; el suyo, en la espalda, nunca entra.
G.f162_puntociego = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), rem = d * .6, base = 215, mx = -150, gira = eio(P_(u, rem - .2, rem + .4));
  linea(-260, base, 260, base, a * .4, 3);
  monito(mx, base, { s: 1.45, a, brazos: .6 });
  // los otros, con su sesgo
  const otros = [[40, base], [140, base], [235, base]];
  const ang = lerp(-.12, .6, .5 + .5 * Math.sin(u * 1.8)) * (1 - gira) + gira * (-2.3 + .1 * Math.sin(u * 6)), hx = mx + 20, hy = base - 108;
  // el cono de la lupa
  const L = 380, ab = .3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(ang - ab) * L, hy + Math.sin(ang - ab) * L); ctx.lineTo(hx + Math.cos(ang + ab) * L, hy + Math.sin(ang + ab) * L); ctx.closePath(); ctx.fillStyle = fg(.07 * a); ctx.fill();
  // el cono no puede voltear del todo: se topa
  otros.forEach(([x, y], i) => { monito(x, y, { s: 1.05, a: a * ap(u, .15 + i * .1) * .85 });
    const an = Math.atan2(y - 120 - hy, x - hx), dentro = Math.abs(an - ang) < ab + .05 ? 1 : 0, visto = ap(u, .4 + i * .3);
    T('!', x, y - 150 + Math.sin(u * 5 + i) * 4, { z: 48, w: 800, a: a * visto * (dentro ? 1 : .45) }); if (dentro) aro(x, y - 150, 30, a * .7 * visto, 3); });
  // la lupa
  const lx = hx + Math.cos(ang) * 95, ly = hy + Math.sin(ang) * 95; disco(lx, ly, 32, 1, bg(1)); aro(lx, ly, 32, a, 5); linea(hx + Math.cos(ang) * 40, hy + Math.sin(ang) * 40, hx + Math.cos(ang) * 63, hy + Math.sin(ang) * 63, a, 7);
  // el suyo: atrás de su cabeza, fuera del cono
  const px = mx - 70, py = base - 175, late = 1 + .12 * Math.sin(u * 7);
  ctx.save(); ctx.translate(px, py); ctx.scale(late, late); T('!', 0, 0, { z: 56, w: 800, a: a * ap(u, .3) }); ctx.restore();
  aro(px, py, 40, a * ap(u, .3) * .5, 3, 0, TAU_, [6, 7]);
  if (gira > 0) { aro(hx, hy, 95, a * gira * .5, 3, -2.1, -.3, [8, 9]); T('?', mx + 30, base - 250 + 20, { z: 50, w: 800, a: a * ap(u, rem + .3) }); }
  } finally { ctx.restore(); }
};

// 7 · Ilusión de control: avienta los dados; la segunda vez más fuerte… y sale igual de bajo.
G.f162_control = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), base = 200;
  linea(-260, base, 260, base, a * .45, 3);
  const tiro = (t0, t1, fuerza, res, ox) => { const p = P_(u, t0, t1); if (p <= 0) return; const e = eo(p), x = lerp(-110, 120, e) + ox, y = base - 42 - Math.abs(Math.sin(e * Math.PI * (2 + fuerza))) * 120 * (1 - e) * fuerza, g = (1 - e) * 12 * fuerza;
    [0, 1].forEach(k => f162_dado(x + k * 90 - 45, y - k * 10 * (1 - e), 1, g + k, p < 1 ? 1 + Math.floor(hash(Math.floor(u * 10), k, 3) * 6) : res[k], a));
    if (fuerza > 1.2 && p < 1) for (let j = 0; j < 4; j++) linea(x - 95 - j * 10, y - 30 + j * 20, x - 135 - j * 10, y - 30 + j * 20, a * .5 * (1 - e), 3); };
  const t1 = m - .15; if (u < m + .1) tiro(.25, t1, 1, [3, 2], 0); else tiro(m + .1, d * .82, 1.8, [1, 2], -20);
  // quien tira y la barra de fuerza
  const fza = u < m ? eo(P_(u, .1, .3)) * .45 : eo(P_(u, m, m + .3));
  monito(-195, base, { s: 1.3, a, inc: lerp(0, .25, fza) * (u < m ? ap(u, .1) : 1), brazos: lerp(0, 1, fza) });
  rr(-200, -190, 300, 34, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-194, -184, 288 * fza, 22, 7); ctx.fillStyle = fg(.8 * a); ctx.fill();
  mono_('FUERZA', -50, -140, a, 22);
  // el resultado siempre manda el azar
  const fin = ap(u, d * .85); mono_('AZAR', 100, 30 + Math.sin(u * 4) * 4, a * fin, 30);
  aro(100, base - 42, 110 + 8 * Math.sin(u * 6), a * fin * .4, 3, 0, TAU_, [8, 10]);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f162_perdida: [['pop', .1, .25], ['golpe_grave', .6, .4]],
  f162_disponibilidad: [['despegue', .05, .3], ['notificacion', .3, .25], ['subida', 'm', .3]],
  f162_ikea: [['metal', .2, .3], ['metal', .4, .3], ['acierto', .62, .3]],
  f162_encuadre: [['pop', .1, .25], ['pop', .3, .25], ['acierto', .7, .3]],
  f162_statuquo: [['puerta', .05, .3], ['caida', .62, .3]],
  f162_puntociego: [['escaner', .1, .3], ['ojo', .6, .3]],
  f162_control: [['caja', .3, .3], ['whoosh', 'm', .35], ['caja', .8, .3]],
});
