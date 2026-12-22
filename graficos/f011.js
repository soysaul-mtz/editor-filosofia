// Gráficos de «Las 6 paradojas del infinito que NO conoces» (serie filosofía f011, 12 dic 2026).

// 1 · La serie de Grandi: 1 − 1 + 1 − 1… La suma brinca entre 1 y 0 para siempre; según cómo agrupes, da 0 o da 1.
G.f011_grandi = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), m2 = lerp(m, d, .45), g0 = ap(u, m, .3) * sal(u, m2, .25), g1 = ap(u, m2, .3);
  // la fórmula, que se va escribiendo
  const tok = ['1', '−', '1', '+', '1', '−', '1', '+', '…'], fx = i => -196 + i * 49, fy = -196;
  for (let i = 0; i < tok.length; i++) { const k = ap(u, .15 + i * (m * .7 / tok.length), .2); T(tok[i], fx(i), fy + (1 - k) * 12, { z: 54, w: 800, a: a * k }); }
  // agrupar de una forma: (1−1)+(1−1) → 0 + 0 ;  de otra: 1+(−1+1)+(−1+1…) → 1
  const llave = (i0, i1, al, txt) => { if (al <= .003) return; const x0 = fx(i0) - 18, x1 = fx(i1) + 18, y = fy + 40;
    ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y - 8); ctx.quadraticCurveTo(x0, y + 6, (x0 + x1) / 2, y + 6); ctx.quadraticCurveTo(x1, y + 6, x1, y - 8); ctx.stroke(); ctx.restore();
    mono_(txt, (x0 + x1) / 2, y + 30, al, 26); };
  llave(0, 2, g0, '0'); llave(4, 6, g0, '0');
  if (g1 > 0) { ctx.save(); ctx.strokeStyle = fg(g1); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(fx(0), fy + 2, 34, 0, TAU_); ctx.stroke(); ctx.restore(); llave(1, 4, g1, '0'); llave(5, 8, g1, '0'); }
  // la gráfica: la suma va 1, 0, 1, 0… y el punto brinca sin parar
  const L1 = -40, L0 = 150, X0 = -230, dx = 34, N = 12;
  linea(X0 - 20, L1, 250, L1, a * .35, 2.5, [8, 10]); linea(X0 - 20, L0, 250, L0, a * .35, 2.5, [8, 10]);
  mono_('1', X0 - 44, L1, a, 30); mono_('0', X0 - 44, L0, a, 30);
  const pts = []; for (let i = 0; i <= N; i++) pts.push([X0 + i * dx, i % 2 ? L0 : L1]);
  const pv = eio(P_(u, .3, m * .95)); trazo(pts, pv, a, 4.5);
  const f = Math.min(N - .001, pv * N + (u > m * .95 ? 0 : 0)), i0 = Math.floor(f), k = f - i0;
  // el punto sigue brincando al final, entre las dos alturas
  const vivo = u > m * .95, bx = vivo ? X0 + N * dx : lerp(pts[i0][0], pts[i0 + 1][0], k), by = vivo ? lerp(L1, L0, .5 + .5 * Math.sin(u * 7)) : lerp(pts[i0][1], pts[i0 + 1][1], k);
  disco(bx, by, 12, a); aro(bx, by, 20 + 6 * Math.sin(u * 7), a * .5, 3);
  // remate: los dos finales posibles, a la derecha
  const cx = 236; for (const [y, al, s] of [[L0, ap(u, m, .3), '0'], [L1, ap(u, m2, .3), '1']]) { if (al <= 0) continue;
    const r = 34 * (al > .99 ? pulso(u, y === L0 ? m : m2, .35, .15) : rebote(u, y === L0 ? m : m2, .4)); disco(cx, y, r, 1, bg(1)); aro(cx, y, r, al, 4.5); T(s, cx, y + 2, { z: 40, w: 800, a: al }); }
  T('?', cx, (L0 + L1) / 2 + Math.sin(u * 4) * 5, { z: 70 * rebote(u, lerp(m2, d, .4), .4), w: 800, a: ap(u, lerp(m2, d, .4)) });
  } finally { ctx.restore(); }
};

