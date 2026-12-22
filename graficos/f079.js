// Gráficos de «7 ideas de Nietzsche que te cambian la mente» (serie filosofía, f079, 12 dic 2026).

// 1 · El eterno retorno: el reloj de arena de tu vida se voltea una y otra vez; «¿la vivirías igual?» → aparece la pregunta.
G.f079_retorno = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), P = Math.max(.95, m / 3.6), k = Math.floor(u / P), f = (u - k * P) / P, q = clamp(f / .76), rot = Math.PI * eio(clamp((f - .76) / .24)), pre = ap(u, m, .3);
  const vaso = () => { ctx.beginPath(); ctx.moveTo(-92, -170); ctx.bezierCurveTo(-92, -70, -12, -40, -12, 0); ctx.bezierCurveTo(-12, 40, -92, 70, -92, 170); ctx.lineTo(92, 170); ctx.bezierCurveTo(92, 70, 12, 40, 12, 0); ctx.bezierCurveTo(12, -40, 92, -70, 92, -170); ctx.closePath(); };
  ctx.save(); ctx.translate(-40, 0); ctx.rotate(rot);
  // arena (dentro del vaso)
  ctx.save(); vaso(); ctx.clip();
  const top = lerp(-150, -6, q); ctx.fillStyle = fg(.55 * a); ctx.fillRect(-100, top, 200, -top);
  const lvl = lerp(170, 62, q); ctx.beginPath(); ctx.moveTo(-100, 172); ctx.lineTo(-100, lvl + 30); ctx.quadraticCurveTo(0, lvl - 34 * Math.min(1, q * 3), 100, lvl + 30); ctx.lineTo(100, 172); ctx.closePath(); ctx.fill();
  if (q > 0 && q < 1) for (let i = 0; i < 9; i++) { const y = ((u * 260 + i * 19) % 170); disco(Math.sin(i * 3.1 + u * 9) * 2, y, 3, a * .9); }
  ctx.restore();
  vaso(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  for (const y of [-192, 170]) { rr(-128, y, 256, 22, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); }
  linea(-118, -170, -118, 170, a * .8, 4); linea(118, -170, 118, 170, a * .8, 4);
  ctx.restore();
  // la vuelta: flecha circular que gira y el contador de vueltas
  aro(-40, 0, 238, a * .35, 3, u * 1.4, u * 1.4 + 4.6, [8, 10]);
  const ta = u * 1.4 + 4.6; flecha(-40 + Math.cos(ta - .15) * 238, Math.sin(ta - .15) * 238, -40 + Math.cos(ta) * 238, Math.sin(ta) * 238, 1, a * .5, 3);
  const n = k + 1 + (rot > 1.6 ? 1 : 0); T('×' + n, 190, -40, { z: 74, w: 800, a: a * (1 - pre * .6) * pulso(u, k * P + .76 * P, .3, .15) });
  T('?', 190, 90 + Math.sin(u * 4) * 6, { z: 130, w: 800, a: pre });
  } finally { ctx.restore(); }
};

