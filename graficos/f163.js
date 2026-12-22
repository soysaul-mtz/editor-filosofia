// Gráficos de «Las 7 leyes humanas que NO conoces» (serie filosofía, bloque C, f163).

// 1 · Yerkes-Dodson: la bolita sube la curva con la presión, llega a la cima… y se cae del otro lado temblando.
G.f163_yerkes = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y0 = 170, f = x => y0 - 300 * Math.exp(-(x * x) / (2 * 105 * 105)), rem = d * .55;
  // ejes
  linea(-235, y0 + 10, 240, y0 + 10, a, 4); flecha(-235, y0 + 10, 245, y0 + 10, 1, a, 4); linea(-235, y0 + 10, -235, -150, a * .7, 3);
  mono_('PRESIÓN', 150, y0 + 48, a * ap(u, .3), 24);
  // la curva
  const pts = []; for (let i = 0; i <= 60; i++) { const x = -225 + i * 450 / 60; pts.push([x, f(x)]); } trazo(pts, eo(P_(u, .05, .7)), a, 5);
  // zonas: poca y demasiada
  for (let k = 0; k < 3; k++) { const x = 140 + k * 30; linea(x, y0 - 10, x + 14, y0 - 30, a * ap(u, rem) * .5, 3); }
  // la bolita
  const mov = u < rem ? eio(P_(u, .4, rem)) * .5 : .5 + eio(P_(u, rem, rem + .7)) * .38, bx = lerp(-200, 200, mov), tiembla = u > rem + .5 ? Math.sin(u * 40) * 5 : 0, by = f(bx) - 26;
  disco(bx + tiembla, by, 24, 1, bg(1)); aro(bx + tiembla, by, 24, a, 5); disco(bx + tiembla - 7, by - 4, 3.5, a); disco(bx + tiembla + 7, by - 4, 3.5, a);
  const cima = entre(u, rem - .5, rem + .4); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u; linea(bx + Math.cos(an) * 36, by + Math.sin(an) * 36, bx + Math.cos(an) * 50, by + Math.sin(an) * 50, a * cima * .8, 3); }
  // al bloquearse: rayitas de estrés
  const blq = ap(u, rem + .5); for (let k = 0; k < 3; k++) { const x = bx - 30 + k * 30; trazo([[x, by - 40], [x + 8, by - 52], [x - 4, by - 62], [x + 6, by - 74]], 1, a * blq * (.6 + .4 * Math.sin(u * 12 + k)), 3); }
  } finally { ctx.restore(); }
};

// libro abierto de línea
const f163_libro = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(k * 25, -42, k * 60, -36); ctx.lineTo(k * 60, 30); ctx.quadraticCurveTo(k * 25, 24, 0, 36); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
    for (let i = 0; i < 3; i++) linea(k * 12, -16 + i * 16, k * 48, -18 + i * 16, al * .5, 2 / s); } ctx.restore(); };

// 2 · Efecto Lindy: el libro trae una línea larga de pasado; la moda, una cortita. En el remate cada futuro crece igual que su pasado.
G.f163_lindy = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .62, fut = eio(P_(u, rem - .2, rem + .6));
  // la línea de HOY
  linea(0, -200, 0, 230, a * .8, 3, [8, 8]); mono_('HOY', 0, -225, a * ap(u, .2), 24);
  // fila del libro
  const y1 = -70, L1 = 230 * eio(P_(u, .2, rem * .6));
  linea(-L1, y1, 0, y1, a, 7); for (let i = 1; i < 9; i++) { const x = -i * 26; if (x > -L1) linea(x, y1 - 10, x, y1 + 10, a * .5, 2); }
  linea(0, y1, 230 * fut, y1, a * .9, 7, [14, 10]);
  if (fut > 0) disco(230 * fut, y1, 8, a);
  f163_libro(0, y1 - 75 + Math.sin(u * 2) * 4, 1.05, a);
  // fila de la moda
  const y2 = 140, L2 = 50 * eio(P_(u, .5, rem * .7)), fl = .7 + .3 * Math.sin(u * 12);
  linea(-L2, y2, 0, y2, a, 7); linea(0, y2, 50 * fut, y2, a * .9, 7, [10, 8]);
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * 2, r = k % 2 ? 18 : 34; linea(Math.cos(an) * 6, y2 - 70 + Math.sin(an) * 6, Math.cos(an) * r, y2 - 70 + Math.sin(an) * r, a * fl, 3.5); }
  // ayer y mañana
  mono_('AYER', -170, 230, a * ap(u, .4), 24); mono_('MAÑANA', 170, 230, a * ap(u, rem), 24);
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.2, k / 2); flecha(150 + q * 40, 190, 175 + q * 40, 190, 1, a * fut * (1 - q) * .8, 3); }
  } finally { ctx.restore(); }
};