// libro abierto: dos hojas; llenas = cuánto lleva escrito (0..2)
function f011_libro(x, y, s, a, llenas, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(sx * 60, -84, sx * 130, -76); ctx.lineTo(sx * 130, 84); ctx.quadraticCurveTo(sx * 60, 76, 0, 90); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); }
  linea(0, -70, 0, 90, a, 4);
  for (let p = 0; p < 2; p++) { const q = clamp(llenas - p), x0 = p ? 16 : -116; mono_(p ? 'DÍA 2' : 'DÍA 1', x0 + 50, -46, a * .9, 22);
    for (let i = 0; i < 6; i++) { const w = clamp(q * 6 - i); if (w > 0) linea(x0, -16 + i * 18, x0 + 92 * w * (i % 3 === 2 ? .6 : 1), -16 + i * 18, a * .75, 3.5); } }
  ctx.restore();
}

// 2 · Tristram Shandy: el calendario vuela (730 días) mientras el libro apenas llega al día 2. Con vida infinita: ∞ y ✓.
G.f011_shandy = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), rem = ap(u, m, .35), esc = eio(P_(u, .3, m));
  // el calendario que se deshoja rápido
  const cx = 150, cy = -90, dias = Math.round(cuenta(u, .3, m, 730, 1));
  rr(cx - 80, cy - 70, 160, 150, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(cx - 80, cy - 70, 160, 38, 14); ctx.fillStyle = fg(.22 * a); ctx.fill();
  for (const sx of [-40, 40]) { linea(cx + sx, cy - 88, cx + sx, cy - 56, a, 6); }
  T(String(u > m ? 730 + Math.floor((u - m) * 40) : dias), cx, cy + 26, { z: 46, w: 800, a });
  mono_('DÍAS', cx, cy + 108, a * .85, 24);
  // hojas que salen volando
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.6, k / 4); if (u < .3) continue; ctx.save(); ctx.translate(cx + 40 + q * 120, cy - 40 - q * 60 + q * q * 140); ctx.rotate(q * 3 + k);
    rr(-22, -18, 44, 36, 5); ctx.strokeStyle = fg(a * (1 - q) * .8); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  // el libro, que apenas avanza
  f011_libro(-110, 110, 1.05, a, esc * 2, u);
  // la pluma escribiendo
  const pq = esc * 2, pg = Math.min(1, Math.floor(pq)), ln = Math.floor((pq - pg) * 6) % 6, px = -110 + (pg ? 16 : -116) * 1.05 + 70 + Math.sin(u * 9) * 18, py = 110 + (-16 + ln * 18) * 1.05;
  ctx.save(); ctx.translate(px, py); ctx.rotate(-.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(14, -60, 40, -110); ctx.quadraticCurveTo(18, -70, 0, 0); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore();
  // la flecha de la distancia que crece
  // remate: vida infinita → ∞ y, al final, ✓ (Russell: cada día acaba escrito)
  if (rem > 0) { ctx.save(); ctx.translate(-110, -95); const s = 1.6 * rebote(u, m, .45); ctx.scale(s, s);
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * TAU_; pts.push([40 * Math.sin(t) / (1 + Math.cos(t) ** 2) * 1.6, 40 * Math.sin(t) * Math.cos(t) / (1 + Math.cos(t) ** 2) * 1.6]); }
    trazo(pts, P_(u, m, m + .6), rem, 5); const q = cic_(u, .5), i = Math.floor(q * 60); disco(pts[i][0], pts[i][1], 5, rem); ctx.restore(); }
  palomita(150, 115, 34, P_(u, lerp(m, d, .6), lerp(m, d, .6) + .35), 1, 9);
  } finally { ctx.restore(); }
};

