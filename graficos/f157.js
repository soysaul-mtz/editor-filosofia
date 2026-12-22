// Gráficos de «6 experimentos de psicología que NO conoces» (serie filosofía, bloque C, f157).

// monito que camina: las piernas y los brazos se balancean con «fase»
const f157_camina = (x, y, s, a, fase, inc = 0) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(inc); ctx.scale(s, s);
  const sw = Math.sin(fase) * .55, lw = 5 / Math.max(.6, s) * 1.1;
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw);
  linea(0, -24, Math.sin(sw) * 26, -24 + Math.cos(sw) * 26, a, lw); linea(0, -24, -Math.sin(sw) * 26, -24 + Math.cos(sw) * 26, a, lw);
  linea(0, -48, -Math.sin(sw) * 22, -48 + Math.cos(sw) * 22, a, lw); linea(0, -48, Math.sin(sw) * 22, -48 + Math.cos(sw) * 22, a, lw);
  ctx.restore();
};
// rayo de descarga centrado en (x, y)
const f157_rayo = (x, y, s, a, relleno = .3, rayas) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); [[10, -110], [-45, 10], [-5, 10], [-25, 110], [45, -20], [5, -20], [30, -110]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); if (rayas) ctx.setLineDash(rayas); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
};

// 1 · Milgram: la autoridad ordena, el voluntario sube palanca por palanca hasta 450 V; en el remate el rayo resulta falso y la orden sigue.
G.f157_milgram = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), sube = eio(P_(u, .35, m - .25)), falso = eio(P_(u, m, m + .5));
  // el tablero con 15 palancas
  const px = -230, pw = 460, py = 70, ph = 140, N = 15, k = sube * N;
  rr(px, py, pw, ph, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < N; i++) { const x = px + 32 + i * (pw - 64) / (N - 1), on = clamp(k - i), y0 = py + 28;
    rr(x - 9, y0, 18, 42, 5); ctx.fillStyle = fg(on > 0 ? .85 * a : 0); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke(); }
  // aguja de voltaje
  const v = Math.round(lerp(15, 450, sube) / 15) * 15; mono_(v + ' V', 0, py + 104, a, 34);
  // la autoridad (más grande) con su «!»
  monito(-170, py - 8, { s: 1.45, a, brazos: .35 });
  const ord = 1 + .1 * Math.abs(Math.sin(u * 4)), ab = a * ap(u, .2); ctx.save(); ctx.translate(-235, -95); ctx.scale(ord, ord); rr(-30, -30, 60, 56, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ab); ctx.lineWidth = 4; ctx.stroke(); T('!', 0, -1, { z: 44, w: 800, a: ab }); ctx.restore(); linea(-215, -40, -200, -55, ab, 4);
  // el voluntario inclinado hacia el tablero
  monito(-20, py - 8, { s: 1.15, a, inc: .18 + .04 * Math.sin(u * 3), brazos: -.3 });
  // el rayo crece con el voltaje; en el remate se vuelve punteado y se tacha
  const vib = sube * (1 - falso) * Math.sin(u * 40) * 4;
  f157_rayo(160 + vib, -70, lerp(.55, .92, sube), a * ap(u, .3), lerp(.35, .05, falso) * (.6 + .4 * Math.abs(Math.sin(u * 13))), falso > .02 ? [10, 9] : null);
  if (sube > .05 && falso < 1) for (let j = 0; j < 6; j++) { const an = j / 6 * TAU_ + u * 2, q = cic_(u, 2.2, j / 6), r0 = 112 * lerp(.55, .92, sube); if (Math.sin(an) < -.35) continue; linea(160 + Math.cos(an) * r0 * (1 + q * .3), -70 + Math.sin(an) * r0 * (1 + q * .3), 160 + Math.cos(an) * r0 * (1.15 + q * .3), -70 + Math.sin(an) * r0 * (1.15 + q * .3), a * sube * (1 - q) * (1 - falso), 3); }
  tache(160, -70, 62, P_(u, m + .1, m + .45), a, 9); mono_('FALSA', 160, 48, a * falso, 24);
  } finally { ctx.restore(); }
};

