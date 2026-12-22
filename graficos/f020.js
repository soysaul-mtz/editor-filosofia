// Gráficos de «6 preguntas de ética sin respuesta fácil» (serie filosofía f020, 12 dic 2026).

// cerdito de perfil, mirando a la derecha
function f020_cerdo(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const [lx, f] of [[-48, 0], [-26, 1], [30, 2], [50, 3]]) linea(lx, 30, lx + Math.sin(u * 2 + f) * 2, 72, a, 8);
  ctx.beginPath(); ctx.ellipse(0, 0, 90, 58, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // cola de resorte
  ctx.beginPath(); for (let k = 0; k <= 20; k++) { const t = k / 20, an = t * 9 + u * 3; const px = -90 - t * 26 + Math.cos(an) * 7, py = -14 + Math.sin(an) * 7; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 3.5; ctx.stroke();
  // cabeza, oreja y trompa
  ctx.beginPath(); ctx.arc(88, -18, 40, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  const ore = Math.sin(u * 3) * .1; ctx.beginPath(); ctx.moveTo(68, -48); ctx.quadraticCurveTo(70 + ore * 30, -80, 84, -78); ctx.quadraticCurveTo(96, -66, 96, -54); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(128, -10, 13, 20, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.lineWidth = 4.5; ctx.stroke(); disco(126, -17, 3.5, a); disco(126, -3, 3.5, a);
  disco(98, -30, 5, a); ctx.restore();
}

// 1 · ¿Los animales sufren? «¿Razona?» y «¿Habla?» se tachan; queda «¿Sufre?» y el corazón del animal late con su electro.
G.f020_animales = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), t1 = m * .55, t2 = m * .8, rem = ap(u, m, .3);
  f020_cerdo(-30, 110, 1.25, a, u);
  // las dos preguntas que no importan
  [[-120, -175, '¿RAZONA?', t1], [120, -175, '¿HABLA?', t2]].forEach(([x, y, s, t]) => { const k = ap(u, .2 + (x > 0 ? .25 : 0));
    rr(x - 100, y - 32, 200, 64, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k * (1 - rem * .5)); ctx.lineWidth = 4; ctx.stroke(); mono_(s, x, y + 2, a * k * (1 - rem * .5), 26);
    tache(x, y, 34, P_(u, t, t + .3), a * (1 - rem * .4), 7); });
  // la que sí: ¿sufre? y el corazón con su electro
  const sy = -70; rr(-115, sy - 36, 230, 72, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(rem); ctx.lineWidth = 5 * pulso(u, m, .4, .3); ctx.stroke();
  mono_('¿SUFRE?', 0, sy + 2, rem, 30);
  const hx = 10, hy = 105, lat = 1 + .16 * Math.max(0, Math.sin(u * 7)) * rem, hs = 26 * lat;
  ctx.beginPath(); ctx.moveTo(hx, hy + hs * .9); ctx.bezierCurveTo(hx - hs * 1.6, hy - hs * .2, hx - hs * .7, hy - hs * 1.3, hx, hy - hs * .45); ctx.bezierCurveTo(hx + hs * .7, hy - hs * 1.3, hx + hs * 1.6, hy - hs * .2, hx, hy + hs * .9);
  ctx.fillStyle = fg((.25 + .55 * rem) * a); ctx.fill();
  // electro que corre bajo el animal
  const ey = 235, ea = ap(u, m * .3, .4) * a; ctx.beginPath();
  for (let k = 0; k <= 60; k++) { const x = -250 + k * 500 / 60, ph = ((x + u * 260) % 250 + 250) % 250, sp = ph > 110 && ph < 140 ? (ph < 120 ? -(ph - 110) * 5 : ph < 130 ? -50 + (ph - 120) * 9 : 40 - (ph - 130) * 4) : 0; const y = ey + sp * (.4 + .6 * rem); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = fg(ea * .8); ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.stroke();
  } finally { ctx.restore(); }
};

// cabeza de perfil mirando a la derecha
function f020_cabeza(a, rayas) { ctx.save(); if (rayas) ctx.setLineDash(rayas); ctx.beginPath(); ctx.moveTo(-60, 240); ctx.bezierCurveTo(-60, 190, -170, 150, -165, 20); ctx.bezierCurveTo(-160, -150, -40, -215, 60, -185);
  ctx.bezierCurveTo(140, -160, 160, -90, 150, -40); ctx.lineTo(185, 15); ctx.lineTo(152, 30); ctx.bezierCurveTo(160, 60, 150, 90, 145, 95); ctx.bezierCurveTo(150, 130, 120, 150, 70, 150); ctx.lineTo(65, 240);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
// fotito de recuerdo
function f020_foto(x, y, w, h, a, tipo, u) { rr(x - w / 2, y - h / 2, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  if (tipo === 0) { aro(x - w * .22, y - h * .15, 9, a, 3); trazo([[x - w * .4, y + h * .35], [x - w * .1, y], [x + w * .1, y + h * .2], [x + w * .38, y - h * .2]], 1, a, 3); }
  if (tipo === 1) { disco(x, y - 8, 9, a); linea(x, y + 2, x, y + 26, a, 4); linea(x - 14, y + 10, x + 14, y + 10, a, 3.5); }
  if (tipo === 2) trazo([[x - w * .35, y - h * .3], [x - w * .05, y - h * .02], [x - w * .2, y + h * .05], [x + w * .1, y + h * .35], [x + w * .05, y + h * .05], [x + w * .3, y]], 1, a * (.7 + .3 * Math.sin(u * 9)), 5); }

// 2 · ¿Borrarías un recuerdo? Tres recuerdos en la cabeza; una goma borra el doloroso (el rayo); remate: la cabeza se vuelve punteada y queda «?».
G.f020_recuerdo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), dud = ap(u, m, .4);
  f020_cabeza(a * (1 - dud * .55)); if (dud > 0) f020_cabeza(dud, [12, 10]);
  const fl = (k) => Math.sin(u * 1.6 + k) * 5;
  f020_foto(-75, -90 + fl(0), 96, 72, a * ap(u, .3), 0, u); f020_foto(60, -110 + fl(1), 90, 70, a * ap(u, .45), 1, u);
  // el recuerdo doloroso y la goma que lo borra
  const bx = -10, by = 40, bw = 120, bh = 90, bor = eio(P_(u, m * .4, m * .9));
  ctx.save(); ctx.beginPath(); ctx.rect(bx - bw / 2 - 10 + bor * (bw + 20), by - bh / 2 - 10, bw + 20, bh + 20); ctx.clip(); f020_foto(bx, by + fl(2), bw, bh, a * ap(u, .6), 2, u); ctx.restore();
  const gx = lerp(bx - bw / 2 - 40, bx + bw / 2 + 40, bor) + Math.sin(u * 22) * 6 * (bor > 0 && bor < 1 ? 1 : 0), gy = by - 10, ga = ap(u, m * .3) * (1 - ap(u, m * .95, .3));
  ctx.save(); ctx.translate(gx, gy); ctx.rotate(-.5); rr(-26, -60, 52, 120, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * ga); ctx.fill(); ctx.strokeStyle = fg(ga); ctx.lineWidth = 4.5; ctx.stroke(); linea(-26, 10, 26, 10, ga, 3.5); ctx.restore();
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.3, k / 6); disco(gx - 20 + hash(k, 1) * 40, gy + 50 + q * 60, 3, ga * (1 - q) * (bor > 0 && bor < 1 ? 1 : 0)); }
  // remate: en su lugar, la duda
  T('?', bx, by + 10 + Math.sin(u * 4) * 5, { z: 100 * rebote(u, m + .15, .4), w: 800, a: ap(u, m + .15) });
  } finally { ctx.restore(); }
};

