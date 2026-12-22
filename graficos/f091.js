// Gráficos de «Las 6 parábolas de Buda que NO conoces» (serie filosofía, f091, 12 dic 2026).

// mujer con vestido (pies en y)
function f091_mujer(x, y, s, a, u = 0, anda = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * 8) * .35 * anda; linea(-7, -12, -7 + Math.sin(p) * 14, 0, a, 5); linea(7, -12, 7 - Math.sin(p) * 14, 0, a, 5);
  ctx.beginPath(); ctx.moveTo(-6, -58); ctx.lineTo(-22, -12); ctx.lineTo(22, -12); ctx.lineTo(6, -58); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, -74, 15, a); ctx.beginPath(); ctx.arc(0, -76, 19, Math.PI * .85, Math.PI * 2.15); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-17, -70, -20, -50, a, 4); linea(17, -70, 20, -50, a, 4);
  ctx.restore();
}
// Buda sentado (base en y), con su chongo
function f091_buda(x, y, s, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(-34, -8); ctx.quadraticCurveTo(0, 6, 34, -8); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -4, 46, 10, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  disco(0, -84, 16, a); disco(0, -103, 7, a); ctx.restore();
}

// 1 · La flecha envenenada: un hombre con una flecha clavada; alrededor brotan preguntas y el veneno se extiende; en m cae; la flecha late: era lo urgente.
G.f091_flecha = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); ctx.translate(0, -25); try {
  const a = ap(u, .1), piso = 185, x = -40, cae = ei(P_(u, m, m + .55)), rot = -1.5 * cae, urge = ap(u, m + .6, .3), ven = P_(u, .2, m);
  linea(-190, piso, 190, piso, a * .45, 3);
  ctx.save(); ctx.translate(x, piso); ctx.rotate(rot);
  // veneno: venas punteadas que crecen desde la herida
  const wx = 0, wy = -46 * 1.6;
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + .4, L = 20 + 55 * ven * (.7 + .3 * hash(i, 1)); const pts = []; for (let j = 0; j <= 8; j++) { const r = L * j / 8; pts.push([wx + Math.cos(an + Math.sin(j + i) * .3) * r, wy + Math.sin(an + Math.sin(j + i) * .3) * r]); } trazo(pts, 1, a * .55 * ven, 3); }
  monito(0, 0, { s: 1.6, a, brazos: lerp(.15, -.3, cae) + Math.sin(u * 3) * .05 });
  // la flecha: clavada, entra desde la derecha
  const fx = 130, fy = wy - 50; linea(wx, wy, fx, fy, a, 5);
  for (const k of [0, 14, 28]) { const bx = fx - k * .93, by = fy + k * .36; linea(bx, by, bx + 14, by - 18, a, 4); linea(bx, by, bx + 20, by + 8, a, 4); }
  // la herida late (lo urgente)
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(wx + 20, wy - 8, 24 + q * 46, a * (.25 + .5 * urge) * (1 - q), 4); }
  disco(wx, wy, 6, a);
  ctx.restore();
  // las preguntas que se hace en vez de sacarla
  for (let i = 0; i < 6; i++) { const t0 = .2 + i * (m - .6) / 6, k = ap(u, t0, .25), px = [-150, 110, -130, 150, -55, 55][i], py = [-40, -100, -140, -20, -150, -140][i] + Math.sin(u * 2 + i) * 8 - cae * 20, z = [70, 60, 54, 64, 50, 56][i];
    if (k > 0) T('?', px, py, { z: z * (1 + .1 * (1 - k)), w: 800, a: a * k * (1 - .5 * urge) }); }
  } finally { ctx.restore(); }
};

