// Gráficos de «6 verdades del amor según la psicología» (serie filosofía, bloque C, f174).

// corazón de línea centrado en (x, y), tamaño r
const f174_corazon = (x, y, r, al, lw = 5, relleno = 0, p = 1) => { if (al <= .003 || r <= 1) return; const pts = [];
  for (let i = 0; i <= 48; i++) { const t = i / 48 * TAU_, hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); pts.push([x + hx * r / 16, y + hy * r / 16]); }
  if (relleno) { ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * al); ctx.fill(); }
  trazo(pts, p, al, lw); };
// carita: boca de -1 (triste) a 1 (feliz)
const f174_cara = (x, y, r, al, boca, relleno = 0) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); if (relleno) disco(x, y, r, relleno * al); aro(x, y, r, al, 5);
  disco(x - r * .33, y - r * .2, r * .1, al); disco(x + r * .33, y - r * .2, r * .1, al);
  ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .4, y + r * .32); ctx.quadraticCurveTo(x, y + r * .32 + boca * r * .4, x + r * .4, y + r * .32); ctx.stroke(); ctx.restore(); };

// 1 · Teoría del apego: arriba el niño y quien lo cuida, unidos por un lazo con forma de corazón. Ese mismo corazón baja como un molde y se estampa entre dos adultos.
G.f174_apego = (u, d) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .08), rem = d * .5, pasa = eio(P_(u, rem, rem + .7)), golpe = pulso(u, rem + .7, .3, .12), yP = 120, hy = -40;
  // izquierda: quien cuida (grande) y el niño (chico)
  monito(-160, yP, { s: 1.2, a, brazos: .2 }); monito(-75, yP, { s: .65, a, brazos: .5 + .2 * Math.sin(u * 4) });
  mono_('NIÑO', -115, yP + 32, a * ap(u, .3), 22);
  const lazo = eo(P_(u, .2, rem * .8)); linea(-140, yP - 62, -82, yP - 32, a * lazo, 4);
  f174_corazon(-115, hy, 44 + 3 * Math.sin(u * 4), a, 5, .15, lazo);
  // el molde que pasa al otro lado
  if (pasa > 0) { const x = lerp(-115, 115, pasa), y = hy - Math.sin(pasa * Math.PI) * 60; f174_corazon(x, y, 44 * golpe, a * (.4 + .6 * pasa), 5, .25 * pasa, 1);
    if (pasa < 1) for (let k = 1; k < 4; k++) { const b = clamp(pasa - k * .08); f174_corazon(lerp(-115, 115, b), hy - Math.sin(b * Math.PI) * 60, 44, a * .12 * (1 - pasa), 3); } }
  // derecha: dos adultos
  const ad = ap(u, rem * .85, .35); monito(70, yP, { s: 1.2, a: a * ad, brazos: .3 }); monito(160, yP, { s: 1.2, a: a * ad, brazos: .3 });
  mono_('ADULTO', 115, yP + 32, a * ad, 22);
  linea(0, -110, 0, 170, a * .25, 2, [6, 10]);
  // destellos al estampar
  const es = P_(u, rem + .7, rem + 1.3); if (es > 0 && es < 1) for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_; linea(115 + Math.cos(an) * (55 + es * 40), hy + Math.sin(an) * (55 + es * 40), 115 + Math.cos(an) * (68 + es * 50), hy + Math.sin(an) * (68 + es * 50), a * (1 - es), 3); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(115, hy, 52 + q * 36, a * ap(u, rem + 1) * (1 - q) * .4, 2.5); }
  } finally { ctx.restore(); }
};