// 3 · ¿Hijos a la carta? La doble hélice gira; unas tijeras cortan un tramo y entra uno nuevo; remate: un menú de casillas que se van palomeando y «?».
G.f020_genes = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), hx = -110, top = -230, bot = 230, N = 15, cor = P_(u, m * .35, m * .6), nue = eio(P_(u, m * .6, m * .9));
  const cut0 = 6, cut1 = 8;
  // la hélice: dos hebras y sus peldaños
  for (let s = 0; s < 2; s++) { ctx.beginPath(); for (let k = 0; k <= 60; k++) { const t = k / 60, y = lerp(top, bot, t), x = hx + Math.sin(t * 9 + u * 1.6 + s * Math.PI) * 70; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); }
  for (let i = 0; i < N; i++) { const t = (i + .5) / N, y = lerp(top, bot, t), ph = t * 9 + u * 1.6, x1 = hx + Math.sin(ph) * 70, x2 = hx + Math.sin(ph + Math.PI) * 70, dep = .45 + .4 * Math.cos(ph);
    const esC = i >= cut0 && i <= cut1; let al = a * dep, off = 0, lw = 4;
    if (esC) { al = a * dep * (cor >= 1 ? 0 : 1) + a * nue; off = (1 - nue) * 90 * (cor >= 1 ? 1 : 0); lw = 4 + 3 * nue; }
    linea(x1 + off, y, x2 + off, y, clamp(al), lw); }
  // las tijeras
  const ta = entre(u, m * .2, m * .65, .2), ab = .35 * Math.abs(Math.sin(u * 9)), tx = hx + 105, ty = lerp(top, bot, (cut0 + 1.5) / N);
  if (ta > 0) { ctx.save(); ctx.translate(tx, ty); for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * ab); linea(0, 0, -70, 0, ta, 5); aro(26, s * 14, 14, ta, 4); linea(0, 0, 14, s * 8, ta, 5); ctx.restore(); } ctx.restore(); }
  // el menú: casillas que se palomean
  const mx = 140; [[-120, 'OJOS'], [-20, 'ALTURA'], [80, 'MENTE']].forEach(([y, s], i) => { const k = ap(u, m * .55 + i * .12);
    rr(mx - 100, y - 26, 52, 52, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 4; ctx.stroke(); mono_(s, mx + 40, y + 2, a * k * .9, 24);
    palomita(mx - 74, y, 16, P_(u, m + i * .3, m + i * .3 + .25), a, 6); });
  T('?', mx - 10, 195 + Math.sin(u * 4) * 5, { z: 90 * rebote(u, m + .9, .4), w: 800, a: ap(u, m + .9) });
  } finally { ctx.restore(); }
};