// 3 · Ley de Campbell: el medidor del número sube (y se tuerce); el de lo real baja. En el remate: «EXAMEN» contra «APRENDER».
G.f163_campbell = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), sube = eio(P_(u, .3, m - .2)), cambia = eio(P_(u, m, m + .4)), y0 = 200, H = 340;
  const medidor = (x, q, tuerce, t1, t2) => {
    rr(x - 55, y0 - H, 110, H, 20); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    const h = (H - 16) * q; ctx.beginPath(); const N = 24;
    for (let i = 0; i <= N; i++) { const yy = y0 - 8 - h * i / N, xx = x - 45 + Math.sin(i / N * 9 + u * 6) * tuerce * (i / N) * 26; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    for (let i = N; i >= 0; i--) { const yy = y0 - 8 - h * i / N, xx = x + 45 + Math.sin(i / N * 9 + u * 6) * tuerce * (i / N) * 26; ctx.lineTo(xx, yy); }
    ctx.closePath(); ctx.fillStyle = fg(.5 * a); ctx.fill();
    mono_(t1, x, y0 + 36, a * (1 - cambia), 24); mono_(t2, x, y0 + 36, a * cambia, 24); };
  medidor(-120, lerp(.3, .97, sube) + .01 * Math.sin(u * 5), sube, 'NÚMERO', 'EXAMEN');
  medidor(120, lerp(.75, .15, sube) + .01 * Math.sin(u * 4 + 1), 0, 'LO REAL', 'APRENDER');
  T(String(Math.round(lerp(60, 100, sube))), -120, -185, { z: 54, w: 800, a: a * ap(u, .2) });
  T('≠', 0, 20, { z: 70, w: 800, a: a * ap(u, m * .6) * (.7 + .3 * Math.sin(u * 5)) });
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); flecha(-205, 120 - q * 160, -205, 80 - q * 160, 1, a * ap(u, .4) * (1 - q), 4); flecha(205, -100 + q * 160, 205, -60 + q * 160, 1, a * ap(u, .4) * (1 - q), 4); }
  } finally { ctx.restore(); }
};

// 4 · Principio de Peter: el organigrama; lo ascienden caja por caja (con palomita) hasta la de arriba, donde se queda con «?».
G.f163_peter = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), rem = d * .6;
  const C = [[-170, 175], [0, 175], [170, 175], [-90, 30], [90, 30], [0, -115]];
  // líneas del organigrama
  [[5, 3], [5, 4], [3, 0], [3, 1], [4, 2]].forEach(([i, j], k) => { const [x0, y0] = C[i], [x1, y1] = C[j], ym = (y0 + y1) / 2; trazo([[x0, y0 + 30], [x0, ym], [x1, ym], [x1, y1 - 30]], eo(P_(u, .05 + k * .05, .5 + k * .05)), a * .6, 3); });
  C.forEach(([x, y], i) => { const s = rebote(u, .05 + i * .05, .3); if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-70, -30, 140, 60, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * (i === 5 ? 1 : .8)); ctx.lineWidth = i === 5 ? 5 : 4; ctx.stroke(); ctx.restore(); });
  // el camino: 1 → 3 → 5
  const ruta = [1, 3, 5], paso = (rem - .4) / 2, k = clamp((u - .4) / paso, 0, 2), i = Math.min(1, Math.floor(k)), f = eio(clamp(k - i)), A = C[ruta[i]], B = C[ruta[Math.min(2, i + 1)]];
  const x = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f) - 30 - Math.sin(f * Math.PI) * 60, arriba = ap(u, rem, .3);
  monito(x, y, { s: .85, a, brazos: f > .05 && f < .95 ? .8 : .1, inc: arriba * .14 * Math.sin(u * 5) });
  // palomitas en los puestos donde le fue bien
  palomita(C[1][0] + 95, C[1][1], 14, P_(u, .25, .5), a, 5); palomita(C[3][0] + 95, C[3][1], 14, P_(u, .4 + paso * .8, .65 + paso * .8), a, 5);
  // arriba: ya no sabe; y ahí se queda
  T('?', x + 55, y - 95 - Math.sin(u * 4) * 5, { z: 60, w: 800, a: a * arriba });
  reloj(150, -150, 40, u * 4, a * arriba);
  aro(C[5][0], C[5][1], 95 + 6 * Math.sin(u * 5), a * arriba * .45, 3, 0, TAU_, [8, 10]);
  } finally { ctx.restore(); }
};