// 2 · Asch: cinco actores dicen «A» (la línea equivocada); el último duda y termina diciendo lo mismo.
G.f157_asch = (u, d) => {
  const a = ap(u, .08), rem = d * .68;
  // tarjeta de referencia y tarjeta de opciones (líneas verticales)
  const caja = (x, y, w, h, al) => { rr(x, y, w, h, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); };
  caja(-265, -238, 150, 205, a); caja(-75, -238, 340, 205, a);
  const fondo = -75; linea(-190, fondo - 125, -190, fondo, a, 7);
  const ops = [['A', 25, 85], ['B', 95, 125], ['C', 165, 155]], mal = eio(P_(u, .4, rem));
  ops.forEach(([l, x, h], i) => { const brilla = i === 0 ? mal : 0; linea(x + 25, fondo - h, x + 25, fondo, a * (i === 0 ? lerp(.8, 1, brilla) : .8), i === 0 ? lerp(7, 10, brilla) : 7); mono_(l, x + 25, fondo + 22, a, 24); });
  // la línea igual a la de referencia: B (se marca tenue)
  palomita(150, fondo - 140, 12, P_(u, .3, .6), a * .35, 4);
  // seis personas: cinco actores y la persona real (la última, con anillo)
  const base = 215, xs = [-225, -135, -45, 45, 135, 225];
  xs.forEach((x, i) => { const real = i === 5, al = real ? a : a * .75, t0 = .35 + i * (rem - .5) / 6;
    monito(x, base, { s: .95, a: al, inc: real ? Math.sin(u * 3) * .06 : 0 });
    // su respuesta en un globito
    const sale = rebote(u, t0, .3); if (sale > 0) { ctx.save(); ctx.translate(x, base - 130); ctx.scale(sale, sale); rr(-26, -24, 52, 44, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke();
      const duda = real && u < rem; T(duda ? '?' : 'A', 0, -1, { z: 30, w: 800, a: al * (duda ? .6 + .4 * Math.sin(u * 8) : 1) }); ctx.restore(); }
    if (real) aro(x, base - 50, 62 + 4 * Math.sin(u * 4), a * .5, 3, 0, TAU_, [6, 8]); });
  mono_('3 DE CADA 4', 0, 268, a * ap(u, rem + .25), 26);
};

// 3 · Malvavisco: uno en el plato, la promesa de un segundo y el reloj; en el remate el niño se tapa los ojos.
G.f157_malvavisco = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), tapa = eio(P_(u, m - .1, m + .4)), antoja = (1 - tapa) * Math.sin(u * 2.2);
  // la mesa y el plato
  linea(-250, 150, 250, 150, a * .5, 3);
  ctx.save(); ctx.beginPath(); ctx.ellipse(-30, 140, 115, 20, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  const malva = (x, al, rayas) => { if (al <= .003) return; ctx.save(); if (rayas) ctx.setLineDash(rayas); rr(x - 36, 70, 72, 64, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, 82, 30, 9, 0, 0, TAU_); ctx.strokeStyle = fg(al * .6); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); };
  malva(-30, a);
  // la promesa: un segundo malvavisco punteado con «+1»
  const pro = ap(u, d * .3, .35); malva(150, a * pro * (.6 + .3 * Math.sin(u * 4)), [8, 8]); mono_('×2', 150, 30, a * pro, 30);
  // la cabeza del niño: se inclina hacia el malvavisco, los ojos lo miran
  const hx = -30 + antoja * 22, hy = -105;
  disco(hx, hy, 82, 1, bg(1)); aro(hx, hy, 82, a, 5);
  const mira = (1 - tapa) * (.6 + .3 * Math.sin(u * 3));
  for (const s of [-1, 1]) { aro(hx + s * 30, hy - 8, 15, a, 3); disco(hx + s * 30 + antoja * 3, hy - 8 + mira * 7, 7, a); }
  aro(hx, hy + 30, 18, a * .8, 4, .3, Math.PI - .3);
  // las manos que tapan los ojos
  if (tapa > 0) for (const s of [-1, 1]) { const x = hx + s * 32, y = lerp(hy + 140, hy - 8, tapa) + Math.sin(u * 9 + s) * 2 * tapa; rr(x - 34, y - 24, 68, 48, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); for (let k = -1; k <= 1; k++) linea(x + k * 14, y - 24, x + k * 14, y - 6, a * .5, 2.5); }
  // el reloj que corre
  reloj(190, -175, 58, u * 4, a * ap(u, .25));
  } finally { ctx.restore(); }
};