// casita con puerta (base en y)
function f091_casa(x, y, a, cerrada) {
  ctx.beginPath(); ctx.moveTo(x - 46, y); ctx.lineTo(x - 46, y - 66); ctx.lineTo(x, y - 110); ctx.lineTo(x + 46, y - 66); ctx.lineTo(x + 46, y); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(x - 15, y - 46, 30, 46, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
}
// 2 · La semilla de mostaza: arriba, la semilla que busca; ella pasa casa por casa con su tazón y en cada una sale una ✗; en m ya no queda ninguna y las casas laten juntas.
G.f091_mostaza = (u, d, m) => {
  ctx.save(); ctx.scale(1.42, 1.42); ctx.translate(0, -30); try {
  const a = ap(u, .1), piso = 175, xs = [-148, -49, 49, 148], camina = P_(u, .15, m * .95), wx = lerp(-185, 175, camina), todos = ap(u, m, .3);
  linea(-196, piso, 196, piso, a * .45, 3);
  // la semilla que busca (se apaga en m)
  const sa = a * (1 - .75 * todos); ctx.beginPath(); ctx.ellipse(0, -110, 20, 26, .5, 0, TAU_); ctx.fillStyle = fg(sa * .35); ctx.fill(); ctx.strokeStyle = fg(sa); ctx.lineWidth = 4; ctx.stroke(); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, -110, 34 + q * 34, sa * .4 * (1 - q), 3); }
  aro(0, -110, 60, sa * .5, 3, 0, TAU_, [6, 8]);
  xs.forEach((hx, i) => { f091_casa(hx, piso, a);
    const t0 = .15 + (m * .95 - .15) * ((hx + 185) / 360) + .1, k = P_(u, t0, t0 + .3);
    tache(hx, piso - 140, 18, k, a, 6);
    if (todos > 0) for (let j = 0; j < 2; j++) { const q = cic_(u, .5, j / 2 + i * .1); aro(hx, piso - 60, 50 + q * 40, todos * .3 * (1 - q), 3); } });
  // ella con su tazón vacío
  f091_mujer(wx, piso, 1.15, a, u, camina < 1 ? 1 : 0);
  ctx.beginPath(); ctx.ellipse(wx + 26, piso - 62, 16, 9, 0, 0, Math.PI); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(wx + 10, piso - 62, wx + 42, piso - 62, a, 3.5); linea(wx, piso - 56, wx + 14, piso - 62, a, 4);
  } finally { ctx.restore(); }
};

