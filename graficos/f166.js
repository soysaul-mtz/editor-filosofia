// Gráficos de «6 emociones explicadas por la filosofía» (serie filosofía, bloque C, f166).

// vasija de barro de línea, con la base en (x, y) y alto h
const f166_vasija = (x, y, h, al, relleno = 0) => { if (al <= .003 || h <= 2) return; ctx.save(); ctx.translate(x, y);
  const k = h / 100; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.bezierCurveTo(-46, -20 * k, -46, -60 * k, -14, -82 * k); ctx.lineTo(-18, -100 * k); ctx.lineTo(18, -100 * k); ctx.lineTo(14, -82 * k); ctx.bezierCurveTo(46, -60 * k, 46, -20 * k, 16, 0); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
// torno de alfarero que gira
const f166_torno = (x, y, giro, al) => { if (al <= .003) return; ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 54, 13, 0, 0, TAU_); ctx.stroke(); ctx.restore();
  for (let k = 0; k < 3; k++) { const an = giro + k * 2.094, c = Math.cos(an), s = Math.sin(an); if (s > 0) linea(x + c * 54, y + s * 13, x + c * 54, y + s * 13 + 8, al * .8, 3); }
  linea(x, y + 13, x, y + 40, al * .7, 4); linea(x - 30, y + 40, x + 30, y + 40, al * .7, 4); };
// corazón de línea centrado en (x, y)
const f166_corazon = (x, y, s, al, relleno = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-90, 0, -70, -80, 0, -40); ctx.bezierCurveTo(70, -80, 90, 0, 0, 60); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };

// 1 · La envidia: al rey lejano ni lo miras; al vecino de al lado, que hace lo mismo que tú, sí. En el remate los dos tornos giran: alfarero contra alfarero.
G.f166_envidia = (u, d, m) => {
  ctx.save(); ctx.scale(1.42, 1.42); try {
  const a = ap(u, .08), piso = 130, env = eio(P_(u, d * .3, m)), alf = ap(u, m - .1);
  linea(-240, piso, 240, piso, a * .4, 3);
  // el rey lejos, chiquito
  const ra = a * ap(u, .3) * .55, rx = 165, ry = -75; monito(rx, ry, { s: .55, a: ra }); trazo([[rx - 12, ry - 52], [rx - 12, ry - 64], [rx - 5, ry - 57], [rx, ry - 67], [rx + 5, ry - 57], [rx + 12, ry - 64], [rx + 12, ry - 52]], 1, ra, 3, true);
  mono_('LEJOS', rx, ry + 26, ra, 22);
  linea(-170, piso - 85, rx - 25, ry - 30, a * ap(u, .5) * .35 * (1 - env), 2, [4, 10]);
  // tú y tu torno
  const g = u * (1.5 + 4 * alf);
  monito(-205, piso, { s: 1.05, a, inc: .05 + env * .06 * Math.sin(u * 9), brazos: .2 });
  f166_torno(-110, piso - 52, g, a * ap(u, .1)); f166_vasija(-110, piso - 66, 85, a * ap(u, .15));
  // el vecino y su vasija que crece
  monito(55, piso, { s: 1.05, a, brazos: .2 + .3 * env });
  f166_torno(150, piso - 52, g + 1, a * ap(u, .2)); const h = lerp(85, 150, env); f166_vasija(150, piso - 66, h, a * ap(u, .25), .15 * env);
  for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * .45, q = cic_(u, 1.2, k / 6), r = 50 + q * 22, cy = piso - 66 - h * .55; linea(150 + Math.cos(an) * r, cy + Math.sin(an) * r * 1.6, 150 + Math.cos(an) * (r + 12), cy + Math.sin(an) * (r + 12) * 1.6, a * env * (1 - q) * .8, 3); }
  // los rayitos de envidia de ti al vecino
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.3, k / 3), x0 = -175 + q * 150, y0 = piso - 120 - k * 14, al = a * env * Math.sin(q * Math.PI); trazo([[x0, y0], [x0 + 12, y0 - 10], [x0 + 24, y0 + 6], [x0 + 36, y0 - 8], [x0 + 48, y0 + 4]], 1, al, 3.5); }
  mono_('TÚ', -205, piso + 32, a * ap(u, .3), 24);
  mono_('ALFARERO', -110, piso + 32 + 0 * alf, a * alf, 22); mono_('ALFARERO', 150, piso + 32, a * alf, 22);
  } finally { ctx.restore(); }
};

