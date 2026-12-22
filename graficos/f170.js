// Gráficos de «6 datos del lenguaje corporal según la ciencia» (serie filosofía, bloque C, f170).

// estrella de cinco picos
const f170_estrella = (x, y, r, al, relleno = 0) => { if (al <= .003 || r <= .5) return; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -1.5708 + k * Math.PI / 5, rr_ = k % 2 ? r * .45 : r; k ? ctx.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_) : ctx.moveTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); } ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); };
// sello rectangular girado
const f170_sello = (s, x, y, p, al, ancho = 230) => { if (p <= 0) return; const k = lerp(1.8, 1, eoe(p)), q = clamp(p * 3); ctx.save(); ctx.translate(x, y); ctx.rotate(-.18); ctx.scale(k, k);
  rr(-ancho / 2, -40, ancho, 80, 10); ctx.fillStyle = bg(.85 * q); ctx.fill(); ctx.strokeStyle = fg(al * q); ctx.lineWidth = 6; ctx.stroke(); rr(-ancho / 2 + 9, -31, ancho - 18, 62, 6); ctx.lineWidth = 2.5; ctx.stroke();
  T(s, 0, 2, { z: 50, w: 800, ls: 6, a: al * q }); ctx.restore(); };

// 1 · El mito del 7-38-55: el pastel con PALABRAS 7, TONO 38 y CUERPO 55 se arma… y en la segunda frase cae el sello «MITO».
G.f170_mito = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), cx = 0, cy = 20, R = 170, gris = lerp(1, .45, ap(u, m, .4)), giro = u * .025;
  const seg = [[.07, 'PALABRAS 7%'], [.38, 'TONO 38%'], [.55, 'CUERPO 55%']]; let acc = -1.5708 + giro;
  seg.forEach(([f, s], i) => { const t0 = .15 + i * (m * .7 - .15) / 3, p = eo(P_(u, t0, t0 + .5)); if (p <= 0) { acc += f * TAU_; return; }
    const a0 = acc, a1 = acc + f * TAU_ * p, sep = .03; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0 + sep, a1 - sep); ctx.closePath(); ctx.fillStyle = fg((.08 + i * .1) * a * gris); ctx.fill(); ctx.strokeStyle = fg(a * gris); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    const mid = (a0 + acc + f * TAU_) / 2, lx = cx + Math.cos(mid) * (R + 5), ly = cy + Math.sin(mid) * (R + 5), sx = Math.cos(mid) > 0 ? 1 : -1;
    const tx = i === 0 ? 0 : cx + sx * 150, ty = i === 0 ? cy - R - 55 : ly + (i === 1 ? 70 : -60);
    linea(lx, ly, tx, ty + (i === 0 ? 18 : 0), a * ap(u, t0 + .3) * .5 * gris, 2);
    mono_(s, tx, ty, a * ap(u, t0 + .3) * gris, 24);
    acc += f * TAU_; });
  aro(cx, cy, R + 14 + 4 * Math.sin(u * 3), a * .25, 2, 0, TAU_, [6, 10]);
  f170_sello('MITO', cx, cy, P_(u, m + .05, m + .35), a);
  } finally { ctx.restore(); }
};

