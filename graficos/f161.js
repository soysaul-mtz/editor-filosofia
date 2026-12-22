// Gráficos de «7 falacias que oyes todos los días» (serie filosofía, bloque C, f161).

// moneda vista de frente; sy aplasta en vertical (giro), letra al centro
const f161_moneda = (x, y, r, sy, al, letra, rayas) => {
  if (al <= .003) return; const k = Math.max(.04, Math.abs(sy));
  ctx.save(); ctx.translate(x, y); ctx.scale(1, k); if (rayas) ctx.setLineDash(rayas);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / Math.max(.5, k); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, TAU_); ctx.strokeStyle = fg(al * .55); ctx.lineWidth = 2.5 / Math.max(.5, k); ctx.stroke();
  if (letra && k > .25) T(letra, 0, 0, { z: r * .95, w: 800, a: al }); ctx.restore();
};

// 1 · Falacia del jugador: cinco «A» seguidas arriba; la moneda grande sigue girando; en el remate la racha se borra y queda 50 / 50.
G.f161_jugador = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .08), borra = eio(P_(u, m, m + .5));
  // la racha: cinco águilas
  for (let i = 0; i < 5; i++) { const t0 = .25 + i * (m * .55) / 5, s = rebote(u, t0, .3), x = -172 + i * 86, y = -160 + Math.sin(u * 3 + i) * 3;
    if (s <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); f161_moneda(0, 0, 36, 1, a * lerp(1, .3, borra), 'A', borra > .05 ? [6, 7] : null); ctx.restore(); }
  linea(-215, -160, -215 + 430 * eo(P_(u, m + .1, m + .5)), -160, a * .8 * (1 - .4 * borra), 4);
  // la moneda grande: gira sin parar
  const cx = 50, cy = 60, g = Math.cos(u * 7.5), cara = Math.sin(u * 7.5 * .5 + .3) > 0 ? 'A' : 'S';
  f161_moneda(cx, cy, 105, g, a, Math.abs(g) > .3 ? (g > 0 ? 'A' : 'S') : '', null);
  for (let k = 0; k < 2; k++) aro(cx, cy, 125 + k * 18, a * .25 * (1 - borra * .5), 2.5, u * 2 + k * 2, u * 2 + k * 2 + 1.2);
  // quien apuesta: espera «S»
  monito(-200, 245, { s: 1.25, a, inc: Math.sin(u * 2.2) * .05, brazos: .2 });
  const by = 20 + Math.sin(u * 2.6) * 4, burb = a * ap(u, m * .45) * (1 - borra * .7);
  rr(-265, by - 40, 130, 70, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(burb); ctx.lineWidth = 4; ctx.stroke(); disco(-215, by + 45, 7, burb); disco(-205, by + 68, 5, burb);
  T('S ?', -200, by - 4, { z: 40, w: 800, a: burb });
  tache(-200, by - 4, 40, P_(u, m + .25, m + .55), a, 7);
  // remate: la moneda no recuerda
  mono_('50 / 50', cx, cy + 165, a * ap(u, m + .2), 34);
  } finally { ctx.restore(); }
};