// 2 · El superhombre: la capa se tacha («no es alguien con poderes»); luego las hojas de reglas copiadas caen y él escribe la suya.
G.f079_superhombre = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), base = 200, cambio = eio(P_(u, m, m + .45)), tacha = P_(u, m * .45, m * .85), capa = 1 - cambio;
  // fase 1: el monito con capa, que se tacha
  if (capa > .01) {
    const mx = lerp(0, -40, cambio), on = Math.sin(u * 6);
    ctx.save(); ctx.translate(0, base); ctx.scale(1.4, 1.4); ctx.translate(0, -base); ctx.globalAlpha = capa;
    ctx.beginPath(); ctx.moveTo(mx - 8, base - 96); ctx.lineTo(mx + 8, base - 96); ctx.quadraticCurveTo(mx - 20, base - 50, mx - 40 + on * 8, base - 8); ctx.quadraticCurveTo(mx - 75, base - 18 + on * 6, mx - 110 - on * 10, base - 4); ctx.quadraticCurveTo(mx - 70, base - 60, mx - 8, base - 96); ctx.closePath(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    monito(mx, base, { s: 1.7, a, brazos: 1 });
    ctx.restore();
    tache(mx, base - 125, 150, tacha, a * capa, 10);
  }
  // fase 2: las reglas copiadas (hojas punteadas) caen; la propia se escribe
  if (cambio > .01) {
    for (let i = 0; i < 3; i++) {
      const cae = eio(P_(u, m + .5 + i * .2, m + 1.1 + i * .2)), x = -190 + i * 26 + cae * (i - 1) * 30, y = -140 + i * 30 + cae * 260, r = cae * (i % 2 ? 1 : -1) * .9;
      ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.globalAlpha = cambio * (1 - cae * .8);
      rr(-60, -80, 120, 160, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(.6); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.stroke(); ctx.setLineDash([]);
      for (let j = 0; j < 5; j++) linea(-40, -50 + j * 26, 40, -50 + j * 26, .45, 3);
      ctx.restore();
    }
    const hx = 120, hy = -40, esc = P_(u, m + .35, d * .95);
    ctx.save(); ctx.globalAlpha = cambio; rr(hx - 90, hy - 120, 180, 240, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    for (let j = 0; j < 6; j++) { const p = clamp(esc * 6 - j), w = j % 2 ? 110 : 130; if (p > 0) trazo([[hx - 65, hy - 80 + j * 34], [hx - 65 + w * p, hy - 80 + j * 34]], 1, cambio, 5); }
    const j = Math.min(5, Math.floor(esc * 6)), p = clamp(esc * 6 - j), lx = hx - 65 + (j % 2 ? 110 : 130) * p, ly = hy - 80 + j * 34;
    if (esc < 1) { linea(lx, ly, lx + 34, ly - 52, cambio, 6); disco(lx, ly, 4, cambio); }
    monito(-30, base, { s: 1.9, a: cambio, brazos: .4 });
    for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); rr(hx - 90 - q * 26, hy - 120 - q * 26, 180 + q * 52, 240 + q * 52, 18); ctx.strokeStyle = fg(cambio * .35 * (1 - q)); ctx.lineWidth = 2.5; ctx.stroke(); }
  }
  } finally { ctx.restore(); }
};

// 3 · La voluntad de poder: el brote empuja la losa; «quiere crecer y superarse» → la rompe y sube hacia la luz.
G.f079_voluntad = (u, d, m) => {
  ctx.save(); ctx.translate(0, -30); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), rompe = eio(P_(u, m, m + .4)), sube = eio(P_(u, m + .1, d * .95)), y0 = 195, ys = 70, emp = eio(P_(u, .2, m));
  // la losa (se parte en dos)
  const tiembla = (1 - rompe) * emp * Math.sin(u * 30) * 2.5;
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * rompe * 26, -rompe * 10 + tiembla); ctx.rotate(sd * rompe * .22);
    ctx.beginPath(); ctx.moveTo(sd * 3, ys - 4 * emp); ctx.lineTo(sd * 250, ys); ctx.lineTo(sd * 250, ys + 50); ctx.lineTo(sd * 3, ys + 50); ctx.lineTo(sd * 3 + sd * 12 * emp, ys + 25); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  }
  // grietas que crecen antes de romper
  for (let i = 0; i < 4; i++) { const sd = i % 2 ? 1 : -1, l = emp * (1 - rompe); trazo([[0, ys + 2], [sd * (20 + i * 12), ys + 14], [sd * (34 + i * 22), ys + 6], [sd * (60 + i * 30), ys + 20]], l, a * .8, 2.5); }
  // el tallo
  const top = lerp(lerp(y0 - 20, ys + 54, emp), -150, sube), sw = Math.sin(u * 2.2) * 10 * sube;
  const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24, y = lerp(y0 + 30, top, k); pts.push([Math.sin(k * 3 + u * 2) * 8 * k + sw * k * k, y]); }
  trazo(pts, 1, a, 6);
  // hojas que se abren al subir
  for (let i = 0; i < 4; i++) { const k = .45 + i * .14, y = lerp(y0 + 30, top, k), x = Math.sin(k * 3 + u * 2) * 8 * k + sw * k * k, sd = i % 2 ? 1 : -1, ab = clamp(sube * 3 - i * .45); if (ab <= 0 || y > ys) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(sd * (.9 - .25 * Math.sin(u * 3 + i))); ctx.scale(ab, ab); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 30, -36, sd * 70, -10); ctx.quadraticCurveTo(sd * 30, 10, 0, 0); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  disco(sw, top, 9, a);
  // la luz arriba
  const sl = ap(u, m, .4), sx = 150, sy = -150;
  aro(sx, sy, 34, a * (.35 + .65 * sl), 4); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .5; linea(sx + Math.cos(an) * 46, sy + Math.sin(an) * 46, sx + Math.cos(an) * (62 + 14 * sl + 6 * Math.sin(u * 5 + i)), sy + Math.sin(an) * (62 + 14 * sl + 6 * Math.sin(u * 5 + i)), a * (.3 + .6 * sl), 3.5); }
  // tierra
  for (let i = 0; i < 12; i++) disco(-200 + i * 36 + Math.sin(i * 5) * 10, y0 + 10 + (i % 3) * 10, 3, a * .35);
  } finally { ctx.restore(); }
};