// 3 · La lámpara de Thomson: prendida, apagada, prendida… cada vez en la mitad del tiempo. Al llegar al minuto: ?
G.f011_lampara = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), s = P_(u, .25, m), p = 1 - Math.pow(2, -s * 11), rem = ap(u, m, .3);
  const kk = Math.floor(-Math.log2(Math.max(1e-6, 1 - p))), on = u > m ? (Math.sin(u * 60) > 0 ? 1 : 0) : (kk % 2 === 0 ? 1 : 0);
  const bx = 0, by = -50, R = 105;
  // bombilla grande
  ctx.save(); ctx.beginPath(); ctx.arc(bx, by, R, Math.PI * .78, Math.PI * .22); ctx.lineTo(bx + 40, by + R + 30); ctx.lineTo(bx - 40, by + R + 30); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((on ? .38 : .04) * a * (u > m ? .6 : 1)); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 3; i++) { rr(bx - 42, by + R + 32 + i * 16, 84, 12, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  trazo([[bx - 24, by + 60], [bx - 24, by + 10], [bx - 8, by - 10], [bx + 8, by + 10], [bx + 24, by - 10], [bx + 24, by + 60]], 1, a * (on ? 1 : .4), 4);
  if (on) for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + .3; linea(bx + Math.cos(an) * (R + 18), by + Math.sin(an) * (R + 18), bx + Math.cos(an) * (R + 44), by + Math.sin(an) * (R + 44), a * .8, 4); }
  // la línea de tiempo: 0 → 1 MIN, con los cortes en la mitad, la cuarta, la octava…
  const X0 = -240, X1 = 240, ty = 205; linea(X0, ty, X1, ty, a * .4, 3);
  for (let k = 0; k < 11; k++) { const x0 = lerp(X0, X1, 1 - Math.pow(2, -k)), x1 = lerp(X0, X1, Math.min(p, 1 - Math.pow(2, -k - 1))); if (x1 <= x0) break; if (k % 2 === 0) linea(x0, ty, x1, ty, a, 9); linea(x0, ty - 16, x0, ty + 16, a * .7, 3); }
  mono_('0', X0, ty + 40, a * .85, 24); mono_('1 MIN', X1 - 10, ty + 40, a * .85, 24);
  const cx = lerp(X0, X1, p); disco(cx, ty, 10, a); trazo([[cx - 12, ty - 34], [cx, ty - 18], [cx + 12, ty - 34]], 1, a, 4);
  mono_(on ? 'ON' : 'OFF', 200, by - 70, a * (u > m ? .5 + .5 * Math.sin(u * 30) : 1), 28);
  // remate: ¿prendida o apagada?
  T('?', bx, by + 6 + Math.sin(u * 4) * 5, { z: 130 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// 4 · La trompeta de Gabriel: se llena de pintura… pero la brocha nunca acaba de pintarla por fuera (y la lata se vacía).
G.f011_trompeta = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rem = ap(u, m, .3), oy = -20;
  const r = x => 120 / ((x + 290) / 40);   // radio que se achica sin llegar a cero
  const X0 = -250, X1 = 268, top = [], bot = [];
  for (let i = 0; i <= 60; i++) { const x = lerp(X0, X1, i / 60); top.push([x, oy - r(x)]); bot.push([x, oy + r(x)]); }
  // el relleno de pintura (de la boca hacia adentro)
  const lleno = eio(P_(u, .3, m * .95)), xf = lerp(X0, X1, lleno) + Math.sin(u * 5) * 3;
  ctx.save(); ctx.beginPath(); top.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath(); ctx.clip();
  ctx.fillStyle = fg(.28 * a); ctx.fillRect(X0, oy - 140, xf - X0, 280);
  for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6); disco(lerp(X0, xf, q), oy + Math.sin(q * 9 + k) * r(lerp(X0, xf, q)) * .5, 4, a * .5 * Math.sin(q * Math.PI)); }
  ctx.restore();
  trazo(top, 1, a, 5); trazo(bot, 1, a, 5);
  ctx.beginPath(); ctx.ellipse(X0, oy, 26, r(X0), 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(X1, oy, 285, oy, a * .5, 3, [4, 6]); T('∞', 230, oy - 70, { z: 54, w: 700, a: a * .9 });
  // remate: la brocha pinta por fuera; avanza cada vez más lento
  const vb = u > m ? 1 - Math.exp(-(u - m) * 1.1) : 0, xb = lerp(X0 + 10, X1, vb * .55);
  if (rem > 0) { const seg = top.filter(([x]) => x <= xb); ctx.save(); ctx.strokeStyle = fg(rem * .9); ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); seg.forEach(([x, y], i) => i ? ctx.lineTo(x, y - 6) : ctx.moveTo(x, y - 6)); ctx.stroke(); ctx.restore();
    const yb = oy - r(xb) - 10, w = Math.sin(u * 10) * 4; ctx.save(); ctx.translate(xb, yb); ctx.rotate(-.5 + w * .02); ctx.scale(1.5, 1.5);
    rr(-14, -34, 28, 34, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 4; ctx.stroke(); for (let i = 0; i < 4; i++) linea(-10 + i * 7, -2, -10 + i * 7, 10, rem, 3); rr(-6, -110, 12, 76, 5); ctx.stroke(); ctx.restore(); }
  // la cubeta de pintura que se vacía (sin asa: que no parezca candado)
  const lx = 160, ly = 165, niv = 1 - eio(P_(u, m + .1, lerp(m, d, .8)));
  ctx.beginPath(); ctx.moveTo(lx - 70, ly - 50); ctx.lineTo(lx + 70, ly - 50); ctx.lineTo(lx + 54, ly + 60); ctx.lineTo(lx - 54, ly + 60); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  if (niv > .01) { ctx.save(); ctx.clip(); ctx.fillStyle = fg(.4 * a); ctx.fillRect(lx - 80, ly + 60 - 106 * niv, 160, 110); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(lx, ly - 50, 70, 12, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); disco(lx + 30 - k * 50, ly - 40 + q * 30, 6 * (1 - q), a * .6 * niv); }
  mono_('PINTURA', lx, ly + 92, a * .85, 22);
  tache(lx, ly + 5, 40, P_(u, lerp(m, d, .8), lerp(m, d, .8) + .3), 1, 9);
  } finally { ctx.restore(); }
};

