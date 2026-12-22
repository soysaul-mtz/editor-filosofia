// Gráficos de «7 reglas de Musashi que NO conoces» (serie filosofía, bloque C, f160). Reglas del «Libro de los cinco anillos» (1645).

// katana horizontal: empuñadura a la izquierda, centro en (x, y)
const f160_katana = (x, y, s, a, brillo = .15, rot = 0) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, -9); ctx.quadraticCurveTo(80, -14, 200, -24); ctx.lineTo(214, -26); ctx.quadraticCurveTo(200, -10, 190, -6); ctx.quadraticCurveTo(80, 4, -60, 6); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(brillo * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-62, -1, 7, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  rr(-150, -9, 82, 18, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); for (let k = 0; k < 5; k++) { linea(-142 + k * 16, -9, -134 + k * 16, 9, a * .6, 2.5 / s); linea(-134 + k * 16, -9, -142 + k * 16, 9, a * .6, 2.5 / s); }
  ctx.restore();
};

// 1 · Piensa con rectitud: de la cabeza sale un camino que se enreda y acaba en ✗; en el remate se endereza y llega al blanco.
G.f160_rectitud = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), torcido = eio(P_(u, .25, d * .5)), endereza = eio(P_(u, d * .55, d * .8)), llega = P_(u, d * .78, d * .95);
  // la cabeza que piensa
  const hx = -165, hy = 0; disco(hx, hy, 50, 1, bg(1)); aro(hx, hy, 50, a, 5); disco(hx + 18, hy - 8, 6, a);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); aro(hx, hy, 58 + q * 30, a * .4 * (1 - q), 2.5, -1, 1); }
  // el blanco a la derecha
  const bx = 165, by = 0; for (let k = 0; k < 3; k++) aro(bx, by, 22 + k * 22, a * ap(u, .2) * (k ? .6 : 1), 4); disco(bx, by, 9, a);
  // el camino: torcido → recto
  const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, x = lerp(hx + 60, bx - 20, t), torc = Math.sin(t * 19) * 90 * Math.sin(t * Math.PI) + Math.sin(t * 7 + 1) * 50 * t; pts.push([x, by + torc * (1 - endereza)]); }
  trazo(pts, lerp(torcido * .8, 1, endereza), a, 5);
  if (endereza < .5) { const p = pts[Math.floor(torcido * .8 * 60)]; tache(p[0], p[1] - 70, 22, P_(u, d * .4, d * .52), a * (1 - endereza * 2), 7); }
  if (llega > 0) { flecha(bx - 120, by, bx - 14, by, 1, a, 6); aro(bx, by, 70 + 40 * llega, a * (1 - llega), 4); }
  } finally { ctx.restore(); }
};

// 2 · El camino es entrenar: el martillo golpea la hoja sobre el yunque; los días corren hasta mil y luego hasta diez mil, y la hoja queda pulida.
G.f160_entrenar = (u, d) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .08), mil = d * .42, pule = eio(P_(u, d * .5, d * .9)), per = .42, f = (u % per) / per, golpe = f < .25 ? eo(f / .25) : 1 - eio((f - .25) / .75);
  // el yunque
  ctx.beginPath(); ctx.moveTo(-150, 60); ctx.lineTo(150, 60); ctx.lineTo(110, 100); ctx.lineTo(60, 100); ctx.lineTo(80, 180); ctx.lineTo(-80, 180); ctx.lineTo(-60, 100); ctx.lineTo(-110, 100); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(-120, 200, 120, 200, a * .5, 4);
  // la hoja sobre el yunque
  f160_katana(-20, 46, 1.05, a, lerp(.12, .7, pule));
  if (pule > 0) { const g = cic_(u, .9); ctx.save(); ctx.beginPath(); ctx.rect(-80, 0, 300, 70); ctx.clip(); linea(lerp(-60, 220, g), 20, lerp(-40, 240, g), 60, a * pule, 6); ctx.restore(); }
  // el martillo que sube y baja (para cuando empieza a pulir)
  const forja = 1 - pule, angM = lerp(-.1, -1.1, golpe * forja + (1 - forja) * .8);
  ctx.save(); ctx.translate(200, 40); ctx.rotate(angM); linea(0, 0, -170, 0, a, 7); rr(-215, -32, 60, 64, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  if (f < .3 && forja > .5) for (let k = 0; k < 6; k++) { const an = -Math.PI + k / 5 * Math.PI, q = f / .3; disco(10 + Math.cos(an) * (20 + q * 70), 30 + Math.sin(an) * (20 + q * 60), 4, a * (1 - q)); }
  // los días
  const dias = u < mil ? Math.round(cuenta(u, .2, mil, 1000)) : Math.round(cuenta(u, mil + .1, d * .85, 10000, 1000));
  T(dias.toLocaleString('es-MX'), 0, -150, { z: 78, w: 800, a }); mono_('DÍAS', 0, -88, a * ap(u, .2), 26);
  } finally { ctx.restore(); }
};

