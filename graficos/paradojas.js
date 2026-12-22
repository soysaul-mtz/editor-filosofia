// Gráficos de «Las 7 paradojas que NO conoces» (serie filosofía, 12 dic 2026).

// 1 · Barco de Teseo: las tablas se cambian una por una; «Tú tampoco eres el de hace diez años» → el monito también se va renovando.
G.p_teseo = (u, d, m) => {
  const N = 9, cambia = P_(u, .3, m * .92), hechas = cambia * N, sh = 1 - .38 * eio(P_(u, m, m + .5)), sx = -120 * eio(P_(u, m, m + .5));
  const ola = (y, f, a) => { const pts = []; for (let i = 0; i <= 40; i++) { const x = -280 + i * 14; pts.push([x, y + Math.sin(x / 38 + u * 2.6 + f) * 7]); } trazo(pts, 1, a, 3); };
  ola(175, 0, ap(u, .05) * .55); ola(212, 1.7, ap(u, .1) * .35);
  ctx.save(); ctx.translate(sx, Math.sin(u * 2.6) * 5); ctx.scale(sh, sh); ctx.rotate(Math.sin(u * 2.1) * .025);
  const x0 = -230, x1 = 230, yT = 40, yB = 150;
  for (let i = 0; i < N; i++) {   // cada tabla: punteada (vieja) → sólida (nueva)
    const k = clamp(hechas - i), xa = lerp(x0, x1, i / N), xb = lerp(x0, x1, (i + 1) / N), sq = (x) => lerp(0, 46, Math.pow(Math.abs(x) / 230, 2.2));
    const xa2 = xa + (xa < 0 ? sq(xa) : -sq(xa)) * 0, ba = yB - sq(xa) * 1.6, bb = yB - sq(xb) * 1.6;
    ctx.beginPath(); ctx.moveTo(xa, yT); ctx.lineTo(xb, yT); ctx.lineTo(xb, bb); ctx.lineTo(xa2, ba); ctx.closePath();
    ctx.fillStyle = fg(.05 + .18 * k); ctx.fill(); ctx.save(); ctx.strokeStyle = fg(lerp(.35, 1, k)); ctx.lineWidth = lerp(2.5, 4.5, k); if (k < .5) ctx.setLineDash([7, 8]); ctx.stroke(); ctx.restore();
    if (k > 0 && k < 1) { const cx = (xa + xb) / 2; disco(cx, yT - 30 - 40 * (1 - k), 6, (1 - k)); aro(cx, (yT + ba) / 2, 30 + 30 * k, 1 - k, 3); }
  }
  linea(0, yT, 0, -170, ap(u, .1), 5); trazo([[8, -160], [150, 10], [8, 10]], ap(u, .15), 1, 4, true);
  trazo([[-8, -140], [-120, 10], [-8, 10]], ap(u, .2), .7, 3, true);
  ctx.restore();
  T('?', sx + 0, -232 + Math.sin(u * 4) * 6, { z: 80, w: 800, a: entre(u, m * .55, m + .2) });
  // el monito: «tú tampoco eres el de hace diez años»
  const am = ap(u, m + .15, .3), mx = 175, my = 215, D = [6, 7], nu = clamp((u - m - .3) / Math.max(.4, (d - m - .5)));
  if (am > 0) { monito(mx, my, { s: 1.45, a: am * .35 }); ctx.save(); ctx.beginPath(); ctx.rect(mx - 60, my - 140 * nu * 1.1, 120, 140 * nu * 1.1 + 4); ctx.clip(); monito(mx, my, { s: 1.45, a: am }); ctx.restore(); linea(mx - 50, my - 140 * nu * 1.1, mx + 50, my - 140 * nu * 1.1, am * (1 - pr(nu, .95, 1)), 3); }
};