// 2 · Francotirador de Texas: balazos sueltos en la pared; luego se pinta la diana donde hay más; en el remate la diana se vuelve falsa.
G.f161_texas = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), falso = eio(P_(u, m, m + .5));
  // la pared de tablas
  rr(-250, -200, 500, 360, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 1; i < 10; i++) linea(-250 + i * 50, -196, -250 + i * 50, 156, a * .22, 2.5);
  linea(-270, 160, 270, 160, a * .5, 3);
  // los balazos
  const cx = 80, cy = -30, H = [];
  for (let i = 0; i < 7; i++) H.push([cx + (hash(i, 1, 3) - .5) * 80, cy + (hash(i, 2, 3) - .5) * 80]);
  for (let i = 0; i < 8; i++) H.push([-220 + hash(i, 4, 7) * 260, -170 + hash(i, 5, 7) * 300]);
  const fin = d * .38;
  H.forEach(([x, y], i) => { const t0 = .15 + (i * 7 % 15) / 15 * (fin - .15), s = ap(u, t0, .08); if (s <= 0) return; const fuera = i >= 7;
    disco(x, y, 7, a * s); for (let k = 0; k < 4; k++) { const an = k * 1.57 + i; linea(x + Math.cos(an) * 9, y + Math.sin(an) * 9, x + Math.cos(an) * 17, y + Math.sin(an) * 17, a * .6 * s, 2); }
    aro(x, y, 10 + 30 * P_(u, t0, t0 + .3), a * (1 - P_(u, t0, t0 + .3)) * .6, 2);
    if (fuera && falso > 0) aro(x, y, 22 + 5 * Math.sin(u * 7 + i), a * falso * .8, 3); });
  // la diana pintada alrededor del montón
  const pinta = P_(u, fin, m - .1), rayas = falso > .05 ? [12, 10] : null;
  [42, 78, 114].forEach((r, k) => { const p = clamp(pinta * 3 - k); if (p <= 0) return; aro(cx, cy, r, a * lerp(1, .55 + .3 * Math.sin(u * 9), falso), 5, -1.57, -1.57 + TAU_ * p, rayas); });
  if (pinta > 0 && pinta < 1) { const k = Math.min(2, Math.floor(pinta * 3)), p = clamp(pinta * 3 - k), r = [42, 78, 114][k], an = -1.57 + TAU_ * p, bx = cx + Math.cos(an) * r, by = cy + Math.sin(an) * r;
    linea(bx, by, bx + 60, by - 70, a, 6); rr(bx - 7, by - 7, 14, 14, 4); ctx.fillStyle = fg(a); ctx.fill(); }
  // remate
  T('?', cx, cy - 165 + Math.sin(u * 4) * 5, { z: 70, w: 800, a: a * falso });
  } finally { ctx.restore(); }
};

// 3 · El verdadero escocés: la regla es un círculo; el que la contradice queda fuera porque el círculo se abolla.
G.f161_escoces = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); ctx.translate(-35, 0); try {
  const a = ap(u, .08), rem = d * .58, ab = eio(P_(u, rem - .3, rem + .4)), cy = 10;
  const R = an => { let x = an; while (x > Math.PI) x -= TAU_; while (x < -Math.PI) x += TAU_; return 205 + 4 * Math.sin(u * 2.5 + an * 3) - 150 * ab * Math.exp(-(x * x) / .18); };
  ctx.beginPath(); for (let i = 0; i <= 90; i++) { const an = i / 90 * TAU_, r = R(an), x = Math.cos(an) * r, y = cy + Math.sin(an) * r * .92; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.closePath(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  mono_('LA REGLA', 0, cy - 228, a * ap(u, .2), 24);
  // los que cumplen
  const gente = [[-120, -40], [-40, -95], [-140, 90], [-40, 60], [40, 150]];
  gente.forEach(([x, y], i) => { monito(x, cy + y + 40, { s: .72, a: a * ap(u, .15 + i * .06), brazos: .1 * Math.sin(u * 3 + i) }); palomita(x + 26, cy + y - 40, 9, P_(u, .4 + i * .1, .6 + i * .1), a, 4); });
  // el que la contradice: lo sacan
  const ex = lerp(130, 228, ab), ey = cy + 40;
  monito(ex, ey + 40, { s: .8, a, inc: ab * .2 * Math.sin(u * 4) });
  tache(ex, ey - 55, 12, P_(u, .9, 1.3), a, 5);
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.6, k / 2); flecha(lerp(40, 80, q), ey - 10, lerp(80, 130, q), ey - 10, 1, a * ab * (1 - q) * .8, 4); }
  mono_('NO CUENTA', ex, ey + 78, a * ap(u, rem + .3), 22);
  } finally { ctx.restore(); }
};