// 3 · Conoce otras artes: la katana descansa y el pincel traza un círculo zen; al lado se escribe un pergamino.
G.f160_artes = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), enso = eio(P_(u, .4, d * .7)), escribe = P_(u, d * .45, d * .95);
  f160_katana(-60, -170, 1.0, a, .2 + .1 * Math.sin(u * 3));
  // el círculo zen (ensō) que traza el pincel
  const cx = -70, cy = 60, R = 120, a0 = -1.9, an = a0 + enso * 5.7;
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 40; i++) { const t0 = i / 40, t1 = (i + 1) / 40; if (t0 > enso) break; const g = lerp(18, 6, t0); ctx.strokeStyle = fg(a * lerp(1, .7, t0)); ctx.lineWidth = g; ctx.beginPath(); ctx.arc(cx, cy, R, a0 + t0 * 5.7, a0 + Math.min(t1, enso) * 5.7); ctx.stroke(); } ctx.restore();
  // el pincel en la punta del trazo
  const px = cx + Math.cos(an) * R, py = cy + Math.sin(an) * R, inc = enso >= 1 ? Math.sin(u * 2) * .1 : .35;
  ctx.save(); ctx.translate(px, py); ctx.rotate(inc); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-12, -20, -8, -38); ctx.lineTo(8, -38); ctx.quadraticCurveTo(12, -20, 0, 0); ctx.fillStyle = fg(.8 * a); ctx.fill(); rr(-7, -140, 14, 104, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // el pergamino que se escribe
  const sx = 175, sy = -30; rr(sx - 55, sy - 130, 110, 290, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .3)); ctx.lineWidth = 4; ctx.stroke(); linea(sx - 68, sy - 130, sx + 68, sy - 130, a, 7); linea(sx - 68, sy + 160, sx + 68, sy + 160, a, 7);
  for (let c = 0; c < 3; c++) for (let r = 0; r < 6; r++) { const k = c * 6 + r, q = clamp(escribe * 18 - k); if (q <= 0) continue; const x = sx + 30 - c * 30, y = sy - 100 + r * 40; linea(x - 9 * q, y, x + 9 * q, y + 6, a * .9, 5); if (r % 2) linea(x, y - 10, x, y + 14 * q, a * .9, 4); }
  } finally { ctx.restore(); }
};

// 4 · Ganancia y pérdida: en el cruce de caminos el monito mira a un lado y al otro; elige el del «+».
G.f160_ganancia = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), elige = eio(P_(u, d * .62, d * .95)), duda = (1 - ap(u, d * .6)) * Math.sin(u * 3);
  // los dos caminos desde abajo
  const cam = (s, al) => { ctx.beginPath(); ctx.moveTo(-40, 230); ctx.bezierCurveTo(-40, 120, s * 60, 60, s * 210, -110); ctx.moveTo(40, 230); ctx.bezierCurveTo(40, 130, s * 120, 80, s * 250, -60); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); };
  cam(-1, a * lerp(1, .3, elige)); cam(1, a);
  // los letreros al final de cada camino
  const lb = (x, y, s, al, z) => { disco(x, y, 46, 1, bg(1)); aro(x, y, 46, al, 5); T(s, x, y + 3, { z, w: 800, a: al }); };
  lb(-235, -170, '−', a * lerp(1, .35, elige), 70); lb(235, -170, '+', a, 70);
  if (elige > .8) aro(235, -170, 60 + 30 * cic_(u, 1), a * (1 - cic_(u, 1)) * .6, 3);
  // el monito que pesa las dos opciones y luego camina por el «+»
  const t = elige, x = lerp(0, 200, t), y = lerp(210, -50, t);
  monito(x, y, { s: lerp(1.3, .75, t), a, inc: duda * .25 + t * .3, brazos: Math.abs(duda) * .6 });
  // los ojitos de la duda: flechitas a cada lado
  if (elige < .1) { flecha(-30, 60, -110, 20, ap(u, .3), a * (duda < 0 ? 1 : .3), 4); flecha(30, 60, 110, 20, ap(u, .3), a * (duda > 0 ? 1 : .3), 4); }
  tache(-235, -170, 50, P_(u, d * .62, d * .8), a * .8, 6);
  } finally { ctx.restore(); }
};