// 5 · Ley de Sturgeon: diez cosas caen; nueve se van al bote, una sola brilla.
G.f163_sturgeon = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), N = 10, buena = 6;
  // el bote
  const bx = -110, by = 115; ctx.beginPath(); ctx.moveTo(bx - 85, by - 70); ctx.lineTo(bx - 65, by + 90); ctx.lineTo(bx + 65, by + 90); ctx.lineTo(bx + 85, by - 70); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(bx - 95, by - 78, bx + 95, by - 78, a, 6); for (let k = -1; k <= 1; k++) linea(bx + k * 35, by - 40, bx + k * 28, by + 70, a * .4, 3);
  // el pedestal
  const px = 135, py = 135; rr(px - 70, py - 20, 140, 90, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // las cosas que caen
  const figura = (i, x, y, s, al) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const t = i % 3;
    if (i === buena) { ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -1.57 + k * Math.PI / 5, r = k % 2 ? 14 : 34; k ? ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r) : ctx.moveTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg(.35 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); }
    else if (t === 0) { rr(-20, -26, 40, 52, 4); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); linea(-10, -26, -10, 26, al, 3); }
    else if (t === 1) { aro(0, 0, 25, al, 4); disco(0, 0, 6, al); }
    else { rr(-28, -20, 56, 40, 4); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); for (let k = 0; k < 3; k++) disco(-18 + k * 18, -13, 3, al); }
    ctx.restore(); };
  for (let i = 0; i < N; i++) { const t0 = .2 + i * (m - .5) / N, p = P_(u, t0, t0 + .55); if (p <= 0) continue;
    const x0 = -195 + i * 43, y0 = -195, e = eio(p);
    if (i === buena) { const x = lerp(x0, px, e), y = lerp(y0, py - 60, e) - Math.sin(e * Math.PI) * 60, s = lerp(1, 1.6, ap(u, m)) * (1 + .08 * Math.sin(u * 6) * ap(u, m)); figura(i, x, y, s, a); if (p >= 1) for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u; linea(x + Math.cos(an) * 64, y + Math.sin(an) * 64, x + Math.cos(an) * 80, y + Math.sin(an) * 80, a * .7 * ap(u, m), 3); } }
    else { const x = lerp(x0, bx + ((i * 37) % 90) - 45, e), y = lerp(y0, by - 10 + ((i * 13) % 40), e * e), al = a * lerp(1, .35, e); figura(i, x, y, 1, al); } }
  mono_('90%', bx, by - 118, a * ap(u, m * .7), 30); mono_('10%', px, py + 25, a * ap(u, m), 30);
  } finally { ctx.restore(); }
};

// vela de línea con su flama
const f163_vela = (x, y, s, al, u, k = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-12, -50, 24, 50, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5 / s; ctx.stroke(); linea(0, -50, 0, -58, al, 2.5 / s);
  const fl = 1 + .12 * Math.sin(u * 13 + k * 2.1); ctx.beginPath(); ctx.moveTo(0, -60 - 26 * fl); ctx.quadraticCurveTo(12, -68, 0, -58); ctx.quadraticCurveTo(-12, -68, 0, -60 - 26 * fl); ctx.fillStyle = fg(.85 * al); ctx.fill(); ctx.restore(); };