// el elefante (cabeza a la izquierda). pata = 0..1 la pata delantera se vuelve columna; cola = 0..1 la cola se vuelve escoba; todo = 0..1 se ve completo
function f091_elef(a, u, pata, cola, todo) {
  const tenue = a * lerp(.22, 1, todo), dash = todo < .5 ? [8, 10] : null, lw = 5;
  const st = (al, w = lw, dd = dash) => { ctx.save(); if (dd) ctx.setLineDash(dd); ctx.strokeStyle = fg(al); ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
  // patas
  const P = [-95, -45, 70, 115]; P.forEach((px, i) => { rr(px - 20, 20, 40, 150, 10); const esPata = i === 0; ctx.fillStyle = bg(1); ctx.fill(); st(esPata ? Math.max(tenue, a * pata) : tenue, lw, esPata && pata > .5 ? null : dash); });
  // columna griega sobre la pata
  if (pata > 0 && todo < 1) { const k = pata * (1 - todo), px = P[0]; rr(px - 32, 14, 64, 16, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 4; ctx.stroke(); rr(px - 30, 160, 60, 14, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); for (const dx of [-10, 0, 10]) linea(px + dx, 36, px + dx, 154, a * k * .6, 2.5); }
  // cuerpo
  ctx.beginPath(); ctx.ellipse(10, -30, 160, 95, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * todo * a); ctx.fill(); st(tenue);
  // cola
  const cw = Math.sin(u * 3) * .15; ctx.save(); ctx.translate(168, -40); ctx.rotate(cw); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(30, 40, 22, 90); st(Math.max(tenue, a * cola), 4, cola > .5 ? null : dash);
  const esc = cola * (1 - todo); for (let i = -3; i <= 3; i++) linea(22, 88, 22 + i * (5 + 9 * esc), 104 + 28 * esc, Math.max(tenue, a * cola), 3); ctx.restore();
  // cabeza, oreja y trompa
  const tw = Math.sin(u * 2.2) * .1;
  ctx.beginPath(); ctx.arc(-150, -70, 70, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * todo * a); ctx.fill(); st(tenue);
  ctx.save(); ctx.translate(-200, -40); ctx.rotate(tw); ctx.beginPath(); ctx.moveTo(0, -10); ctx.bezierCurveTo(-30, 40, -40, 120, -10, 160); ctx.quadraticCurveTo(10, 170, 12, 150); st(tenue, 18 * .0 + 5); ctx.restore();
  ctx.beginPath(); ctx.ellipse(-112, -60, 42, 58, .1, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); st(tenue);
  disco(-172, -86, 6, tenue);
  // colmillo
  ctx.beginPath(); ctx.moveTo(-190, -20); ctx.quadraticCurveTo(-230, 0, -240, -30); st(tenue, 4);
}
// ciego con venda (pies en y), brazo hacia (bx, by) relativo
function f091_ciego(x, y, s, a, bx, by) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); disco(0, -74, 15, a); rr(-18, -80, 36, 9, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5); linea(0, -48, bx, by, a, 5); linea(0, -48, bx * .6, by * .4 + 10, a, 5); ctx.restore();
}
// 3 · El elefante y los ciegos: el elefante casi no se ve (punteado); uno toca la pata y se vuelve columna; otro toca la cola y se vuelve escoba; en m aparece el elefante entero.
G.f091_elefante = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); ctx.translate(-5, -20); try {
  const a = ap(u, .1), pata = ap(u, d * .12, .35), cola = ap(u, m * .55, .35), todo = eio(P_(u, m, m + .7));
  linea(-260, 170, 260, 170, a * .45, 3);
  f091_elef(a, u, pata, cola, todo);
  // ciego 1 abraza la pata (entre las patas)
  f091_ciego(-25 + Math.sin(u * 2) * 2, 170, 1.1, a, -38, -40 + Math.sin(u * 4) * 4);
  // ciego 2 toca la cola
  f091_ciego(240, 170, 1.1, a * ap(u, m * .4, .3), -30, -64 + Math.sin(u * 5) * 6);
  // remate: brillo alrededor del elefante completo
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(-10, -20, 240 + q * 30, 140 + q * 20, 0, 0, TAU_); ctx.strokeStyle = fg(todo * .22 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// bola de insulto (espinas que vibran)
function f091_espinas(x, y, r, a, u) { ctx.beginPath(); for (let i = 0; i <= 22; i++) { const an = i / 22 * TAU_, rr_ = r * (i % 2 ? .55 : 1) * (1 + .08 * Math.sin(u * 20 + i)); const px = x + Math.cos(an) * rr_, py = y + Math.sin(an) * rr_; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); }
// 4 · El insulto: el hombre lanza una bola de espinas; se detiene frente a Buda, que no la toma; se envuelve como regalo; en m regresa a las manos de quien la mandó.
G.f091_insulto = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); ctx.translate(0, -25); try {
  const a = ap(u, .1), piso = 185, hx = -135, bx = 125, va = eio(P_(u, .25 * m, .55 * m)), regalo = ap(u, .62 * m, .3), vuelve = eio(P_(u, m, m + .6)), tiene = ap(u, m + .55, .2);
  linea(-190, piso, 190, piso, a * .45, 3);
  // el hombre enojado
  const enojo = 1 - tiene;
  monito(hx, piso, { s: 1.5, a, brazos: tiene > 0 ? .25 : (va > 0 && va < 1 ? .9 : .2 + .15 * Math.sin(u * 12)), inc: enojo * Math.sin(u * 15) * .03 });
  for (let i = 0; i < 3; i++) linea(hx - 20 + i * 20, piso - 160, hx - 26 + i * 26, piso - 185, a * enojo * (.5 + .5 * Math.sin(u * 10 + i)), 4);
  // Buda tranquilo
  f091_buda(bx, piso, 1.6, a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(bx, piso - 80, 70 + q * 60, a * .3 * (1 - q), 3); }
  // la bola: va, se queda flotando frente a Buda, se envuelve y regresa
  let ox, oy; if (vuelve > 0) { ox = lerp(35, hx + 30, vuelve); oy = lerp(-30, piso - 110, vuelve) - Math.sin(vuelve * Math.PI) * 90; }
  else { ox = lerp(hx + 30, 35, va); oy = lerp(piso - 110, -30, va) - Math.sin(va * Math.PI) * 90 + (va >= 1 ? Math.sin(u * 3) * 8 : 0); }
  if (va > 0) { f091_espinas(ox, oy, 38, a, u);
    if (regalo > 0) { rr(ox - 50, oy - 50, 100, 100, 8); ctx.fillStyle = bg(.6 * regalo); ctx.fill(); ctx.strokeStyle = fg(a * regalo); ctx.lineWidth = 5; ctx.stroke(); linea(ox, oy - 50, ox, oy + 50, a * regalo, 4); linea(ox - 50, oy, ox + 50, oy, a * regalo, 4);
      ctx.save(); ctx.translate(ox, oy - 50); ctx.beginPath(); ctx.ellipse(-14, -10, 14, 9, -.4, 0, TAU_); ctx.ellipse(14, -10, 14, 9, .4, 0, TAU_); ctx.strokeStyle = fg(a * regalo); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); } }
  // en m: rayitas de sorpresa cuando le regresa
  if (tiene > 0) for (let i = 0; i < 3; i++) { const an = -2.2 + i * .45; linea(hx + Math.cos(an) * 120, piso - 120 + Math.sin(an) * 120, hx + Math.cos(an) * 150, piso - 120 + Math.sin(an) * 150, a * tiene * (.6 + .4 * Math.sin(u * 8)), 4); }
  } finally { ctx.restore(); }
};