// 5 · Mira lo que no se ve: un ojo frente a un biombo; solo asoma la punta de una espada. Su mirada lo atraviesa y revela al que espera detrás.
G.f160_noseve = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), ve = eio(P_(u, d * .35, d * .7));
  // el ojo
  const ex = -195, ey = 0; ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 62, ey); ctx.quadraticCurveTo(ex, ey - 58, ex + 62, ey); ctx.quadraticCurveTo(ex, ey + 58, ex - 62, ey); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.clip(); const mx = 18 + Math.sin(u * 2) * 4; disco(ex + mx, ey, 21, a); disco(ex + mx, ey, 8, 1, bg(1)); ctx.restore();
  // la punta de la espada que asoma por arriba del biombo
  const fx = 75, fy = 175, sw = Math.sin(u * 2) * .05;
  const espada = (al) => { ctx.save(); ctx.translate(fx + 30, fy - 95); ctx.rotate(-.35 + sw); linea(0, 0, 0, -205, al, 5); linea(-16, 0, 16, 0, al, 6); ctx.restore(); };
  espada(a);
  // el biombo de cuatro hojas (relleno negro: tapa lo de atrás)
  const bx = 75, bw = 58, top = -150, bot = 190;
  for (let i = 0; i < 4; i++) { const x = bx - 2 * bw + i * bw; ctx.beginPath(); ctx.moveTo(x, top + (i % 2 ? 10 : 0)); ctx.lineTo(x + bw, top + (i % 2 ? 0 : 10)); ctx.lineTo(x + bw, bot - (i % 2 ? 0 : 10)); ctx.lineTo(x, bot - (i % 2 ? 10 : 0)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 1; k < 4; k++) linea(x + 8, top + 10 + k * 82, x + bw - 8, top + 10 + k * 82, a * .25, 2); }
  // la mirada: rayos que cruzan hacia el biombo
  for (let k = 0; k < 5; k++) { const q = cic_(u, 1.3, k / 5), y = lerp(-60, 60, k / 4); linea(lerp(ex + 70, bx, q), ey + y * q, lerp(ex + 90, bx + 20, q), ey + y * q, a * ap(u, .3) * (1 - q * .5), 3); }
  // rayos X: el que espera detrás aparece punteado encima del biombo
  if (ve > 0) { ctx.save(); ctx.beginPath(); ctx.rect(bx - 2 * bw, lerp(bot, top - 40, ve), 4 * bw, 400); ctx.clip(); ctx.save(); ctx.setLineDash([7, 7]); ctx.lineDashOffset = -u * 20; monito(fx, fy, { s: 1.85, a: a * .95, lw: 4, brazos: .25 }); ctx.restore(); espada(a); ctx.restore();
    const sy = lerp(bot, top - 40, ve); linea(bx - 2 * bw - 10, sy, bx + 2 * bw + 10, sy, a * (1 - ve * .7), 3); }
  if (ve > .9) { aro(fx + 10, fy - 105, 140 + 8 * Math.sin(u * 4), a * (ve - .9) * 10 * .6, 3, 0, TAU_, [10, 9]); T('!', -195, -110, { z: 70, w: 800, a: a * rebote(u, d * .72, .3) }); }
  } finally { ctx.restore(); }
};

