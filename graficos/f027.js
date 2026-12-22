// Gráficos de «6 lecciones de la naturaleza que NO conoces» (serie filosofía f027, 12 dic 2026).

// trazo de un camino (lista de puntos) con el estilo actual
function f027_camino(pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); }

// ciervo de perfil, cabeza hacia −x, patas en (x, y). cab: 0 = comiendo (cabeza abajo), 1 = alerta
function f027_ciervo(x, y, s, a, fase, cab, dir = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sw = Math.sin(fase) * 9;
  for (const [px, k] of [[-24, 1], [-16, -1], [20, -1], [28, 1]]) linea(px, -40, px + sw * k, 0, a, 4);
  ctx.beginPath(); ctx.ellipse(0, -50, 38, 16, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const hx = lerp(-58, -54, cab), hy = lerp(-14, -92, cab);
  linea(-30, -58, hx + 6, hy + 6, a, 5);
  ctx.beginPath(); ctx.ellipse(hx, hy, 13, 8, lerp(.9, -.3, cab), 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  // cuernos
  const cx = hx + 4, cy = hy - 7, g = lerp(1.2, 0, cab);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(g); linea(0, 0, 10, -26, a, 3); linea(5, -13, -6, -24, a, 2.5); linea(8, -21, 18, -30, a, 2.5); linea(0, 0, 18, -20, a * .8, 3); ctx.restore();
  linea(36, -56, 44, -64, a, 4);
  ctx.restore();
}

// lobo de perfil, cabeza hacia +x, patas en (x, y)
function f027_lobo(x, y, s, a, fase, aulla = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sw = Math.sin(fase) * 10;
  for (const [px, k] of [[-30, 1], [-22, -1], [24, -1], [32, 1]]) linea(px, -36, px + sw * k, 0, a, 4.5);
  // cola
  ctx.beginPath(); ctx.moveTo(-44, -48); ctx.quadraticCurveTo(-74, -44 + Math.sin(fase * .5) * 6, -80, -20); ctx.strokeStyle = fg(a); ctx.lineWidth = 7; ctx.stroke();
  // cuerpo
  ctx.beginPath(); ctx.moveTo(-46, -50); ctx.quadraticCurveTo(-10, -66, 34, -60); ctx.lineTo(46, -46); ctx.quadraticCurveTo(10, -26, -40, -32); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // cabeza (sube al aullar)
  ctx.save(); ctx.translate(40, -58); ctx.rotate(-aulla * .8);
  ctx.beginPath(); ctx.moveTo(-6, 6); ctx.lineTo(6, -16); ctx.lineTo(12, -26); ctx.lineTo(18, -14); ctx.lineTo(44, -6); ctx.lineTo(44, 2); ctx.lineTo(10, 12); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  disco(18, -6, 3, a); ctx.restore();
  ctx.restore();
}

// 1 · Los lobos de Yellowstone: el lobo llega, los ciervos dejan la orilla y los árboles crecen; remate: una onda sale del lobo y todo late.
G.f027_lobos = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .1), gy = 60;
  // el río
  for (let k = 0; k < 3; k++) { const y = 110 + k * 34, pts = []; for (let i = 0; i <= 30; i++) { const x = -260 + i * 520 / 30; pts.push([x, y + Math.sin(x * .03 - u * 3 + k) * 6]); }
    f027_camino(pts); ctx.strokeStyle = fg(a * (.6 - k * .15)); ctx.lineWidth = 3.5; ctx.stroke(); }
  linea(-260, gy, 260, gy, a * .8, 4);
  // los árboles de la orilla: crecen cuando los ciervos se van
  const arb = [-40, 50, 140, 225], ondaR = eo(P_(u, m, m + 1)) * 330, wx = lerp(-330, -175, eo(P_(u, .15, d * .32)));
  arb.forEach((x, k) => { const h = eio(P_(u, d * .45 + k * .12, m + k * .08)), late = Math.hypot(x - wx, gy - 60 - (-50)) < ondaR ? pulso(u, m + Math.hypot(x - wx, 60) / 330, .35, .14) : 1;
    linea(x, gy, x, gy - 14, a, 5); if (h <= 0) return;
    ctx.save(); ctx.translate(x, gy); ctx.scale(late, late); linea(0, 0, 0, -110 * h, a, 5); linea(0, -60 * h, -20 * h, -82 * h, a, 3.5); linea(0, -70 * h, 22 * h, -92 * h, a, 3.5);
    disco(0, -128 * h, 40 * h, 1, bg(1)); disco(0, -128 * h, 40 * h, .15 * a); aro(0, -128 * h, 40 * h, a, 4); ctx.restore(); });
  // los ciervos: comen la orilla y se van cuando llega el lobo
  const huye = eio(P_(u, d * .3, d * .62));
  [[20, 0], [110, 1.3], [190, 2.4]].forEach(([x0, f], k) => {
    const x = x0 + huye * (70 + k * 15), y = gy, al = a * (1 - huye * .88), cab = clamp(P_(u, d * .25, d * .33) * 1) , fase = huye > 0 && huye < 1 ? u * 12 + f : Math.sin(u * 2 + f) * .2;
    const come = (1 - cab) * (.5 + .5 * Math.sin(u * 5 + f));
    f027_ciervo(x, gy, 1.05, al, fase, cab * .9 + come * .1); });
  // el lobo llega y aúlla
  const trota = P_(u, .15, d * .32), aulla = eio(P_(u, d * .32, d * .42)) * (1 - eio(P_(u, d * .65, d * .75)));
  f027_lobo(wx, gy, 1.25, a, trota > 0 && trota < 1 ? u * 13 : 0, aulla);
  for (let k = 0; k < 3; k++) aro(wx + 70, gy - 140, 20 + k * 16 + cic_(u, 1.4) * 10, a * aulla * (.6 - k * .15), 3, -2.4, -1.2);
  // remate: la onda que lo mueve todo
  if (u > m) { for (let k = 0; k < 2; k++) { const r = ondaR - k * 60; if (r > 0) aro(wx, gy - 40, r, a * (1 - r / 330) * .6, 4, 0, TAU_, [12, 12]); } }
  // pájaros que vuelven
  for (let k = 0; k < 3; k++) { const q = ap(u, m + .3 + k * .12, .4), bx = 40 + k * 70 + Math.sin(u * 1.5 + k) * 20, by = -170 - k * 18 + Math.sin(u * 2 + k) * 8, w = Math.sin(u * 9 + k * 2) * 8;
    if (q > 0) { trazo([[bx - 16, by - w], [bx, by], [bx + 16, by - w]], 1, a * q, 3.5); } }
  } finally { ctx.restore(); }
};