// 2 · Paradoja de la tolerancia: el círculo deja entrar a todos; el que no tolera crece adentro y lo rompe.
G.p_tolerancia = (u, d) => {
  const R = 210, N = 12, rot = u * .25, roto = eio(P_(u, d * .66, d * .66 + .45)), crece = eio(P_(u, d * .2, d * .66));
  for (let i = 0; i < N; i++) {
    const an = rot + i / N * TAU_, hueco = i === 0, sale = roto * (90 + hash(i, 3) * 140), x = Math.cos(an) * (R + sale), y = Math.sin(an) * (R + sale);
    if (!hueco) { const a2 = an + TAU_ / N * .62; aro(0, 0, R + sale * .6, ap(u, .1) * (1 - roto) * .6, 4, an + .12, a2 - .02); }
    disco(x, y, 13, ap(u, .1 + i * .02) * (1 - roto * .55)); aro(x, y, 20 + 4 * Math.sin(u * 4 + i), ap(u, .2) * .35 * (1 - roto), 2);
  }
  // los que entran (puntos que pasan por el hueco)
  for (let k = 0; k < 4; k++) { const q = cic_(u, .55, k / 4), an = rot + TAU_ / N * .8, x = lerp(Math.cos(an) * 330, Math.cos(an) * 60, eo(q)), y = lerp(Math.sin(an) * 330, Math.sin(an) * 60, eo(q)); disco(x, y, 8, ap(u, .2) * (1 - roto) * Math.min(1, q * 4) * (1 - pr(q, .85, 1))); }
  // el intolerante: un cuadro con picos que crece
  const s = lerp(40, 175, crece) * (1 + .05 * Math.sin(u * 9)), ai = ap(u, d * .15, .3);
  ctx.save(); ctx.rotate(u * .6); ctx.beginPath(); for (let i = 0; i < 16; i++) { const an = i / 16 * TAU_, r = i % 2 ? s * .62 : s; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * ai); ctx.fill(); ctx.strokeStyle = fg(ai); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.6, k / 3); aro(0, 0, s + q * 70, roto * .6 * (1 - q), 3); }
};

// 3 · Paradoja socrática: lo que sabes es un círculo; su borde toca lo que no sabes. Al crecer, el borde crece.
G.p_socrates = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const g = eio(P_(u, m, d * .95)), r = lerp(80, 160, g) + 4 * Math.sin(u * 3), a = ap(u, .1);
  // lo que no sabes: niebla de puntos alrededor
  for (let i = 0; i < 70; i++) { const an = hash(i, 1) * TAU_ + u * .08 * (hash(i, 2) - .5), rr2 = r + 18 + hash(i, 3) * 95, tw = .35 + .65 * Math.abs(Math.sin(u * 2 + i)); disco(Math.cos(an) * rr2, Math.sin(an) * rr2, 2.5 + hash(i, 4) * 2.5, a * .55 * tw * ap(u, .2 + hash(i, 5) * .4)); }
  disco(0, 0, r, 1, fg(.1 * a)); aro(0, 0, r, a, 5);
  aro(0, 0, r + 14, a * .8, 3, u * .7, u * .7 + TAU_, [10, 12]);   // la frontera con lo que no sabes
  T('?', 0, 10, { z: lerp(110, 60, g), w: 800, a: a * (1 - ap(u, m, .3)) });
  if (g > 0) { mono_('SÉ', 0, 8, ap(u, m + .1), 40); mono_('NO SÉ', 0, -r - 60, ap(u, m + .25), 32); for (let k = 0; k < 2; k++) { const an = -.9 + k * 1.8; flecha(Math.cos(an) * (r + 20), Math.sin(an) * (r + 20), Math.cos(an) * (r + 75), Math.sin(an) * (r + 75), ap(u, m + .3, .3), .8, 4); } }
  } finally { ctx.restore(); }
};