// 4 · Monos de Harlow: la cría come en la mamá de alambre y luego se va a abrazar a la de trapo.
G.f157_harlow = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .08), va = eio(P_(u, d * .4, d * .62)), abrazo = ap(u, d * .62, .3);
  // mamá de alambre
  const wx = -165; aro(wx, -170, 40, a, 4); linea(wx - 28, -198, wx + 28, -142, a * .5, 2); linea(wx + 28, -198, wx - 28, -142, a * .5, 2); disco(wx - 13, -175, 5, a); disco(wx + 13, -175, 5, a);
  rr(wx - 55, -125, 110, 290, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 1; i < 6; i++) linea(wx - 55 + i * 18.3, -125, wx - 55 + i * 18.3, 165, a * .45, 2);
  for (let j = 1; j < 10; j++) linea(wx - 55, -125 + j * 29, wx + 55, -125 + j * 29, a * .45, 2);
  // el biberón
  rr(wx + 50, -70, 56, 28, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); disco(wx + 112, -56, 7, a);
  mono_('ALAMBRE', wx, 200, a * ap(u, .3), 24);
  // mamá de trapo: suave, rellena, respira
  const cx = 160, resp = 1 + .025 * Math.sin(u * 2.5);
  ctx.save(); ctx.translate(cx, 20); ctx.scale(resp, resp);
  rr(-65, -145, 130, 290, 60); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let j = 0; j < 7; j++) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([-50 + i * 8.3, -110 + j * 38 + Math.sin(i * 1.3 + j + u * 2) * 4]); trazo(pts, 1, a * .3, 2); }
  ctx.restore();
  disco(cx, -170, 42, 1, bg(1)); aro(cx, -170, 42, a, 5); aro(cx - 40, -190, 14, a, 4); aro(cx + 40, -190, 14, a, 4); disco(cx - 14, -174, 5, a); disco(cx + 14, -174, 5, a); aro(cx, -160, 12, a * .8, 3, .4, Math.PI - .4);
  mono_('TRAPO', cx, 200, a * ap(u, .3), 24);
  // la cría: de la leche al trapo
  const bob = Math.sin(u * 6) * 3 * (1 - va), x = lerp(wx + 135, cx - 72, va), y = lerp(-40, 30, va) + bob - Math.sin(va * Math.PI) * 60;
  disco(x, y + 30, 26, 1, bg(1)); aro(x, y + 30, 26, a, 4); disco(x, y - 8, 18, 1, bg(1)); aro(x, y - 8, 18, a, 4); aro(x - 17, y - 16, 7, a, 3); aro(x + 17, y - 16, 7, a, 3);
  if (abrazo > 0) { aro(x + 20, y + 25, 36, a * abrazo, 4, -1.2, 1.2); }
  // corazón que late sobre la de trapo
  const cor = rebote(u, d * .64, .4) * (1 + .1 * Math.sin(u * 7)); if (cor > 0) { ctx.save(); ctx.translate(cx + 105, -115); ctx.scale(cor, cor); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-30, -4, -20, -30, 0, -14); ctx.bezierCurveTo(20, -30, 30, -4, 0, 18); ctx.fillStyle = fg(.85 * a); ctx.fill(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// gorila de línea con los pies en (x, y)
const f157_gorila_ = (x, y, s, a, fase) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(fase)) * -4); ctx.scale(s, s); const sw = Math.sin(fase) * 8;
  linea(-22, -40, -26 + sw, 0, a, 9); linea(22, -40, 26 - sw, 0, a, 9);
  linea(-42, -115, -64 - sw, -18, a, 10); linea(42, -115, 64 + sw, -18, a, 10);
  ctx.beginPath(); ctx.ellipse(0, -85, 50, 58, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  disco(0, -158, 30, 1, bg(1)); aro(0, -158, 30, a, 5); linea(-18, -166, 18, -166, a, 5); disco(-9, -156, 4, a); disco(9, -156, 4, a);
  ctx.restore();
};