// 2 · Los cuatro jinetes: un corazón al centro y cuatro letreros que llegan uno por uno; cada uno le abre una grieta. En «el peor es el desprecio» ese letrero crece y el corazón se parte.
G.f174_jinetes = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), L = ['CRÍTICA', 'DESPRECIO', 'DEFENSA', 'MURO'], P = [[-150, -150], [150, -150], [-150, 175], [150, 175]], parte = eio(P_(u, m + .1, m + .6));
  const t0s = L.map((_, i) => d * .12 + i * (m * .8 - d * .12) / 4);
  // el corazón (dos mitades que se separan)
  const lat = 1 + .04 * Math.sin(u * 5) * (1 - parte);
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * parte * 30, parte * 10); ctx.rotate(s * parte * .15); ctx.beginPath(); ctx.rect(s < 0 ? -200 : 0, -200, 200, 400); ctx.clip(); f174_corazon(0, 0, 100 * lat, a, 6, .12); ctx.restore(); }
  // grietas
  const gr = [[[0, -60], [-14, -30], [8, -5], [-10, 25], [0, 60]], [[-60, -40], [-40, -20], [-50, 5]], [[55, -30], [35, -5], [50, 20]], [[-20, 50], [0, 70], [20, 50]]];
  gr.forEach((g, i) => { const p = eo(P_(u, t0s[i] + .25, t0s[i] + .55)); if (p > 0 && parte < .05) trazo(g, p, a, 4); });
  // los cuatro letreros
  L.forEach((s, i) => { const r = rebote(u, t0s[i], .3); if (r <= 0) return; const peor = i === 1, gr2 = peor ? 1 + .3 * eio(P_(u, m, m + .4)) : 1, al = a * (peor ? 1 : lerp(1, .35, ap(u, m, .3)));
    const [x, y] = P[i]; ctx.save(); ctx.translate(x + (peor ? -20 * eio(P_(u, m, m + .4)) : 0), y); ctx.scale(r * gr2, r * gr2); rr(-88, -26, 176, 52, 12); ctx.fillStyle = bg(1); ctx.fill(); if (peor) { ctx.fillStyle = fg(.25 * al * ap(u, m)); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); mono_(s, 0, 1, al, 22); ctx.restore();
    flecha(x * .9, y * .9 + (y < 0 ? 26 : -26), x * .45, y * .4, eo(P_(u, t0s[i] + .05, t0s[i] + .35)), al * .6, 4); });
  } finally { ctx.restore(); }
};

// pajarito volando (alas en V)
const f174_pajaro = (x, y, s, al, ala) => { if (al <= .003) return; trazo([[x - 30 * s, y - 14 * s * ala], [x - 10 * s, y - 2 * s], [x, y + 4 * s], [x + 10 * s, y - 2 * s], [x + 30 * s, y - 14 * s * ala]], 1, al, 5); disco(x, y + 4 * s, 5 * s, al); };

// 3 · Los pequeños llamados: uno señala un pájaro y dice «¡MIRA!»; el otro voltea. Luego dos filas de puntos: 9 de 10 y 1 de 3.
G.f174_llamados = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), sube = eio(P_(u, m - .1, m + .4)), yM = lerp(30, -70, sube), sm = lerp(1.25, .85, sube);
  ctx.save(); ctx.translate(0, yM); ctx.scale(sm, sm);
  monito(-120, 60, { s: 1.2, a, brazos: .9 }); monito(100, 60, { s: 1.2, a, brazos: lerp(0, .4, ap(u, m * .7)) });
  // el brazo que señala
  linea(-120, 60 - 58, -40, -110, a, 5);
  // globo de «¡MIRA!»
  const gl = rebote(u, .25, .3); if (gl > 0) { ctx.save(); ctx.translate(-190, -110); ctx.scale(gl, gl); rr(-62, -26, 124, 52, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_('¡MIRA!', 0, 1, a, 24); ctx.restore(); }
  f174_pajaro(-10 + Math.sin(u * 1.2) * 40, -150 + Math.sin(u * 2) * 10, 1.7, a, Math.sin(u * 10));
  // el otro voltea: palomita
  palomita(100, -80, 22, P_(u, m * .65, m * .65 + .3), a, 7);
  ctx.restore();
  // filas de puntos
  const f1 = ap(u, m + .1), f2 = ap(u, m + .7);
  mono_('DURARON', -140, 95, a * f1, 22); mono_('SE SEPARARON', -110, 185, a * f2, 22);
  for (let i = 0; i < 10; i++) { const x = -20 + i * 26, on = i < 9, p = ap(u, m + .2 + i * .05, .2); if (p <= 0) continue; if (on) disco(x, 95, 9, a * p); else aro(x, 95, 9, a * p, 3); }
  for (let i = 0; i < 3; i++) { const x = 70 + i * 40, on = i < 1, p = ap(u, m + .8 + i * .1, .2); if (p <= 0) continue; if (on) disco(x, 185, 13, a * p * (.8 + .2 * Math.sin(u * 5))); else aro(x, 185, 13, a * p, 3); }
  } finally { ctx.restore(); }
};