// punto sobre un segmento
const f027_seg = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

// hormiga chiquita en (x, y) mirando a «an»
function f027_hormiga(x, y, an, s, a, fase) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  for (const k of [-1, 0, 1]) { const w = Math.sin(fase + k) * 3; linea(k * 5, 0, k * 5 + w, -9, a, 1.8); linea(k * 5, 0, k * 5 - w, 9, a, 1.8); }
  disco(-9, 0, 5, a); disco(0, 0, 3.6, a); disco(8, 0, 4, a); linea(10, -2, 16, -6, a, 1.6); linea(10, 2, 16, 6, a, 1.6);
  ctx.restore();
}

// 2 · El hormiguero: corte de un hormiguero con hormigas que caminan sin jefe; la reina no da órdenes (globo tachado); remate: la red se vuelve un cerebro y corren impulsos.
G.f027_hormiguero = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1);
  const N = [[0, -150], [0, -80], [-170, -40], [165, -30], [-110, 75], [100, 70], [0, 175]];
  const E = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6], [4, 5]];
  const CH = [[1, 34, 20], [2, 42, 24], [3, 40, 22], [4, 40, 22], [5, 42, 22], [6, 56, 30]];
  // la tierra y el montículo
  ctx.beginPath(); ctx.moveTo(-260, -150); ctx.lineTo(-90, -150); ctx.quadraticCurveTo(0, -225, 90, -150); ctx.lineTo(260, -150); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 14; k++) disco(-240 + hash(k, 1) * 480, -120 + hash(k, 2) * 330, 2.5, a * .25);
  // la red: borde y hueco
  const red = eio(P_(u, .05, .6));
  for (const pase of [0, 1]) {
    ctx.strokeStyle = pase ? bg(1) : fg(a); ctx.lineCap = 'round';
    for (const [i, j] of E) { const q = f027_seg(N[i], N[j], red); ctx.lineWidth = pase ? 16 : 24; ctx.beginPath(); ctx.moveTo(N[i][0], N[i][1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    for (const [i, rx, ry] of CH) { ctx.beginPath(); ctx.ellipse(N[i][0], N[i][1], (rx + (pase ? 0 : 4)) * red, (ry + (pase ? 0 : 4)) * red, 0, 0, TAU_); ctx.fillStyle = pase ? bg(1) : fg(a); ctx.fill(); }
  }
  // remate: la red se enciende como neuronas
  const mente = ap(u, m, .4);
  if (mente > 0) { for (let k = 0; k < 10; k++) { const e = E[k % E.length], q = cic_(u, .9 + hash(k, 5) * .5, hash(k, 6)), p = f027_seg(N[e[0]], N[e[1]], k % 2 ? q : 1 - q); disco(p[0], p[1], 9, a * mente); disco(p[0], p[1], 18, a * mente * .2); }
    // el contorno de un cerebro alrededor
    ctx.save(); ctx.beginPath(); for (let i = 0; i <= 80; i++) { const th = i / 80 * TAU_, r = 1 + .05 * Math.sin(th * 9 + u * 2), x = Math.cos(th) * 228 * r, y = 25 + Math.sin(th) * 190 * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.closePath(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 20; ctx.strokeStyle = fg(a * mente * .8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    linea(0, -170, 0, 230, a * mente * .25, 3, [6, 10]); }
  // las hormigas: cada una sigue su túnel, nadie las dirige
  for (let k = 0; k < 14; k++) { const e = E[k % E.length], va = k % 2, q = cic_(u, .28 + hash(k, 3) * .2, hash(k, 4)), t = va ? q : 1 - q, p = f027_seg(N[e[0]], N[e[1]], t), an = Math.atan2(N[e[1]][1] - N[e[0]][1], N[e[1]][0] - N[e[0]][0]) + (va ? 0 : Math.PI);
    f027_hormiga(p[0], p[1], an, 1.05, a * ap(u, .3 + k * .03), u * 20 + k); }
  // la reina, grande, en su cámara
  f027_hormiga(0, 177, Math.sin(u * 1.2) * .15, 2.3, a, u * 3);
  // su globo de diálogo: sin órdenes
  const gl = ap(u, d * .18, .3);
  if (gl > 0) { ctx.save(); ctx.translate(120, 165); ctx.scale(rebote(u, d * .18, .35), rebote(u, d * .18, .35));
    rr(-42, -36, 84, 62, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * gl); ctx.lineWidth = 4; ctx.stroke();
    linea(-30, 18, -52, 34, a * gl, 4); T('!', 0, 8, { z: 46, w: 800, a: a * gl * (1 - mente * .5) });
    tache(0, -5, 22, P_(u, d * .28, d * .38), a * gl, 6); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · El pulpo: la cabeza y ocho brazos; las neuronas se llenan, dos tercios en los brazos; remate: cada brazo se mueve por su cuenta y toca algo distinto.
G.f027_pulpo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), solo = eio(P_(u, m, m + .5)), hy = -120 + Math.sin(u * 1.6) * 6;
  const brazos = [];
  for (let k = 0; k < 8; k++) {
    const base = lerp(-2.65, -.49, k / 7) + Math.PI, bx = Math.cos(base) * 48 * 1.2, by = hy + 60;
    const ritmo = lerp(u * 2.2, u * (1.4 + hash(k, 7) * 2.4) + k * 1.7, solo), amp = lerp(.25, .55, solo), pts = [];
    for (let i = 0; i <= 22; i++) { const s = i / 22, an = base + Math.sin(ritmo - s * 3) * amp * s, L = 220 + hash(k, 8) * 30;
      const prev = pts.length ? pts[pts.length - 1] : [bx, by]; pts.push(i ? [prev[0] + Math.cos(an) * L / 22, prev[1] + Math.sin(an) * L / 22] : [bx, by]); }
    brazos.push(pts); }
  // brazos: borde grueso que se adelgaza
  for (const pts of brazos) for (let i = 1; i < pts.length; i++) { const s = i / pts.length; linea(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], a, lerp(16, 3, s)); }
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = bg(1); for (const pts of brazos) for (let i = 1; i < pts.length - 3; i++) { const s = i / pts.length; ctx.lineWidth = lerp(9, 1, s); ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); } ctx.restore();
  // las neuronas de los brazos (dos tercios)
  const llena = P_(u, .3, m * .9);
  brazos.forEach((pts, k) => { for (let i = 2; i < 19; i += 2) { const q = (k * 9 + i) / 80; if (q > llena) continue; disco(pts[i][0], pts[i][1], 3.4, a * (.7 + .3 * Math.sin(u * 6 + i + k))); } });
  // remate: cada punta toca algo por su cuenta
  brazos.forEach((pts, k) => { const p = pts[pts.length - 1], q = cic_(u, .8 + hash(k, 9) * .6, hash(k, 10)); if (solo > 0) aro(p[0], p[1], 8 + q * 26, a * solo * (1 - q), 3); });
  // la cabeza (tapa la raíz de los brazos)
  ctx.beginPath(); ctx.ellipse(0, hy - 30, 82, 100, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (const s of [-1, 1]) { aro(s * 34, hy + 30, 15, a, 4); disco(s * 34 + Math.sin(u * .9) * 4, hy + 32, 6.5, a); }
  // las neuronas de la cabeza (un tercio)
  for (let k = 0; k < 9; k++) { if (k / 26 > llena) continue; disco(-40 + hash(k, 11) * 80, hy - 90 + hash(k, 12) * 90, 3.4, a * (.7 + .3 * Math.sin(u * 5 + k))); }
  // el letrero 2/3
  const r = ap(u, m * .6, .3); T('2/3', 205, -150, { z: 64 * rebote(u, m * .6, .35), w: 800, a: a * r });
  mono_('BRAZOS', 205, -100, a * r, 22);
  } finally { ctx.restore(); }
};

// 4 · El moho y los trenes: avena puesta como el mapa de Tokio; el moho crece desde el centro, luego se queda solo con los mejores caminos; remate: encima calza el mapa de los trenes.
G.f027_moho = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), M = d * .62;
  const C = [[0, 0], [-150, -150], [-30, -175], [120, -150], [210, -60], [180, 70], [220, 170], [80, 180], [-40, 120], [-150, 170], [-220, 40], [-200, -60], [60, -60], [-90, -40], [100, 60], [-80, 30]];
  const E = [[0, 12], [0, 13], [0, 14], [0, 15], [12, 2], [12, 3], [12, 4], [13, 11], [13, 1], [1, 2], [2, 3], [3, 4], [4, 5], [14, 5], [5, 6], [6, 7], [14, 7], [7, 8], [8, 9], [15, 8], [15, 10], [10, 11], [9, 10]];
  // el marco del mapa
  rr(-260, -232, 520, 464, 22); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.stroke();
  // primero: el moho se riega por todas partes (manchas que crecen desde el centro)
  const crece = eio(P_(u, .2, M * .7)), poda = eio(P_(u, M * .6, M));
  for (let k = 0; k < 60; k++) { const an = hash(k, 1) * TAU_, r = (40 + hash(k, 2) * 230) * crece, x = Math.cos(an) * r, y = Math.sin(an) * r * .85, al = a * (1 - poda) * .35;
    if (al <= .003) continue; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(x * .5 + Math.sin(k) * 40, y * .5 + Math.cos(k) * 40, x, y); ctx.strokeStyle = fg(al); ctx.lineWidth = 2.5; ctx.stroke(); }
  // luego: se queda con los caminos buenos, que engordan
  E.forEach(([i, j], k) => { const q = clamp(crece * 1.4 - Math.hypot(C[j][0], C[j][1]) / 300); if (q <= 0) return; const p = f027_seg(C[i], C[j], q);
    const g = lerp(3, 8, poda) * (1 + .1 * Math.sin(u * 4 + k)); linea(C[i][0], C[i][1], p[0], p[1], a * lerp(.5, 1, poda), g); });
  // la avena (cada ciudad)
  C.forEach(([x, y], k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(hash(k, 3) * 3); ctx.beginPath(); ctx.ellipse(0, 0, k ? 12 : 22, k ? 8 : 15, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); });
  disco(0, 0, 9 * (1 + .15 * Math.sin(u * 4)), a);
  // lo que fluye por la red
  if (poda > .5) E.forEach(([i, j], k) => { const q = cic_(u, .7, hash(k, 4)), p = f027_seg(C[i], C[j], q); disco(p[0], p[1], 4.5, a * (poda - .5) * 2); });
  // remate: el mapa de los trenes calza encima
  const tren = ap(u, M, .35);
  if (tren > 0) { ctx.save(); ctx.translate(8, 8); E.forEach(([i, j], k) => { const q = P_(u, M + k * .02, M + .4 + k * .02); if (q > 0) { const p = f027_seg(C[i], C[j], q); linea(C[i][0], C[i][1], p[0], p[1], a * .8, 3, [12, 9]); } }); ctx.restore();
    mono_('TOKIO', 0, 218, a * tren, 24); palomita(205, -190, 26, P_(u, M + .45, M + .75), a, 7); }
  } finally { ctx.restore(); }
};