// 4 · Paradoja del hedonismo: corres tras la chispa y se aleja igual de rápido.
G.p_hedonismo = (u, d) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const base = 120, corre = u * 7, ad = ap(u, .1), tf = d * .62, lejos = eio(P_(u, tf, tf + .7));
  for (let i = 0; i < 7; i++) { const x = ((i * 80 - u * 260) % 560 + 560) % 560 - 280 * .7; linea(x * .7, base + 10, x * .7 + 26, base + 10, ad * .45, 3); }   // el suelo corre
  linea(-195, base, 195, base, ad * .55, 3);
  const mx = -120 + Math.sin(u * 1.3) * 10;
  ctx.save(); ctx.translate(mx, base); const s = 1.5, b = Math.sin(corre); ctx.scale(s, s);
  disco(4, -74 + Math.abs(b) * -3, 15, ad); linea(0, -58, 4, -24, ad, 5); linea(4, -24, 4 + b * 15, 0, ad, 5); linea(4, -24, 4 - b * 15, 0, ad, 5); linea(2, -50, 22, -56 - b * 8, ad, 5); linea(2, -50, -14, -38 + b * 8, ad, 5); ctx.restore();
  // la chispa (el placer) delante, siempre fuera de alcance
  const cx = lerp(90, 160, lejos) + Math.sin(u * 2.2) * 12, cy = base - 135 - Math.sin(u * 3.1) * 16 - lejos * 60, cs = lerp(1, .5, lejos);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u * 1.5, r1 = 30 * cs, r2 = (52 + 8 * Math.sin(u * 7 + i)) * cs; linea(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1, cx + Math.cos(an) * r2, cy + Math.sin(an) * r2, ap(u, .2) * (1 - lejos * .4), 4); }
  disco(cx, cy, 18 * cs, ap(u, .2)); aro(cx, cy, 70 * cs + ((u * 40) % 30), .4 * (1 - ((u * 40) % 30) / 30), 2.5);
  // la mano estirada y la distancia que no se cierra
  linea(mx + 45, base - 85, cx - 60 * cs, cy + 10, ad * .5, 3, [8, 9]);
  mono_('PLACER', cx, cy + 86 * cs + 10, ap(u, .5) * (1 - lejos), 22);
  } finally { ctx.restore(); }
};

// 5 · El asno de Buridán: dos montones iguales; la cabeza va de uno a otro y la energía se acaba.
G.p_buridan = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const base = 165, a = ap(u, .1), fin = eio(P_(u, d * .68, d * .68 + .5)), duda = Math.sin(u * 4.2) * (1 - fin);
  const monton = (x) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x - 75, base); ctx.quadraticCurveTo(x, base - 170, x + 75, base); ctx.closePath(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.clip(); for (let i = 0; i < 8; i++) linea(x - 72 + i * 20, base, x - 48 + i * 20 + Math.sin(u * 2 + i) * 4, base - 120, a * .4, 2.5); ctx.restore(); };
  monton(-165); monton(165); linea(-280, base, 280, base, a * .5, 3);
  T('=', 0, base - 150, { z: 70, w: 800, a: ap(u, .4) });
  // el burro: cabeza con orejas que gira hacia un lado y otro
  const hx = duda * 30, hy = base - 30 + fin * 50, inc = duda * .5 - fin * .2;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(inc);
  ctx.beginPath(); ctx.ellipse(0, 0, 38, 52, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * (1 - fin * .5)); ctx.lineWidth = 5; ctx.stroke();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 26, -64, 11, 30, s * .35, 0, TAU_); ctx.stroke(); }
  if (fin < .5) { disco(-14, -10, 5, a); disco(14, -10, 5, a); } else { tache(-14, -10, 7, 1, a, 3); tache(14, -10, 7, 1, a, 3); }
  ctx.restore();
  // energía que se vacía
  const e = 1 - eio(P_(u, .2, d * .68)); rr(-110, -150, 220, 34, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); if (e > .01) { rr(-104, -144, 208 * e, 22, 7); ctx.fillStyle = fg(.85 * a * (e < .25 ? .5 + .5 * Math.abs(Math.sin(u * 12)) : 1)); ctx.fill(); }
  for (let k = 0; k < 2; k++) flecha(0, -195, (k ? 1 : -1) * (60 + 20 * Math.abs(duda)), -195, ap(u, .3) * (1 - fin), .6, 3);
  } finally { ctx.restore(); }
};

