// Gráficos de «7 ideas de Camus que NO conoces» (serie filosofía, f089, 12 dic 2026).

function f089_asterisco(x, y, r, a, giro) { for (let i = 0; i < 3; i++) { const an = giro + i * Math.PI / 3; linea(x - Math.cos(an) * r, y - Math.sin(an) * r, x + Math.cos(an) * r, y + Math.sin(an) * r, a, 2.5); } }
function f089_balon(x, y, r, a, giro) {
  if (a <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, a, 4);
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.beginPath(); for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * TAU_ / 5; ctx.lineTo(Math.cos(an) * r * .38, Math.sin(an) * r * .38); } ctx.closePath(); ctx.fillStyle = fg(a * .8); ctx.fill();
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * TAU_ / 5; linea(Math.cos(an) * r * .38, Math.sin(an) * r * .38, Math.cos(an) * r * .9, Math.sin(an) * r * .9, a * .7, 2.5); } ctx.restore();
}

// 1 · El absurdo: él lanza signos de pregunta al cielo; el cielo no contesta («…»); en m las dos cosas chocan: un rayo y una sacudida.
G.f089_absurdo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), choque = ap(u, m, .15), sac = choque * (1 - ap(u, m + .5, .4)) * Math.sin(u * 50) * 5;
  const cx = sac, cy = -95, R = 125;
  // el cielo: círculo con estrellas que titilan
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU_); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.restore(); aro(cx, cy, R, a, 5);
  for (let i = 0; i < 18; i++) { const an = hash(i, 1) * TAU_, r = Math.sqrt(hash(i, 2)) * (R - 20); disco(cx + Math.cos(an) * r, cy + Math.sin(an) * r, 2 + 2 * hash(i, 3), a * (.3 + .6 * Math.abs(Math.sin(u * 2 + i)))); }
  // su respuesta: «...» que late, siempre igual
  for (let i = 0; i < 3; i++) disco(cx - 24 + i * 24, cy, 7, a * (.35 + .5 * Math.abs(Math.sin(u * 2.5 - i * .5))));
  // él, abajo, mirando arriba
  const mx = -sac, piso = 240; monito(mx, piso, { s: 1.15, a, brazos: .8 + .2 * Math.sin(u * 3) });
  // los signos de pregunta suben y se apagan al llegar al borde
  for (let k = 0; k < 4; k++) { const q = cic_(u, .55, k / 4), y = lerp(piso - 120, cy + R + 14, q), x = Math.sin(q * 5 + k * 2) * 40; T('?', x, y, { z: 46, w: 800, a: a * (1 - q) * ap(u, .2 + k * .15) * (1 - choque * .6) }); }
  // el choque: rayo entre los dos
  if (choque > 0) { const yc = cy + R + 10, pts = [[-90, yc + 34], [-40, yc + 6], [-10, yc + 40], [30, yc + 4], [60, yc + 34], [100, yc + 10]];
    trazo(pts.map(([x, y]) => [x, y + Math.sin(u * 30 + x) * 3]), choque, a, 6);
    for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_, q = cic_(u, 1.2, i / 10); linea(Math.cos(an) * (30 + q * 60), yc + 22 + Math.sin(an) * (20 + q * 40), Math.cos(an) * (44 + q * 70), yc + 22 + Math.sin(an) * (28 + q * 46), choque * .6 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 2 · Sísifo feliz: empuja la piedra cuesta arriba; casi llega y se regresa rodando, una y otra vez. En m sonríe y le brilla un aura.
G.f089_sisifo = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); ctx.translate(0, -15); try {
  const a = ap(u, .1), feliz = ap(u, m + .1, .4), P0 = [-235, 215], P1 = [185, -55], len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), tx = (P1[0] - P0[0]) / len, ty = (P1[1] - P0[1]) / len, nx = ty, ny = -tx;
  // la cuesta
  ctx.beginPath(); ctx.moveTo(-270, P0[1]); ctx.lineTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.lineTo(260, P1[1]); ctx.lineTo(260, 240); ctx.lineTo(-270, 240); ctx.closePath(); ctx.fillStyle = fg(.06 * a); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-270, P0[1]); ctx.lineTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.lineTo(260, P1[1]); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // ciclo: empuja (0–.68), la piedra rueda abajo (.68–.82), él baja caminando (.68–1)
  const Pc = 2.3, f = cic_(u + .2, 1 / Pc), R = 44;
  let sp, sm; if (f < .68) { sp = .3 + eio(f / .68) * .54; sm = sp - .3; } else { const g = (f - .68) / .32; sp = lerp(.84, .3, eio(clamp(g * 2.2))); sm = lerp(.54, 0, eio(g)); }
  const pt = (s) => [P0[0] + tx * len * s, P0[1] + ty * len * s];
  const [px, py] = pt(sp), rx = px + nx * R, ry = py + ny * R, giro = sp * len / R;
  ctx.save(); ctx.translate(rx, ry); ctx.rotate(giro); ctx.beginPath(); for (let i = 0; i <= 12; i++) { const an = i / 12 * TAU_, r = R * (1 + .08 * Math.sin(i * 2.7)); ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-16, -10, 6, 4, a * .5, 3); ctx.restore();
  const [mx, my] = pt(Math.max(0, sm)), empuja = f < .68, s = 1.45, inc = empuja ? .3 : -.1 * (1 - feliz);
  monito(mx, my, { s, a, inc, brazos: empuja ? 0 : (feliz > 0 ? .3 * feliz : 0) });
  if (empuja) { const shx = mx + Math.sin(inc) * 50 * s, shy = my - Math.cos(inc) * 50 * s, dx = rx - shx, dy = ry - shy, dl = Math.hypot(dx, dy) || 1; linea(shx, shy, rx - dx / dl * (R + 2), ry - dy / dl * (R + 2), a, 5); }
  // la sonrisa (en negro sobre la cabeza) y el aura
  if (feliz > 0) { const hx = mx + Math.sin(inc) * 74 * s, hy = my - Math.cos(inc) * 74 * s; ctx.save(); ctx.beginPath(); ctx.arc(hx, hy + 2, 11, .35, Math.PI - .35); ctx.strokeStyle = bg(feliz); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(hx, hy + 40, 60 + q * 60, feliz * .5 * (1 - q), 3); } }
  // contador de intentos
  mono_('×' + (1 + Math.floor((u + .2) / Pc)), -150, -120, a * .85, 34);
  } finally { ctx.restore(); }
};

