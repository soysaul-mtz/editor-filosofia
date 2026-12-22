// Gráficos de «6 misterios del tiempo que NO conoces» (serie filosofía f028, 12 dic 2026).

// rebote de una pelota: altura de 0 (piso) a 1, periodo en segundos
const f028_bota = (t, per = .9) => { const q = ((t / per) % 1 + 1) % 1; return 4 * q * (1 - q); };

// 1 · ¿Existe el presente?: la pelota real rebota; la que ves en tu cabeza va un poco atrás; remate: en la línea del tiempo «TÚ» queda detrás de «AHORA».
G.f028_presente = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), atraso = .38;
  // la pelota de verdad (derecha)
  const piso = 40, bx = 175, by = piso - 22 - f028_bota(u) * 170;
  linea(105, piso, 245, piso, a * .7, 4); disco(bx, by, 22, a);
  // la cabeza de perfil mirando a la derecha
  ctx.beginPath(); ctx.moveTo(-200, 60); ctx.bezierCurveTo(-250, -40, -220, -200, -110, -200); ctx.bezierCurveTo(-30, -200, -10, -140, -20, -100); ctx.lineTo(0, -60); ctx.lineTo(-24, -50); ctx.bezierCurveTo(-20, -10, -40, 10, -80, 0); ctx.lineTo(-90, 60);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(-44, -112, 7, a);
  // la luz viaja de la pelota al ojo y la señal al cerebro
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.6, k / 4), x = lerp(bx - 26, -40, q), y = lerp(by, -112, q); disco(x, y, 4.5, a * .7 * (1 - q * .4)); }
  linea(-40, -112, bx - 26, by, a * .25, 2, [6, 9]);
  // lo que ves: la misma pelota, tarde, dentro de tu cabeza
  ctx.save(); ctx.setLineDash([7, 7]); aro(-125, -150 + 50 - f028_bota(u - atraso) * 70 - 12, 12, a * .9, 3.5); ctx.restore();
  linea(-160, -88, -90, -88, a * .4, 2.5);
  // la línea del tiempo
  const ly = 175, corre = (u * 60) % 40; linea(-250, ly, 250, ly, a * .8, 4);
  for (let k = 0; k < 14; k++) { const x = -260 + k * 40 - corre; if (x > -255 && x < 255) linea(x, ly - 10, x, ly + 10, a * .45, 2.5); }
  const ax = 120; linea(ax, ly - 40, ax, ly + 30, a, 5); ctx.beginPath(); ctx.moveTo(ax - 12, ly - 52); ctx.lineTo(ax + 12, ly - 52); ctx.lineTo(ax, ly - 36); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  mono_('AHORA', ax, ly + 58, a, 24);
  // remate: tú vas atrás
  const r = ap(u, m, .3), tx = lerp(ax, -40, eio(P_(u, m, m + .5)));
  if (r > 0) { linea(tx, ly - 40, tx, ly + 30, a * r, 5, [8, 7]); mono_('TÚ', tx, ly + 58, a * r, 24); if (tx < ax - 30) flecha(ax - 14, ly - 22, tx + 14, ly - 22, 1, a * r * .7, 3.5); }
  } finally { ctx.restore(); }
};

// flecha (proyectil) horizontal con la punta en (x, y)
function f028_flechita(x, y, s, a, dash) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (dash) ctx.setLineDash([8, 7]);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-6, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, -14); ctx.lineTo(-26, 14); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-122, 0); ctx.lineTo(-150, k * 18); ctx.moveTo(-104, 0); ctx.lineTo(-132, k * 18); ctx.stroke(); }
  ctx.restore();
}

