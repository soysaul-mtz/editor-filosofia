// Gráficos de «6 rarezas de la física que NO conoces» (serie filosofía f009, 12 dic 2026).

// Trayectorias del atractor de Lorenz (la «mariposa» del clima): dos arranques casi iguales. Se calculan una vez y no cambian.
const f009_LZ = (() => {
  let a = [1, 1, 1], b = [1.00001, 1, 1]; const s = 10, r = 28, B = 8 / 3, dt = .01, A = [], Bq = [];
  const st = ([x, y, z]) => [x + dt * s * (y - x), y + dt * (x * (r - z) - y), z + dt * (x * y - B * z)];
  for (let i = 0; i < 2000; i++) { a = st(a); b = st(b); A.push([a[0] * 10, -(a[2] - 27) * 7.4]); Bq.push([b[0] * 10, -(b[2] - 27) * 7.4]); }
  return [A, Bq];
})();
// mariposa chiquita (alas 0..1)
function f009_mariposa_(x, y, s, flap, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx * (.25 + .75 * flap), 1);
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.bezierCurveTo(26, -56, 76, -50, 64, -10); ctx.bezierCurveTo(58, 4, 24, 4, 0, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(32, 6, 56, 32, 38, 46); ctx.bezierCurveTo(22, 56, 6, 32, 0, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, 6, 5, 26, 0, 0, TAU_); ctx.fillStyle = fg(a); ctx.fill(); linea(-2, -18, -12, -36, a, 2.5); linea(2, -18, 12, -36, a, 2.5);
  ctx.restore();
}
// sol y nube de tormenta
function f009_sol(x, y, s, a, u) { if (a <= .003) return; disco(x, y, 20 * s, a); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u * .8; linea(x + Math.cos(an) * 30 * s, y + Math.sin(an) * 30 * s, x + Math.cos(an) * 42 * s, y + Math.sin(an) * 42 * s, a, 3.5); } }
function f009_nube(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-44, 14); ctx.bezierCurveTo(-60, 14, -60, -14, -38, -14); ctx.bezierCurveTo(-34, -40, 4, -44, 12, -22); ctx.bezierCurveTo(30, -34, 56, -20, 46, 0); ctx.bezierCurveTo(60, 4, 56, 16, 44, 14); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const fl = Math.sin(u * 7) > .2 ? 1 : .35; trazo([[4, 18], [-8, 40], [6, 40], [-6, 64]], 1, a * fl, 4); ctx.restore();
}

// 1 · El efecto mariposa: dos caminos que arrancan casi en el mismo punto y terminan en lados opuestos (uno con sol, otro con tormenta).
G.f009_mariposa = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), rem = ap(u, m, .35), [A, B] = f009_LZ;
  // el dibujo completo del atractor, tenue
  ctx.save(); ctx.beginPath(); for (let i = 200; i < 2000; i += 2) { const [x, y] = A[i]; i === 200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = fg(.09 * a); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // los dos viajeros con su estela
  const k = Math.floor(lerp(200, 1990, P_(u, .2, d)));
  for (const [T_, aa] of [[A, 1], [B, .65]]) { const pts = []; for (let i = Math.max(200, k - 260); i <= k; i += 2) pts.push(T_[i]); trazo(pts, 1, a * aa, aa === 1 ? 4.5 : 3.5); disco(T_[k][0], T_[k][1], 9, a); }
  // la mariposa que lo empezó todo, al arranque
  f009_mariposa_(A[200][0] - 10, A[200][1] - 20, .9, .5 + .5 * Math.sin(u * 14), a * (1 - .5 * rem));
  // remate: sol en un ala, tormenta en la otra
  f009_sol(-150, -120, 1.1 * rebote(u, m, .4), rem, u); f009_nube(150, -125, 1.1 * rebote(u, m + .15, .4), rem, u);
  T('?', 0, 175 + Math.sin(u * 4) * 5, { z: 90 * rebote(u, m + .4, .4), w: 800, a: ap(u, m + .4) });
  } finally { ctx.restore(); }
};