// 4 · Camello, león y niño: el camello carga cajas; el león las tumba con un rugido; el niño construye algo nuevo.
G.f079_camello = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), t1 = m * .52, f1 = 1 - ap(u, t1 - .1, .25), f2 = ap(u, t1 + .05, .25) * (1 - ap(u, m - .1, .25)), f3 = ap(u, m + .05, .3), base = 175;
  // estaciones abajo
  for (let i = 0; i < 3; i++) { const x = -150 + i * 150, on = [f1, f2, f3][i]; disco(x, 250, lerp(6, 11, on), a * lerp(.35, 1, on)); if (i < 2) linea(x + 18, 250, x + 132, 250, a * .3, 2.5, [6, 8]); mono_(['CAMELLO', 'LEÓN', 'NIÑO'][i], x, 280, a * lerp(.35, 1, on), 22); }
  // camello
  if (f1 > .01) { ctx.save(); ctx.globalAlpha = f1; const nb = Math.min(4, Math.floor(u / (t1 / 4.2)) + 1), sag = nb * 5, bob = Math.sin(u * 4) * 3;
    ctx.translate(-10, sag + bob);
    for (const [x, ph] of [[-80, 0], [-50, 1.5], [60, 3], [90, 4.5]]) linea(x, 60, x + Math.sin(u * 4 + ph) * 8, base - sag - bob, 1, 6);
    ctx.beginPath(); ctx.moveTo(-120, 40); ctx.bezierCurveTo(-120, -10, -60, -10, -40, -40); ctx.bezierCurveTo(-10, -75, 30, -40, 60, -10); ctx.bezierCurveTo(90, 0, 110, 10, 120, 0); ctx.lineTo(150, -90); ctx.bezierCurveTo(158, -110, 200, -112, 205, -92); ctx.lineTo(160, -70); ctx.lineTo(140, 40); ctx.bezierCurveTo(120, 70, -100, 70, -120, 40); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); disco(180, -96, 4, 1);
    for (let i = 0; i < nb; i++) { const ca = eo(P_(u, i * t1 / 4.2, i * t1 / 4.2 + .25)), y = lerp(-260, -88 - i * 44, ca); rr(-50 + (i % 2) * 10, y, 70, 42, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4; ctx.stroke(); linea(-50 + (i % 2) * 10, y + 21, 20 + (i % 2) * 10, y + 21, .5, 2); }
    ctx.restore(); }
  // león
  if (f2 > .01) { ctx.save(); ctx.globalAlpha = f2; const ru = Math.abs(Math.sin(u * 6)), cx = -30, cy = 30;
    for (let i = 0; i < 22; i++) { const an = i / 22 * TAU_, r2 = 150 + 12 * Math.sin(u * 8 + i * 1.7); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an - .14) * 92, cy + Math.sin(an - .14) * 92); ctx.lineTo(cx + Math.cos(an) * r2, cy + Math.sin(an) * r2); ctx.lineTo(cx + Math.cos(an + .14) * 92, cy + Math.sin(an + .14) * 92); ctx.fillStyle = fg(.12); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke(); }
    disco(cx, cy, 92, 1, bg(1)); aro(cx, cy, 92, 1, 5); disco(cx - 32, cy - 22, 7, 1); disco(cx + 32, cy - 22, 7, 1); trazo([[cx - 14, cy + 6], [cx, cy + 16], [cx + 14, cy + 6]], 1, 1, 4);
    ctx.beginPath(); ctx.ellipse(cx, cy + 46, 30, 8 + 16 * ru, 0, 0, TAU_); ctx.strokeStyle = fg(1); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1.6, k / 3); aro(cx + 60, cy + 40, 120 + q * 110, (1 - q) * .7, 4, -.7, .7); }
    for (let i = 0; i < 3; i++) { const q = eo(P_(u, t1 + .25 + i * .1, t1 + 1 + i * .1)); ctx.save(); ctx.translate(lerp(150, 290 + i * 10, q), lerp(-60 + i * 50, -200 + i * 140, q)); ctx.rotate(q * (2 + i)); rr(-28, -18, 56, 36, 5); ctx.strokeStyle = fg(1 - q * .6); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    ctx.restore(); }
  // niño: construye algo nuevo
  if (f3 > .01) { ctx.save(); ctx.globalAlpha = f3; const b2 = P_(u, m + .1, d * .85) * 5; ctx.translate(0, base); ctx.scale(1.3, 1.3); ctx.translate(0, -base);
    monito(-120, base + 10, { s: 1.3, a: 1, brazos: .5 + .3 * Math.sin(u * 5) });
    const pos = [[20, 0], [100, 0], [60, -1], [20, -2], [100, -2]];
    for (let i = 0; i < 5; i++) { const k = eo(clamp(b2 - i)); if (k <= 0) continue; const [x, row] = pos[i], y = lerp(-200, base - 50 + row * 62 - (row === -1 ? 0 : 0), k); ctx.save(); ctx.translate(x + (row === -1 ? 0 : 0), y); if (i === 2) { ctx.beginPath(); ctx.moveTo(-60, 50); ctx.lineTo(60, 50); ctx.lineTo(0, -6); ctx.closePath(); } else rr(-30, -6, 60, 56, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + u * 1.2, r = 150 + 10 * Math.sin(u * 4 + i), x = 60 + Math.cos(an) * r, y = 40 + Math.sin(an) * r * .75; const s = 8 + 3 * Math.sin(u * 6 + i); linea(x - s, y, x + s, y, ap(u, m + .6) * .8, 3); linea(x, y - s, x, y + s, ap(u, m + .6) * .8, 3); }
    ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Un porqué para vivir: la estrella lo jala; le caen pesos encima («cualquier cómo») y sigue caminando.
G.f079_porque = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), base = 190, est = ap(u, d * .12, .35), tr = d * .62, brilla = ap(u, tr, .35), sx = 175, sy = -165;
  // el suelo que corre
  linea(-270, base, 270, base, a * .5, 3); for (let i = 0; i < 8; i++) { const x = ((i * 70 - u * 120) % 560 + 560) % 560 - 280; linea(x, base + 16, x + 28, base + 16, a * .35, 3); }
  // la estrella (el porqué)
  const sr = (46 + 14 * brilla) * (1 + .05 * Math.sin(u * 5)); ctx.save(); ctx.translate(sx, sy); ctx.rotate(u * .4); ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? sr * .45 : sr; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg((.2 + .5 * brilla) * est); ctx.fill(); ctx.strokeStyle = fg(est); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(sx, sy, sr + 10 + q * (40 + 50 * brilla), est * (.25 + .35 * brilla) * (1 - q), 3); }
  // los pesos que le caen (cada uno lo dobla un poco)
  const nPes = 3, pesos = []; for (let i = 0; i < nPes; i++) { const t0 = d * .3 + i * (tr - d * .3) / nPes; pesos.push(eo(P_(u, t0, t0 + .3))); }
  const carga = pesos.reduce((s, p) => s + p, 0), inc = .1 + carga * .05 - brilla * .1, mx = -90 + Math.sin(u * 1.5) * 6;
  // el monito caminando (piernas que alternan)
  ctx.save(); ctx.translate(mx, base); ctx.rotate(inc); ctx.scale(1.9, 1.9); const b = Math.sin(u * 7);
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, b * 13, 0, a, 5); linea(0, -24, -b * 13, 0, a, 5); linea(0, -50, 22, -64, a, 5); linea(0, -50, -12, -32 + b * 6, a, 5);
  for (let i = 0; i < nPes; i++) { const p = pesos[i]; if (p <= 0) continue; const y = lerp(-260, -96 - i * 26, p); rr(-30 - i * 2, y - 24, 40 + i * 4, 24, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  ctx.restore();
  // la cuerda de la mano a la estrella
  const hx = mx + Math.cos(inc) * 22 * 1.9 + Math.sin(inc) * 64 * 1.9, hy = base - Math.cos(inc) * 64 * 1.9 + Math.sin(inc) * 22 * 1.9;
  linea(hx, hy, sx - 30, sy + 30, est * (.5 + .4 * brilla), 3, [10, 8]);
  } finally { ctx.restore(); }
};

