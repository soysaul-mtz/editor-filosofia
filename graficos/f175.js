// Gráficos de «7 verdades de los hábitos que NO conoces» (serie filosofía, bloque C, f175).

// flecha circular (↻) centrada en (x, y)
const f175_ciclo = (x, y, r, giro, al, lw = 4) => { if (al <= .003) return; aro(x, y, r, al, lw, giro, giro + 4.8); const an = giro + 4.8, ex = x + Math.cos(an) * r, ey = y + Math.sin(an) * r, tx = -Math.sin(an), ty = Math.cos(an);
  ctx.save(); ctx.fillStyle = fg(al); ctx.beginPath(); ctx.moveTo(ex + tx * r * .5, ey + ty * r * .5); ctx.lineTo(ex - Math.cos(an) * r * .35, ey - Math.sin(an) * r * .35); ctx.lineTo(ex + Math.cos(an) * r * .35, ey + Math.sin(an) * r * .35); ctx.closePath(); ctx.fill(); ctx.restore(); };

// 1 · Piloto automático: el día como un reloj de 12 rebanadas; casi la mitad se marcan con la flechita de «otra vez». Al centro, un monito camina en su círculo de siempre.
G.f175_piloto = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), N = 12, R0 = 120, R1 = 185, rem = d * .6, marca = [0, 1, 3, 5, 6, 9];   // 6 de 12 (casi la mitad)
  for (let i = 0; i < N; i++) { const p = ap(u, .1 + i * .05, .25); if (p <= 0) continue; const a0 = -Math.PI / 2 + i / N * TAU_ + .03, a1 = a0 + TAU_ / N - .06, mk = marca.includes(i), q = mk ? ap(u, d * .25 + marca.indexOf(i) * (rem - d * .25) / 6, .3) : 0;
    ctx.beginPath(); ctx.arc(0, 0, R1, a0, a1); ctx.arc(0, 0, R0, a1, a0, true); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); if (q) { ctx.fillStyle = fg(.3 * a * q); ctx.fill(); } ctx.strokeStyle = fg(a * p); ctx.lineWidth = 4; ctx.stroke();
    if (q > 0) { const am = (a0 + a1) / 2; f175_ciclo(Math.cos(am) * (R0 + R1) / 2, Math.sin(am) * (R0 + R1) / 2, 15 * q, u * 3 + i, a * q, 3.5); } }
  // el monito que da vueltas en su caminito
  const g = u * 1.3; aro(0, 0, 70, a * .35, 3, 0, TAU_, [6, 8]);
  const mx = Math.cos(g) * 70, my = Math.sin(g) * 70; ctx.save(); ctx.translate(mx, my + 30); ctx.scale(.55, .55); monito(0, 0, { a, inc: Math.sin(u * 8) * .12, brazos: .1 }); ctx.restore();
  // remate: la mitad
  const mi = ap(u, rem, .35); if (mi > 0) { aro(0, 0, R1 + 18, a * mi * .6, 3, -Math.PI / 2, -Math.PI / 2 + TAU_ * .5 * eo(P_(u, rem, rem + .6))); mono_('≈ MITAD', 0, R1 + 46, a * mi, 24); }
  } finally { ctx.restore(); }
};

// 2 · El mito de los 21 días: una regla de días; la barra pasa el 21 (tachado) y sigue hasta el 66, donde la plantita por fin está grande.
G.f175_21dias = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), X0 = -200, X1 = 200, D = 80, xd = n => X0 + (X1 - X0) * n / D, y = 150;
  linea(X0, y, X1, y, a * .7, 4); for (let n = 0; n <= D; n += 10) linea(xd(n), y - 8, xd(n), y + 8, a * .5, 3);
  const dia = cuenta(u, .3, d * .8, 66, 0), x = xd(dia);
  rr(X0, y - 14, Math.max(1, x - X0), 28, 10); ctx.fillStyle = fg(.35 * a); ctx.fill(); disco(x, y, 12, a);
  // el 21 tachado
  const m21 = clamp((dia - 15) / 6); mono_('21', xd(21), y + 40, a * m21, 26); tache(xd(21), y + 40, 22, clamp((dia - 26) / 10), a, 6);
  const m66 = ap(u, d * .8, .3); mono_('66', xd(66), y + 40, a * m66, 26); if (m66 > 0) aro(xd(66), y + 40, 30 + 3 * Math.sin(u * 5), a * m66, 4);
  // la plantita crece con los días
  T(String(Math.round(dia)), -110, -95, { z: 96, w: 800, a: a * ap(u, .2) }); mono_('DÍAS', -110, -25, a * ap(u, .3), 24);
  const g = dia / 66, px = x, base = y - 20, h = 40 + 220 * eo(g), sway = Math.sin(u * 2) * 6 * g;
  trazo([[px, base], [px + sway * .5, base - h * .5], [px + sway, base - h]], 1, a, 5);
  const hojas = Math.floor(g * 6); for (let k = 0; k < 6; k++) { const q = clamp(g * 6 - k); if (q <= 0) continue; const hy = base - 25 - k * (h - 30) / 6, s = k % 2 ? 1 : -1, L = 40 * eo(q);
    ctx.save(); ctx.translate(px + sway * (hy - base) / -h, hy); ctx.rotate(s * -.5); ctx.beginPath(); ctx.ellipse(s * L / 2, 0, L / 2, L / 5, 0, 0, TAU_); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  if (m66 > 0) for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u; linea(px + Math.cos(an) * 30, base - h + Math.sin(an) * 30, px + Math.cos(an) * 42, base - h + Math.sin(an) * 42, a * m66 * .6, 3); }
  void hojas;
  } finally { ctx.restore(); }
};