// 2 · Rebanadas finas: un maestro en una pantalla muda; corre el reloj a 30 s… y abajo se encienden las estrellas de la calificación.
G.f170_rebanadas = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .08), rem = d * .62;
  // la pantalla
  rr(-215, -215, 430, 280, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-40, 65, -60, 95, a * .6, 4); linea(40, 65, 60, 95, a * .6, 4); linea(-80, 95, 80, 95, a * .6, 4);
  // el pizarrón y el maestro
  rr(-185, -185, 200, 120, 6); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke();
  trazo([[-165, -150], [-140, -125], [-115, -160], [-90, -130], [-65, -150], [-40, -120]], (u * .5) % 1.2, a * .6, 3);
  monito(90, 40, { s: 1.05, a, brazos: .3 + .5 * Math.sin(u * 4), inc: .05 * Math.sin(u * 2) });
  // sin sonido
  const sx = 165, sy = -175; ctx.beginPath(); ctx.moveTo(sx - 18, sy - 9); ctx.lineTo(sx - 8, sy - 9); ctx.lineTo(sx + 4, sy - 20); ctx.lineTo(sx + 4, sy + 20); ctx.lineTo(sx - 8, sy + 9); ctx.lineTo(sx - 18, sy + 9); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  tache(sx + 22, sy, 9, P_(u, .3, .6), a, 3.5);
  // el reloj de 30 s
  const seg = Math.round(cuenta(u, .3, rem - .2, 30));
  aro(-150, 155, 48, a * .35, 5); aro(-150, 155, 48, a, 6, -1.5708, -1.5708 + TAU_ * seg / 30); T(seg + ' s', -150, 157, { z: 30, w: 800, a });
  // la calificación
  for (let k = 0; k < 5; k++) { const t0 = rem + k * .12, s = rebote(u, t0, .3); f170_estrella(-40 + k * 58, 155, 24 * Math.max(.6, s) * (1 + .06 * Math.sin(u * 5 + k) * ap(u, t0)), a * lerp(.4, 1, ap(u, t0)), k < 4 ? .55 * ap(u, t0) : 0); }
  mono_('ALUMNOS', 76, 210, a * ap(u, rem), 22);
  } finally { ctx.restore(); }
};

// cara para la sonrisa
const f170_cara = (x, y, r, al, sincera, ojos, sonr) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, al, 5);
  for (const s of [-1, 1]) { const ex = x + s * r * .38, ey = y - r * .18;
    if (sincera) { ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey + r * .1 * ojos, r * .16, Math.PI + .3, -.3); ctx.stroke(); ctx.restore();
      for (let k = 0; k < 3; k++) { const an = s > 0 ? -.5 + k * .45 : Math.PI + .5 - k * .45; linea(ex + Math.cos(an) * r * .26, ey + Math.sin(an) * r * .26, ex + Math.cos(an) * r * .4, ey + Math.sin(an) * r * .4, al * ojos, 3.5); } }
    else { aro(ex, ey, r * .13, al, 4); disco(ex, ey, r * .055, al); } }
  ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .45, y + r * .3); ctx.quadraticCurveTo(x, y + r * .3 + r * .45 * sonr, x + r * .45, y + r * .3); ctx.stroke(); ctx.restore(); };

// 3 · Sonrisa de Duchenne: dos caras sonríen; en la sincera los ojos se arrugan; en la de compromiso, no. Palomita y tache.
G.f170_duchenne = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), rem = d * .62, sonr = eo(P_(u, .1, .6)), arruga = ap(u, d * .3, .4) * (.8 + .2 * Math.sin(u * 5)), lat = 1 + .02 * Math.sin(u * 3);
  ctx.save(); ctx.scale(lat, lat); f170_cara(-125, -30, 105, a, true, arruga, sonr); f170_cara(125, -30, 105, a, false, 0, sonr * .8 + .05 * Math.sin(u * 7)); ctx.restore();
  // lupa a los ojos
  const lu = ap(u, d * .3); aro(-125, -50, 70 + 4 * Math.sin(u * 4), a * lu * .45, 2.5, 0, TAU_, [6, 8]); aro(125, -50, 70 + 4 * Math.sin(u * 4 + 1), a * lu * .45, 2.5, 0, TAU_, [6, 8]);
  palomita(-125, 135, 30, P_(u, rem, rem + .35), a, 9); tache(125, 135, 26, P_(u, rem + .2, rem + .55), a, 8);
  mono_('SINCERA', -125, 192, a * ap(u, rem), 24); mono_('FINGIDA', 125, 192, a * ap(u, rem + .2), 24);
  } finally { ctx.restore(); }
};

