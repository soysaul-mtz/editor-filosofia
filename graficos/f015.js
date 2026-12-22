// Gráficos de «6 paradojas de la vida que NO conoces» (serie filosofía f015, 12 dic 2026).

// frasco de mermelada
function f015_frasco(x, y, s, a, k = 0) {
  if (a <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-20, -18, 40, 44, 9); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(a * (.14 + .12 * k)); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  rr(-16, -29, 32, 11, 3); ctx.fillStyle = fg(a * .85); ctx.fill(); linea(-10, 6, 10, 6, a * .6, 2.5); ctx.restore();
}

// 1 · La paradoja de la elección: el anaquel pasa de 6 a 24 frascos; la persona voltea a todos lados y se va con la canasta vacía.
G.f015_eleccion = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), nf = lerp(6, 24, eio(P_(u, .45, m * .8))), rem = ap(u, m, .3);
  // repisas
  for (let r = 0; r < 4; r++) { const y = -196 + r * 64 + 28; linea(-215, y, 215, y, a * (r === 3 ? 1 : ap(u, .45 + (3 - r) * .25)) * .7, 4); }
  // frascos: primero la fila de abajo (6), luego las de arriba
  for (let i = 0; i < 24; i++) { const r = 3 - Math.floor(i / 6), c = i % 6, k = clamp(nf - i), x = -175 + c * 70, y = -196 + r * 64;
    if (k <= 0) continue; f015_frasco(x, y + Math.sin(u * 3 + i) * 1.5, rebote(clamp(k * 1.4), 0, 1) * (i < 6 ? ap(u, .12 + c * .04) : 1), a, hash(i, 3)); }
  T(String(Math.round(nf)), 175, 105 + Math.sin(u * 3) * 3, { z: 50 * pulso(u, m * .8, .3, .15), w: 800, a: a * ap(u, .5) });
  // quien escoge: voltea más rápido mientras más frascos hay
  const vel = lerp(2, 9, (nf - 6) / 18), mira = Math.sin(u * vel) * .22 * (1 - rem * .7), px = lerp(-40, -110, eio(P_(u, m + .2, d)));
  monito(px, 250, { s: 1.35, a, inc: mira, brazos: -.2 + rem * .7 * Math.abs(Math.sin(u * 4)) });
  // la canasta vacía
  const bx = 70, by = 214; rr(bx - 48, by - 10, 96, 46, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  aro(bx, by - 8, 36, a * .8, 4, Math.PI, TAU_); for (let k = -1; k <= 1; k++) linea(bx + k * 24, by - 2, bx + k * 24, by + 30, a * .4, 2.5);
  tache(bx, by + 13, 16, P_(u, m + .25, m + .6), rem, 5);
  // remate: los signos de duda
  for (let i = 0; i < 3; i++) { const t0 = m + i * .15, k = ap(u, t0, .3); T('?', px - 50 + i * 50, 100 - i * 14 + Math.sin(u * 4 + i) * 6, { z: 54 * rebote(u, t0, .35), w: 800, a: k }); }
  } finally { ctx.restore(); }
};

// piedras de carbón apiladas dentro de un rectángulo
function f015_carbon(x, y, w, h, a, u) {
  if (h <= 1) return; ctx.save(); rr(x, y - h, w, h, 6); ctx.clip();
  for (let i = 0; i < 80; i++) { const cx = x + 8 + (i % 4) * (w - 16) / 3 + (Math.floor(i / 4) % 2) * 9, cy = y - 8 - Math.floor(i / 4) * 15; if (cy < y - h - 12) break; disco(cx, cy, 8 + hash(i, 5) * 3, a * (.35 + .25 * hash(i, 9))); }
  ctx.restore(); rr(x, y - h, w, h, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
}

// 2 · La paradoja de Jevons: la máquina gasta menos (la barra baja), pero las máquinas se multiplican y el carbón total se dispara.
G.f015_jevons = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), ef = eio(P_(u, .4, m * .42)), nm = lerp(1, 7, eio(P_(u, m * .48, m + .3))), rem = ap(u, m, .3);
  const PM = [[-100, 10], [-210, -120], [-40, -150], [-215, 120], [35, -40], [-80, 175], [40, 140]];
  for (let i = 0; i < 7; i++) { const k = clamp(nm - i); if (k <= 0) continue; const [x, y] = PM[i], r = i === 0 ? lerp(72, 44, eio(P_(u, m * .48, m))) : 40;
    engrane(x, y, r * rebote(clamp(k * 1.3), 0, 1), u * (2.2 + i * .3) * (i % 2 ? -1 : 1), a);
    // piedritas de carbón que entran a cada máquina
    for (let j = 0; j < 2; j++) { const q = cic_(u, 1.1, j * .5 + i * .13); disco(x + r + 50 - q * 46, y - r - 10 + q * (r + 10), 6, a * k * Math.sin(q * Math.PI) * (1 - ef * .45)); } }
  // el «−» de la primera máquina: gasta menos
  T('−', -100, -78, { z: 62 * rebote(u, .5, .35), w: 800, a: entre(u, .5, m * .5) });
  // la barra del carbón total, con la raya de cómo estaba
  const bx = 165, base = 230, h0 = 64, H = h0 * (1 - .45 * ef) * nm;
  f015_carbon(bx, base, 90, H, a, u); linea(bx - 14, base - h0, bx + 104, base - h0, a * .75, 3, [9, 9]);
  mono_('CARBÓN', bx + 45, base + 30, a, 22);
  // remate: más que nunca
  flecha(bx + 45, base - H - 18, bx + 45, base - H - 90, P_(u, m, m + .35), rem, 6);
  T('+', bx + 45, base - H - 125 + Math.sin(u * 5) * 4, { z: 58 * rebote(u, m + .3, .35), w: 800, a: ap(u, m + .3) });
  } finally { ctx.restore(); }
};