// 2 · La culpa y la vergüenza: a la izquierda la flecha señala lo que hiciste (el plato roto); a la derecha te señala a ti. En el remate uno repara y el otro se esconde.
G.f166_culpa = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .08), piso = 140, rep = eio(P_(u, m + .1, m + .9)), esc = eio(P_(u, m + .5, m + 1.4));
  linea(0, -150, 0, 160, a * .3, 3, [6, 10]);
  mono_('CULPA', -125, -158, a * ap(u, .15), 26); mono_('VERGÜENZA', 125, -158, a * ap(u, .3), 26);
  linea(-235, piso, -15, piso, a * .4, 3); linea(15, piso, 235, piso, a * .4, 3);
  // izquierda: el plato roto, la flecha lo señala; luego se arma de nuevo
  monito(-190, piso, { s: 1, a, inc: -.1 * rep, brazos: lerp(-.2, .5, rep) });
  const px = -80, py = piso - 20;
  for (let i = 0; i < 4; i++) { const a0 = i * Math.PI / 2 + .2, ox = Math.cos(a0 + .78) * 26 * (1 - rep), oy = Math.sin(a0 + .78) * 10 * (1 - rep); ctx.save(); ctx.translate(px + ox, py + oy); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 50, 16, 0, a0, a0 + Math.PI / 2); ctx.stroke(); ctx.restore(); }
  flecha(-80, -95, -80, py - 40, eo(P_(u, .3, .8)), a * (1 - rep * .6), 5);
  mono_('HICE', -80, -125, a * ap(u, .4) * (1 - rep), 24);
  palomita(-80, -60, 22, P_(u, m + .8, m + 1.1), a, 7);
  // derecha: la flecha te señala a ti; luego te escondes detrás de un muro
  const mx = 130, enc = lerp(1, .7, esc);
  flecha(200, -95, mx + 18, piso - 105, eo(P_(u, .6, 1.1)), a, 5);
  mono_('SOY', 200, -125, a * ap(u, .7), 24);
  monito(mx, piso, { s: enc, a: a * lerp(1, .55, esc), inc: .25 * esc + .03 * Math.sin(u * 6), brazos: -.6 * esc });
  // nube sobre su cabeza
  for (let k = 0; k < 3; k++) aro(mx - 25 + k * 25, piso - 145 + (k === 1 ? -10 : 0) + Math.sin(u * 3 + k) * 3, 20, a * ap(u, 1) * .55, 3);
  const mu = eo(P_(u, m + .5, m + 1.2)); if (mu > 0) { rr(mx + 40, piso - 90 * mu, 70, 90 * mu, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); for (let r = 1; r < 3; r++) linea(mx + 40, piso - r * 30 * mu, mx + 110, piso - r * 30 * mu, a * .5, 2); }
  } finally { ctx.restore(); }
};

// araña de línea: cuerpo en (x, y), radio r, patas que tiemblan
const f166_arana = (x, y, r, al, u, relleno = 0, tiem = 0) => { if (al <= .003 || r <= 1) return;
  for (let s = -1; s <= 1; s += 2) for (let k = 0; k < 4; k++) { const an = (s > 0 ? 0 : Math.PI) + s * (-.9 + k * .55) + Math.sin(u * 9 + k) * .06 * tiem, j = 1.7 + .1 * Math.sin(u * 7 + k);
    const kx = x + Math.cos(an) * r * 1.2, ky = y + Math.sin(an) * r * .6 - r * .7, fx = x + Math.cos(an) * r * 2.2 * j / 1.7, fy = y + r * .9 + Math.sin(an) * r * .4;
    trazo([[x + Math.cos(an) * r * .6, y + Math.sin(an) * r * .3], [kx, ky], [fx, fy]], 1, al, Math.max(3, r * .07)); }
  disco(x, y, r * .75, 1, bg(1)); if (relleno) disco(x, y, r * .75, relleno * al); aro(x, y, r * .75, al, Math.max(3, r * .07)); disco(x + r * .9, y - r * .1, r * .32, 1, bg(1)); aro(x + r * .9, y - r * .1, r * .32, al, Math.max(3, r * .05)); };