// 4 · Efecto de proximidad: un pasillo con cinco puertas; desde la del centro salen lazos: gruesos con las de al lado, débiles con las lejanas. Los vecinos de junto se iluminan.
G.f174_proximidad = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), N = 5, xs = i => -200 + i * 100, y0 = 60, rem = d * .55;
  linea(-250, y0 + 90, 250, y0 + 90, a * .7, 4); linea(-250, y0 - 90, 250, y0 - 90, a * .4, 3);
  for (let i = 0; i < N; i++) { const r = ap(u, .1 + i * .06, .3), cerca = Math.abs(i - 2) === 1, br = cerca ? ap(u, rem, .4) : 0;
    rr(xs(i) - 34, y0 - 70 + (1 - r) * 30, 68, 160 - (1 - r) * 30, 6); ctx.fillStyle = bg(1); ctx.fill(); if (br) { ctx.fillStyle = fg(.22 * a * br); ctx.fill(); } ctx.strokeStyle = fg(a * r * (i === 2 ? 1 : .85)); ctx.lineWidth = 5; ctx.stroke(); disco(xs(i) + 20, y0 + 15, 5, a * r);
    mono_(String(101 + i), xs(i), y0 - 45, a * r * .8, 22); }
  monito(xs(2), y0 + 88, { s: .95, a: a * ap(u, .3), brazos: .4 + .3 * Math.sin(u * 3) });
  // lazos en arco
  for (let i = 0; i < N; i++) { if (i === 2) continue; const dist = Math.abs(i - 2), p = eo(P_(u, d * .2 + dist * .2, d * .2 + dist * .2 + .6)), h = 60 + dist * 55, w = dist === 1 ? 7 : 2.5, al = a * (dist === 1 ? 1 : .35);
    const pts = []; for (let k = 0; k <= 30; k++) { const q = k / 30; pts.push([lerp(xs(2), xs(i), q), y0 - 100 - Math.sin(q * Math.PI) * h]); } trazo(pts, p, al, w, false, dist === 1 ? null : null); }
  // corazones en los vecinos de junto
  for (const i of [1, 3]) { const s = rebote(u, rem + .1, .35); if (s > 0) f174_corazon(xs(i), y0 - 120 - 6 * Math.sin(u * 4 + i), 20 * s, a, 4, .4); }
  } finally { ctx.restore(); }
};

