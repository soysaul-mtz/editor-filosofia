// Gráficos de «7 efectos psicológicos que NO conoces» (serie filosofía, bloque C, f155).

// cabeza de perfil mirando a la derecha, centro del cráneo en (x, y)
const f155_cabeza = (x, y, s, a) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath();
  ctx.moveTo(-40, 150); ctx.lineTo(-40, 95); ctx.bezierCurveTo(-120, 60, -125, -60, -60, -110); ctx.bezierCurveTo(0, -150, 110, -120, 115, -20);
  ctx.lineTo(140, 30); ctx.lineTo(115, 38); ctx.lineTo(118, 70); ctx.bezierCurveTo(118, 95, 90, 100, 60, 96); ctx.lineTo(60, 150);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
};
const f155_ojo = (x, y, s, a, mira = 0, abierto = 1) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const h = 22 * abierto;
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(0, -h * 2, 40, 0); ctx.quadraticCurveTo(0, h * 2, -40, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.stroke();
  if (abierto > .15) { ctx.save(); ctx.clip(); disco(mira * 14, 0, 14, a); disco(mira * 14, 0, 6, 1, bg(1)); ctx.restore(); }
  ctx.restore();
};

// 1 · Efecto Zeigarnik: las tareas terminadas salen de la cabeza; la que quedó a medias se queda dando vueltas.
G.f155_zeigarnik = (u, d) => {
  const a = ap(u, .08), rem = d * .6;
  f155_cabeza(-30, 40, 1.65, a);
  const cx = -40, cy = -10;
  // tres tareas: dos terminadas (barra llena y palomita) y una a medias
  [0, 1].forEach((i) => { const t0 = .5 + i * .5, sale = eio(P_(u, t0 + .3, rem)), x = cx - 60 + sale * 260, y = cy - 50 + i * 60 - sale * 80 * (i ? -1 : 1), al = a * ap(u, .15 + i * .1) * (1 - sale);
    rr(x - 60, y - 18, 120, 36, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
    rr(x - 54, y - 12, 108 * eo(P_(u, .2 + i * .2, .6 + i * .3)), 24, 7); ctx.fillStyle = fg(.7 * al); ctx.fill();
    palomita(x + 84, y, 13, P_(u, .6 + i * .3, .9 + i * .3), al, 5); });
  // la que quedó a medias: barra al 60 % que late y un anillo que no se cierra
  const y3 = cy + 70, k = ap(u, .3), late = 1 + .06 * Math.sin(u * 6) * ap(u, rem);
  ctx.save(); ctx.translate(cx - 10, y3); ctx.scale(late * lerp(1, 1.25, eio(P_(u, rem, rem + .5))), late * lerp(1, 1.25, eio(P_(u, rem, rem + .5))));
  rr(-60, -18, 120, 36, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 4; ctx.stroke();
  rr(-54, -12, 108 * .55 * eo(P_(u, .3, .9)), 24, 7); ctx.fillStyle = fg(.85 * a * k); ctx.fill();
  T('…', 30, -2, { z: 34, w: 800, a: a * k * (.5 + .5 * Math.sin(u * 8)) });
  ctx.restore();
  const g = u * 3; aro(cx - 10, y3, 95, a * ap(u, rem) * .7, 4, g, g + 4.4);
  aro(cx - 10, y3, 118, a * ap(u, rem + .2) * .35, 3, -g * .7, -g * .7 + 3.6, [8, 10]);
};

// 2 · Efecto Pigmalión: alguien espera mucho de uno; ese crece hasta la marca. El otro se queda igual.
G.f155_pigmalion = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), base = 215, rem = d * .7, crece = eio(P_(u, .7, rem));
  linea(-240, base, 240, base, a * .45, 3);
  // la marca que alguien espera
  const my = -120; linea(30, my, 230, my, a * ap(u, .4) * .8, 3, [12, 10]);
  // el ojo que confía
  f155_ojo(-170, -150, 1.3, a * ap(u, .15), .6 + .2 * Math.sin(u * 2), 1 - .9 * Math.max(0, Math.sin(u * 2.3) - .97) * 30);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); linea(lerp(-110, 60, q), lerp(-140, my - 6, q), lerp(-95, 80, q), lerp(-139, my - 5, q), a * ap(u, .4) * (1 - q) * .8, 3); }
  // el que nadie mira y el que sí
  monito(-150, base, { s: 1.2, a: a * .55 });
  const s = lerp(1.2, (base - my) / 89, crece); monito(130, base, { s, a, brazos: crece > .95 ? .8 + .2 * Math.sin(u * 7) : .1 });
  // flechas de crecimiento y el aplauso final
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); flecha(210, base - 20 - q * 120, 210, base - 60 - q * 120, 1, a * ap(u, .7) * (1 - crece) * (1 - q), 4); }
  if (crece >= 1) { palomita(130 + 75, my - 40, 18, P_(u, rem, rem + .3), a, 6); aro(130, my, 50 + 40 * cic_(u, 1), a * .5 * (1 - cic_(u, 1)), 3); }
  } finally { ctx.restore(); }
};

