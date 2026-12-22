// Gráficos de «Los 7 sesgos que te engañan» (serie filosofía, bloque C, f154).

const f154_corazon = (x, y, s, a, relleno = .15) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath();
  ctx.moveTo(0, 12); ctx.bezierCurveTo(-26, -6, -16, -26, 0, -12); ctx.bezierCurveTo(16, -26, 26, -6, 0, 12); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
};

// 1 · Sesgo de confirmación: la lupa solo se detiene en los círculos (lo que ya crees); los triángulos se apagan.
G.f154_confirmacion = (u, d) => {
  const a = ap(u, .08), rem = d * .62;
  const sis = [[-170, -120], [60, -170], [190, -40], [-60, 40], [150, 150], [-190, 140]];
  const nos = [[-60, -200], [180, -180], [-210, -20], [50, -60], [-110, 200], [40, 190], [230, 60], [-150, -170], [110, 60]];
  // los que contradicen: se van apagando
  const apaga = P_(u, .5, rem);
  nos.forEach(([x, y], i) => { const al = a * lerp(.9, .2, apaga) * ap(u, .1 + i * .02), r = 26, g = u * .4 + i;
    ctx.save(); ctx.translate(x + Math.sin(u * 1.3 + i) * 4, y + Math.cos(u * 1.1 + i) * 4); ctx.rotate(g * .3); ctx.beginPath(); for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + k * TAU_ / 3; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath();
    ctx.strokeStyle = fg(al); ctx.lineWidth = 4; if (u > rem) ctx.setLineDash([6, 7]); ctx.stroke(); ctx.restore(); });
  // la lupa va de círculo en círculo
  const n = sis.length, seg = (rem - .3) / n, k = clamp((u - .3) / seg, 0, n - .001), i = Math.floor(k), f = eio(clamp((k - i) * 1.6));
  const prev = i === 0 ? [-260, 230] : sis[i - 1], cur = sis[i];
  const lx = u < .3 ? -260 : (u > rem ? cur[0] + Math.sin(u * 2) * 8 : lerp(prev[0], cur[0], f)), ly = u < .3 ? 230 : (u > rem ? cur[1] + Math.cos(u * 2) * 8 : lerp(prev[1], cur[1], f));
  sis.forEach(([x, y], j) => { const vis = j < i || (j === i && f >= 1) || u > rem, lit = vis ? 1 : 0, t = Math.sin(u * 5 + j) * .5 + .5;
    disco(x, y, 24, 1, bg(1)); disco(x, y, 24, 1, fg((.12 + .55 * lit) * a)); aro(x, y, 24, a, 4.5);
    if (vis) { palomita(x + 40, y - 30, 12, 1, a, 4); aro(x, y, 34 + 6 * t, a * .4, 2.5); } });
  aro(lx, ly, 62, a, 6); aro(lx, ly, 54, a * .25, 2);
  linea(lx + 44, ly + 44, lx + 100, ly + 100, a, 12);
  // al final, todo lo que confirma brilla; lo demás ni se mira
  if (u > rem) aro(lx, ly, 62 + 40 * cic_(u, 1.2), a * .5 * (1 - cic_(u, 1.2)), 3);
};

// 2 · Costo hundido: sigue echando bloques a un pozo sin fondo, aunque la salida está al lado.
G.f154_hundido = (u, d) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .08), gy = 40, p0 = -20, p1 = 120, rem = d * .62;
  linea(-200, gy, p0, gy, a, 4); linea(p1, gy, 200, gy, a, 4);
  linea(p0, gy, p0 + 10, 200, a * .8, 4); linea(p1, gy, p1 - 10, 200, a * .8, 4);
  for (let k = 0; k < 6; k++) { const y = 110 + k * 16 + ((u * 40) % 16); linea(p0 + 14, y, p1 - 14, y, a * .2 * (1 - (y - 110) / 100), 2, [6, 8]); }   // el fondo que no se ve
  // los bloques: cada uno más grande, caen y se pierden
  const per = .5, N = Math.floor(clamp((u - .3) / per, 0, 30));
  for (let k = 0; k <= N; k++) { const t0 = .3 + k * per, q = (u - t0); if (q < 0) continue; const s = 30 + k * 5;
    const x = lerp(-120, (p0 + p1) / 2, clamp(q / .35)), y = q < .35 ? lerp(gy - 110, gy - 60, q / .35) - Math.sin(q / .35 * Math.PI) * 40 : gy - 60 + 400 * (q - .35) * (q - .35) + 120 * (q - .35);
    const al = a * (1 - clamp((y - 100) / 90)); if (al <= .01) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(q * 3); rr(-s / 2, -s * .4, s, s * .8, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  // quien invierte: empuja una y otra vez
  const emp = Math.sin(cic_(u - .3, 1 / per) * Math.PI);
  monito(-150, gy, { s: 1.35, a, inc: .1 + emp * .15, brazos: .4 + emp * .4 });
  mono_('×' + (N + 1), -150, gy - 165, a * ap(u, .35), 32);
  // la salida que no toma
  const sx = ap(u, rem, .3), bl = .55 + .45 * Math.sin(u * 7);
  if (sx > 0) { flecha(138, gy - 40, 198, gy - 40, eo(sx), a * bl, 5); mono_('SALIR', 165, gy - 80, a * sx * bl, 24); }
  } finally { ctx.restore(); }
};