// 5 · Gorila invisible: el ojo sigue la pelota y cuenta pases; el gorila cruza apagado hasta que se enciende.
G.f157_gorila = (u, d) => {
  const a = ap(u, .08), rem = d * .62, ve = eio(P_(u, rem, rem + .4));
  // tres jugadores de blanco que se pasan la pelota y dos apagados
  const J = [[-200, 110], [0, 10], [200, 110]];
  [[-100, 60], [100, 60]].forEach(([x, y]) => monito(x, y, { s: 1, a: a * .3 }));
  J.forEach(([x, y], i) => monito(x, y, { s: 1.05, a, brazos: .3 + .2 * Math.sin(u * 5 + i) }));
  const per = .55, n = Math.floor(u / per), f = (u % per) / per, A = J[n % 3], B = J[(n + 1) % 3];
  const bx = lerp(A[0], B[0], f), by = lerp(A[1], B[1], f) - 70 - Math.sin(f * Math.PI) * 70; disco(bx, by, 13, a); aro(bx, by, 22, a * .3, 2);
  // el ojo que sigue la pelota
  const ex = -10, ey = -190; ctx.save(); ctx.beginPath(); ctx.moveTo(ex - 60, ey); ctx.quadraticCurveTo(ex, ey - 50, ex + 60, ey); ctx.quadraticCurveTo(ex, ey + 50, ex - 60, ey); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.clip();
  const mx = clamp((bx - ex) / 260, -1, 1) * 26, my = clamp((by - ey) / 300, -1, 1) * 10; disco(ex + mx, ey + my, 17, a); disco(ex + mx, ey + my, 7, 1, bg(1)); ctx.restore();
  mono_('PASES ' + (n + 1), 175, -190, a * (1 - ve * .6), 26);
  // el gorila que cruza (casi invisible hasta el remate)
  const gx = lerp(-330, 330, P_(u, .2, d * .98)); f157_gorila_(gx, 250, .95, a * lerp(.13, 1, ve), u * 7);
  if (ve > 0) { aro(gx, 160, 115 + 6 * Math.sin(u * 5), a * ve * .8, 3, 0, TAU_, [10, 9]); T('50%', -175, -95, { z: 64, w: 800, a: a * ve }); }
};

// 6 · El buen samaritano: alguien pasa con prisa (reloj que gira rapidísimo) junto a un hombre tirado y no se detiene.
G.f157_samaritano = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), rem = d * .58;
  linea(-260, 70, 260, 70, a * .35, 3); linea(-260, 200, 260, 200, a * .5, 3);
  // el hombre tirado, al frente, con quejidos
  const fx = -10, fy = 192, res = Math.sin(u * 3) * 2;
  disco(fx - 85, fy - 20 + res, 20, a); linea(fx - 62, fy - 16, fx + 30, fy - 12, a, 6);
  trazo([[fx + 30, fy - 12], [fx + 65, fy - 38], [fx + 95, fy - 6]], 1, a, 6); trazo([[fx + 30, fy - 12], [fx + 75, fy - 10], [fx + 100, fy - 4]], 1, a, 6);
  trazo([[fx - 40, fy - 14], [fx - 55, fy - 50 - res], [fx - 82, fy - 46]], 1, a, 6); linea(fx - 30, fy - 14, fx, fy - 2, a, 6);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); aro(fx - 85, fy - 30, 30 + q * 55, a * .6 * (1 - q), 3, -2.4, -.7); }
  // el que pasa con prisa, al fondo
  const x = lerp(-300, 300, P_(u, .05, d * .97)), fase = u * 15;
  f157_camina(x, 62, 1.7, a, fase, .12);
  for (let k = 0; k < 3; k++) linea(x - 60 - k * 10, -20 - k * 26, x - 120 - k * 14, -20 - k * 26, a * .5, 4);
  // la hoja de su plática en la mano
  rr(x + 24, -40, 32, 42, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  // el reloj de la prisa
  reloj(x + 4, -165, 44, u * 22, a);
  // remate: el anillo sobre el que nadie ayuda
  const r = ap(u, rem); if (r > 0) { aro(fx - 15, fy - 25, 120 + 6 * Math.sin(u * 5), a * r * .7, 3, 0, TAU_, [10, 9]); tache(fx + 140, fy - 70, 22, P_(u, rem + .2, rem + .5), a, 7); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f157_milgram: [['zumbido', .35, .3], ['zumbido', .6, .3], ['tachar', 'm', .35]],
  f157_asch: [['pop', .2, .3], ['pop', .45, .3], ['error', .68, .3]],
  f157_malvavisco: [['pop', .3, .3], ['tictac', .45, .25], ['golpe', 'm', .3]],
  f157_harlow: [['pasos', .45, .3], ['latido', .64, .35]],
  f157_gorila: [['resorte', .1, .25], ['resorte', .35, .25], ['ojo', .62, .35]],
  f157_samaritano: [['pasos', .1, .3], ['tictac', .3, .25], ['descenso', .58, .3]],
});