// 2 · La doble rendija: partículas una por una; en la pantalla salen franjas de onda. Si un ojo vigila, solo quedan dos montones.
G.f009_rendija = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = ap(u, m, .35), ex = -235, wx = -60, sx = 130;
  // el cañoncito
  rr(ex - 30, -24, 60, 48, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(ex + 30, 0, ex + 46, 0, a, 6);
  // la pared con dos rendijas
  for (const [y0, y1] of [[-230, -60], [-30, 30], [60, 230]]) linea(wx, y0, wx, y1, a, 7);
  // la pantalla
  linea(sx, -230, sx, 230, a * .8, 4);
  // partículas en vuelo (una a la vez)
  const per = .32, n = Math.floor(u / per), q = (u / per) % 1;
  const ojo = u >= m, yHit = (i, vig) => { for (let t = 0; t < 12; t++) { const y = (hash(i, t, 1) - .5) * 440; if (vig) { const g = Math.exp(-((Math.abs(y) - 45) ** 2) / 1300); if (hash(i, t, 2) < g) return y; } else { const env = Math.exp(-(y * y) / 26000), fr = Math.cos(y / 26) ** 2; if (hash(i, t, 2) < env * fr) return y; } } return 0; };
  { const vig = ojo, slit = hash(n, 5) < .5 ? -45 : 45, yh = yHit(n, vig), x = q < .5 ? lerp(ex + 46, wx, q * 2) : lerp(wx, sx, (q - .5) * 2), y = q < .5 ? lerp(0, slit, q * 2) : lerp(slit, yh, (q - .5) * 2);
    disco(x, y, 6, a); if (!vig && q < .5) { aro(wx, slit, 20 + q * 30, a * .3, 2); } }
  // los impactos acumulados
  const nA = Math.floor(Math.min(u, m) / per), nB = Math.floor(Math.max(0, u - m) / per * 2.2);
  for (let i = 0; i < Math.min(160, nA * 8); i++) { const yy = yHit(i + 1000, false); disco(sx + 12 + hash(i, 9) * 26, yy, 4.5, a * .9 * (1 - rem * .9)); }
  for (let i = 0; i < Math.min(160, nB * 8); i++) { const yy = yHit(i + 5000, true); disco(sx + 12 + hash(i, 8) * 26, yy, 4.5, a * .9); }
  // la curva del patrón, que crece con los impactos (franjas antes, dos montones después)
  const cA = clamp(nA / 9) * (1 - rem), cB = clamp(nB / 9);
  for (const [c, vig] of [[cA, false], [cB, true]]) { if (c <= .01) continue; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const y = -220 + i / 120 * 440; const v = vig ? Math.exp(-((Math.abs(y) - 45) ** 2) / 1300) : Math.exp(-(y * y) / 26000) * Math.cos(y / 26) ** 2; ctx.lineTo(sx + 50 + v * 70 * c, y); } ctx.strokeStyle = fg(a * .9); ctx.lineWidth = 4; ctx.stroke(); }
  // remate: el ojo que vigila las rendijas
  if (rem > 0) { const oy = -150, ox = wx + 70, ab = .6 + .4 * Math.sin(u * 2); ctx.save(); ctx.translate(ox, oy); ctx.scale(rebote(u, m, .4), rebote(u, m, .4)); ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(0, -40 * ab, 46, 0); ctx.quadraticCurveTo(0, 40 * ab, -46, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 4.5; ctx.stroke(); disco(-6, 2, 12, rem); ctx.restore();
    ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = fg(rem * .45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox - 20, oy + 30); ctx.lineTo(wx + 6, -50); ctx.moveTo(ox - 20, oy + 30); ctx.lineTo(wx + 6, 45); ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// fantasmita de sábana
function f009_fantasma(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, 40); ctx.lineTo(-40, -10); ctx.bezierCurveTo(-40, -60, 40, -60, 40, -10); ctx.lineTo(40, 40);
  for (let i = 0; i < 4; i++) { const x0 = 40 - i * 20, w = Math.sin(u * 6 + i) * 5; ctx.quadraticCurveTo(x0 - 10, 52 + w, x0 - 20, 40); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  disco(-13, -12, 6, a); disco(13, -12, 6, a); aro(0, 10, 7, a, 3); ctx.restore();
}

// 3 · El entrelazamiento: dos partículas lejísimos, con flechas que giran sin decidirse; mides una (↑) y la otra cae en ↓ al instante.
G.f009_entrelazados = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), med = d * .38, fija = eio(P_(u, med, med + .2)), rem = ap(u, m, .35), L = -160, R = 160, y = 30;
  // el lazo ondulado entre las dos
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 60; i++) { const k = i / 60, x = lerp(L + 60, R - 60, k); ctx.lineTo(x, y + Math.sin(k * 14 - u * 5) * 16 * (1 - fija * .6)); } ctx.setLineDash([8, 8]); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  // cada partícula: esfera con flecha que gira (indefinida) y luego se fija
  for (const [x, dir] of [[L, -1], [R, 1]]) {
    aro(x, y, 76, a, 5); ctx.save(); ctx.beginPath(); ctx.arc(x, y, 72, 0, TAU_); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.restore();
    const giro = u * 6 + (dir > 0 ? Math.PI : 0), an = lerp(giro, dir < 0 ? -Math.PI / 2 : Math.PI / 2, fija);
    flecha(x - Math.cos(an) * 52, y - Math.sin(an) * 52, x + Math.cos(an) * 52, y + Math.sin(an) * 52, 1, a, 7);
    if (fija < 1) for (let k = 1; k < 4; k++) { const an2 = giro - k * .35; linea(x - Math.cos(an2) * 48, y - Math.sin(an2) * 48, x + Math.cos(an2) * 48, y + Math.sin(an2) * 48, a * (1 - fija) * (.3 - k * .07), 4); }
    if (fija > 0) { const q = P_(u, med, med + .6); aro(x, y, 80 + q * 60, a * (1 - q) * .8, 4); }
  }
  // la lupa que mide la de la izquierda
  const lq = eio(P_(u, .2, med)), lx = lerp(L - 60, L - 20, lq), ly = lerp(230, 140, lq);
  aro(lx, ly, 34, a, 5); linea(lx - 24, ly + 24, lx - 60, ly + 60, a, 7);
  mono_('AQUÍ', L - 20, -88, a * .8, 24); mono_('LEJÍSIMOS', R, -88, a * .8, 24);
  // remate: el fantasma que «actúa a distancia»
  f009_fantasma(0, -160 + Math.sin(u * 2.5) * 10, 1.4 * rebote(u, m, .45), rem, u);
  } finally { ctx.restore(); }
};