// 4 · Pista falsa: le preguntan algo; avienta un pez rojo… y todos miran el pez.
G.f161_pista = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), lanza = P_(u, d * .3, d * .72), rem = d * .55, base = 220;
  linea(-260, base, 260, base, a * .4, 3);
  // quien pregunta y quien esquiva
  const sigue = eio(P_(u, d * .35, rem));
  monito(-180, base, { s: 1.4, a, inc: -sigue * .12 });
  monito(170, base, { s: 1.4, a, brazos: lanza > 0 && lanza < .4 ? 1 : .1 * Math.sin(u * 3) });
  // la pregunta que se queda sin respuesta
  const qa = a * lerp(1, .25, sigue), qs = 1 + .06 * Math.sin(u * 5) * (1 - sigue);
  ctx.save(); ctx.translate(-150, -20); ctx.scale(qs, qs); rr(-55, -50, 110, 90, 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(qa); ctx.lineWidth = 4.5; ctx.stroke(); T('?', 0, -5, { z: 64, w: 800, a: qa }); ctx.restore();
  disco(-168, 45, 7, qa); disco(-176, 68, 5, qa);
  // el pez: sale de la mano y se va nadando arriba en curva
  if (lanza > 0) { const p = eio(lanza), px = lerp(190, -40, p) + Math.sin(p * Math.PI) * 40, py = lerp(60, -170, p) - Math.sin(p * Math.PI) * 30 + Math.sin(u * 5) * 8,
      an = Math.atan2(-170 - 60, -40 - 190) + Math.sin(u * 8) * .15, s = lerp(.6, 1.35, eo(lanza));
    pez(px, py, an, s, a);
    // las miradas que se van tras el pez
    linea(-180, base - 104, px, py, a * sigue * .55, 3, [8, 9]); linea(170, base - 104, px, py, a * sigue * .35, 3, [8, 9]);
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); aro(px, py, 60 + q * 60, a * .35 * (1 - q) * sigue, 2.5); } }
  } finally { ctx.restore(); }
};

// 5 · Razonamiento circular: la conclusión y la premisa se persiguen en un círculo que nunca sale a nada.
G.f161_circular = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), cy = 15, R = 175, cita = eio(P_(u, m - .1, m + .3)), vel = lerp(1.6, 3.2, P_(u, 0, d));
  aro(0, cy, R, a * .7, 5, 0, TAU_ * eo(P_(u, .05, .6)));
  // flechas que corren por el círculo
  const g = u * vel;
  for (let k = 0; k < 2; k++) { const an = g + k * Math.PI, x = Math.cos(an) * R, y = cy + Math.sin(an) * R, tg = an + Math.PI / 2;
    linea(x, y, x - Math.cos(tg - .5) * 26, y - Math.sin(tg - .5) * 26, a, 6); linea(x, y, x - Math.cos(tg + .5) * 26, y - Math.sin(tg + .5) * 26, a, 6);
    for (let j = 1; j < 6; j++) disco(Math.cos(an - j * .09) * R, cy + Math.sin(an - j * .09) * R, 6 - j, a * (1 - j / 6)); }
  // las dos cajas
  const caja = (y, t1, t2) => { const s = rebote(u, .15, .35); if (s <= 0) return; ctx.save(); ctx.translate(0, y); ctx.scale(s, s);
    rr(-150, -36, 300, 72, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    mono_(t1, 0, 0, a * (1 - cita), 24); mono_(t2, 0, 0, a * cita, 24); ctx.restore(); };
  caja(cy - R, 'CONCLUSIÓN', 'TENGO RAZÓN'); caja(cy + R, 'PREMISA', 'NUNCA ME EQUIVOCO');
  // en el centro: el ciclo da vueltas y vueltas
  const n = Math.floor(u * vel / TAU_) + 1; T('×' + n, 0, cy, { z: 64, w: 800, a: a * ap(u, .6) });
  aro(0, cy, 70 + 6 * Math.sin(u * 5), a * .3, 2.5, 0, TAU_, [6, 8]);
  } finally { ctx.restore(); }
};