// 3 · Efecto halo: le sale un halo por una sola cosa y, sin pruebas, todo lo demás se palomea.
G.f154_halo = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), base = 225, s = 2.0, hy = base - 74 * s, rem = d * .55;
  monito(0, base, { s, a, brazos: .15 * Math.sin(u * 2) });
  // el halo
  const h = rebote(u, .45, .4), hal = ap(u, .45);
  if (hal > 0) { ctx.save(); ctx.translate(0, hy - 48 + Math.sin(u * 3) * 4); ctx.scale(h, h); ctx.beginPath(); ctx.ellipse(0, 0, 46, 13, 0, 0, TAU_); ctx.strokeStyle = fg(hal * a); ctx.lineWidth = 6; ctx.stroke();
    for (let k = 0; k < 10; k++) { const an = k / 10 * TAU_ + u * .8, l = 14 + 8 * Math.sin(u * 6 + k); linea(Math.cos(an) * 58, Math.sin(an) * 20, Math.cos(an) * (58 + l), Math.sin(an) * (20 + l * .35), hal * a * .6, 3); } ctx.restore(); }
  // sus cualidades: una real y tres supuestas
  const cajas = [[-190, -150], [190, -150], [-200, 80], [200, 80]];
  cajas.forEach(([x, y], i) => { const ac = ap(u, .2 + i * .08) * a; rr(x - 52, y - 40, 104, 80, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ac); ctx.lineWidth = 4; ctx.stroke();
    if (i === 0) { f154_corazon(x, y + 2, 1.8 * pulso(u, .6, .4, .2), ac, .5); return; }
    const t = rem + (i - 1) * .3, ok = eo(P_(u, t, t + .3));
    T('?', x, y + 4, { z: 50, w: 800, a: ac * (1 - ok) }); palomita(x, y + 2, 22, ok, ac, 7);
    if (ok > 0) linea(0, hy - 48, x * .7, y * .7 + (hy - 48) * .3, ac * .35 * ok, 3, [6, 8]); });
  if (u > .6) palomita(-190 + 38, -150 - 28, 10, 1, a, 4);
  } finally { ctx.restore(); }
};