// 4 · La incertidumbre: un subibaja con DÓNDE y VELOCIDAD. Si la nube se encoge (sabes dónde), las flechas se abren (no sabes qué tan rápido), y al revés.
G.f009_incertidumbre = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), k = .5 + .5 * Math.sin((u - .3) * 2.1 - 1.2) * ap(u, .3, .6);   // 0 = sabes dónde, 1 = sabes qué tan rápido
  const px = -40, py = -60, rPos = lerp(12, 120, k), abre = lerp(.05, 1.3, 1 - k);
  // la nube de «dónde podría estar»
  for (let i = 0; i < 90; i++) { const an = hash(i, 1) * TAU_, r = Math.sqrt(hash(i, 2)) * rPos, w = .5 + .5 * Math.sin(u * 5 + i); disco(px + Math.cos(an) * r + Math.sin(u * 3 + i) * 3, py + Math.sin(an) * r * .85, 4, a * w * .8); }
  aro(px, py, rPos + 12, a * .5, 3.5, 0, TAU_, [8, 9]); disco(px, py, 12, a * (1 - k));
  // las flechas de «qué tan rápido»
  for (let i = 0; i < 5; i++) { const an = (i - 2) / 2 * abre * .85, L = 170 + 12 * Math.sin(u * 4 + i); flecha(px + rPos * .3, py, px + rPos * .3 + Math.cos(an) * L, py + Math.sin(an) * L, 1, a * (i === 2 ? 1 : .5 + .25 * (1 - k)), i === 2 ? 6 : 4); }
  // el subibaja
  const inc = lerp(-.2, .2, k), y0 = 175, L2 = 230;
  ctx.beginPath(); ctx.moveTo(-34, y0 + 66); ctx.lineTo(0, y0); ctx.lineTo(34, y0 + 66); ctx.closePath(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  const cx = Math.cos(inc) * L2, cy = Math.sin(inc) * L2; linea(-cx, y0 - cy, cx, y0 + cy, a, 8); disco(0, y0, 9, a);
  for (const s2 of [-1, 1]) { const x = s2 * cx * .82, y = y0 + s2 * cy * .82; rr(x - 42, y - 64, 84, 60, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); }
  mono_('DÓNDE', -150, y0 + 90, a * .9, 26); mono_('VELOCIDAD', 150, y0 + 90, a * .9, 26);
  } finally { ctx.restore(); }
};