// 6 · Ley de Weber: una vela más en el cuarto oscuro se nota muchísimo; en el cuarto lleno de velas, casi nada.
G.f163_weber = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), entra = eio(P_(u, d * .25, m - .3)), y0 = -20, W = 220, H = 300;
  const cuarto = (x, fondo, velas, brillo) => { rr(x - W / 2, y0 - H / 2, W, H, 12); ctx.fillStyle = fg(fondo * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); };
  // cuarto oscuro
  const lx = -125, rx = 125;
  cuarto(lx, .02 + .2 * entra, 0); for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(lx, y0 + 40, lerp(20, 100, entra) + q * 40 * entra, a * entra * (1 - q) * .6, 3); }
  f163_vela(lx, y0 + 100, 1.3 * Math.max(.01, rebote(u, d * .25, .35)), a, u);
  // cuarto iluminado con muchas velas
  cuarto(rx, .22, 0);
  for (let i = 0; i < 9; i++) { const vx = rx - 75 + (i % 3) * 75, vy = y0 - 60 + Math.floor(i / 3) * 95; f163_vela(vx, vy + 40, .75, a * .85, u, i); }
  const nueva = rebote(u, d * .25 + .2, .35); if (nueva > 0) { f163_vela(rx + 40, y0 + 135, .75 * nueva, a, u, 9); }
  mono_('+1', lx, y0 - H / 2 - 30, a * ap(u, d * .25), 30); mono_('+1', rx, y0 - H / 2 - 30, a * ap(u, d * .25 + .2), 30);
  // remate
  palomita(lx, y0 + H / 2 + 50, 28, P_(u, m, m + .35), a, 8);
  T('?', rx, y0 + H / 2 + 50, { z: 60, w: 800, a: a * ap(u, m + .3) * (.7 + .3 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

// 7 · Efecto Ringelmann: llegan más a jalar la cuerda; la barrita de fuerza de cada uno se encoge.
G.f163_ringelmann = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), N = 6, n = 1 + Math.floor(clamp(P_(u, .3, d * .72)) * (N - 1) + .001), base = 200, ry = base - 62;
  linea(-215, base, 215, base, a * .4, 3);
  // el poste
  rr(175, base - 140, 40, 140, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // la cuerda tensa que tiembla
  const tiem = Math.sin(u * 20) * 2; ctx.beginPath(); ctx.moveTo(-225, ry + tiem); ctx.quadraticCurveTo(-20, ry + 6 - tiem, 175, ry - 30); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // los que jalan
  const fz = 1 / Math.pow(n, .45);
  for (let i = 0; i < n; i++) { const x = 135 - i * 64, ent = ap(u, .3 + (i ? (i - .5) / (N - 1) * (d * .72 - .3) : 0), .25), inc = -.32 - .06 * Math.sin(u * 3 + i);
    monito(x + (1 - ent) * -40, base, { s: 1.05, a: a * ent, inc, brazos: .3 });
    // su barrita de fuerza
    const h = 90 * fz * ent; rr(x - 13, -40 - h, 26, Math.max(2, h), 6); ctx.fillStyle = fg(.7 * a * ent); ctx.fill(); rr(x - 16, -133, 32, 96, 8); ctx.strokeStyle = fg(a * ent * .7); ctx.lineWidth = 3; ctx.stroke(); }
  mono_('×' + n, -195, -180, a * ap(u, .2), 40);
  mono_('FUERZA DE CADA UNO', 0, -165, a * ap(u, .5), 22);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f163_yerkes: [['subida', .1, .3], ['caida', .58, .35], ['zumbido', .72, .25]],
  f163_lindy: [['pagina', .1, .3], ['ascenso', .62, .3]],
  f163_campbell: [['contador', .1, .3], ['glitch', 'm', .3]],
  f163_peter: [['resorte', .2, .3], ['resorte', .42, .3], ['tictac', .65, .3]],
  f163_sturgeon: [['caida', .15, .3], ['caida', .4, .3], ['acierto', 'm', .35]],
  f163_weber: [['encendido', .25, .3], ['chispa', .32, .3], ['acierto', 'm', .3]],
  f163_ringelmann: [['cuerda', .1, .35], ['pasos', .4, .3], ['descenso', .75, .3]],
});