// 6 · Aquiles y la tortuga: cada vez que llega a donde estaba, ella ya avanzó un poco más.
G.p_aquiles = (u, d) => {
  ctx.save(); ctx.scale(1.6, 1.6); try {
  const y = 70, a = ap(u, .1), N = 6, paso = Math.max(.35, (d - .5) / N), k = clamp((u - .3) / paso, 0, N), i = Math.floor(k), f = eio(k - i);
  const posT = (n) => 0 + 120 * (1 - Math.pow(.5, n));       // la tortuga: va sumando mitades
  const posA = (n) => n <= 0 ? -150 : posT(n - 1);
  const ax = lerp(posA(i), posA(i + 1), f), tx = lerp(posT(i), posT(i + 1), f);
  linea(-172, y, 172, y, a * .5, 3);
  for (let n = 0; n <= Math.min(i, N); n++) { const x = posT(n); linea(x, y - 14, x, y + 14, a * .6, 3); }
  // arcos de cada brinco ya dado
  for (let n = 0; n < Math.min(i, N); n++) { const x0 = posA(n), x1 = posA(n + 1); ctx.save(); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 2.5; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(x0, y - 70); ctx.quadraticCurveTo((x0 + x1) / 2, y - 70 - Math.max(20, (x1 - x0) * .5), x1, y - 70); ctx.stroke(); ctx.restore(); }
  // Aquiles (monito corriendo) y la tortuga
  const b = Math.sin(u * 14);
  ctx.save(); ctx.translate(ax, y); ctx.scale(1.25, 1.25); disco(4, -74, 15, a); linea(0, -58, 4, -24, a, 5); linea(4, -24, 4 + b * 15, 0, a, 5); linea(4, -24, 4 - b * 15, 0, a, 5); linea(2, -50, 22, -56 - b * 8, a, 5); linea(2, -50, -14, -38 + b * 8, a, 5); ctx.restore();
  ctx.save(); ctx.translate(tx + 34, y); ctx.beginPath(); ctx.arc(0, 0, 30, Math.PI, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(-14, 0, -12, -26, a * .5, 2); linea(12, 0, 10, -26, a * .5, 2); disco(38, -10 + Math.sin(u * 5) * 2, 9, a); linea(-18, 0, -18, 7, a, 4); linea(18, 0, 18, 7, a, 4); ctx.restore();
  // la distancia que nunca llega a cero
  const gap = tx + 6 - (ax + 18); if (gap > 4) { linea(ax + 18, y + 60, tx + 6, y + 60, a * .9, 3); linea(ax + 18, y + 48, ax + 18, y + 72, a, 3); linea(tx + 6, y + 48, tx + 6, y + 72, a, 3); }
  const fr = ['', '1/2', '1/4', '1/8', '1/16', '1/32', '1/64'][Math.min(6, i)]; if (i > 0) mono_(fr, (ax + tx) / 2 + 12, y + 100, a, 24);
  } finally { ctx.restore(); }
};

// 7 · Paradoja del mentiroso: V y F se persiguen en un infinito que no termina.
G.p_mentiroso = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), vel = lerp(.45, 1.3, eio(P_(u, m, m + .6))), q = cic_(u, vel), W = 150, H = 95;
  const pt = (s) => { const t = s * TAU_; const den = 1 + Math.sin(t) * Math.sin(t); return [W * Math.cos(t) / den * 1.25, H * Math.sin(t) * Math.cos(t) / den * 2.1 + 10]; };
  const pts = []; for (let i = 0; i <= 120; i++) pts.push(pt(i / 120));
  trazo(pts, eo(P_(u, .1, .7)), a, 5);
  for (let k = 0; k < 6; k++) { const [x, y] = pt(((q - k * .025) % 1 + 1) % 1); disco(x, y, 14 - k * 2, a * (1 - k * .15)); }
  const enIzq = pt(q)[0] < 0, lv = enIzq ? 1 : .3, lf = enIzq ? .3 : 1;
  T('V', -128, 28, { z: lerp(66, 80, lv - .3), w: 800, a: a * lv }); T('F', 128, 28, { z: lerp(66, 80, lf - .3), w: 800, a: a * lf });
  rr(-170, -175, 340, 66, 14); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke(); mono_('ESTA FRASE ES FALSA', 0, -142, a, 24);
  aro(0, 10, 205, ap(u, m, .3) * .25, 2, u * .5, u * .5 + TAU_, [6, 14]);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  p_teseo: [['metal', .2, .3], ['metal', .45, .25], ['pop', 'm', .3]],
  p_tolerancia: [['pasos', .2, .3], ['cristal', .66, .4]],
  p_socrates: [['ascenso', 'm', .35]],
  p_hedonismo: [['pasos', .1, .3], ['viento', .62, .3]],
  p_buridan: [['tictac', .2, .3], ['apagado', .68, .35]],
  p_aquiles: [['pasos', .15, .3], ['resorte', .5, .25]],
  p_mentiroso: [['vuelta', .2, .3], ['glitch', 'm', .35]],
});