// abeja chiquita mirando a «an»
function f027_abeja(x, y, an, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  const w = Math.sin(u * 50) * .35;
  for (const k of [-1, 1]) { ctx.save(); ctx.rotate(k * (1.2 + w)); ctx.beginPath(); ctx.ellipse(10, 0, 14, 7, 0, 0, TAU_); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(-4, 0, 18, 11, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  for (const sx of [-12, -3, 6]) linea(sx, -9, sx, 9, a, 3.5);
  disco(17, 0, 7, a); ctx.restore();
}

// 5 · La danza de las abejas: en el panal una abeja baila un ocho; su línea apunta hacia la flor; remate: la flecha sale del panal a la flor y cae la medalla.
G.f027_abejas = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), cx = -95, cy = 10, ang = -1.05;   // dirección del baile (y de la flor)
  // el panal
  const R = 26; for (let r = -5; r <= 5; r++) for (let c = -4; c <= 4; c++) { const x = cx + c * R * 1.5, y = cy + r * R * 1.732 + (c % 2 ? R * .866 : 0); if (Math.hypot(x - cx, (y - cy) * 1.1) > 175) continue;
    ctx.beginPath(); for (let i = 0; i < 6; i++) { const t = i / 6 * TAU_; ctx.lineTo(x + Math.cos(t) * R * .92, y + Math.sin(t) * R * .92); } ctx.closePath(); ctx.strokeStyle = fg(a * ap(u, .05 + Math.hypot(x - cx, y - cy) / 900) * .35); ctx.lineWidth = 2.5; ctx.stroke(); }
  // el sol y la flor
  disco(200, -200, 24, a); for (let k = 0; k < 8; k++) { const t = k / 8 * TAU_ + u * .5; linea(200 + Math.cos(t) * 34, -200 + Math.sin(t) * 34, 200 + Math.cos(t) * 46, -200 + Math.sin(t) * 46, a * .8, 3); }
  const fx = cx + Math.cos(ang) * 330, fy = cy + Math.sin(ang) * 330 + 90, fl = fx > 240 ? 240 : fx;
  const FX = 205, FY = 140; linea(FX, FY + 20, FX, FY + 95, a, 4); for (let k = 0; k < 6; k++) { const t = k / 6 * TAU_ + Math.sin(u * 2) * .1; disco(FX + Math.cos(t) * 20, FY + Math.sin(t) * 20, 13, 1, bg(1)); aro(FX + Math.cos(t) * 20, FY + Math.sin(t) * 20, 13, a, 3.5); } disco(FX, FY, 10, a);
  // el ocho del baile: recta (meneo) y vuelta por un lado y por el otro
  const dir = Math.atan2(FY - cy, FX - cx), L = 120, c = cic_(u, .55), vuelta = Math.floor(u * .55) % 2 ? 1 : -1;
  const p0 = [cx - Math.cos(dir) * L / 2, cy - Math.sin(dir) * L / 2], p1 = [cx + Math.cos(dir) * L / 2, cy + Math.sin(dir) * L / 2];
  ctx.save(); ctx.setLineDash([8, 10]); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + Math.cos(dir + s * Math.PI / 2) * 34, cy + Math.sin(dir + s * Math.PI / 2) * 34, L / 2, 40, dir, 0, TAU_); ctx.strokeStyle = fg(a * .3); ctx.lineWidth = 2.5; ctx.stroke(); } ctx.restore();
  linea(p0[0], p0[1], p1[0], p1[1], a * .6, 3);
  let bx, by, ban;
  if (c < .5) { const q = c / .5, men = Math.sin(u * 45) * 7; bx = lerp(p0[0], p1[0], q) + Math.cos(dir + Math.PI / 2) * men; by = lerp(p0[1], p1[1], q) + Math.sin(dir + Math.PI / 2) * men; ban = dir + Math.sin(u * 45) * .3; }
  else { const q = (c - .5) / .5, t = Math.PI * q, ox = cx + Math.cos(dir + vuelta * Math.PI / 2) * 34, oy = cy + Math.sin(dir + vuelta * Math.PI / 2) * 34;
    const lx = Math.cos(t) * L / 2, ly = vuelta * -Math.sin(t) * 40 * -1; bx = ox + Math.cos(dir) * lx - Math.sin(dir) * ly; by = oy + Math.sin(dir) * lx + Math.cos(dir) * ly; ban = dir + Math.PI + vuelta * (q - .5) * 2; }
  f027_abeja(bx, by, ban, 1.7, a, u);
  // remate: la dirección descifrada
  const des = P_(u, m, m + .5);
  if (des > 0) { ctx.save(); ctx.setLineDash([12, 10]); ctx.lineDashOffset = -u * 30; linea(p1[0], p1[1], lerp(p1[0], FX - 30, des), lerp(p1[1], FY - 22, des), a, 4); ctx.restore(); flecha(lerp(p1[0], FX - 30, Math.max(0, des - .15)), lerp(p1[1], FY - 22, Math.max(0, des - .15)), lerp(p1[0], FX - 30, des), lerp(p1[1], FY - 22, des), 1, a, 5); }
  // la medalla del Nobel
  const md = ap(u, m + .45, .3);
  if (md > 0) { const k = rebote(u, m + .45, .4), mx = -205, my = 175 + Math.sin(u * 2) * 4; ctx.save(); ctx.translate(mx, my); ctx.scale(k, k); ctx.rotate(Math.sin(u * 1.5) * .08);
    linea(-14, -90, 0, -46, a, 6); linea(14, -90, 0, -46, a, 6); disco(0, 0, 46, 1, bg(1)); disco(0, 0, 46, .18 * a); aro(0, 0, 46, a, 5); aro(0, 0, 34, a * .6, 2.5); mono_('NOBEL', 0, 7, a, 22); ctx.restore(); }
  } finally { ctx.restore(); }
};