// 4 · Sesgo de anclaje: cae el ancla en un número alto y tu cálculo queda amarrado cerca. Luego, el precio tachado.
G.f154_anclaje = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), ly = 175, ax = 140;
  linea(-220, ly, 220, ly, a * .7, 4); for (let k = 0; k <= 8; k++) linea(-220 + k * 55, ly - 10, -220 + k * 55, ly + 10, a * .5, 3);
  mono_('0', -220, ly + 40, a * .8, 24);
  // el ancla cae
  const caida = P_(u, .2, .65), yA = lerp(-120, ly - 10, ei(caida)) - (caida >= 1 ? Math.abs(Math.sin(P_(u, .65, 1) * Math.PI * 2)) * 18 * (1 - P_(u, .65, 1)) : 0), sw = Math.sin(u * 2) * .05;
  ctx.save(); ctx.translate(ax, yA); ctx.rotate(sw);
  aro(0, -138, 16, a, 5); linea(0, -122, 0, -8, a, 7); linea(-40, -100, 40, -100, a, 6);
  ctx.beginPath(); ctx.arc(0, -55, 58, .25, Math.PI - .25); ctx.strokeStyle = fg(a); ctx.lineWidth = 7; ctx.stroke();
  for (const s of [-1, 1]) { const ex = s * Math.cos(.25) * 58, ey = -55 + Math.sin(.25) * 58; trazo([[ex - s * 14, ey - 18], [ex, ey], [ex + s * 2, ey - 26]], 1, a, 6); }
  ctx.restore();
  mono_('2,000', ax, ly + 40, a * ap(u, .65), 24);
  // tu cálculo: se acerca, pero la cuerda lo deja cerca del ancla
  const tira = eio(P_(u, .7, m * .95)), cx = lerp(-190, 40, tira) + Math.sin(u * 3) * 6 * tira;
  ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = fg(a * .6 * ap(u, .7)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, ly - 40); ctx.quadraticCurveTo((cx + ax) / 2, ly - 40 + 30 * (1 - tira), ax, yA - 130); ctx.stroke(); ctx.restore();
  disco(cx, ly - 40, 16, a); aro(cx, ly - 40, 26 + 4 * Math.sin(u * 6), a * .5, 3); linea(cx, ly - 24, cx, ly, a, 3);
  mono_('TÚ', cx, ly - 82, a * ap(u, .7), 22);
  // la etiqueta con el precio tachado
  const et = rebote(u, m, .4), ae = ap(u, m) * a;
  if (ae > 0) { ctx.save(); ctx.translate(-50, -105); ctx.scale(.85, .85); ctx.rotate(-.08 + Math.sin(u * 2.4) * .04); ctx.scale(et, et);
    ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(110, -70); ctx.lineTo(160, 0); ctx.lineTo(110, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * ae); ctx.fill(); ctx.strokeStyle = fg(ae); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); aro(118, 0, 10, ae, 4);
    T('$2,000', -30, -28, { z: 40, w: 700, a: ae * .6 }); linea(-105, -28, 45, -32, ae, 5 * eo(P_(u, m + .3, m + .6)) + .01);
    T('$999', -30, 30, { z: 62, w: 800, a: ap(u, m + .5) * ae }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Sesgo del superviviente: la luz apunta al que llegó a la cima; al abrirse, aparecen los que cayeron.
G.f154_superviviente = (u, d) => {
  const a = ap(u, .08), rem = d * .55, abre = eio(P_(u, rem, rem + .8)), px = 40, py = -150;
  // la montaña
  trazo([[-260, 240], [-120, 30], [-60, 70], [px, py], [150, 40], [190, 70], [260, 240]], ap(u, .05, .5), a * lerp(.35, .9, abre), 4);
  linea(-260, 240, 260, 240, a * .5, 3);
  // el foco de luz
  const lx = -230, lyy = -260, an = lerp(.95, 1.25, abre), w = lerp(.1, .55, abre), dir = Math.atan2(py - lyy, px - lx) + Math.sin(u * 1.7) * .05;
  ctx.save(); ctx.beginPath(); ctx.moveTo(lx, lyy); ctx.arc(lx, lyy, 620 + 30 * Math.sin(u * 3), lerp(dir, an, abre) - w, lerp(dir, an, abre) + w); ctx.closePath(); ctx.fillStyle = fg(.07 * a * ap(u, .3)); ctx.fill(); ctx.restore();
  disco(lx, lyy, 12, a * ap(u, .3)); aro(lx, lyy, 22 + 4 * Math.sin(u * 5), a * .5, 3);
  // el que llegó, con bandera
  const brinco = Math.abs(Math.sin(u * 4)) * 10; monito(px, py - brinco, { s: 1.1, a, brazos: .6 + .4 * Math.sin(u * 8) });
  linea(px + 30, py, px + 30, py - 150, a, 4); const fl = Math.sin(u * 6) * 8; ctx.beginPath(); ctx.moveTo(px + 30, py - 150); ctx.quadraticCurveTo(px + 60, py - 140 + fl, px + 85, py - 135); ctx.lineTo(px + 30, py - 115); ctx.closePath(); ctx.fillStyle = fg(.4 * a); ctx.fill();
  // los que se quedaron en el camino
  const caidos = [[-220, 232], [-185, 232], [-150, 232], [-110, 232], [-70, 232], [-30, 232], [10, 232], [55, 232], [100, 232], [140, 232], [180, 232], [220, 232], [-150, 120], [-90, 50], [-20, -20], [110, -10], [175, 110]];
  caidos.forEach(([x, y], i) => { const al = a * ap(u, rem + .1 + i * .04) * (.55 + .2 * Math.sin(u * 2 + i)); if (al <= .01) return; monito(x, y - 6, { s: .6, a: al, inc: (i % 2 ? 1 : -1) * 1.5, lw: 6 }); });
  if (abre > .5) mono_('×1000', 0, 268, a * ap(u, rem + .8) * .85, 22);
};

// 6 · Sesgo retrospectivo: el futuro tenía mil caminos; ya que pasó, parece una línea recta y «yo lo sabía».
G.f154_retrospectivo = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), x0 = -220, y0 = 60, llega = d * .55, recto = eio(P_(u, llega, llega + .5)), elegido = 1;
  const fin = [[220, -150], [220, -40], [220, 70], [220, 180], [210, 250 - 20]];
  const camino = (j, q) => { const [xe, ye] = fin[j]; return [lerp(x0, xe, q), lerp(y0, ye, q) + Math.sin(q * Math.PI * 2 + j) * 50 * (1 - (j === elegido ? recto : 0))]; };
  fin.forEach(([xe, ye], j) => { const pts = []; for (let k = 0; k <= 30; k++) pts.push(camino(j, k / 30)); const al = a * (j === elegido ? 1 : (1 - recto) * .6);
    ctx.save(); if (j !== elegido || recto < .5) { ctx.setLineDash([9, 9]); ctx.lineDashOffset = -u * 25; } trazo(pts, ap(u, .1 + j * .05, .5), al, j === elegido ? lerp(3, 6, recto) : 3); ctx.restore();
    if (j !== elegido) T('?', xe + 24, ye, { z: 40, w: 800, a: al }); });
  // lo que pasó: el punto recorre su camino
  const q = eio(P_(u, .3, llega)), [px, py] = camino(elegido, q); disco(px, py, 14, a); aro(px, py, 24 + 4 * Math.sin(u * 7), a * .5, 3);
  if (recto > .9) flecha(160, fin[elegido][1], 235, fin[elegido][1], 1, a, 6);
  disco(x0, y0, 9, a);
  // «yo lo sabía»: el foco se prende hacia atrás
  const fb = eo(P_(u, llega + .3, llega + .8)); foco(x0 + 10, y0 - 150, 1.5, a * ap(u, llega + .2), fb * (.7 + .3 * Math.sin(u * 8)));
  if (fb > 0) { const r = 50, g = -u * 3; aro(x0 + 10, y0 - 150, 95, a * .5 * fb, 3, g, g + 4.5); }
  } finally { ctx.restore(); }
};