// 2 · La flecha de Zenón: la flecha vuela; luego cada instante es una foto donde está quieta; remate: «?» sobre la fila de fotos.
G.f028_flecha = (u, d, m) => {
  ctx.save(); ctx.translate(0, -10); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .1), quieto = eio(P_(u, d * .3, d * .45));
  // la flecha volando (se va apagando cuando entran las fotos)
  const q = cic_(u, .55), fx = lerp(-200, 330, q);
  ctx.save(); ctx.beginPath(); ctx.rect(-200, -170, 400, 120); ctx.clip();
  f028_flechita(fx, -110, 1, a * (1 - quieto * .7) * (1 - ap(u, m - .2, .2)));
  for (let k = 1; k < 5; k++) linea(fx - 160 - k * 26, -110, fx - 170 - k * 26 - 20, -110, a * (1 - quieto) * (.5 - k * .1), 3);
  ctx.restore();
  // las fotos: cada instante, la flecha quieta
  const n = 4, W = 88, H = 74, gap = 10, y0 = -20;
  for (let k = 0; k < n; k++) { const x = -((n * W + (n - 1) * gap) / 2) + k * (W + gap), t0 = d * .3 + k * .22, f = ap(u, t0, .2);
    if (f <= 0) continue; const flash = 1 - P_(u, t0, t0 + .3);
    rr(x, y0, W, H, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 + flash * .4); ctx.fill(); ctx.strokeStyle = fg(a * f); ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y0 + 4, W - 8, H - 8); ctx.clip(); f028_flechita(x + 34 + k * 14, y0 + H / 2, .4, a * f); ctx.restore();
    // un candado de «quieta» (dos rayitas fijas)
    mono_('0', x + W / 2, y0 + H + 34, a * f * .8, 24); }
  mono_('VELOCIDAD', 0, y0 + H + 70, a * ap(u, d * .3 + .9) * .7, 22);
  // remate
  T('?', 0, -85 + Math.sin(u * 3) * 4, { z: 80 * rebote(u, m, .4), w: 800, a: a * ap(u, m) });
  } finally { ctx.restore(); }
};

// 3 · El universo bloque: cuadros de película en fila, del pasado al futuro, con un monito que camina; una luz de «ahora» los recorre; remate: todos se encienden a la vez.
G.f028_bloque = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), todas = eio(P_(u, m, m + .5)), n = 6, dx = 62, dy = -36, w = 96, h = 150, sk = 22;
  const ahora = P_(u, .3, m) * (n - 1);
  for (let k = n - 1; k >= 0; k--) {
    const ox = -200 + k * dx, oy = 150 + k * dy, ent = ap(u, .05 + k * .05);
    const luz = Math.max(todas, Math.max(0, 1 - Math.abs(k - ahora) * 1.2));
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + w, oy - sk); ctx.lineTo(ox + w, oy - sk - h); ctx.lineTo(ox, oy - h); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.04 + luz * .16) * a * ent); ctx.fill(); ctx.strokeStyle = fg(a * ent * (.45 + luz * .55)); ctx.lineWidth = 4; ctx.stroke();
    for (let j = 0; j < 4; j++) { rr(ox + 8 + j * 22, oy - h - 2 - j * 4.6 - 4, 9, 6, 2); ctx.fillStyle = fg(.4 * a * ent); ctx.fill(); }
    // en cada cuadro, el monito en otro paso de su camino
    const ph = k * 1.1 + (luz > .5 && todas < .5 ? u * 6 : 0);
    monito(ox + 30 + k * 7, oy - 26, { s: .8, a: a * ent * (.35 + luz * .65), inc: Math.sin(ph) * .12, brazos: Math.sin(ph) * .7 });
  }
  mono_('PASADO', -150, 195, a * .8, 22); mono_('FUTURO', 180, -205, a * .8, 22);
  // remate: una línea atraviesa todos; ningún cuadro es «el ahora»
  if (todas > 0) { const p = todas; linea(-220, 100, lerp(-220, 250, p), lerp(100, -170, p), a * .6, 3, [10, 10]); for (let k = 0; k < 6; k++) { const q = cic_(u, .5, k / 6); disco(lerp(-220, 250, q), lerp(100, -170, q), 4.5, a * p * (1 - Math.abs(q - .5))); } }
  } finally { ctx.restore(); }
};