// 4 · ¿Vivir para siempre? Un reloj de arena que se voltea sin fin bajo un ∞; aparece el aburrimiento (Zzz); remate: el último grano cae y lo que queda brilla.
G.f020_eterno = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), P = 1.5, fin = u >= m, uu = fin ? m : u, ciclo = uu / P, n = Math.floor(ciclo), f = ciclo - n;
  const gira = fin ? 0 : eio(clamp((f - .78) / .22)), rot = (n + gira) * Math.PI;
  const are = fin ? eio(P_(u, m, m + .8)) : clamp(f / .78);
  // el infinito arriba, que se traza y luego se apaga
  const inf = P_(u, .2, 1.4), ia = a * (1 - ap(u, m, .5) * .8); ctx.beginPath();
  for (let k = 0; k <= 80 * inf; k++) { const t = k / 80 * TAU_, x = 110 * Math.cos(t) / (1 + Math.sin(t) ** 2), y = -205 + 110 * Math.sin(t) * Math.cos(t) / (1 + Math.sin(t) ** 2); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = fg(ia); ctx.lineWidth = 6; ctx.stroke();
  // el reloj
  ctx.save(); ctx.translate(0, 40); ctx.rotate(rot);
  const H = 150, W = 95;
  linea(-W - 15, -H, W + 15, -H, a, 7); linea(-W - 15, H, W + 15, H, a, 7);
  ctx.beginPath(); ctx.moveTo(-W, -H); ctx.bezierCurveTo(-W, -40, -10, -20, -10, 0); ctx.bezierCurveTo(-10, 20, -W, 40, -W, H); ctx.lineTo(W, H); ctx.bezierCurveTo(W, 40, 10, 20, 10, 0); ctx.bezierCurveTo(10, -20, W, -40, W, -H); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // arena arriba (baja) y abajo (crece)
  const s = (n % 2 === 0 || fin) ? 1 : 1, arriba = 1 - are, abajo = are;
  if (arriba > .02) { const hy = lerp(-14, -H + 10, arriba); ctx.beginPath(); ctx.moveTo(-lerp(12, W - 8, arriba), hy); ctx.lineTo(lerp(12, W - 8, arriba), hy); ctx.lineTo(0, -12); ctx.closePath(); ctx.fillStyle = fg(.5 * a); ctx.fill(); }
  if (abajo > .02) { ctx.beginPath(); ctx.moveTo(-W + 6, H - 4); ctx.lineTo(W - 6, H - 4); ctx.lineTo(0, H - 4 - 110 * abajo); ctx.closePath(); ctx.fillStyle = fg(.5 * a); ctx.fill(); }
  if (arriba > .02) linea(0, -8, 0, H - 6 - 110 * abajo, a * .8, 3, [4, 6]);
  ctx.restore();
  // Zzz: el aburrimiento
  const z = ap(u, m * .55, .4) * (1 - ap(u, m, .4) * .6);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); T('z', 150 + q * 60, -40 - q * 110, { z: 34 + k * 8 + q * 14, w: 800, a: z * Math.sin(q * Math.PI) }); }
  // remate: lo que queda abajo brilla
  const br = ap(u, m + .6, .4);
  for (let k = 0; k < 10; k++) { const an = k / 10 * TAU_ + u * .5, r1 = 70, r2 = 95 + 12 * Math.sin(u * 5 + k); linea(Math.cos(an) * r1, 150 + Math.sin(an) * r1 * .55, Math.cos(an) * r2, 150 + Math.sin(an) * r2 * .55, br * .7, 3); }
  } finally { ctx.restore(); }
};