// 3 · Efecto Barnum: la misma tarjeta vaga le llega a cinco personas y las cinco dicen «soy yo».
G.f155_barnum = (u, d) => {
  const a = ap(u, .08), rem = d * .62, cy = -150;
  const tarjeta = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-80, -55, 160, 110, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
    for (let k = 0; k < 5; k++) { const an = -Math.PI / 2 + k * TAU_ / 5; } aro(-46, -20, 16, al, 3); disco(-46, -20, 5, al); for (let i = 0; i < 3; i++) linea(-15, -26 + i * 20, i === 2 ? 30 : 60, -26 + i * 20, al * .7, 4); linea(-60, 30, 60, 30, al * .5, 3); ctx.restore(); };
  // estrellas alrededor de la tarjeta
  for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u * .4, r = 150 + 8 * Math.sin(u * 3 + k), x = Math.cos(an) * r, y = cy + Math.sin(an) * r * .55; ctx.save(); ctx.translate(x, y); ctx.rotate(u + k); for (let j = 0; j < 4; j++) linea(0, 0, Math.cos(j * Math.PI / 2) * 12, Math.sin(j * Math.PI / 2) * 12, a * .55 * ap(u, .2 + k * .05), 3); ctx.restore(); }
  tarjeta(0, cy, 1.3 * rebote(u, .1, .4), a);
  // las cinco personas
  const gente = [[-210, 230], [-105, 210], [0, 200], [105, 210], [210, 230]];
  gente.forEach(([x, y], i) => { const t0 = .9 + i * (rem - 1.1) / 5, q = eio(P_(u, t0, t0 + .45)), ok = P_(u, t0 + .45, t0 + .75), nod = ok > 0 ? Math.sin(u * 6 + i) * 3 : 0;
    monito(x, y, { s: 1.05, a, brazos: ok > 0 ? .5 : 0 });
    if (q > 0) { tarjeta(lerp(0, x, q), lerp(cy, y - 150, q) + nod, lerp(1.3, .42, q), a * (q < 1 ? .8 : 1)); }
    if (ok > 0) palomita(x + 40, y - 150 + nod, 10, ok, a, 4); });
  // remate: todas son la misma
  const ig = ap(u, rem + .2); if (ig > 0) { T('=', -150, -40, { z: 60, w: 800, a: a * ig }); T('=', 150, -40, { z: 60, w: 800, a: a * ig }); }
};