// 6 · Apelación a la ignorancia: la lupa no halla pruebas en la caja… y aun así sellan «VERDAD»; el sello se rompe.
G.f161_ignorancia = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), sella = d * .55, rompe = eio(P_(u, d * .74, d * .9));
  // la caja cerrada con «?»
  const bx = -130, by = 30, w = 170;
  ctx.beginPath(); ctx.moveTo(bx - w / 2, by - w / 2); ctx.lineTo(bx - w / 2 + 40, by - w / 2 - 40); ctx.lineTo(bx + w / 2 + 40, by - w / 2 - 40); ctx.lineTo(bx + w / 2 + 40, by + w / 2 - 40); ctx.lineTo(bx + w / 2, by + w / 2); ctx.closePath(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke();
  linea(bx + w / 2, by - w / 2, bx + w / 2 + 40, by - w / 2 - 40, a * .6, 4);
  rr(bx - w / 2, by - w / 2, w, w, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  T('?', bx, by, { z: 96, w: 800, a: a * (.7 + .3 * Math.sin(u * 4)) });
  // la lupa da vueltas y no encuentra nada
  const busca = P_(u, .2, sella - .2), an = busca * TAU_ * 1.3 - 2, lx = bx + Math.cos(an) * 150, ly = by + Math.sin(an) * 140, la = a * entre(u, .2, sella - .1);
  aro(lx, ly, 34, la, 5); linea(lx + 24, ly + 24, lx + 56, ly + 56, la, 8);
  mono_('PRUEBAS: 0', bx + 20, by + 160, a * ap(u, .5), 24);
  // el papel y el sello
  const px = 150, py = 60;
  rr(px - 95, py - 60, 190, 140, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const baja = eio(P_(u, sella - .4, sella)), sube = eio(P_(u, sella + .15, sella + .5)), sy = lerp(-230, py - 70, baja) - sube * 120;
  rr(px - 40, sy - 60, 80, 50, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(px - 70, sy - 10, 140, 22, 6); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  const marca = ap(u, sella, .1);
  if (marca > 0) { const tiembla = rompe > 0 ? Math.sin(u * 30) * 3 * (1 - rompe) : 0; ctx.save(); ctx.translate(px + tiembla, py + 10); ctx.rotate(-.12);
    rr(-80, -26, 160, 52, 8); ctx.strokeStyle = fg(a * marca * lerp(1, .4, rompe)); ctx.lineWidth = 4; if (rompe > 0) ctx.setLineDash([9, 8]); ctx.stroke(); ctx.setLineDash([]); mono_('VERDAD', 0, 0, a * marca * lerp(1, .4, rompe), 28); ctx.restore();
    aro(px, py + 10, 90 + 50 * P_(u, sella, sella + .4), a * .5 * (1 - P_(u, sella, sella + .4)), 3); }
  tache(px, py + 10, 70, P_(u, d * .74, d * .9), a, 9);
  } finally { ctx.restore(); }
};

// 7 · Falso punto medio: 2 + 2 = ?; uno dice 4, otro 6; la aguja se va a la mitad (5)… y la mitad está mal.
G.f161_medio = (u, d, m) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .08), y = 60, corrige = eio(P_(u, m + .1, m + .6));
  mono_('2 + 2 = ?', 0, -178, a * ap(u, .15), 34);
  // la regla
  linea(-200, y, 200, y, a, 5); for (let i = 0; i <= 10; i++) { const x = -200 + i * 40; linea(x, y, x, y + (i % 2 ? 14 : 26), a * .6, 3); }
  // las dos posturas
  [[-160, '4'], [160, '6']].forEach(([x, t], i) => { const s = rebote(u, .2 + i * .25, .35); if (s <= 0) return; monito(x, y - 8, { s: 1.05 * s, a, brazos: .2 + .2 * Math.sin(u * 4 + i) });
    ctx.save(); ctx.translate(x, y - 128); ctx.scale(s, s); rr(-40, -36, 80, 66, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); T(t, 0, -3, { z: 46, w: 800, a }); ctx.restore(); });
  // la aguja que busca la mitad y luego se corrige
  const va = eio(P_(u, .9, m * .85)), x = lerp(lerp(160, 0, va), -160, corrige) + Math.sin(u * 6) * 3 * (1 - corrige);
  ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.lineTo(x - 22, y + 80); ctx.lineTo(x + 22, y + 80); ctx.closePath(); ctx.fillStyle = fg(.85 * a); ctx.fill();
  const cinco = a * ap(u, m * .7) * (1 - corrige * .6); T('5', 0, y + 125, { z: 56, w: 800, a: cinco }); tache(0, y + 125, 34, P_(u, m, m + .35), a, 8);
  palomita(-160, y + 125, 30, P_(u, m + .5, m + .85), a, 8);
  aro(-160, y - 128, 52 + 6 * Math.sin(u * 6), a * corrige * .6, 3);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f161_jugador: [['vuelta', .1, .3], ['pop', .35, .25], ['tachar', 'm', .35]],
  f161_texas: [['golpe', .08, .3], ['golpe', .25, .3], ['error', 'm', .3]],
  f161_escoces: [['pop', .15, .25], ['whoosh', .55, .3]],
  f161_pista: [['whoosh', .32, .35], ['burbujas', .5, .3]],
  f161_circular: [['vuelta', .1, .3], ['vuelta', 'm', .3]],
  f161_ignorancia: [['escaner', .1, .25], ['sello', .55, .4], ['rasgar', .76, .3]],
  f161_medio: [['pop', .1, .25], ['tachar', 'm', .35], ['acierto', .85, .3]],
});