// 4 · Efecto camaleón: el de la izquierda cambia de postura y el de la derecha lo copia en espejo sin darse cuenta; en el remate, un corazón entre los dos.
G.f170_camaleon = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), suelo = 200;
  linea(0, -150, 0, suelo, a * .3, 3, [10, 12]); linea(-230, suelo, 230, suelo, a * .4, 3);
  const pose = t => { const q = Math.max(0, t) * .9; return { inc: .14 * Math.sin(q * 2.1), brazos: .6 * Math.sin(q * 1.7 + 1) }; };
  const p1 = pose(u), p2 = pose(u - .45);
  monito(-120, suelo, { s: 1.9, a, inc: p1.inc, brazos: p1.brazos });
  monito(120, suelo, { s: 1.9, a, inc: -p2.inc, brazos: p2.brazos });
  // ondas de copia
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(0, 40, 20 + q * 70, a * (1 - q) * .4 * (1 - ap(u, m)), 2.5, -.6, .6); aro(0, 40, 20 + q * 70, a * (1 - q) * .4 * (1 - ap(u, m)), 2.5, Math.PI - .6, Math.PI + .6); }
  // el remate: le caes mejor
  const c = rebote(u, m, .4); if (c > 0) { const s = 34 * c * (1 + .08 * Math.sin(u * 7)); ctx.save(); ctx.translate(0, -175); ctx.beginPath(); ctx.moveTo(0, s * .55); ctx.bezierCurveTo(-s * 1.25, -s * .2, -s * .55, -s * 1.15, 0, -s * .45); ctx.bezierCurveTo(s * .55, -s * 1.15, s * 1.25, -s * .2, 0, s * .55); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.5 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u, r0 = 52, r1 = 66; linea(Math.cos(an) * r0, -175 + Math.sin(an) * r0, Math.cos(an) * r1, -175 + Math.sin(an) * r1, a * .6 * ap(u, m + .2), 3); } }
  mono_('COPIA', 120, suelo + 36, a * ap(u, .5) * (1 - ap(u, m)), 24);
  } finally { ctx.restore(); }
};

// 5 · Detectar una mentira: la moneda gira junto al 54 %; en la segunda frase aparece un ojo que mira fijo, sin esquivar.
G.f170_mentira = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .08), sube = sal(u, m - .1, .3), ojo = ap(u, m, .35);
  // la moneda
  const cx = -115, cy = -60, R = 95, w = Math.abs(Math.cos(u * 5)) * R;
  if (sube > .01) { ctx.save(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(3, w), R, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a * sube); ctx.fill(); ctx.strokeStyle = fg(a * sube); ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(2, w * .72), R * .72, 0, 0, TAU_); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    if (w > 40) T(Math.cos(u * 5) > 0 ? '?' : '✓', cx, cy + 2, { z: 64 * w / R, w: 800, a: a * sube }); }
  // el porcentaje
  const n = Math.round(cuenta(u, .3, m * .6, 54)); T(n + '%', 120, cy - 15, { z: 96, w: 800, a: a * ap(u, .2) * sube });
  rr(20, cy + 50, 200, 22, 11); ctx.strokeStyle = fg(a * .6 * sube); ctx.lineWidth = 3; ctx.stroke(); rr(20, cy + 50, 200 * n / 100, 22, 11); ctx.fillStyle = fg(.6 * a * sube); ctx.fill();
  linea(120, cy + 40, 120, cy + 82, a * .8 * sube, 3); mono_('50% AL AZAR', 120, cy + 110, a * ap(u, m * .5) * sube, 22);
  // el ojo que no esquiva
  if (ojo > 0) { const s = lerp(.7, 1, eo(ojo)), parp = Math.max(.08, 1 - Math.max(0, Math.sin(u * 2.2 - 1)) ** 40); ctx.save(); ctx.translate(0, 100); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -130 * parp, 170, 0); ctx.quadraticCurveTo(0, 130 * parp, -170, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ojo); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.save(); ctx.clip(); aro(0, 0, 58, a * ojo, 6); disco(0, 0, 26, a * ojo); disco(14, -14, 8, 1, bg(1)); ctx.restore();
    for (let k = 0; k < 7; k++) { const an = -2.5 + k * .33; linea(Math.cos(an) * 160, Math.sin(an) * 95 * parp, Math.cos(an) * 185, Math.sin(an) * 120 * parp, a * ojo * .6, 3); }
    ctx.restore(); }
  mono_('MIRA FIJO', 0, 205, a * ap(u, m + .4), 24);
  } finally { ctx.restore(); }
};