// salero (inclinado ang)
function f091_salero(x, y, ang, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(-22, -40, 44, 70, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -40, 22, 10, 0, Math.PI, TAU_); ctx.stroke(); for (const dx of [-8, 0, 8]) disco(dx, -44, 2.5, a); ctx.restore(); }
// 5 · La sal y el río: la sal cae en un vaso y el agua se pone turbia; en m cae la misma sal en un río que sigue corriendo limpio.
G.f091_sal = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), vx = -135, top = -10, bot = 170, cae1 = entre(u, .15, m * .55, .15), turb = eio(P_(u, .3, m * .75)), cae2 = entre(u, m, m + 1, .15), limpio = ap(u, m + .9, .3);
  // el vaso
  const forma = () => { ctx.beginPath(); ctx.moveTo(vx - 62, top); ctx.lineTo(vx - 48, bot); ctx.lineTo(vx + 48, bot); ctx.lineTo(vx + 62, top); };
  ctx.save(); forma(); ctx.closePath(); ctx.clip(); const ny = top + 30;
  ctx.beginPath(); ctx.moveTo(vx - 70, ny); for (let i = 0; i <= 14; i++) ctx.lineTo(vx - 70 + i * 10, ny + Math.sin(u * 4 + i * .8) * 3); ctx.lineTo(vx + 70, bot); ctx.lineTo(vx - 70, bot); ctx.closePath(); ctx.fillStyle = fg((.08 + .22 * turb) * a); ctx.fill();
  for (let i = 0; i < 12; i++) { const q = cic_(u, .4, hash(i, 2)); disco(vx - 45 + hash(i, 3) * 90, lerp(ny, bot, q), 3, a * turb * .8); }
  ctx.restore(); forma(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
  // carita de asco sobre el vaso cuando ya está turbio
  const asco = ap(u, m * .7, .3); if (asco > 0) { for (let i = 0; i < 3; i++) { const q = cic_(u, .7, i / 3), x = vx - 30 + i * 30; trazo([[x, top - 20 - q * 60], [x + 8, top - 35 - q * 60], [x, top - 50 - q * 60]], 1, a * asco * .6 * Math.sin(q * Math.PI), 3); } }
  // salero 1
  f091_salero(vx + 10, -150, lerp(0, 2.4, ap(u, .1, .25)) * (1 - ap(u, m * .55, .3)), a);
  if (cae1 > 0) for (let i = 0; i < 10; i++) { const q = cic_(u, 2, i / 10); disco(vx + 5 + Math.sin(i * 3) * 8, lerp(-120, ny, q), 3, a * cae1); }
  // el río
  ctx.save(); ctx.beginPath(); ctx.rect(-30, 40, 270, 130); ctx.clip();
  ctx.fillStyle = fg(.07 * a); ctx.fillRect(-30, 40, 270, 130);
  for (let r = 0; r < 4; r++) { const y = 62 + r * 30, off = (u * 110 * (1 + r * .1)) % 90; for (let k = -1; k < 4; k++) { const x0 = -30 + k * 90 + off; const pts = []; for (let j = 0; j <= 8; j++) pts.push([x0 + j * 6, y + Math.sin((x0 + j * 6) * .06 + u * 2) * 3]); trazo(pts, 1, a * .5, 3); } }
  ctx.restore();
  linea(-30, 40, 240, 40, a, 5); linea(-30, 170, 240, 170, a, 5);
  // salero 2 sobre el río
  const s2 = ap(u, m * .8, .3); if (s2 > 0) { f091_salero(110, -110, lerp(0, 2.4, ap(u, m - .1, .25)), a * s2);
    if (cae2 > 0) for (let i = 0; i < 10; i++) { const q = cic_(u, 2, i / 10); const yy = lerp(-80, 70, q); disco(105 + Math.sin(i * 3) * 8 + q * 30, yy, 3, a * cae2 * (yy > 50 ? 1 - (yy - 50) / 20 : 1)); } }
  // remate: el río brilla limpio
  if (limpio > 0) for (const [sx, sy] of [[30, 75], [170, 140], [210, 70]]) { const r = (12 + 6 * Math.sin(u * 6 + sx)) * limpio; linea(sx - r, sy, sx + r, sy, limpio, 3.5); linea(sx, sy - r, sx, sy + r, limpio, 3.5); }
  } finally { ctx.restore(); }
};