// 5 · La paradoja de Galileo: entre los números, los cuadrados parecen pocos… pero a cada número le toca el suyo.
G.f011_galileo = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), N = 6, sx = 74, x0 = -sx * (N - 1) / 2 - 30, y0 = -120, y1 = 130, cuad = ap(u, m * .35, .3) * sal(u, m, .3);
  const drift = Math.sin(u * .9) * 6;
  for (let i = 0; i < N; i++) { const n = i + 1, x = x0 + i * sx + drift, k = ap(u, .1 + i * .07, .2);
    const esC = n === 1 || n === 4; T(String(n), x, y0 + (1 - k) * 14, { z: 48, w: 800, a: a * k * (esC || cuad <= 0 ? 1 : 1 - cuad * .65) });
    if (esC) aro(x, y0, 38, cuad, 4); }
  T('…', x0 + N * sx + drift, y0, { z: 48, w: 800, a: a * (.6 + .4 * Math.sin(u * 3)) });
  mono_('NÚMEROS', x0 + 80 + drift, y0 - 64, a * .8, 24);
  // remate: la fila de cuadrados y su pareja de cada uno
  for (let i = 0; i < N; i++) { const n = i + 1, x = x0 + i * sx + drift, t0 = m + i * Math.min(.22, (d - m) * .7 / N), k = ap(u, t0, .3);
    if (k <= 0) continue; linea(x, y0 + 32, x, lerp(y0 + 32, y1 - 34, eio(k)), k * .8, 3.5);
    const q = cic_(u, .8, i * .17); if (k >= 1) disco(x, lerp(y0 + 34, y1 - 36, q), 5, Math.sin(q * Math.PI));
    T(String(n * n), x, y1 + (1 - k) * 14, { z: 44, w: 800, a: k }); }
  const fin = ap(u, m + .3); T('…', x0 + N * sx + drift, y1, { z: 48, w: 800, a: fin * (.6 + .4 * Math.sin(u * 3)) });
  mono_('CUADRADOS', x0 + 92 + drift, y1 + 64, fin * .8, 24);
  T('=', 240, 5, { z: 90 * rebote(u, lerp(m, d, .55), .4), w: 800, a: ap(u, lerp(m, d, .55)) * pulso(u, lerp(m, d, .55)) });
  } finally { ctx.restore(); }
};