// 6 · La pose de superhéroe: el monito con manos en la cintura y capa; el tubo de hormonas intenta subir… y no sube: tache.
G.f170_pose = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), suelo = 215, x = -110, s = 2.0;
  linea(-230, suelo, 230, suelo, a * .4, 3);
  // la capa ondeando
  const ondea = Math.sin(u * 5), cx = x, top = suelo - 52 * s;
  ctx.beginPath(); ctx.moveTo(cx - 6, top); ctx.quadraticCurveTo(cx - 60, top + 40 + ondea * 10, cx - 95 + ondea * 12, suelo - 20); ctx.lineTo(cx - 40 + ondea * 6, suelo - 10); ctx.quadraticCurveTo(cx - 25, top + 50, cx + 6, top); ctx.closePath(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  // el cuerpo con manos en la cintura y piernas abiertas
  const hx = x, py = suelo, hombro = py - 48 * s, cad = py - 24 * s;
  disco(hx, py - 74 * s, 15 * s, a); linea(hx, py - 58 * s, hx, cad, a, 6); linea(hx, cad, hx - 22 * s, py, a, 6); linea(hx, cad, hx + 22 * s, py, a, 6);
  for (const sg of [-1, 1]) trazo([[hx, hombro], [hx + sg * 30 * s, hombro + 10 * s], [hx + sg * 6 * s, cad - 2 * s]], 1, a, 6);
  // el tubo de hormonas
  const tx = 130, ty0 = -150, ty1 = 150, nivel = .4 + .02 * Math.sin(u * 3), intento = entre(u, d * .2, m + .2, .3) * Math.max(0, Math.sin((u - d * .2) * 3)) * .06;
  rr(tx - 40, ty0, 80, ty1 - ty0, 38); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const hy = (ty1 - ty0 - 12) * (nivel + intento); rr(tx - 32, ty1 - 6 - hy, 64, hy, 30); ctx.fillStyle = fg(.45 * a); ctx.fill();
  for (let k = 0; k < 4; k++) { const q = cic_(u, .7, k / 4); disco(tx - 15 + k * 10, ty1 - 10 - q * hy, 4, a * (1 - q) * .8); }
  linea(tx - 55, ty1 - 6 - (ty1 - ty0 - 12) * .4, tx + 55, ty1 - 6 - (ty1 - ty0 - 12) * .4, a * .6, 2.5, [8, 8]);
  mono_('HORMONAS', tx, ty1 + 40, a * ap(u, .3), 22);
  // la flecha que promete subir, y el tache
  const fa = ap(u, d * .2); flecha(tx + 85, 40, tx + 85, -150, eo(P_(u, d * .2, d * .45)), a * fa * lerp(1, .4, ap(u, m)), 6);
  tache(tx + 85, -55, 40, P_(u, m, m + .4), a, 9);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f170_mito: [['papel', .1, .3], ['sello', 'm', .4]],
  f170_rebanadas: [['tictac', .1, .3], ['acierto', .62, .3]],
  f170_duchenne: [['pop', .1, .3], ['acierto', .62, .3], ['error', .7, .25]],
  f170_camaleon: [['vuelta', .2, .3], ['latido', 'm', .35]],
  f170_mentira: [['vuelta', .05, .3], ['contador', .2, .25], ['ojo', 'm', .35]],
  f170_pose: [['viento', .1, .25], ['subida', .3, .3], ['error', 'm', .3]],
});