// alcancía (frasco con ranura)
function f015_alcancia(x, y, a, lleno) {
  rr(x - 26, y - 34, 52, 60, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(x - 10, y - 34, x + 10, y - 34, a, 6);
  const h = 52 * clamp(lleno); if (h > 1) { rr(x - 20, y + 20 - h, 40, h, 6); ctx.fillStyle = fg(a * .45); ctx.fill(); }
}

// 3 · La paradoja del ahorro: el dinero da vueltas entre cuatro; todos lo guardan, la rueda se detiene y al final las alcancías bajan.
G.f015_ahorro = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .1), t1 = m * .25, t2 = m * .55, cx = 0, cy = 15, R = 160;
  const vel = t => .3 * (1 - eio(pr(t, t1, t2)));
  let fase = 0; for (let s = 0; s < u; s += .04) fase += vel(s) * Math.min(.04, u - s);
  aro(cx, cy, R, a * .45, 3, 0, TAU_, [10, 12]);
  // el dinero que circula
  for (let i = 0; i < 12; i++) { const an = (i / 12 + fase) * TAU_; const k = 1 - eio(pr(u, t1 + i * .05, t2)); disco(cx + Math.cos(an) * R, cy + Math.sin(an) * R, 9, a * (.25 + .75 * k)); }
  const ahorro = eio(P_(u, t1, t2)), baja = eio(P_(u, m, m + .8)), sueldo = eio(P_(u, t2, m));
  const PS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (let i = 0; i < 4; i++) { const [ux, uy] = PS[i], x = cx + ux * R, y = cy + uy * R;
    monito(x, y + 42, { s: .95, a, inc: (ux ? -ux * .08 : 0) + sueldo * .12 * (i % 2 ? 1 : -1), brazos: -.3 * sueldo + .15 * Math.sin(u * 3 + i) });
    const ax = x + (uy ? 62 : 0), ay = y + (ux ? -88 : 10); f015_alcancia(ax, ay, a, .2 + .55 * ahorro - .6 * baja);
    if (baja > 0) T('−', ax + 40, ay - 26, { z: 40 * rebote(u, m + .2 + i * .08, .3), w: 800, a: ap(u, m + .2 + i * .08) }); }
  // centro: la flecha de los sueldos que bajan
  flecha(cx, cy - 55, cx, cy + 55, P_(u, t2, t2 + .4), ap(u, t2) * (.75 + .25 * Math.sin(u * 6)), 7);
  } finally { ctx.restore(); }
};

// gota de agua
function f015_gota(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(14, -24, 34, -4, 34, 14); ctx.bezierCurveTo(34, 34, 18, 46, 0, 46); ctx.bezierCurveTo(-18, 46, -34, 34, -34, 14); ctx.bezierCurveTo(-34, -4, -14, -24, 0, -46); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); aro(-12, 18, 14, a * .5, 3, 2.2, 3.4); ctx.restore(); }
// diamante
function f015_diamante(x, y, s, a, u) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-34, -14); ctx.lineTo(-18, -32); ctx.lineTo(18, -32); ctx.lineTo(34, -14); ctx.lineTo(0, 34); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(-34, -14, 34, -14, a * .7, 2.5); trazo([[-18, -32], [-8, -14], [0, 34]], 1, a * .6, 2.5); trazo([[18, -32], [8, -14], [0, 34]], 1, a * .6, 2.5);
  for (let i = 0; i < 3; i++) { const q = cic_(u, .8, i / 3), an = i * 2.1 + 1; const r = 46 + q * 20; const sx = Math.cos(an) * r, sy = Math.sin(an) * r - 10, k = Math.sin(q * Math.PI);
    linea(sx - 7 * k, sy, sx + 7 * k, sy, a * k, 2.5); linea(sx, sy - 7 * k, sx, sy + 7 * k, a * k, 2.5); }
  ctx.restore(); }