// 6 · 0.999… = 1: los nueves no se acaban; tres tercios de 0.333… arman el círculo completo: 1.
G.f011_nueves = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), eq = ap(u, m * .55, .3), rem = ap(u, m, .3), y = -175;
  // «0.9999…» con nueves que siguen llegando
  const n = Math.min(7, 1 + Math.floor(u * 4)), s = '0.' + '9'.repeat(n);
  const w = ancho(s, { f: 'mono', z: 56, w: 700 }), x = -40 - w / 2;
  T(s, x, y, { f: 'mono', z: 56, w: 700, a, al: 'left' }); disco(x + w + 14 + (u * 30) % 20, y + 14, 4, a * .7);
  T('=', 175, y, { z: 64, w: 800, a: eq }); T('1', 232, y, { z: 72 * rebote(u, m * .55, .4), w: 800, a: eq });
  // el círculo: tres tercios que se arman
  const cx = 0, cy = 95, R = 135;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(u * .6); aro(0, 0, R, a * .45, 3, 0, TAU_, [8, 10]); ctx.restore();
  for (let k = 0; k < 3; k++) { const an = u * 1.4 + k * TAU_ / 3; disco(cx + Math.cos(an) * (R + 22), cy + Math.sin(an) * (R + 22), 5, a * .7 * (1 - ap(u, m, .4))); }
  for (let i = 0; i < 3; i++) { const t0 = m + i * (d - m) * .18, k = eio(P_(u, t0, t0 + .35)); if (k <= 0) continue;
    const a0 = -Math.PI / 2 + i * TAU_ / 3, a1 = a0 + TAU_ / 3, mid = (a0 + a1) / 2, off = (1 - k) * 70 + 6 + 6 * Math.sin(u * 3 + i * 2);
    const ox = cx + Math.cos(mid) * off, oy = cy + Math.sin(mid) * off;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, R, a0, a1); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * k); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4.5; ctx.stroke();
    mono_('0.333…', ox + Math.cos(mid) * R * .56, oy + Math.sin(mid) * R * .56, k, 24); }
  const fin = lerp(m, d, .72), full = ap(u, fin, .3);
  if (full > 0) { aro(cx, cy, R + 10 + 6 * Math.sin(u * 5), full, 5); disco(cx, cy, 44, 1, bg(1)); aro(cx, cy, 44, full, 4); T('1', cx, cy + 3, { z: 56 * rebote(u, fin, .4), w: 800, a: full }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f011_grandi: [['tic', .2, .3], ['pop', 'm', .35], ['pop', .8, .3]],
  f011_shandy: [['pagina', .1, .3], ['pagina', .4, .3], ['acierto', .85, .3]],
  f011_lampara: [['interruptor', .1, .35], ['interruptor', .35, .3], ['zumbido', 'm', .3]],
  f011_trompeta: [['gota', .15, .3], ['papel', 'm', .3], ['error', .85, .3]],
  f011_galileo: [['tic', .15, .3], ['cuerda', 'm', .3], ['acierto', .6, .3]],
  f011_nueves: [['teclear', .05, .3], ['pop', .3, .3], ['acierto', .85, .35]],
});