// 4 · El tiempo de Bergson: arriba el reloj marca rayitas iguales; abajo el tiempo vivido: los tramos se estiran y se encogen; remate: el reloj de la derecha se deforma como chicle.
G.f028_bergson = (u, d) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), M = d * .6, vivo = eio(P_(u, M, M + .6));
  // los dos relojes
  reloj(-125, -120, 82, u * 2.5, a, 5);
  const sx = 1 + Math.sin(u * 3) * (.08 + vivo * .28), sy = 1 - Math.sin(u * 3) * (.08 + vivo * .28);
  ctx.save(); ctx.translate(125, -120); ctx.scale(sx, sy); reloj(0, 0, 82, u * 2.5 + Math.sin(u * 2.2) * 2 * (.3 + vivo), a, 5); ctx.restore();
  mono_('RELOJ', -125, -12, a * .8, 22); mono_('VIVIDO', 125, -12, a * .8, 22);
  // los tramos: iguales arriba, desiguales abajo
  const y1 = 70, y2 = 170, x0 = -250, W = 500, n = 6;
  linea(x0, y1, x0 + W, y1, a * .8, 4); for (let k = 0; k <= n; k++) linea(x0 + k * W / n, y1 - 16, x0 + k * W / n, y1 + 16, a, 4);
  const pesos = []; let tot = 0; for (let k = 0; k < n; k++) { const p = 1 + (k % 2 ? 1 : -1) * (.25 + .5 * vivo) * Math.sin(u * 2 + k * 1.1); pesos.push(p); tot += p; }
  let x = x0; linea(x0, y2, x0 + W, y2, a * .8, 4);
  for (let k = 0; k <= n; k++) { linea(x, y2 - 16, x, y2 + 16, a, 4); if (k < n) { const w = pesos[k] / tot * W; if (k % 2) { rr(x + 6, y2 - 9, w - 12, 18, 9); ctx.fillStyle = fg(.25 * a); ctx.fill(); } x += w; } }
  // la manecilla que recorre las dos líneas
  const q = cic_(u, .35); disco(x0 + q * W, y1, 8, a);
  { let acc = 0, xx = x0; for (let k = 0; k < n; k++) { const w = pesos[k] / tot * W, f = clamp(q * n - k); if (f > 0) xx = x0 + acc + f * w; acc += w; } disco(xx, y2, 8, a); }
  } finally { ctx.restore(); }
};

// pastel partido en n rebanadas con una iluminada
function f028_pastel(x, y, r, n, a, brilla, giro) {
  aro(x, y, r, a, 5);
  const paso = TAU_ / n, a0 = -Math.PI / 2 + giro;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 4, a0, a0 + paso); ctx.closePath(); ctx.fillStyle = fg(a * (.55 + .35 * brilla)); ctx.fill();
  if (n <= 12) for (let k = 0; k < n; k++) { const t = a0 + k * paso; linea(x, y, x + Math.cos(t) * r, y + Math.sin(t) * r, a * .7, 3); }
  else for (let k = 0; k < n; k++) { const t = a0 + k * paso; linea(x + Math.cos(t) * r * .82, y + Math.sin(t) * r * .82, x + Math.cos(t) * r, y + Math.sin(t) * r, a * .5, 1.8); }
}

// 5 · Los años que vuelan: un pastel de 5 años con una rebanada enorme y uno de 50 con una rebanada mínima; remate: las barras de «un año» se comparan y la de 50 se encoge.
G.f028_janet = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), b = ap(u, d * .25, .35), late = .5 + .5 * Math.sin(u * 5);
  f028_pastel(-130, -90, 105, 5, a, late, 0);
  T('5', -130, 70, { z: 60, w: 800, a }); mono_('AÑOS', -130, 108, a * .8, 22);
  if (b > 0) { ctx.save(); ctx.translate(130, -90); ctx.scale(b, b); f028_pastel(0, 0, 105, 50, a, late, 0); ctx.restore(); T('50', 130, 70, { z: 60, w: 800, a: a * b }); mono_('AÑOS', 130, 108, a * b * .8, 22); }
  // remate: un año, en cada edad
  const r = eio(P_(u, m, m + .5)), y = 175;
  if (r > 0) { rr(-250, y - 18, 230 * r, 36, 10); ctx.fillStyle = fg(.7 * a); ctx.fill();
    const w = lerp(230, 23, eio(P_(u, m + .3, m + .9))); rr(20, y - 18, w * r, 36, 10); ctx.fillStyle = fg(.7 * a); ctx.fill();
    mono_('1 AÑO', -135, y + 52, a * r, 22); mono_('1 AÑO', 135, y + 52, a * r, 22); }
  // arena que cae siempre
  for (let k = 0; k < 5; k++) { const q = cic_(u, .8, k / 5); disco(0, -200 + q * 220, 3.5, a * .5 * (1 - q)); }
  } finally { ctx.restore(); }
};