// 3 · Plan si-entonces: arriba la idea vaga (nube con «?») que se tacha; abajo el reloj que da las 7 dispara la flecha y el monito sale caminando.
G.f175_sientonces = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), rem = d * .62, tacha = P_(u, rem, rem + .35);
  // la nube vaga
  const nb = a * lerp(1, .35, eio(tacha)); ctx.save(); ctx.translate(0, -130 + Math.sin(u * 2) * 4); ctx.strokeStyle = fg(nb); ctx.lineWidth = 9; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -u * 20; ctx.beginPath();
  for (const [cx, cy, r] of [[-70, 0, 40], [-20, -20, 48], [40, -10, 44], [80, 10, 32]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU_); } ctx.stroke(); ctx.fillStyle = bg(1); ctx.fill(); ctx.setLineDash([]); T('?', 0, -5, { z: 56, w: 800, a: nb }); ctx.restore();
  tache(0, -140, 50, tacha, a, 8);
  // abajo: reloj → flecha → monito
  const y = 110, giro = lerp(TAU_ * 5.5, TAU_ * 7, eio(P_(u, .2, d * .3))); reloj(-160, y, 58, giro, a);
  mono_('7:00', -160, y + 85, a * ap(u, d * .3), 24);
  const dispara = eo(P_(u, d * .32, d * .5)); flecha(-85, y, 40, y, dispara, a, 6);
  const camina = ap(u, d * .45), mx = lerp(110, 170, eio(P_(u, d * .5, d * .95))); monito(mx, y + 70, { s: 1.2, a: a * camina, inc: Math.sin(u * 9) * .12 * camina, brazos: .2 + .2 * Math.sin(u * 9) });
  for (let k = 0; k < 2; k++) linea(mx - 50 - k * 18, y + 20 + k * 16, mx - 70 - k * 18, y + 20 + k * 16, a * camina * (.5 + .5 * Math.sin(u * 10 + k)), 3);
  palomita(220, -10, 22, P_(u, rem + .2, rem + .5), a, 7);
  } finally { ctx.restore(); }
};

// matraz chico de laboratorio
const f175_matraz = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -18); ctx.lineTo(-6, -6); ctx.lineTo(-16, 14); ctx.lineTo(16, 14); ctx.lineTo(6, -6); ctx.lineTo(6, -18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3 / s; ctx.stroke(); linea(-10, 6, 10, 6, al * .6, 2.5 / s); ctx.restore(); };