// 5 · La ciudad de Omelas: ciudad con banderas y sol; bajo la tierra, un niño en un cuarto con barrotes; remate: alguien se va caminando.
G.f020_omelas = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gy = 50, nin = ap(u, m * .55, .4), vete = P_(u, m, d), ca = a * (1 - vete * .35);
  // el sol
  aro(-185, -175, 34, ca, 4.5); for (let k = 0; k < 10; k++) { const an = k / 10 * TAU_ + u * .4; linea(-185 + Math.cos(an) * 46, -175 + Math.sin(an) * 46, -185 + Math.cos(an) * 60, -175 + Math.sin(an) * 60, ca * .8, 3.5); }
  // torres con banderas
  [[-120, 150], [-55, 210], [10, 130], [75, 185], [140, 120]].forEach(([x, h], i) => { const w = 52;
    rr(x - w / 2, gy - h, w, h, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ca); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - w / 2 - 4, gy - h); ctx.lineTo(x, gy - h - 34); ctx.lineTo(x + w / 2 + 4, gy - h); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
    linea(x, gy - h - 34, x, gy - h - 70, ca, 3); const fx = x, fy = gy - h - 70; ctx.beginPath(); ctx.moveTo(fx, fy);
    for (let k = 0; k <= 10; k++) ctx.lineTo(fx + k * 3.2, fy + 6 + Math.sin(u * 6 + k * .6 + i) * 4 * (k / 10)); for (let k = 10; k >= 0; k--) ctx.lineTo(fx + k * 3.2, fy + 20 + Math.sin(u * 6 + k * .6 + i) * 4 * (k / 10));
    ctx.closePath(); ctx.fillStyle = fg(ca * .8); ctx.fill();
    for (let k = 0; k < Math.floor(h / 45); k++) disco(x, gy - h + 28 + k * 40, 5, ca * (.4 + .4 * Math.abs(Math.sin(u * 2 + k + i)))); });
  linea(-260, gy, 260, gy, a, 5);
  // el sótano con el niño
  const sx = -10, sy = 175, sw = 150, sh = 110; rr(sx - sw / 2, sy - sh / 2, sw, sh, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * nin); ctx.fill(); ctx.strokeStyle = fg(a * (.3 + .7 * nin)); ctx.lineWidth = 4.5; ctx.stroke();
  linea(sx, gy, sx, sy - sh / 2, a * .4, 3, [6, 8]);
  // niño sentado, abrazando las rodillas
  const nx = sx, ny = sy + 38, bal = Math.sin(u * 2) * 2; disco(nx + bal, ny - 52, 11, nin); linea(nx + bal, ny - 40, nx, ny - 12, nin, 5); trazo([[nx, ny - 12], [nx + 20, ny - 26], [nx + 26, ny]], 1, nin, 5); linea(nx + bal, ny - 32, nx + 20, ny - 24, nin, 4);
  for (let k = 0; k < 5; k++) linea(sx - 55 + k * 27, sy - sh / 2 + 8, sx - 55 + k * 27, sy + sh / 2 - 8, nin * .75, 3.5);
  // remate: alguien se va
  const w = ap(u, m, .3), px = lerp(160, 265, eio(vete)), paso = Math.sin(u * 9);
  if (w > 0) { ctx.save(); ctx.translate(px, gy); disco(0, -74, 13, w); linea(0, -60, 0, -26, w, 5); linea(0, -26, -12 * paso, 0, w, 5); linea(0, -26, 12 * paso, 0, w, 5); linea(0, -50, -14 * paso, -30, w, 4.5); linea(0, -50, 14 * paso, -30, w, 4.5); ctx.restore();
    for (let k = 0; k < 4; k++) disco(px - 30 - k * 26, gy + 10, 3.5, w * (1 - k * .22)); }
  } finally { ctx.restore(); }
};