// 7 · Sesgo de negatividad: diez corazones de un lado, una sola piedra del otro; la balanza se va con la piedra.
G.f154_negatividad = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), py = -60, L = 200, cae = d * .5, ang = lerp(-.16, .3, back(P_(u, cae + .15, cae + .6))) + Math.sin(u * 3) * .02;
  // el poste
  linea(0, py, 0, 210, a, 6); trazo([[-60, 230], [0, 200], [60, 230]], 1, a, 5, true); disco(0, py, 10, a);
  const ex = Math.cos(ang) * L, ey = Math.sin(ang) * L;
  linea(-ex, py - ey, ex, py + ey, a, 6);
  const plato = (x, y) => { linea(x, y, x - 60, y + 110, a * .7, 2.5); linea(x, y, x + 60, y + 110, a * .7, 2.5); ctx.beginPath(); ctx.moveTo(x - 75, y + 110); ctx.quadraticCurveTo(x, y + 150, x + 75, y + 110); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); return [x, y + 110]; };
  const [lx, lyy] = plato(-ex, py - ey), [rx, ryy] = plato(ex, py + ey);
  // diez halagos
  for (let i = 0; i < 10; i++) { const fila = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, enF = [4, 3, 2, 1][fila], col = i - [0, 4, 7, 9][fila], x = lx + (col - (enF - 1) / 2) * 32, y = lyy - 14 - fila * 26, t0 = .15 + i * (cae * .7) / 10;
    f154_corazon(x, y - (1 - eo(P_(u, t0, t0 + .25))) * 60, 1.05, a * ap(u, t0, .2), .35); }
  // una crítica: piedra con picos
  const tp = P_(u, cae - .25, cae + .15), sy = lerp(-260, 0, ei(tp)), sp = a * ap(u, cae - .25, .15);
  if (sp > 0) { ctx.save(); ctx.translate(rx, ryy - 40 + sy); ctx.rotate(u * .3 * (1 - tp)); ctx.beginPath(); for (let k = 0; k < 14; k++) { const an = k / 14 * TAU_, r = k % 2 ? 30 : 46 + hash(k, 2) * 8; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * sp); ctx.fill(); ctx.strokeStyle = fg(sp); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  mono_('×10', lx, lyy + 70, a * ap(u, cae * .7), 26); mono_('×1', rx, ryy + 70, sp, 26);
  // el golpe al caer
  const g = P_(u, cae + .15, cae + .55); if (g > 0 && g < 1) aro(rx, ryy, 60 + 80 * g, a * (1 - g) * .6, 4);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f154_confirmacion: [['escaner', .1, .3], ['acierto', .62, .3]],
  f154_hundido: [['caida', .15, .3], ['golpe', .5, .3], ['notificacion', .62, .3]],
  f154_halo: [['campanilla', .1, .35], ['acierto', .55, .3]],
  f154_anclaje: [['cuerda', .05, .3], ['metal', .1, .4], ['sello', 'm', .35]],
  f154_superviviente: [['viento', .1, .25], ['ojo', .55, .35]],
  f154_retrospectivo: [['vuelta', .55, .35], ['chispa', .65, .3]],
  f154_negatividad: [['pop', .1, .3], ['golpe_grave', .55, .4]],
});