// 6 · El abismo: el monito se asoma al remolino; en el remate un ojo se abre en el fondo y lo mira.
G.f079_abismo = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), tr = d * .58, ojo = eio(P_(u, tr, tr + .35)), gy = -40, cx = 95, cy = 120, susto = ap(u, tr + .2, .25);
  // el remolino del abismo
  for (let i = 0; i < 8; i++) { const k = ((i / 8 + u * .18) % 1), rx = lerp(175, 18, k), ry = rx * .36; ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + k * 70, rx, ry, 0, 0, TAU_); ctx.strokeStyle = fg(a * (.15 + .6 * (1 - k)) * Math.min(1, k * 6)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  // el borde del precipicio
  ctx.beginPath(); ctx.moveTo(-280, gy); ctx.lineTo(-60, gy); ctx.lineTo(-48, gy + 60); ctx.lineTo(-70, gy + 130); ctx.lineTo(-55, gy + 230); ctx.lineTo(-280, gy + 230); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // el monito que se asoma (y se hace para atrás al ver el ojo)
  monito(lerp(-90, -130, susto), gy, { s: 1.45, a, inc: lerp(.32, -.12, susto) + Math.sin(u * 2) * .03, brazos: lerp(-.2, .7, susto) });
  linea(-70, gy - 70, cx - 40, cy - 6, a * .35 * (1 - susto), 2.5, [6, 8]);
  // el ojo que se abre y mira hacia arriba
  const ab = ojo * (1 - .9 * Math.max(0, Math.sin(u * 2.3 - 1) > .985 ? 1 : 0)), ew = 92;
  if (ab > .01) { ctx.save(); ctx.translate(cx, cy + 20); ctx.beginPath(); ctx.moveTo(-ew, 0); ctx.quadraticCurveTo(0, -60 * ab, ew, 0); ctx.quadraticCurveTo(0, 60 * ab, -ew, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.stroke(); ctx.clip();
    const px = -18 + Math.sin(u * 1.3) * 4, py = -12; disco(px, py, 26, 1, fg(.9)); disco(px, py, 11, 1, bg(1)); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + 20, ew + 20 + q * 60, (ew + 20 + q * 60) * .45, 0, 0, TAU_); ctx.strokeStyle = fg(ojo * .4 * (1 - q)); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 7 · Lo que no me mata: el martillo pega, la piedra se agrieta, las grietas brillan y cada golpe la hace más grande.
G.f079_fuerte = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), N = 4, golpes = []; for (let i = 0; i < N; i++) golpes.push(.35 + i * Math.max(.5, (d * .78 - .35) / N));
  let hechos = 0; for (const g of golpes) if (u >= g) hechos++;
  const crece = golpes.reduce((s, g) => s + eo(P_(u, g + .05, g + .35)), 0), S = 95 + crece * 16, late = 1 + .03 * Math.sin(u * 5) + .06 * Math.sin(pr(u, golpes[Math.max(0, hechos - 1)], golpes[Math.max(0, hechos - 1)] + .3) * Math.PI) * (hechos ? 1 : 0), cy = 70;
  // la piedra (rombo)
  ctx.save(); ctx.translate(0, cy); ctx.scale(late, late);
  const sh = (s) => { ctx.beginPath(); ctx.moveTo(0, -s * 1.15); ctx.lineTo(s, 0); ctx.lineTo(0, s * 1.15); ctx.lineTo(-s, 0); ctx.closePath(); };
  sh(S); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 + crece * 1.2; ctx.lineJoin = 'round'; ctx.stroke();
  // las grietas de cada golpe, que se vuelven líneas brillantes
  for (let i = 0; i < hechos; i++) { const p = eo(P_(u, golpes[i], golpes[i] + .25)), pts = [[0, -S * 1.15]]; for (let j = 1; j <= 5; j++) pts.push([(hash(i, j) - .5) * S * .9 * (j / 5 + .2), -S * 1.15 + j * S * .36]); trazo(pts, p, a, 3 + (i < hechos - 1 ? 1.5 : 0)); }
  ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); ctx.save(); ctx.translate(0, cy); const s = S * late + 20 + q * 60; sh(s); ctx.strokeStyle = fg(a * .3 * (1 - q) * Math.min(1, crece)); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
  // el martillo: sube y baja en cada golpe
  const px = 230, py = cy - S * 1.15 * late - 30, L = 190;
  let fase = 1; for (const g of golpes) { const k = (u - (g - .45)) / .45; if (k >= 0 && k <= 1.25) fase = k <= 1 ? 1 - ei(k) : eo((k - 1) / .25); }
  if (u > golpes[N - 1] + .3) fase = .9 + .1 * Math.sin(u * 2);
  const ang = Math.PI + .02 - fase * 1.15, hx = px + Math.cos(ang) * L, hy = py + Math.sin(ang) * L * .6 - 10;
  linea(px, py + 30, hx, hy, a, 9);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang + Math.PI / 2); rr(-70, -38, 140, 76, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  // chispas en cada impacto
  for (const g of golpes) { const q = P_(u, g, g + .4); if (q <= 0 || q >= 1) continue; for (let i = 0; i < 8; i++) { const an = -Math.PI + i / 7 * Math.PI, r = 20 + q * 90; disco(Math.cos(an) * r, cy - S * 1.15 + Math.sin(an) * r * .7, 5 * (1 - q), a); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f079_retorno: [['vuelta', .25, .3], ['vuelta', .5, .25], ['ojo', 'm', .35]],
  f079_superhombre: [['tachar', .2, .35], ['papel', 'm', .3], ['caida', .65, .3]],
  f079_voluntad: [['subida', .1, .3], ['cristal', 'm', .4], ['ascenso', .8, .3]],
  f079_camello: [['metal', .15, .3], ['golpe_grave', .4, .35], ['campanilla', 'm', .35]],
  f079_porque: [['pasos', .05, .3], ['golpe', .45, .3], ['ascenso', .62, .35]],
  f079_abismo: [['viento', .1, .3], ['ojo', .58, .4]],
  f079_fuerte: [['metal', .1, .35], ['metal', .35, .3], ['golpe_grave', .75, .4]],
});