// 5 · La flecha del tiempo: un péndulo va y viene igual hacia los dos lados… luego un huevo cae, se rompe y no se vuelve a armar.
G.f009_flecha = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), fuera = 1 - ap(u, m - .1, .35);
  // el péndulo reversible y las dos flechas
  if (fuera > 0) { const an = Math.sin(u * 3) * .7, px = 0, py = -200, L = 260, bx = px + Math.sin(an) * L, by = py + Math.cos(an) * L;
    linea(-80, py, 80, py, a * fuera, 5); linea(px, py, bx, by, a * fuera, 4); disco(bx, by, 26, 1, bg(1)); aro(bx, by, 26, a * fuera, 5); disco(bx, by, 10, a * fuera * .6);
    const sw = Math.sin(u * 3); flecha(-30, 150, -190, 150, 1, a * fuera * (sw < 0 ? 1 : .35), 5); flecha(30, 150, 190, 150, 1, a * fuera * (sw > 0 ? 1 : .35), 5); }
  // el huevo: cae, se rompe
  if (rem > 0) { const cae = ei(P_(u, m, m + .5)), roto = u > m + .5, ey = lerp(-200, 125, cae), mesa = 185;
    linea(-240, mesa, 240, mesa, rem * .7, 4);
    if (!roto) { ctx.save(); ctx.translate(0, ey); ctx.rotate(u * 2); ctx.beginPath(); ctx.ellipse(0, 0, 44, 58, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * rem); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    else { const q = eo(P_(u, m + .5, m + 1.1));
      for (let i = 0; i < 7; i++) { const an = Math.PI + (i + .5) / 7 * Math.PI, r = 30 + q * (50 + hash(i, 1) * 110), x = Math.cos(an) * r, y = mesa - 14 + Math.sin(an) * r * .25; ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i, 2) * 3 + q * 2 * (hash(i, 3) - .5)); ctx.scale(1.6, 1.6); trazo([[-14, 0], [-6, -10], [2, -2], [12, -12], [16, 2]], 1, rem, 3.5); ctx.restore(); }
      ctx.beginPath(); ctx.ellipse(0, mesa - 2, 40 + q * 80, 9 + q * 6, 0, 0, TAU_); ctx.fillStyle = fg(.25 * rem); ctx.fill(); disco(0, mesa - 8, 20, rem * .8);
      // el intento de rebobinar: las piezas tiemblan, pero no regresan
      const rb = ap(u, m + 1.1); if (rb > 0) { const rx = 0, ry = -120; aro(rx, ry, 60, rb, 5); trazo([[rx + 30, ry - 24], [rx - 2, ry], [rx + 30, ry + 24]], 1, rb, 5, true); trazo([[rx + 2, ry - 24], [rx - 30, ry], [rx + 2, ry + 24]], 1, rb, 5, true); tache(rx, ry, 72, P_(u, m + 1.3, m + 1.6), rb, 7); } }
    flecha(-200, -250 + 30, 200, -250 + 30, eio(P_(u, m, m + .5)), rem * .8, 5); }
  } finally { ctx.restore(); }
};

// 6 · Los muchos mundos: tu camino se divide en dos, y otra vez, y otra… en cada punta hay un «tú».
G.f009_mundos = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), nivel = P_(u, .2, m) * 4, y0 = 212, dy = 79;
  const ramas = (x, y, lv, w) => {
    if (lv >= 4) return; const q = clamp(nivel - lv); if (q <= 0) return;
    for (const s of [-1, 1]) { const x2 = x + s * w, y2 = y - dy; const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push([lerp(x, x2, eio(k)), lerp(y, y2, k)]); } trazo(pts, q, a * (1 - lv * .12), 5 - lv * .6);
      if (q >= 1) { disco(x2, y2, 6 - lv, a); ramas(x2, y2, lv + 1, w / 2); } }
    disco(x, y, 9 - lv * 1.5, a); aro(x, y, 9 - lv * 1.5 + 10 * cic_(u, 1.2, lv * .3), a * .5 * (1 - cic_(u, 1.2, lv * .3)), 2);
  };
  ramas(0, y0, 0, 140);
  monito(0, y0 + 58, { s: .75, a });
  // en las puntas, monitos chicos que saludan
  const puntas = []; (function p(x, y, lv, w) { if (lv === 4) { puntas.push([x, y]); return; } for (const s of [-1, 1]) p(x + s * w, y - dy, lv + 1, w / 2); })(0, y0, 0, 140);
  const ver = ap(u, m - .2, .4); puntas.forEach(([x, y], i) => monito(x, y - 4, { s: .42 * ver, a: ver * (.6 + .4 * Math.sin(u * 4 + i)), brazos: Math.sin(u * 6 + i) * .8 }));
  // remate: uno eres tú… y el otro también
  if (rem > 0) { const [x1, y1] = puntas[5], [x2, y2] = puntas[12]; aro(x1, y1 - 20, 32, rem, 4); aro(x2, y2 - 20, 32, rem, 4);
    mono_('TÚ', x1, y1 + 30, rem, 24); mono_('¿TÚ?', x2, y2 + 30, ap(u, m + .4), 24); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f009_mariposa: [['viento', .1, .3], ['ascenso', .5, .25], ['golpe', 'm', .3]],
  f009_rendija: [['tic', .2, .25], ['contador', .4, .25], ['ojo', 'm', .35]],
  f009_entrelazados: [['zumbido', .1, .25], ['flash', .38, .35], ['viento', 'm', .3]],
  f009_incertidumbre: [['resorte', .3, .3], ['resorte', .7, .3]],
  f009_flecha: [['tictac', .1, .25], ['caida', 'm', .3], ['cristal', .59, .4], ['error', .7, .25]],
  f009_mundos: [['encendido', .1, .25], ['ascenso', .4, .25], ['pop', 'm', .35]],
});