// 4 · ¿Se agota la voluntad?: el medidor de gasolina baja a «E» (la idea famosa); luego llegan 23 matraces de laboratorio y el medidor se tacha.
G.f175_tanque = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), rem = d * .45, cy = -20, R = 130;
  // el medidor
  const sube = eio(P_(u, rem, rem + .5)), gy = lerp(cy, -100, sube), gs = lerp(1.1, .85, sube);
  ctx.save(); ctx.translate(0, gy); ctx.scale(gs, gs);
  aro(0, 0, R, a, 6, Math.PI * 1.1, Math.PI * 1.9); for (let k = 0; k <= 4; k++) { const an = Math.PI * (1.1 + k * .2); linea(Math.cos(an) * (R - 16), Math.sin(an) * (R - 16), Math.cos(an) * R, Math.sin(an) * R, a, 4); }
  mono_('E', Math.cos(Math.PI * 1.1) * (R - 40), Math.sin(Math.PI * 1.1) * (R - 40), a, 26); mono_('F', Math.cos(Math.PI * 1.9) * (R - 40), Math.sin(Math.PI * 1.9) * (R - 40), a, 26);
  const ag = Math.PI * lerp(1.85, 1.15, eio(P_(u, .3, rem * .9))) + Math.sin(u * 14) * .015; linea(0, 0, Math.cos(ag) * (R - 22), Math.sin(ag) * (R - 22), a, 6); disco(0, 0, 12, a);
  tache(0, -40, 70, P_(u, d * .82, d * .82 + .35), a, 9);
  ctx.restore();
  // los 23 laboratorios
  for (let i = 0; i < 23; i++) { const c = i % 8, f = Math.floor(i / 8), x = -182 + c * 52, y = 95 + f * 58, s = rebote(u, rem + .1 + i * (d * .35 / 23), .25); if (s <= 0) continue; f175_matraz(x, y + Math.sin(u * 3 + i) * 2, 1.45 * s, a); }
  T('23', 205, -60, { z: 48, w: 800, a: a * ap(u, d * .8) * (.75 + .25 * Math.sin(u * 4)) });
  } finally { ctx.restore(); }
};

// dona con chispitas
const f175_dona = (x, y, r, al) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); disco(x, y, r, .15 * al); aro(x, y, r, al, 5); aro(x, y, r * .35, al, 4); for (let k = 0; k < 7; k++) { const an = k / 7 * TAU_ + .3, rr_ = r * .68; linea(x + Math.cos(an) * rr_ - 5, y + Math.sin(an) * rr_, x + Math.cos(an) * rr_ + 5, y + Math.sin(an) * rr_ + 3, al * .8, 3); } };

// 5 · Lejos de la tentación: el monito suda frente a la dona (gotas y temblor). En la segunda frase se cierra la puerta de la alacena sobre la dona y el monito queda tranquilo.
G.f175_tentacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), cierra = eio(P_(u, m, m + .45)), tranq = ap(u, m + .3);
  // la alacena
  const ax = 100, ay = 20, w = 150, h = 170; rr(ax - w / 2, ay - h / 2, w, h, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  f175_dona(ax, ay + 10 + Math.sin(u * 3) * 3, 46, a * lerp(1, 0, cierra));
  // la puerta que se cierra (gira sobre la bisagra derecha)
  if (cierra > 0) { const ww = w * cierra; rr(ax + w / 2 - ww, ay - h / 2, ww, h, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); disco(ax + w / 2 - ww + 18, ay, 7, a * cierra); }
  // el monito: tenso y luego tranquilo, de espaldas a la alacena
  const tiembla = (1 - tranq) * Math.sin(u * 40) * 3, mx = lerp(-110, -150, tranq);
  monito(mx + tiembla, 150, { s: 1.4, a, brazos: lerp(-.4, .6, tranq) });
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.5, k / 3); disco(mx + 28 + k * 6, 150 - 120 + q * 40, 5, a * (1 - tranq) * (1 - q)); }
  // ojos del monito a la dona (línea punteada) que se corta
  linea(mx + 20, 150 - 105, ax - 50, ay, a * .5 * (1 - cierra), 2.5, [6, 8]);
  palomita(mx, -60, 24, P_(u, m + .4, m + .7), a, 8);
  tache(-20, -100, 18, P_(u, d * .25, d * .25 + .3), a * (1 - tranq), 6);
  } finally { ctx.restore(); }
};

// audífonos
const f175_audif = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); aro(0, 0, 50, al, 6 / s, Math.PI * 1.05, Math.PI * 1.95); for (const sx of [-1, 1]) { rr(sx * 50 - 14, -10, 28, 46, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.stroke(); } ctx.restore(); };
// pesa
const f175_pesa = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); linea(-60, 0, 60, 0, al, 8 / s); for (const sx of [-1, 1]) { rr(sx * 52 - 12, -32, 24, 64, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.stroke(); rr(sx * 74 - 8, -20, 16, 40, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); } ctx.restore(); };