// 6 · Angulimala: el bandido corre con todo y Buda camina despacio delante, y la distancia no cambia; en m los dos se detienen y queda la calma.
G.f091_detente = (u, d, m) => {
  ctx.save(); ctx.scale(1.6, 1.6); ctx.translate(0, -40); try {
  const a = ap(u, .1), piso = 175, para = eio(P_(u, m, m + .45)), vel = 1 - para;
  // piso que corre (marcas que van a la izquierda)
  linea(-175, piso, 175, piso, a * .45, 3);
  const off = (u * 260) % 60; for (let i = 0; i < 9; i++) { const x = 175 - ((i * 50 + (u < m ? u : m) * 260) % 380); linea(x, piso + 14, x + 24, piso + 14, a * .4, 3); }
  // el bandido corriendo (inclinado, piernas rápidas)
  const bx = -90 + Math.sin(u * 3) * 6 * vel, ph = Math.sin(u * 16) * vel;
  ctx.save(); ctx.translate(bx, piso); ctx.rotate(.3 * vel); ctx.scale(1.5, 1.5);
  disco(0, -74, 15, a); rr(-17, -80, 34, 8, 3); ctx.fillStyle = fg(a); ctx.fill(); linea(0, -58, 0, -24, a, 5);
  linea(0, -24, Math.sin(ph * .8) * 26, -24 + Math.cos(ph * .8) * 24, a, 5); linea(0, -24, -Math.sin(ph * .8) * 26, -24 + Math.cos(ph * .8) * 24, a, 5);
  linea(0, -48, 22 * vel + Math.sin(ph) * 10, -40 - 10 * vel, a, 5); linea(0, -48, -18 + Math.sin(-ph) * 10 * vel, -32, a, 5);
  ctx.restore();
  for (let i = 0; i < 3; i++) { const q = cic_(u, 1.6, i / 3); disco(bx - 20 - q * 30, piso - 150 + q * 20, 3.5, a * vel * (1 - q)); }
  for (let i = 0; i < 4; i++) { const q = cic_(u, 2, i / 4); linea(bx - 60 - q * 60, piso - 120 + i * 22, bx - 30 - q * 60, piso - 120 + i * 22, a * vel * .5 * (1 - q), 4); }
  // Buda camina despacio; en m se voltea y se queda quieto
  const gx = 95, pb = Math.sin(u * 3.5) * .25 * vel;
  ctx.save(); ctx.translate(gx, piso); ctx.scale(1.5, 1.5);
  linea(-6, -12, -6 + Math.sin(pb) * 16, 0, a, 5); linea(6, -12, 6 - Math.sin(pb) * 16, 0, a, 5);
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-24, -10); ctx.lineTo(24, -10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, -78, 15, a); disco(0, -97, 6, a); ctx.restore();
  // remate: calma en los dos
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(gx, piso - 80, 70 + q * 60, para * .4 * (1 - q), 3); aro(bx, piso - 80, 60 + q * 50, para * .25 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f091_flecha: [['golpe', .02, .35], ['pop', .25, .3], ['caida', 'm', .35]],
  f091_mostaza: [['pasos', .05, .3], ['tachar', .4, .3], ['golpe_grave', 'm', .35]],
  f091_elefante: [['tic', .15, .3], ['pasos', .4, .25], ['ojo', 'm', .35]],
  f091_insulto: [['whoosh', .25, .3], ['papel', .62, .3], ['vuelta', 'm', .35]],
  f091_sal: [['caida', .05, .3], ['burbujas', 'm', .3], ['campanilla', .85, .3]],
  f091_detente: [['pasos', .05, .3], ['golpe_grave', 'm', .35]],
});