// 4 · La paradoja del valor: en la balanza, la gota (que da vida) pesa menos que el diamante; precio «$» contra «$$$$».
G.f015_valor = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), inc = .32 * eio(P_(u, m * .55, m * .85)) + .015 * Math.sin(u * 2.2), px = 0, py = -95, L = 160;
  // poste y base
  linea(px, py, px, 200, a, 5); rr(-80, 200, 160, 16, 6); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const ex = Math.cos(inc) * L, ey = Math.sin(inc) * L;
  linea(px - ex, py - ey, px + ex, py + ey, a, 6); disco(px, py, 10, a);
  for (const s of [-1, 1]) { const hx = px + s * ex, hy = py + s * ey, ch = 95, by = hy + ch;
    linea(hx, hy, hx - 48, by, a * .7, 2.5); linea(hx, hy, hx + 48, by, a * .7, 2.5);
    ctx.beginPath(); ctx.moveTo(hx - 62, by); ctx.quadraticCurveTo(hx, by + 34, hx + 62, by); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    const lat = 1 + .1 * Math.max(0, Math.sin(u * 6.5)) * ap(u, .4);
    if (s < 0) f015_gota(hx, by - 52, 1.0 * lat, a); else f015_diamante(hx, by - 36, .9, a, u);
    // precios
    const pa = ap(u, m * .75 + (s > 0 ? .15 : 0), .3);
    mono_(s < 0 ? '$' : '$$$$', hx, by + 52, pa, s < 0 ? 30 : 30); }
  // remate: el año en que lo escribió Adam Smith
  const r = ap(u, m, .3), sy = -185 + Math.sin(u * 3) * 3; rr(-72, sy - 24, 144, 48, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(r * .8); ctx.lineWidth = 3; ctx.stroke(); mono_('1776', 0, sy + 2, r * pulso(u, m, .4, .1), 30);
  } finally { ctx.restore(); }
};

// rata de perfil (mirando a +x si dir = 1)
function f015_rata(x, y, s, a, u, dir = 1) {
  if (a <= .003 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 4); ctx.bezierCurveTo(-60, 0 + Math.sin(u * 6) * 8, -70, -20, -88, -14 + Math.sin(u * 6 + 1) * 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 32, 17, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -12); ctx.lineTo(48, 2); ctx.lineTo(22, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); aro(18, -16, 8, a, 3); disco(34, -2, 3, a);
  for (const lx of [-16, 12]) linea(lx, 15, lx + Math.sin(u * 10 + lx) * 4, 24, a, 3);
  ctx.restore();
}