// 3 · Un verano invencible: nieva sobre él; en su pecho se prende un sol que crece y derrite la nieve a su alrededor.
G.f089_verano = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), piso = 220, sol = eo(P_(u, .25 * d, .65 * d)), rem = ap(u, .65 * d, .3), s = 1.8, sx = 0, sy = piso - 50 * s;
  linea(-250, piso, 250, piso, a * .45, 3);
  // nieve en el piso: se derrite cerca de él
  for (let i = 0; i < 26; i++) { const x = -240 + i * 19, dd = Math.abs(x) / 240, h = 10 * (1 - clamp(sol * 1.6 - dd)); if (h > .5) { ctx.beginPath(); ctx.ellipse(x, piso - 2, 12, h, 0, Math.PI, 0); ctx.fillStyle = fg(.35 * a); ctx.fill(); } }
  // copos que caen (desaparecen dentro del calor)
  const Rcal = lerp(0, 230, sol);
  for (let i = 0; i < 34; i++) { const q = cic_(u, .22 + hash(i, 1) * .12, hash(i, 2)), x = (hash(i, 3) - .5) * 500 + Math.sin(u * 1.5 + i) * 18, y = lerp(-260, piso, q), dist = Math.hypot(x - sx, y - sy);
    if (dist < Rcal) { if (dist > Rcal - 30) disco(x, y, 3, a * .6); continue; } f089_asterisco(x, y, 7 + hash(i, 4) * 4, a * .8, u + i); }
  // él
  monito(sx, piso, { s, a, brazos: lerp(-.2, .8, rem), inc: Math.sin(u * 8) * .03 * (1 - sol) });
  // temblor de frío antes del sol
  if (sol < .5) for (const k of [-1, 1]) linea(sx + k * 52, sy - 30, sx + k * 62, sy - 10, a * (1 - sol * 2) * .6, 3);
  // el sol en el pecho
  if (sol > 0) { const r = 8 + sol * 20; disco(sx, sy - 10, r, a); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .8, r0 = r + 8, r1 = r + 18 + 10 * sol + 5 * Math.sin(u * 5 + i); linea(sx + Math.cos(an) * r0, sy - 10 + Math.sin(an) * r0, sx + Math.cos(an) * r1, sy - 10 + Math.sin(an) * r1, a * sol, 3.5); }
    for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(sx, sy - 10, 40 + q * 200, rem * .4 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 4 · El portero: le tiran un penal, se lanza y la ataja; en m se para con el balón en alto y brilla.
G.f089_portero = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), piso = 210, top = -110, tiro = P_(u, m * .35, m * .75), lanza = eio(P_(u, m * .5, m * .75)), regresa = eio(P_(u, m * .9, m + .3)), alza = ap(u, m + .1, .3);
  linea(-260, piso, 260, piso, a * .45, 3);
  // portería con red
  for (let i = 1; i < 10; i++) linea(-210 + i * 42, top, -210 + i * 42, piso, a * .18, 2);
  for (let j = 1; j < 7; j++) linea(-210, top + j * 46, 210, top + j * 46, a * .18, 2);
  linea(-210, piso, -210, top, a, 8); linea(210, piso, 210, top, a, 8); linea(-214, top, 214, top, a, 8);
  // el portero: listo → se lanza a la derecha → regresa con el balón
  const s = 1.55, inc0 = Math.sin(u * 4) * .06, inc = lerp(inc0, 1.15, lanza * (1 - regresa)), fx = lerp(0, 50, lanza * (1 - regresa)), fy = piso - lanza * (1 - regresa) * 40;
  monito(fx, fy, { s, a, inc, brazos: lanza > 0 ? lerp(.5, 1, lanza) * (1 - regresa) + alza : .5 + .1 * Math.sin(u * 4) });
  // el balón
  const hand = (k) => [fx + Math.sin(inc) * (74 + 34) * s, fy - Math.cos(inc) * (74 + 34) * s];
  const objetivo = [50 + Math.sin(1.15) * 108 * s, piso - 40 - Math.cos(1.15) * 108 * s];
  let bx, by, br = 30; if (tiro <= 0) { bx = -40; by = 255; br = 40; } else if (tiro < 1) { const q = eo(tiro); bx = lerp(-40, objetivo[0], q); by = lerp(255, objetivo[1], q) - Math.sin(q * Math.PI) * 60; br = lerp(40, 28, q); } else { [bx, by] = hand(); br = 28; }
  if (tiro > 0 && tiro < 1) for (let i = 1; i < 5; i++) { const q = eo(clamp(tiro - i * .05)); disco(lerp(-40, objetivo[0], q), lerp(255, objetivo[1], q) - Math.sin(q * Math.PI) * 60, 4, a * (.5 - i * .1)); }
  f089_balon(bx, by, br, a, u * (tiro < 1 ? 8 : 1));
  // remate
  palomita(-120, -40, 34, P_(u, m + .2, m + .5), a, 9);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(bx, by, 40 + q * 70, alza * .5 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · El extranjero: él en el banquillo, una lágrima que no cae se tacha; el juez baja el mazo.
G.f089_extranjero = (u, d) => {
  ctx.save(); ctx.scale(1.28, 1.28); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 220, golpe = .72 * d, mazo = u < golpe ? lerp(0, -1.1, eio(P_(u, .3 * d, golpe - .35))) + lerp(0, 1.4, ei(P_(u, golpe - .2, golpe))) : .3, imp = ap(u, golpe, .1) * (1 - ap(u, golpe + .5, .5));
  linea(-250, piso, 250, piso, a * .45, 3);
  // el acusado en su banquillo
  const dx = -150; monito(dx, piso, { s: 1.4, a, inc: Math.sin(u * 1.4) * .02 }); rr(dx - 60, piso - 60, 120, 60, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // la lágrima que no cayó
  const lx = dx, ly = -60, la = ap(u, .15 * d, .3); ctx.save(); ctx.translate(lx, ly + Math.sin(u * 2) * 4); ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(14, -22, 30, 0, 30, 14); ctx.arc(0, 14, 30, 0, Math.PI); ctx.bezierCurveTo(-30, 0, -14, -22, 0, -46); ctx.setLineDash([9, 8]); ctx.strokeStyle = fg(a * la); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  tache(lx, ly, 52, P_(u, .35 * d, .55 * d), a, 8);
  // el juez: estrado y mazo
  const jx = 140, jt = 0; monito(jx + 30, jt + 20, { s: 1.3, a: a * .9 }); rr(jx - 90, jt, 200, piso - jt, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(jx - 100, jt, jx + 120, jt, a, 7);
  rr(jx - 60, jt - 14, 50, 14, 3); ctx.fillStyle = fg(.5 * a); ctx.fill();
  const pv = [jx + 20, jt - 80]; ctx.save(); ctx.translate(pv[0], pv[1]); ctx.rotate(-1.2 + mazo + .6); linea(0, 0, -80, 0, a, 6); ctx.translate(-88, 0); rr(-16, -26, 32, 52, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  linea(pv[0], pv[1], jx + 30, jt - 50, a, 5);
  if (imp > 0) for (let i = 0; i < 8; i++) { const an = Math.PI + i / 7 * Math.PI, r0 = 30, r1 = 46 + 20 * (1 - imp); linea(jx - 35 + Math.cos(an) * r0, jt - 20 + Math.sin(an) * r0 * .6, jx - 35 + Math.cos(an) * r1, jt - 20 + Math.sin(an) * r1 * .6, imp, 3.5); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(jx - 35, jt - 10, 30 + q * 90, ap(u, golpe, .1) * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 6 · La peste: cuatro casas cubiertas de manchas; en m el médico camina y, casa por casa, las manchas se van y se prende la ventana.
G.f089_peste = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -5); try {
  const a = ap(u, .1), piso = 120, calle = 225, xs = [-195, -65, 65, 195], camina = P_(u, m, d * .95), mx = lerp(-260, 250, camina);
  linea(-260, calle, 260, calle, a * .45, 3);
  for (let i = 0; i < 4; i++) { const x = xs[i], h = 110 + (i % 2) * 30, sana = ap(u, m + (x + 260) / 510 * (d * .95 - m), .35);
    ctx.beginPath(); ctx.moveTo(x - 55, piso); ctx.lineTo(x - 55, piso - h); ctx.lineTo(x, piso - h - 50); ctx.lineTo(x + 55, piso - h); ctx.lineTo(x + 55, piso); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    rr(x - 18, piso - h + 30, 36, 36, 3); ctx.fillStyle = fg((.08 + .6 * sana) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
    // manchas que se juntan
    const crece = P_(u, .1, m); for (let k = 0; k < 9; k++) { const ang = u * (.8 + hash(i, k) * .6) + hash(k, i) * TAU_, r = 30 + hash(i, k, 2) * 50, px = x + Math.cos(ang) * r, py = piso - h / 2 - 10 + Math.sin(ang) * r * .7, vis = clamp(crece * 1.5 - hash(i, k, 3) * .5) * (1 - sana);
      if (vis > .01) { disco(px, py, 7, vis * a * .9); aro(px, py, 11, vis * a * .4, 2); } }
    palomita(x, piso - h - 80, 18, P_(u, m + (x + 260) / 510 * (d * .95 - m) + .2, m + (x + 260) / 510 * (d * .95 - m) + .5), a, 6);
    linea(x, piso, x, calle - 10, a * .2, 2); }
  // el médico con su maletín
  const anda = u > m ? 1 : 0, p = Math.sin(u * 8) * .45 * anda, s = 1.3; ctx.save(); ctx.translate(u > m ? mx : -230, calle); ctx.scale(s, s);
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, Math.sin(p) * 26, -24 + Math.cos(p) * 24, a, 5); linea(0, -24, Math.sin(-p) * 26, -24 + Math.cos(-p) * 24, a, 5); linea(0, -48, 18, -30, a, 5);
  rr(10, -32, 30, 22, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(25, -27, 25, -15, a, 2.5); linea(19, -21, 31, -21, a, 2.5);
  ctx.restore();
  } finally { ctx.restore(); }
};

// 7 · Darlo todo al presente: él siembra todo en el HOY; un arco viaja al MAÑANA y ahí crece un árbol grande.
G.f089_presente = (u, d) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .1), piso = 165, hx = -150, mx = 150, siembra = P_(u, .08 * d, .45 * d), arco = eio(P_(u, .45 * d, .65 * d)), arbol = eo(P_(u, .6 * d, .92 * d));
  linea(-250, piso, 250, piso, a * .5, 4);
  mono_('HOY', hx, piso + 34, a, 28); mono_('MAÑANA', mx, piso + 34, a * ap(u, .3 * d), 28);
  // él, agachándose para sembrar
  const ag = Math.sin(clamp(siembra) * Math.PI * 3) ** 2; monito(hx - 60, piso, { s: 1.4, a, inc: .25 * ag, brazos: -.4 * ag });
  // semillas que caen al hoyo
  for (let i = 0; i < 6; i++) { const t0 = .08 * d + i * (.37 * d / 6), q = P_(u, t0, t0 + .35); if (q <= 0) continue; const x = hx + (i - 2.5) * 6, y = lerp(piso - 80, piso - 6, ei(q)); if (q < 1) disco(x, y, 5, a); }
  ctx.beginPath(); ctx.ellipse(hx, piso, 40, 12, 0, Math.PI, 0); ctx.fillStyle = fg(.3 * a); ctx.fill(); disco(hx, piso - 8, 6 + 4 * Math.sin(u * 4), a * ap(u, .45 * d) * .8);
  // arco que viaja del hoy al mañana
  if (arco > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([lerp(hx, mx, t), piso - 20 - Math.sin(t * Math.PI) * 150]); } trazo(pts, arco, a * .7, 4);
    const t = arco, px = lerp(hx, mx, t), py = piso - 20 - Math.sin(t * Math.PI) * 150; disco(px, py, 9, a); }
  // el árbol
  if (arbol > 0) { const H = 200 * arbol, sw = Math.sin(u * 1.6) * .04;
    const rama = (x, y, an, len, n) => { if (n === 0 || len < 4) return; const x2 = x + Math.cos(an) * len, y2 = y + Math.sin(an) * len; linea(x, y, x2, y2, a, Math.max(2.5, n * 2)); if (n === 1) { disco(x2, y2, 14 * arbol, 1, bg(1)); aro(x2, y2, 14 * arbol, a, 3); return; } rama(x2, y2, an - .45 + sw, len * .72, n - 1); rama(x2, y2, an + .45 + sw, len * .72, n - 1); };
    rama(mx, piso, -Math.PI / 2 + sw, H * .45, 4);
    for (let i = 0; i < 6; i++) { const q = cic_(u, .4, i / 6); disco(mx + (hash(i, 1) - .5) * 200, piso - H * 1.1 + q * 140, 3, a * arbol * .6 * Math.sin(q * Math.PI)); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f089_absurdo: [['pop', .15, .25], ['pop', .3, .25], ['glitch', 'm', .35]],
  f089_sisifo: [['golpe_grave', .2, .3], ['descenso', .45, .3], ['campanilla', 'm', .35]],
  f089_verano: [['viento', .05, .3], ['encendido', .3, .35], ['ascenso', .65, .35]],
  f089_portero: [['golpe', .2, .35], ['whoosh', .3, .3], ['multitud', 'm', .3]],
  f089_extranjero: [['tachar', .4, .3], ['mazo', .72, .45]],
  f089_peste: [['zumbido', .1, .2], ['pasos', 'm', .3], ['acierto', .85, .3]],
  f089_presente: [['gota', .2, .3], ['whoosh', .5, .3], ['ascenso', .7, .35]],
});