// 3 · El miedo: una araña chiquita de verdad y su sombra gigante en la pared (lo que imaginas). En el remate el reloj corre: sufres antes de que llegue.
G.f166_miedo = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), piso = 200, crece = eio(P_(u, .3, m * .85)), tiem = .5 + crece;
  linea(-240, piso, 240, piso, a * .5, 3);
  // la sombra en la pared
  f166_arana(40, -30, lerp(30, 95, crece), a * .9, u, .12, tiem * 2);
  mono_('IMAGINADO', 60, -200, a * ap(u, .6), 24);
  // la de verdad: chiquita
  f166_arana(160, piso - 14, 14, a, u, .5);
  mono_('REAL', 160, piso + 36, a * ap(u, .5), 24);
  // el monito que tiembla
  const t = Math.sin(u * 35) * 3 * crece; monito(-180 + t, piso, { s: 1.1, a, inc: -.12, brazos: lerp(.1, 1, crece) });
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.4, k / 3); disco(-150 + k * 8, piso - 95 + q * 40, 4, a * crece * (1 - q)); }
  // remate: el reloj corre antes de tiempo
  const rj = ap(u, m); if (rj > 0) { reloj(-190, -160, 40 * rebote(u, m, .35), u * 9, a * rj); mono_('ANTES', -190, -100, a * rj, 24); }
  } finally { ctx.restore(); }
};

// 4 · La soledad: un tablero como el de la gasolina; la aguja baja hasta vacío y se prende el foquito de aviso. Llega gente y la aguja vuelve a subir.
G.f166_soledad = (u, d) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .08), cx = 0, cy = 20, R = 170, llega = eio(P_(u, d * .66, d * .9));
  // el arco del tablero con rayitas
  aro(cx, cy, R, a, 6, Math.PI, TAU_);
  for (let i = 0; i <= 8; i++) { const an = Math.PI + i / 8 * Math.PI; linea(cx + Math.cos(an) * (R - 26), cy + Math.sin(an) * (R - 26), cx + Math.cos(an) * (R - 8), cy + Math.sin(an) * (R - 8), a * (i % 4 ? .5 : 1), i % 4 ? 3 : 5); }
  // íconos de los extremos: uno solo / varios
  monito(cx - R + 25, cy + 50, { s: .45, a: a * .8 }); for (let k = -1; k <= 1; k++) monito(cx + R - 25 + k * 16, cy + 50, { s: .45, a: a * .8 });
  // la aguja
  const v = lerp(lerp(.85, .06, eio(P_(u, .2, d * .55))), .8, llega) + .015 * Math.sin(u * 7), an = Math.PI + v * Math.PI;
  linea(cx, cy, cx + Math.cos(an) * (R - 35), cy + Math.sin(an) * (R - 35), a, 6); disco(cx, cy, 14, a);
  // foquito de aviso
  const aviso = entre(u, d * .45, d * .78, .15), parp = .5 + .5 * Math.sign(Math.sin(u * 9));
  aro(cx, cy - 75, 22, a * .8, 4); disco(cx, cy - 75, 14, a * aviso * parp);
  for (let k = 0; k < 6; k++) { const a2 = k / 6 * TAU_; linea(cx + Math.cos(a2) * 30, cy - 75 + Math.sin(a2) * 30, cx + Math.cos(a2) * 40, cy - 75 + Math.sin(a2) * 40, a * aviso * parp * .8, 3); }
  mono_('SEÑAL', cx, cy - 125, a * aviso, 24);
  // abajo: el monito solo; luego llegan dos
  const by = 185; monito(cx, by, { s: .8, a, brazos: lerp(0, .7, llega), inc: (1 - llega) * .1 });
  monito(lerp(-250, -60, llega), by, { s: .8, a: a * llega, brazos: .6 }); monito(lerp(250, 60, llega), by, { s: .8, a: a * llega, brazos: .6 });
  } finally { ctx.restore(); }
};

// casita de línea (base en y)
const f166_casa = (x, y, s, al, luz) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-55, -80, 110, 80, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke(); trazo([[-70, -78], [0, -135], [70, -78]], 1, al, 4 / s);
  rr(-14, -40, 28, 40, 3); ctx.strokeStyle = fg(al); ctx.stroke(); rr(20, -62, 24, 22, 3); ctx.fillStyle = fg(al * (.2 + .6 * luz)); ctx.fill(); ctx.stroke(); ctx.restore(); };