// 5 · El efecto cobra: cola de rata → dinero; luego una caja donde las ratas se multiplican, y una flecha que da vueltas.
G.f015_cobra = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), tc = m * .5, rem = ap(u, m, .3);
  // arriba: la cola que se cambia por dinero
  const y0 = -170, q = cic_(u, .9);
  f015_rata(-140, y0 + 4, 1.05, a, u * .6, 1);
  flecha(-75, y0, 30, y0, eio(P_(u, .3, .7)), a, 5);
  const ma = ap(u, .6, .3), sb = 1 + .08 * Math.sin(q * TAU_); disco(100, y0, 42 * sb, 1, bg(1)); aro(100, y0, 42 * sb, ma, 5); T('$', 100, y0 + 3, { z: 54 * sb, w: 800, a: ma });
  // la caja-criadero
  const cx = -20, cy = 110, w = 380, h = 190, ca = ap(u, tc, .3);
  rr(cx - w / 2, cy - h / 2, w, h, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let k = 1; k < 8; k++) linea(cx - w / 2 + k * w / 8, cy - h / 2, cx - w / 2 + k * w / 8, cy + h / 2, a * .25, 2);
  const nr = lerp(1, 9, eio(P_(u, tc, d * .95)));
  for (let i = 0; i < 9; i++) { const k = clamp(nr - i); if (k <= 0) continue; const fila = i % 3, col = Math.floor(i / 3) === 0 ? 1 : Math.floor(i / 3) === 1 ? 0 : 2, cw = (w - 30) / 3;
    const ph = u * (1.3 + hash(i, 2)) + hash(i, 7) * 6, dir = Math.cos(ph) > 0 ? 1 : -1, xx = cx - w / 2 + 15 + cw * (col + .5) + Math.sin(ph) * 16 + 14;
    f015_rata(xx, cy - 52 + fila * 54, .62 * rebote(clamp(k * 1.3), 0, 1), a * (i === 0 ? 1 : ca), u + i, dir); }
  // remate: el premio alimenta el problema (flecha que da vueltas del $ a la caja)
  if (rem > 0) { const g = u * 2.2; ctx.save(); ctx.translate(178, -48); aro(0, 0, 44, rem, 5, g, g + 4.6); const ex = Math.cos(g + 4.6) * 44, ey = Math.sin(g + 4.6) * 44, an = g + 4.6 + Math.PI / 2;
    linea(ex, ey, ex - Math.cos(an - .5) * 20, ey - Math.sin(an - .5) * 20, rem, 5); linea(ex, ey, ex - Math.cos(an + .5) * 20, ey - Math.sin(an + .5) * 20, rem, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · La paradoja de la preparación: arreglan la computadora, cambia a 2000 sin falla… y le cae el sello de EXAGERADO.
G.f015_preparacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.24, 1.24); try {
  const a = ap(u, .1), tf = m * .62, ok = ap(u, m * .75, .3), sel = P_(u, m + .2, m + .45);
  // la computadora
  const sx = 40, sy = -70, W = 290, H = 200;
  rr(sx - W / 2, sy - H / 2, W, H, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(sx - W / 2 + 16, sy - H / 2 + 16, W - 32, H - 32, 8); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 2.5; ctx.stroke();
  linea(sx, sy + H / 2, sx, sy + H / 2 + 40, a, 6); linea(sx - 60, sy + H / 2 + 42, sx + 60, sy + H / 2 + 42, a, 6);
  // el año: los números corren y cambian a 2000
  const k = eio(P_(u, tf, tf + .35)); ctx.save(); rr(sx - W / 2 + 16, sy - H / 2 + 16, W - 32, H - 32, 8); ctx.clip();
  T('1999', sx, sy - 10 - k * 90, { z: 64, w: 800, a: a * (1 - k) }); T('2000', sx, sy - 10 + (1 - k) * 90, { z: 64, w: 800, a: a * k });
  ctx.restore(); palomita(sx, sy + 52, 22, P_(u, m * .75, m * .95), ok, 6);
  // quien la arregla: con su llave, antes del cambio
  const fx = -180, fy = 212, gol = Math.abs(Math.sin(u * 9)) * (1 - ok);
  monito(fx, fy, { s: 1.3, a, brazos: .5 + gol * .4 });
  const lx = fx + 26, ly = fy - 100 - gol * 16; linea(lx, ly, lx + 46, ly - 30, a, 6); aro(lx + 52, ly - 34, 11, a, 5, .8, 5.6);
  for (let i = 0; i < 3; i++) { const q = cic_(u, 2.2, i / 3); disco(lx + 60 + q * 30 * Math.cos(i * 2), ly - 34 + q * 30 * Math.sin(i * 2 - 1), 3.5, a * (1 - q) * (1 - ok)); }
  // remate: el sello de EXAGERADO
  if (sel > 0) { ctx.save(); ctx.translate(sx, sy + 20); ctx.rotate(-.12); const z = lerp(2.2, 1, eo(sel)), al = clamp(sel * 2);
    ctx.scale(z, z); rr(-125, -32, 250, 64, 10); ctx.fillStyle = bg(.85); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); mono_('EXAGERADO', 0, 2, al, 32); ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f015_eleccion: [['pop', .15, .3], ['pop', .45, .3], ['error', 'm', .25]],
  f015_jevons: [['engranes', .1, .3], ['subida', .5, .3], ['ascenso', 'm', .3]],
  f015_ahorro: [['contador', .05, .25], ['apagado', .45, .3], ['descenso', 'm', .3]],
  f015_valor: [['burbujas', .1, .3], ['golpe', .6, .35], ['campanilla', 'm', .3]],
  f015_cobra: [['caja', .1, .3], ['pasos', .45, .3], ['vuelta', 'm', .3]],
  f015_preparacion: [['teclear', .1, .3], ['acierto', .6, .3], ['sello', 'm', .4]],
});