// perro sentado de perfil, mirando a la derecha
function f020_perro(x, y, s, a, u, rayas) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (rayas) ctx.setLineDash(rayas);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5;
  // cola que se mueve
  const c = Math.sin(u * 8) * .35; ctx.beginPath(); ctx.moveTo(-48, 30); ctx.quadraticCurveTo(-90, 20 - 30 * c, -84, -20 + 20 * c); ctx.stroke();
  // cuerpo sentado
  ctx.beginPath(); ctx.moveTo(-50, 60); ctx.bezierCurveTo(-60, 0, -30, -40, 10, -50); ctx.lineTo(34, -40); ctx.bezierCurveTo(40, 0, 30, 40, 40, 60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  linea(20, 0, 22, 60, a, 5); linea(-52, 60, 46, 60, a, 5);
  // cabeza con oreja caída
  ctx.beginPath(); ctx.ellipse(28, -80, 34, 30, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(52, -86); ctx.quadraticCurveTo(84, -84, 84, -66); ctx.quadraticCurveTo(70, -56, 52, -62); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); disco(82, -72, 6, a);
  ctx.beginPath(); ctx.ellipse(10, -84 + Math.sin(u * 2) * 3, 12, 30, .3, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  disco(38, -88, 4.5, a); ctx.restore();
}

// 6 · ¿El clon es tu perro? Perro original y su copia que se materializa; «ADN =»; remate: tu recuerdo solo en la nube del original, la del clon vacía con «?».
G.f020_clon = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), mat = eio(P_(u, .4, m * .8)), py = 160;
  f020_perro(-150, py, 1.25, a, u);
  // la copia: barrido de abajo hacia arriba
  ctx.save(); ctx.beginPath(); ctx.rect(20, py + 90 - 280 * mat, 260, 280 * mat); ctx.clip(); f020_perro(130, py, 1.25, a, u + 1.3, mat < 1 ? [10, 8] : null); ctx.restore();
  if (mat > 0 && mat < 1) linea(30, py + 90 - 280 * mat, 270, py + 90 - 280 * mat, a, 4);
  // mismo ADN
  const ea = ap(u, m * .75, .3); mono_('ADN', 0, 40, ea, 26); T('=', 0, 90, { z: 70 * rebote(u, m * .75, .35), w: 800, a: ea });
  // remate: las nubes de pensamiento (contorno de una sola pieza)
  const r = ap(u, m, .35), C = [[-42, 0, 34], [0, -14, 42], [42, 0, 34], [0, 16, 32]];
  const nub = (x, y, lleno) => { ctx.save(); if (!lleno) ctx.setLineDash([8, 8]); ctx.strokeStyle = fg(r * a); ctx.lineWidth = 9;
      for (const [dx, dy, q] of C) { ctx.beginPath(); ctx.arc(x + dx, y + dy, q, 0, TAU_); ctx.stroke(); } ctx.restore();
    for (const [dx, dy, q] of C) disco(x + dx, y + dy, q - 1, 1, bg(1)); };
  const ny = -95;
  if (r > 0) { disco(-110, 10, 7, r * a); disco(-118, -22, 10, r * a); nub(-125, ny, true);
    // en la nube del original: un corazón que late (te recuerda)
    const hx = -125, hy = ny - 2, hs = 22 * (1 + .12 * Math.max(0, Math.sin(u * 7)));
    ctx.beginPath(); ctx.moveTo(hx, hy + hs * .9); ctx.bezierCurveTo(hx - hs * 1.6, hy - hs * .2, hx - hs * .7, hy - hs * 1.3, hx, hy - hs * .45); ctx.bezierCurveTo(hx + hs * .7, hy - hs * 1.3, hx + hs * 1.6, hy - hs * .2, hx, hy + hs * .9); ctx.fillStyle = fg(r); ctx.fill();
    disco(170, 10, 7, r * a); disco(162, -22, 10, r * a); nub(155, ny, false);
    T('?', 155, ny + 4 + Math.sin(u * 4) * 4, { z: 60 * rebote(u, m + .3, .4), w: 800, a: ap(u, m + .3) }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f020_animales: [['tachar', .45, .3], ['tachar', .65, .3], ['latido', 'm', .4]],
  f020_recuerdo: [['ojo', .1, .25], ['rasgar', .35, .3], ['pulso_grave', 'm', .3]],
  f020_genes: [['escaner', .05, .25], ['tijeras', .3, .35], ['clic', 'm', .35]],
  f020_eterno: [['tictac', .05, .3], ['vuelta', .2, .3], ['campanilla', 'm', .3]],
  f020_omelas: [['campana', .05, .25], ['puerta', .4, .3], ['pasos', 'm', .35]],
  f020_clon: [['escaner', .08, .3], ['zumbido', .3, .25], ['pop', 'm', .3]],
});