// 6 · El tiempo en un susto: un monito cae de una torre a una red junto a un cronómetro; remate: dos barras, lo real corto y el recuerdo largo.
G.f028_susto = (u, d, m) => {
  ctx.save(); ctx.translate(0, 25); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), cae = ei(P_(u, d * .12, m * .7)), rebota = P_(u, m * .7, m * .95);
  // la torre
  rr(-250, -120, 70, 350, 6); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 7; k++) linea(-250, -120 + k * 47, -180, -73 + k * 47, a * .3, 2.5);
  linea(-180, -120, -110, -120, a, 5);
  // la red
  const hund = Math.sin(rebota * Math.PI) * 30, ry = 200;
  ctx.beginPath(); ctx.moveTo(-150, ry); ctx.quadraticCurveTo(-60, ry + hund * 2, 30, ry); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 7; k++) { const x = -140 + k * 26; linea(x, ry + hund * (1 - Math.abs(x + 60) / 90) * 1.6, x + 13, ry + 30, a * .35, 2); }
  linea(-150, ry, -150, ry + 40, a, 4); linea(30, ry, 30, ry + 40, a, 4);
  // el monito cae de espaldas
  const gira = eio(P_(u, d * .12, m * .5)), cx0 = lerp(-140, -60, eo(P_(u, d * .12, m * .7))), cy0 = lerp(-157, ry - 14, cae) + hund;
  ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(gira * Math.PI / 2); monito(0, 37, { s: 1, a, brazos: cae > 0 && cae < 1 ? Math.sin(u * 20) : 0 }); ctx.restore();
  for (let k = 0; k < 3; k++) if (cae > 0 && cae < 1 && cy0 > -40) linea(cx0 - 30 + k * 30, cy0 - 70, cx0 - 30 + k * 30, cy0 - 110, a * .4, 3);
  // el cronómetro, a su ritmo normal
  const cx = 160, cy = -95; reloj(cx, cy, 70, u * 6, a, 5); linea(cx, cy - 70, cx, cy - 86, a, 6); linea(cx - 16, cy - 88, cx + 16, cy - 88, a, 6);
  // remate: lo real contra lo recordado
  const r = ap(u, m, .3), y1 = 40, y2 = 110;
  if (r > 0) { const real = 70, rec = lerp(70, 120, eio(P_(u, m + .2, m + .9))) * (1 + .03 * Math.sin(u * 4));
    rr(80, y1 - 14, real * r * 1.4, 30, 8); ctx.fillStyle = fg(.75 * a); ctx.fill(); mono_('REAL', 80 + 40, y1 + 40, a * r, 22);
    rr(80, y2 + 20, rec * r * 1.4, 28, 8); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a * r); ctx.lineWidth = 3.5; ctx.stroke(); mono_('RECUERDO', 160, y2 + 82, a * r, 22); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f028_presente: [['pop', .1, .25], ['pop', .35, .25], ['glitch', 'm', .3]],
  f028_flecha: [['whoosh', .05, .3], ['obturador', .3, .3], ['obturador', .4, .3]],
  f028_bloque: [['pagina', .1, .25], ['subida', .4, .25], ['encendido', 'm', .35]],
  f028_bergson: [['tictac', .05, .3], ['resorte', .6, .3]],
  f028_janet: [['clic', .1, .25], ['pop', .3, .3], ['descenso', 'm', .3]],
  f028_susto: [['viento', .15, .3], ['resorte', .55, .3], ['subida', 'm', .3]],
});