// 5 · La nostalgia: el monito se aleja de su casa y un hilo lo jala de regreso; arriba, la receta de 1688.
G.f166_nostalgia = (u, d) => {
  ctx.save(); ctx.scale(1.42, 1.42); try {
  const a = ap(u, .08), piso = 150, va = eio(P_(u, .3, d * .62)), para = ap(u, d * .62);
  linea(-250, piso, 250, piso, a * .4, 3);
  const luz = .5 + .5 * Math.sin(u * 3); f166_casa(-150, piso, 1, a, luz * para + .2);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(-125 + Math.sin(q * 6) * 8, piso - 150 - q * 60, 8 + q * 8, a * (1 - q) * .5, 3); }
  // el monito se va, mirando para atrás
  const mx = lerp(-40, 150, va), paso = va < 1 && u > .3 ? Math.sin(u * 12) * .05 : 0; monito(mx, piso, { s: 1.05, a, inc: paso - .12 * para, brazos: .1 });
  // el hilo: del pecho a la casa, cada vez más tenso
  const hx = mx, hy = piso - 50, cx = -105, cyy = piso - 50, comba = lerp(40, 4, va) + Math.sin(u * 14) * 3 * va;
  ctx.save(); ctx.strokeStyle = fg(a * .9); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(cx, cyy); ctx.quadraticCurveTo((cx + hx) / 2, cyy + comba, hx, hy); ctx.stroke(); ctx.restore();
  const lat = 1 + .15 * Math.max(0, Math.sin(u * 7)) * para; f166_corazon(hx + 2, hy - 2, .22 * lat, a, .5);
  // la receta de 1688
  const re = rebote(u, .15, .35); if (re > 0) { ctx.save(); ctx.translate(70, -82); ctx.rotate(.06 + Math.sin(u * 1.5) * .02); ctx.scale(re, re); rr(-90, -60, 180, 120, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    linea(-60, -30, -60, -2, a, 6); linea(-74, -16, -46, -16, a, 6); T('1688', 25, -16, { z: 38, w: 800, a }); for (let r = 0; r < 2; r++) linea(-60, 20 + r * 20, 60 - r * 30, 20 + r * 20, a * .45, 3); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · El resentimiento: un corazón con su herida; una flecha da vueltas («re») y cada vuelta la vuelve a abrir.
G.f166_resentimiento = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), cy = 40, vueltas = Math.max(0, (u - .4) * .85), n = Math.floor(vueltas), f = vueltas - n, golpe = Math.exp(-f * 6) * (u > .6 ? 1 : 0);
  const s = 1.55 * (1 + .06 * golpe) * rebote(u, .05, .35);
  f166_corazon(0, cy, Math.max(.01, s), a, .08 + .15 * golpe);
  // la herida que se vuelve a abrir
  const ab = 1 + 1.2 * golpe, pts = [[-8, -38], [8, -14], [-10, 6], [10, 26], [-2, 44]].map(([x, y]) => [x * ab * s / 1.55 * 1.2, cy + y * s]);
  trazo(pts, eo(P_(u, .3, .7)), a, 4 + 3 * golpe);
  // la flecha que gira
  const R = 158, an = -Math.PI / 2 + vueltas * TAU_;
  if (u > .4) { aro(0, cy, R, a * .8, 4, an - 1.6, an); flecha(Math.cos(an - .12) * R, cy + Math.sin(an - .12) * R, Math.cos(an) * R, cy + Math.sin(an) * R, 1, a, 5); }
  aro(0, cy, R, a * .15, 2);
  // cada vuelta: destello arriba y el contador
  for (let k = 0; k < 6; k++) { const a2 = k / 6 * TAU_; linea(Math.cos(a2) * 120, cy + Math.sin(a2) * 105, Math.cos(a2) * (135 + 20 * (1 - golpe)), cy + Math.sin(a2) * (120 + 20 * (1 - golpe)), a * golpe * .8, 3); }
  mono_('RE', 0, cy - R - 32, a * ap(u, .4), 30);
  if (u > .6) T('×' + (n + 1), 175, -110, { z: 46, w: 800, a: a * ap(u, m) * (.75 + .25 * golpe) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f166_envidia: [['pop', .1, .3], ['zumbido', .5, .25], ['engranes', 'm', .3]],
  f166_culpa: [['cristal', .08, .3], ['acierto', .7, .3], ['puerta', .78, .25]],
  f166_miedo: [['subida', .1, .3], ['latido', .4, .3], ['tictac', 'm', .3]],
  f166_soledad: [['descenso', .15, .3], ['error', .5, .3], ['pasos', .7, .3]],
  f166_nostalgia: [['pasos', .1, .3], ['papel', .05, .25], ['latido', .62, .3]],
  f166_resentimiento: [['latido', .1, .3], ['vuelta', .35, .3], ['vuelta', .7, .3]],
});