// 4 · Efecto espectador: entre más gente mira, más se encoge la ayuda; señalar a uno lo cambia todo.
G.f155_espectador = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), cx = 0, cy = 120, llegan = P_(u, .3, m * .9), N = 12, n = Math.round(lerp(1, N, llegan));
  // quien necesita ayuda: acostado, con una alerta que late
  monito(cx - 55, cy + 15, { s: 1.0, a, inc: -1.57 });
  const al = .5 + .5 * Math.sin(u * 9); T('!', cx, cy - 75, { z: 64, w: 800, a: a * al }); aro(cx, cy - 75, 34 + 10 * cic_(u, 1.5), a * .5 * (1 - cic_(u, 1.5)), 3);
  // la gente que llega a mirar, en círculo
  const elegido = 3, señal = P_(u, m + .2, m + .6), va = eio(P_(u, m + .7, d * .97));
  for (let i = 0; i < N; i++) { if (i >= n) continue; const an = Math.PI + (i + .5) / N * Math.PI * 2, r = 210, x0 = cx + Math.cos(an) * r, y0 = cy + Math.sin(an) * r * .55 - 20;
    const sel = i === elegido && señal > 0, x = sel ? lerp(x0, cx + 40, va) : x0, y = sel ? lerp(y0, cy - 10, va) : y0;
    monito(x, y + 30, { s: .75, a: a * (sel ? 1 : lerp(.85, .4, señal)), inc: Math.sin(u * 2 + i) * .05, brazos: sel ? .6 * va : 0 });
    if (sel) aro(x, y - 25, 40 + 6 * Math.sin(u * 8), a * señal, 3); }
  // la barra de «alguien ayuda» que se encoge con cada nuevo mirón
  const pct = lerp(1, .1, eio(llegan)) + .9 * eio(P_(u, m + .5, m + 1.1));
  rr(-200, -225, 400, 36, 12); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-194, -219, 388 * clamp(pct), 24, 8); ctx.fillStyle = fg(.8 * a); ctx.fill();
  mono_('AYUDA', -200 + 50, -170, a * .85, 22); mono_(Math.round(clamp(pct) * 100) + '%', 160, -170, a * .85, 22);
  // la mano que señala
  if (señal > 0) { const an = Math.PI + (elegido + .5) / N * Math.PI * 2, tx = cx + Math.cos(an) * 210, ty = cy + Math.sin(an) * 210 * .55 - 80; flecha(tx + 140, ty - 110, tx + 30, ty - 20, eo(señal), a, 6); }
  } finally { ctx.restore(); }
};

// 5 · Efecto Ben Franklin: él te presta su libro… y después te quiere más.
G.f155_franklin = (u, d) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .08), base = 200, rem = d * .62, pasa = eio(P_(u, .35, rem - .3));
  linea(-200, base, 200, base, a * .4, 3);
  monito(-160, base, { s: 1.5, a, inc: Math.sin(u * 2.4) * .05, brazos: lerp(0, .35, P_(u, rem - .5, rem - .3)) });   // tú
  monito(160, base, { s: 1.5, a, inc: Math.sin(u * 2.1 + 1) * .05, brazos: lerp(.35, 0, pasa) });                            // él
  // el libro viaja de él a ti
  const bx = lerp(125, -125, pasa), by = base - 85 - Math.sin(pasa * Math.PI) * 70, giro = Math.sin(pasa * Math.PI) * .3;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(giro); rr(-34, -24, 68, 48, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(0, -24, 0, 24, a, 3); for (let i = 0; i < 2; i++) { linea(-26, -8 + i * 12, -8, -8 + i * 12, a * .6, 2); linea(8, -8 + i * 12, 26, -8 + i * 12, a * .6, 2); } ctx.restore();
  // el medidor de cariño de él: sube después del favor
  const car = eio(P_(u, rem, rem + .6)), hx = 160, hy = -110 + Math.sin(u * 3) * 5, hs = lerp(.5, 2.4, car) * (1 + .08 * Math.sin(u * 8) * car);
  f155_corazon(hx, hy, hs, a * lerp(.4, 1, car));
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); if (car > .5) f155_corazon(hx + (k - 1) * 50, hy - 40 - q * 120, .6, a * (1 - q) * .6); }
  mono_('FAVOR', bx, by - 50, a * entre(u, .4, rem - .3), 22); aro(bx, by, 50 + 6 * Math.sin(u * 6), a * .3 * (1 - pasa), 2.5);
  } finally { ctx.restore(); }
};
const f155_corazon = (x, y, s, a) => { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-26, -6, -16, -26, 0, -12); ctx.bezierCurveTo(16, -26, 26, -6, 0, 12); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };

// 6 · Efecto de mera exposición: la misma figura aparece una y otra vez; el gusto sube con cada vez.
G.f155_exposicion = (u, d) => {
  const a = ap(u, .08), per = .32, n = Math.floor(clamp((u - .2) / per, 0, 99)) + 1, f = cic_(u - .2, 1 / per), gusto = eio(P_(u, .2, d * .85));
  // la pantalla
  rr(-250, -200, 300, 230, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-100, 30, -100, 70, a, 5); linea(-160, 70, -40, 70, a, 5);
  // la figura que se repite (una casita), parpadea en cada vez
  const fl = (1 - f) * .6 + .4, sk = 1 + .1 * (1 - f);
  ctx.save(); ctx.translate(-100, -85); ctx.scale(sk, sk); trazo([[-55, 0], [0, -55], [55, 0], [55, 60], [-55, 60]], 1, a * fl, 5, true); rr(-15, 20, 30, 40, 4); ctx.strokeStyle = fg(a * fl); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  mono_('×' + Math.min(n, 30), -100, 115, a, 30);
  // el medidor de gusto
  const mx = 170, y0 = 200, y1 = -170; rr(mx - 26, y1, 52, y0 - y1, 26); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  const h = (y0 - y1 - 14) * gusto; rr(mx - 18, y0 - 7 - h, 36, Math.max(4, h), 18); ctx.fillStyle = fg(.75 * a); ctx.fill();
  for (let k = 1; k < 5; k++) linea(mx + 30, lerp(y0, y1, k / 5), mx + 44, lerp(y0, y1, k / 5), a * .5, 3);
  f155_corazon(mx, y1 - 50, lerp(.9, 2.2, gusto) * (1 + .1 * (1 - f) * gusto), a);
  // cada aparición manda un pulso al medidor
  const q = f; disco(lerp(60, mx - 30, q), lerp(-85, y0 - h, q), 7, a * (1 - q) * ap(u, .3));
};

// 7 · Efecto reflector: crees que todos los ojos están sobre ti; en realidad casi todos miran a otro lado.
G.f155_reflector = (u, d, m) => {
  const a = ap(u, .08), base = 220, voltean = P_(u, m, m + .8);
  // el foco encima
  const ab = lerp(1, .45, eio(voltean)); ctx.save(); ctx.beginPath(); ctx.moveTo(-30, -150); ctx.lineTo(30, -150); ctx.lineTo(110 * ab, base); ctx.lineTo(-110 * ab, base); ctx.closePath(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.restore();
  rr(-40, -175, 80, 30, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(0, -175, 0, -260, a * .6, 3);
  ctx.beginPath(); ctx.ellipse(0, base, 110 * ab, 16 * ab, 0, 0, TAU_); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke();
  // tú, con la mancha en la camisa
  monito(0, base, { s: 1.5, a, brazos: -.2 + .1 * Math.sin(u * 3) }); disco(8, base - 60, 6, a);
  aro(8, base - 60, 14 + 4 * Math.sin(u * 7), a * .6 * (1 - voltean), 2);
  // los ojos alrededor
  const ojos = [[-210, -170], [-230, -40], [-200, 90], [210, -170], [230, -40], [200, 90], [-110, -230], [110, -230]];
  ojos.forEach(([x, y], i) => { const t0 = m + i * .08, v = eio(P_(u, t0, t0 + .35)), sigue = i === 2, hacia = x < 0 ? 1 : -1, mira = sigue ? hacia : lerp(hacia, -hacia, v), abierto = sigue ? 1 : lerp(1, .25, v) * (1 - .9 * Math.max(0, Math.sin(u * 1.7 + i * 1.3) - .96) * 25);
    f155_ojo(x, y + Math.sin(u * 2 + i) * 4, .95, a * ap(u, .1 + i * .05) * (sigue ? 1 : lerp(1, .5, v)), mira, abierto);
    if (!sigue) linea(x + hacia * 45, y, lerp(x + hacia * 45, x + hacia * 45, 1) + hacia * 50 * (1 - v), y + 20 * (1 - v), a * .4 * (1 - v), 2.5, [5, 6]); });
};

Object.assign(SON, {
  f155_zeigarnik: [['pop', .15, .3], ['papel', .35, .3], ['tictac', .6, .3]],
  f155_pigmalion: [['ojo', .05, .3], ['subida', .2, .3], ['acierto', .7, .35]],
  f155_barnum: [['campanilla', .05, .3], ['papel', .25, .3], ['pop', .45, .3]],
  f155_espectador: [['latido', .05, .3], ['pasos', .2, .3], ['clic', 'm', .35]],
  f155_franklin: [['papel', .2, .3], ['campanilla', .62, .35]],
  f155_exposicion: [['tic', .1, .25], ['ascenso', .5, .3]],
  f155_reflector: [['interruptor', .02, .3], ['whoosh', 'm', .3]],
});