// medusa: campana y tentáculos. late = contracción (0 a 1); vida: 1 joven, 0 vieja
function f027_medusa(x, y, s, a, u, vida) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const late = .5 + .5 * Math.sin(u * 4), w = lerp(78, 66, late * vida), h = lerp(70, 82, late * vida);
  for (let k = 0; k < 7; k++) { const x0 = -w * .8 + k * w * 1.6 / 6, L = lerp(60, 190, vida) * (.8 + hash(k, 1) * .4), pts = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push([x0 + Math.sin(u * 2.5 - t * 5 + k) * 14 * t * vida + (1 - vida) * t * 20 * (k - 3) / 3, 4 + t * L]); }
    trazo(pts, 1, a * lerp(.4, .8, vida), 3); }
  ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w, -h * 1.3, w, -h * 1.3, w, 0);
  for (let k = 0; k < 8; k++) { const x0 = w - k * 2 * w / 8, x1 = w - (k + 1) * 2 * w / 8; ctx.quadraticCurveTo((x0 + x1) / 2, 14, x1, 0); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(lerp(.06, .2, vida) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -h * .45, w * .45, h * .3, 0, 0, TAU_); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

// 6 · La medusa inmortal: la medusa adulta late, envejece, se hunde y se vuelve pólipo; de él sale una nueva; remate: la flecha del ciclo y un monito que pregunta.
G.f027_medusa = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), vieja = eio(P_(u, m * .2, m * .55)), baja = eio(P_(u, m * .45, m * .8)), pol = ap(u, m * .72, .3), nace = eio(P_(u, m * .85, m + .9));
  // el fondo
  linea(-250, 225, 250, 225, a * .7, 4);
  // la medusa vieja: se encoge, se hunde y desaparece al volverse pólipo
  const al = a * (1 - pol) * lerp(1, .55, vieja);
  f027_medusa(-20 + Math.sin(u * 1.3) * 12, lerp(-110, 130, baja) + Math.sin(u * 2) * 8, lerp(1.25, .95, vieja), al, u, 1 - vieja);
  // el pólipo en el fondo
  if (pol > 0) { const px = -20, py = 225, k = pol * 1.6; const pa = a * (1 - nace * .75); linea(px, py, px, py - 70 * k, pa, 6); ctx.beginPath(); ctx.moveTo(px - 24 * k, py - 70 * k); ctx.quadraticCurveTo(px, py - 50 * k, px + 24 * k, py - 70 * k); ctx.strokeStyle = fg(pa); ctx.lineWidth = 5; ctx.stroke();
    for (let j = -2; j <= 2; j++) linea(px + j * 10 * k, py - 72 * k, px + j * 16 * k + Math.sin(u * 4 + j) * 4, py - 100 * k, pa * .8, 3); }
  // la medusa nueva, joven, sube
  if (nace > 0) f027_medusa(-20 + Math.sin(u * 1.6) * 10, lerp(120, -80, nace), lerp(.3, 1, nace), a * ap(u, m * .85, .3), u * 1.3, 1);
  // remate: la flecha del ciclo
  const ci = P_(u, m * .85, m + .4);
  if (ci > 0) { const R = 255, a0 = -1.2, a1 = a0 + ci * 5.2; aro(-20, 40, R, a * .7, 4, a0, a1, [14, 10]); const ex = -20 + Math.cos(a1) * R, ey = 40 + Math.sin(a1) * R, tg = a1 + Math.PI / 2;
    linea(ex, ey, ex - Math.cos(tg - .5) * 24, ey - Math.sin(tg - .5) * 24, a, 5); linea(ex, ey, ex - Math.cos(tg + .5) * 24, ey - Math.sin(tg + .5) * 24, a, 5); }
  // y tú
  const yo = ap(u, m, .3);
  monito(200, 225, { s: 1.15, a: a * yo, brazos: Math.sin(u * 2) * .1 });
  T('?', 200, 90 + Math.sin(u * 3) * 5, { z: 70 * rebote(u, m + .15, .35), w: 800, a: a * ap(u, m + .15) });
  // burbujas
  for (let k = 0; k < 6; k++) { const q = cic_(u, .35, hash(k, 2)); aro(-230 + hash(k, 3) * 120 + Math.sin(u * 2 + k) * 6, 220 - q * 420, 5 + hash(k, 4) * 5, a * (1 - q) * .6, 2); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f027_lobos: [['pasos', .05, .3], ['viento', .35, .25], ['ascenso', 'm', .35]],
  f027_hormiguero: [['pasos', .1, .2], ['tachar', .3, .3], ['encendido', 'm', .35]],
  f027_pulpo: [['burbujas', .1, .3], ['subida', .35, .25], ['resorte', 'm', .3]],
  f027_moho: [['zumbido', .15, .25], ['tijeras', .45, .25], ['acierto', .64, .35]],
  f027_abejas: [['zumbido', .05, .3], ['whoosh', 'm', .25], ['campana', .85, .35]],
  f027_medusa: [['burbujas', .1, .3], ['descenso', .3, .25], ['vuelta', 'm', .35]],
});