// 5 · Las 36 preguntas: dos personas en una mesa; las tarjetas de preguntas van pasando (el número corre hasta 36) y cada vez están más cerca. Un reloj llena sus 45 minutos.
G.f174_preguntas = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), fin = d * .78, q = eio(P_(u, .3, fin)), n = Math.round(cuenta(u, .3, fin, 36, 1)), gap = lerp(150, 80, q);
  // mesa
  linea(-200, 120, 200, 120, a, 5); linea(-150, 120, -150, 210, a * .6, 4); linea(150, 120, 150, 210, a * .6, 4);
  monito(-gap, 120, { s: 1.25, a, inc: q * .12, brazos: .1 }); monito(gap, 120, { s: 1.25, a, inc: -q * .12, brazos: .1 });
  // tarjetas que pasan de uno a otro
  for (let k = 0; k < 2; k++) { const c = cic_(u, .9, k / 2), dir = k ? 1 : -1, x = lerp(-gap + 30, gap - 30, dir > 0 ? c : 1 - c), y = 20 - Math.sin(c * Math.PI) * 60; if (q >= 1) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(c * 6) * .2); rr(-24, -16, 48, 32, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * Math.sin(c * Math.PI)); ctx.lineWidth = 3.5; ctx.stroke(); T('?', 0, 1, { z: 22, w: 800, a: a * Math.sin(c * Math.PI) }); ctx.restore(); }
  // el contador
  T(String(n), 0, -150, { z: 76, w: 800, a: a * ap(u, .2) });
  mono_('PREGUNTAS', 0, -98, a * ap(u, .3), 22);
  // reloj de 45 minutos
  const rx = 185, ry = -150; aro(rx, ry, 40, a * .4, 4); aro(rx, ry, 40, a, 6, -1.5708, -1.5708 + TAU_ * .75 * q); mono_('45', rx, ry, a * ap(u, .3), 22);
  // remate: se acercan y aparece el corazón
  const cor = rebote(u, fin, .4); if (cor > 0) f174_corazon(0, -10 - 5 * Math.sin(u * 4), 32 * cor * (1 + .06 * Math.sin(u * 6)), a, 5, .35);
  } finally { ctx.restore(); }
};

// 6 · Agrado recíproco: «creo que le caigo bien» (globo con +); de esa cara salen ondas cálidas hacia la otra, que se va contentando y las regresa: un círculo que gira.
G.f174_reciproco = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .55, vuelta = ap(u, rem, .4);
  const boca2 = lerp(-.2, 1, eio(P_(u, d * .3, rem)));
  f174_cara(-140, 40, 62, a, .7, .05); f174_cara(140, 40, 62 * (1 + .03 * Math.sin(u * 4)), a, boca2, .12 * vuelta);
  // globo de pensamiento con +
  const gb = rebote(u, .2, .35); if (gb > 0) { ctx.save(); ctx.translate(-150, -110); ctx.scale(gb, gb); ctx.beginPath(); ctx.ellipse(0, 0, 62, 42, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); T('+', 0, 2, { z: 54, w: 800, a }); ctx.restore(); disco(-130, -55, 8, a * gb); disco(-125, -35, 5, a * gb); }
  // ondas de ida (arriba) y de vuelta (abajo)
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3), x = lerp(-60, 60, q); aro(x, 10, 22, a * Math.sin(q * Math.PI) * ap(u, d * .2), 4, -.9, .9); }
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3 + .15), x = lerp(60, -60, q); aro(x, 80, 22, a * Math.sin(q * Math.PI) * vuelta, 4, Math.PI - .9, Math.PI + .9); }
  // el círculo que gira entre los dos
  if (vuelta > 0) { const g = u * 1.6; for (const s of [0, Math.PI]) { const a0 = g + s; aro(0, 45, 175, a * vuelta * .6, 3, a0, a0 + 2.2); const ex = Math.cos(a0 + 2.2) * 175, ey = 45 + Math.sin(a0 + 2.2) * 175; disco(ex, ey, 8, a * vuelta); } }
  f174_corazon(0, 45, 18 * rebote(u, rem + .3, .35) * (1 + .1 * Math.sin(u * 6)), a, 4, .5);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f174_apego: [['pop', .05, .3], ['descenso', .55, .3], ['sello', .66, .35]],
  f174_jinetes: [['golpe', .12, .3], ['cristal', 'm', .3]],
  f174_llamados: [['viento', .05, .25], ['pop', .15, .3], ['contador', 'm', .3]],
  f174_proximidad: [['puerta', .05, .3], ['ascenso', .3, .3], ['pop', .55, .3]],
  f174_preguntas: [['pagina', .1, .3], ['contador', .3, .25], ['campanilla', .78, .3]],
  f174_reciproco: [['pop', .05, .3], ['latido', .55, .3]],
});