// 6 · Cuida lo pequeño: la lupa encuentra la ficha chiquita; al empujarla caen fichas cada vez más grandes.
G.f160_pequeno = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), busca = eio(P_(u, .2, d * .4)), empuja = d * .45, base = 190, N = 6;
  linea(-260, base, 260, base, a * .5, 3);
  // las fichas: de chiquita a enorme
  let x = -215; for (let i = 0; i < N; i++) { const h = 26 * Math.pow(1.48, i), w = h * .22, t0 = empuja + i * (d * .5 / N), q = ei(P_(u, t0, t0 + .22)), ang = q * 1.25;
    ctx.save(); ctx.translate(x + w / 2, base); ctx.rotate(ang); rr(-w / 2, -h, w, h, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((i === 0 ? .7 : .2) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    if (q >= 1 && i === N - 1) for (let k = 0; k < 5; k++) { const p = P_(u, t0 + .22, t0 + .8); linea(x + h + k * 8, base - 6, x + h + 20 + k * 14 * p, base - 20 - k * 6 * p, a * (1 - p), 3); }
    x += h * .62 + 8; }
  // la lupa: busca, encuentra la chiquita y se queda temblando encima
  const lx = lerp(160, -205, busca) + Math.sin(u * 4) * 6 * busca, ly = lerp(-140, base - 70, busca);
  disco(lx, ly, 62, 1, bg(.6)); aro(lx, ly, 62, a, 6); linea(lx + 44, ly - 44, lx + 105, ly - 105, a, 10);
  if (busca > .95) { ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, 58, 0, TAU_); ctx.clip(); ctx.translate(-205 + 3, base); ctx.rotate(ei(P_(u, empuja, empuja + .22)) * 1.25); ctx.scale(2, 2); rr(-3, -26, 6, 26, 2); ctx.restore(); }
  // el dedo que la empuja
  flecha(-290, base - 20, -235, base - 20, P_(u, empuja - .3, empuja), a, 5);
  } finally { ctx.restore(); }
};

// 7 · Nada inútil: un solo corte limpio parte el bambú; en el remate, cada floreo de más se come la barra de energía.
G.f160_inutil = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), corte = eio(P_(u, .4, .65)), cae = eio(P_(u, .65, 1.4)), sobra = P_(u, m, d * .95);
  // el bambú
  const bx = -90, cy = -20; for (let s = 0; s < 2; s++) { const top = s === 0, dx = top ? cae * 60 : 0, dy = top ? cae * 40 : 0, rot = top ? cae * .25 : 0;
    ctx.save(); ctx.translate(bx + dx, cy + dy); ctx.rotate(rot); const y0 = top ? -230 : 10, y1 = top ? -10 : 220; rr(-26, y0, 52, y1 - y0, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    for (let k = 1; k < 3; k++) linea(-26, lerp(y0, y1, k / 3), 26, lerp(y0, y1, k / 3), a * .6, 3); ctx.restore(); }
  // el corte: un solo trazo diagonal
  if (corte > 0) { const g = 1 - P_(u, .65, 1.2); linea(bx - 150, cy + 30, lerp(bx - 150, bx + 150, corte), lerp(cy + 30, cy - 30, corte), a * g, 6); }
  palomita(bx + 110, cy + 140, 20, P_(u, .8, 1.1), a, 6);
  // la barra de energía y los floreos de más
  const ex = 190, ey = -200, segs = 8, gasto = Math.floor(sobra * 6.99);
  rr(ex - 32, ey, 64, 400, 12); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); rr(ex - 12, ey - 16, 24, 14, 4); ctx.stroke();
  for (let i = 0; i < segs; i++) { const vivo = i >= gasto, y = ey + 400 - 12 - (segs - i) * 48 + 48 - 36; if (!vivo) continue; rr(ex - 22, ey + 10 + i * 48, 44, 38, 6); ctx.fillStyle = fg(.7 * a); ctx.fill(); }
  if (sobra > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, 1.4, k / 3), an = q * TAU_ * 1.2; ctx.save(); ctx.setLineDash([8, 8]); aro(bx + Math.cos(k * 2) * 30, cy + 20, 90 + k * 30, a * .5 * (1 - q) * (sobra < 1 ? 1 : 0), 3, an, an + 2.2, [8, 8]); ctx.restore(); }
  if (sobra > 0) mono_('−' + gasto, ex, ey + 440, a, 28);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f160_rectitud: [['tachar', .45, .3], ['whoosh', .6, .3], ['acierto', .85, .3]],
  f160_entrenar: [['metal', .05, .3], ['metal', .25, .3], ['contador', .45, .25], ['campanilla', .6, .3]],
  f160_artes: [['papel', .15, .3], ['rasgar', .5, .2]],
  f160_ganancia: [['pasos', .65, .3], ['acierto', .85, .3]],
  f160_noseve: [['escaner', .3, .3], ['ojo', .7, .35]],
  f160_pequeno: [['tic', .4, .3], ['caida', .5, .35], ['golpe_grave', .9, .35]],
  f160_inutil: [['whoosh', .08, .35], ['caida', .15, .3], ['descenso', 'm', .3]],
});