// 6 · Atar tentaciones: los audífonos y la pesa se amarran con una cuerda; salen notitas y la semana se llena de días de gimnasio.
G.f175_atar = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), junta = eio(P_(u, .25, d * .4)), rem = d * .5;
  const hx = lerp(-160, -88, junta), px = lerp(160, 98, junta), y = -40;
  f175_audif(hx, y - 10, 1.1, a); f175_pesa(px, y + 10, 1, a);
  // la cuerda que los amarra (un ocho)
  const cu = eo(P_(u, d * .35, rem)); if (cu > 0) { const cx = (hx + px) / 2, pts = []; for (let i = 0; i <= 60; i++) { const t = -Math.PI / 2 + i / 60 * TAU_; pts.push([cx + Math.cos(t) * 165, y + Math.sin(t) * 78]); } trazo(pts, cu, a * .8, 5); if (cu >= 1) { const k = pulso(u, rem, .3, .3); aro(cx, y - 78, 12 * k, a, 5); linea(cx - 4, y - 70, cx - 18, y - 48, a, 4); linea(cx + 4, y - 70, cx + 18, y - 48, a, 4); } }
  // notitas
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3), nx = hx - 30 + k * 20 + Math.sin(q * 6) * 10, ny = y - 70 - q * 90; const al = a * Math.sin(q * Math.PI) * .9; disco(nx, ny, 8, al); linea(nx + 7, ny, nx + 7, ny - 30, al, 3); linea(nx + 7, ny - 30, nx + 20, ny - 22, al, 3); }
  // la semana
  const D = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], si = [0, 1, 2, 3, 4, 5];
  for (let i = 0; i < 7; i++) { const x = -195 + i * 65, yy = 150, p = ap(u, .2 + i * .04); aro(x, yy, 24, a * p, 4); mono_(D[i], x, yy + 46, a * p * .8, 22);
    if (si.includes(i)) { const q = ap(u, rem + i * (d * .4) / 7, .25); if (q > 0) { disco(x, yy, 24 * q, .25 * a); palomita(x, yy, 12, q, a, 5); } } }
  } finally { ctx.restore(); }
};

// pastel de cumpleaños chico
const f175_pastel = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-26, -10, 52, 30, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke(); linea(0, -10, 0, -26, al, 4 / s); disco(0, -32, 5, al); ctx.restore(); };

// 7 · Borrón y cuenta nueva: una línea de idas al gimnasio que da un brinco cada lunes, cada día 1 y después del cumpleaños. Cada brinco lleva su etiqueta.
G.f175_cuenta = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), X0 = -210, X1 = 210, yB = 130, picos = [[.2, 'LUNES'], [.52, 'DÍA 1'], [.82, '']];
  linea(X0, yB, X1, yB, a * .6, 3); linea(X0, yB, X0, -150, a * .6, 3);
  // pesa chiquita como eje
  const av = eio(P_(u, .15, d * .85)), f = q => { let v = .15 + .05 * Math.sin(q * 30); for (const [pq] of picos) v += .65 * Math.exp(-Math.pow((q - pq) / .03, 2)); return v; };
  const pts = []; for (let i = 0; i <= 120; i++) { const q = i / 120; if (q > av) break; pts.push([X0 + (X1 - X0) * q, yB - 250 * f(q)]); }
  if (pts.length > 1) trazo(pts, 1, a, 5);
  const qn = av, px = X0 + (X1 - X0) * qn, py = yB - 250 * f(qn); disco(px, py, 9, a);
  picos.forEach(([pq, txt], i) => { if (av < pq) return; const s = back(clamp((av - pq) * 10)), x = X0 + (X1 - X0) * pq, top = yB - 250 * f(pq);
    if (txt) { ctx.save(); ctx.translate(x, top - 40); ctx.scale(s, s); rr(-62, -22, 124, 44, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_(txt, 0, 1, a, 22); ctx.restore(); }
    else f175_pastel(x, top - 40, 1.3 * s, a);
    aro(x, top, 16 + 3 * Math.sin(u * 6 + i), a * .5, 3); });
  mono_('GIMNASIO', X0 + 70, -150, a * ap(u, .3), 22); aro(px, py, 18 + 4 * Math.sin(u * 6), a * .4, 3);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f175_piloto: [['pop', .05, .3], ['vuelta', .3, .3], ['acierto', .6, .3]],
  f175_21dias: [['contador', .1, .25], ['tachar', .35, .3], ['acierto', .8, .3]],
  f175_sientonces: [['tictac', .1, .3], ['clic', .32, .3], ['tachar', .62, .3]],
  f175_tanque: [['descenso', .1, .3], ['pop', .5, .3], ['tachar', .82, .35]],
  f175_tentacion: [['latido', .1, .3], ['puerta', 'm', .35]],
  f175_atar: [['cuerda', .35, .3], ['acierto', .6, .3]],
  f175_cuenta: [['subida', .2, .25], ['pop', .52, .3], ['campanilla', .82, .3]],
});
