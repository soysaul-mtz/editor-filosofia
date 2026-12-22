// Gráficos de «Los 7 modelos mentales que NO conoces» (serie filosofía, bloque C, f165).

// nodo redondo con relleno negro (tapa lo de atrás)
const f165_nodo = (x, y, r, al, lw = 5) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, al, lw); };
// caja redondeada con relleno negro
const f165_caja = (x, y, w, h, r, al, lw = 5, relleno = 0) => { rr(x, y, w, h, r); ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.stroke(); };

// 1 · Segundo orden: la decisión lleva a un «ahora» que sale bien (✓)… y de ahí a un «después» que sale mal (✗).
G.f165_segundo = (u, d) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .08), rem = d * .64;
  const N0 = [-165, 120], N1 = [-10, 30], N2 = [150, -60];
  // flechas
  const p1 = eio(P_(u, .25, .9)), p2 = eio(P_(u, d * .4, rem - .1));
  flecha(N0[0] + 30, N0[1] - 18, N1[0] - 50, N1[1] + 28, p1, a, 5);
  if (p2 > 0) { const x = lerp(N1[0] + 50, N2[0] - 62, p2), y = lerp(N1[1] - 28, N2[1] + 36, p2); linea(N1[0] + 50, N1[1] - 28, x, y, a, 5, [12, 10]); }
  // partículas que corren por el camino
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); if (q < p1) disco(lerp(N0[0] + 30, N1[0] - 50, q), lerp(N0[1] - 18, N1[1] + 28, q), 4, a * .6); }
  // la decisión
  const lat = 1 + .08 * Math.sin(u * 5);
  f165_nodo(N0[0], N0[1], 30 * lat, a); disco(N0[0], N0[1], 12, a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(N0[0], N0[1], 30 + q * 40, a * (1 - q) * .5, 3); }
  // el «ahora»: sale bien
  const s1 = rebote(u, .75, .35); if (s1 > 0) { ctx.save(); ctx.translate(N1[0], N1[1]); ctx.scale(s1, s1); f165_nodo(0, 0, 52, a); palomita(0, 2, 22, P_(u, .95, 1.3), a, 7); ctx.restore(); }
  mono_('AHORA', N1[0], N1[1] + 80, a * ap(u, .8), 24);
  // el «después»: sale mal
  const s2 = rebote(u, rem - .15, .35), tiem = u > rem ? Math.sin(u * 30) * 3 * sal(u, rem + .6, .5) : 0;
  if (s2 > 0) { ctx.save(); ctx.translate(N2[0] + tiem, N2[1]); ctx.scale(s2, s2); f165_nodo(0, 0, 62, a, 6); tache(0, 0, 24, P_(u, rem, rem + .3), a, 8); ctx.restore(); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(N2[0], N2[1], 62 + q * 50, a * ap(u, rem) * (1 - q) * .5, 3); }
  mono_('DESPUÉS', N2[0], N2[1] + 92, a * ap(u, rem - .1), 24);
  T('?', N2[0], N2[1] - 4 + Math.sin(u * 4) * 5, { z: 64, w: 800, a: a * entre(u, d * .4, rem - .15, .2) });
  } finally { ctx.restore(); }
};

// 2 · Inversión: la tarjeta de la meta (montaña con bandera y «?») se voltea; atrás hay tres cosas que la arruinan y se tachan una por una.
G.f165_inversion = (u, d) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .08), f0 = d * .3, f1 = d * .44, k = eio(P_(u, f0, f1)), sx = Math.abs(Math.cos(k * Math.PI)), atras = k > .5;
  ctx.save(); ctx.translate(0, 10); ctx.rotate(Math.sin(u * 1.4) * .025); ctx.scale(Math.max(.02, sx), 1);
  f165_caja(-150, -195, 300, 380, 26, a, 5);
  if (!atras) {
    // la montaña con su bandera
    const mp = eo(P_(u, .1, .6)); trazo([[-110, 120], [-30, -40], [10, 10], [60, -80], [120, 120]], mp, a, 5);
    linea(60, -80, 60, -140, a * ap(u, .5), 4); const ond = Math.sin(u * 6) * 6; trazo([[60, -140], [105, -128 + ond], [60, -112]], ap(u, .55), a, 4, true);
    monito(-80, 120, { s: .9, a: a * ap(u, .3), brazos: .5 });
    T('?', -10, -120, { z: 70, w: 800, a: a * ap(u, .5) * (.7 + .3 * Math.sin(u * 5)) });
  } else {
    mono_('LO QUE ARRUINA', 0, -150, a, 24);
    for (let i = 0; i < 3; i++) { const y = -75 + i * 95, t0 = f1 + .15 + i * (d * .78 - f1 - .15) / 3, ent = ap(u, f1 + i * .08);
      f165_nodo(-85, y, 30, a * ent, 4); tache(-85, y, 13, 1, a * ent, 5);
      linea(-35, y - 10, 100, y - 10, a * ent * .7, 5); linea(-35, y + 12, 60, y + 12, a * ent * .5, 4);
      // se tacha: se evita
      const tp = eio(P_(u, t0, t0 + .3)); if (tp > 0) linea(-130, y, lerp(-130, 125, tp), y, a, 7); }
  }
  ctx.restore();
  // flecha de giro alrededor de la tarjeta
  const gira = entre(u, f0 - .2, f1 + .3, .15); if (gira > 0) { aro(0, 10, 205, a * gira * .8, 4, -2.4 + k * 1.2, -1.2 + k * 1.2); const an = -1.2 + k * 1.2; flecha(Math.cos(an - .15) * 205, 10 + Math.sin(an - .15) * 205, Math.cos(an) * 205, 10 + Math.sin(an) * 205, 1, a * gira * .8, 4); }
  // al final: se ve el camino libre
  const fin = ap(u, d * .82); if (fin > 0) { const s = 1 + .06 * Math.sin(u * 5); ctx.save(); ctx.translate(175, -140); ctx.scale(s * rebote(u, d * .82, .35), s * rebote(u, d * .82, .35)); f165_nodo(0, 0, 40, a); palomita(0, 2, 17, P_(u, d * .84, d * .95), a, 6); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Primeros principios: una pirámide de bloques se desarma hasta sus piezas (que brillan: lo cierto) y se vuelve a armar en otra forma, un puente.
G.f165_principios = (u, d) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .08), bw = 62, bh = 42, piso = 150;
  const pir = [], suelo = [], puente = [];
  for (let r = 0, n = 4; r < 4; r++, n--) for (let i = 0; i < n; i++) pir.push([(i - (n - 1) / 2) * (bw + 4), piso - bh * (r + 1) - r * 3]);
  for (let i = 0; i < 10; i++) suelo.push([(i % 5 - 2) * 84 - 21 + (i < 5 ? 0 : 42), piso - bh - (i < 5 ? 0 : bh + 6)]);
  for (let s = -1; s <= 1; s += 2) for (let r = 0; r < 3; r++) puente.push([s * 99, piso - bh * (r + 1) - r * 3]);
  for (let i = 0; i < 4; i++) puente.push([(i - 1.5) * (bw + 4), piso - bh * 4 - 9]);
  linea(-250, piso, 250, piso, a * .5, 3);
  const p1 = P_(u, d * .26, d * .46), brilla = entre(u, d * .44, d * .62, .15), p2 = P_(u, d * .56, d * .84);
  for (let i = 0; i < 10; i++) {
    const ent = rebote(u, .05 + i * .03, .3); if (ent <= 0) continue;
    const q1 = eio(clamp((p1 - i * .04) / .6)), q2 = eio(clamp((p2 - (9 - i) * .04) / .6));
    let x = lerp(pir[i][0], suelo[i][0], q1), y = lerp(pir[i][1], suelo[i][1], q1); x = lerp(x, puente[i][0], q2); y = lerp(y, puente[i][1], q2);
    y -= Math.sin(q1 * Math.PI) * 50 + Math.sin(q2 * Math.PI) * 80;
    const rot = Math.sin(q1 * Math.PI) * (i % 2 ? .5 : -.5) + Math.sin(q2 * Math.PI) * (i % 2 ? -.4 : .4);
    ctx.save(); ctx.translate(x + bw / 2 - bw / 2, y + bh / 2); ctx.rotate(rot); ctx.scale(ent, ent);
    f165_caja(-bw / 2, -bh / 2, bw, bh, 7, a, 4, .12 + .45 * brilla * (.6 + .4 * Math.sin(u * 8 + i)));
    ctx.restore();
  }
  // lo cierto: chispas en las piezas sueltas
  if (brilla > 0) for (let i = 0; i < 10; i++) { const [x, y] = suelo[i], q = cic_(u, 1.5, i * .13); linea(x, y - 30 - q * 20, x, y - 40 - q * 20, a * brilla * (1 - q), 3); }
  mono_('LO CIERTO', 0, -60, a * brilla, 24);
  // remate: el puente nuevo
  const fin = ap(u, d * .84); for (let k = 0; k < 6; k++) { const an = -Math.PI + k / 5 * Math.PI, q = cic_(u, 1, k / 6); linea(Math.cos(an) * (160 + q * 25), 40 + Math.sin(an) * (160 + q * 25) * .7, Math.cos(an) * (172 + q * 25), 40 + Math.sin(an) * (172 + q * 25) * .7, a * fin * (1 - q) * .8, 3); }
  } finally { ctx.restore(); }
};

// 4 · Círculo de competencia: el círculo de lo que sabes se agranda y se encoge; en el remate lo que brilla es su borde, y el monito se detiene justo ahí.
G.f165_circulo = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .56, fija = eio(P_(u, rem - .2, rem + .3));
  const osc = lerp(150 + 55 * Math.sin(u * 2.6 - 1.2), 160, fija), r = osc * eo(P_(u, .05, .5)), cy = 15;
  // lo que no sabes: signos alrededor
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + .25, rr_ = 245 + 12 * Math.sin(u * 1.5 + i), x = Math.cos(an) * rr_, y = cy + Math.sin(an) * rr_ * .9; if (y < -245) continue; T('?', x, y, { z: 30, w: 700, a: a * ap(u, .3 + i * .04) * (.35 + .25 * Math.sin(u * 3 + i)) }); }
  // dentro: puntitos de lo que sí sabes
  for (let i = 0; i < 26; i++) { const an = hash(i, 3) * TAU_ + u * .2, rad = Math.sqrt(hash(i, 7)) * (r - 20); disco(Math.cos(an) * rad, cy + Math.sin(an) * rad, 3.5, a * .5 * ap(u, .3 + i * .02)); }
  // el borde
  aro(0, cy, r, a * lerp(.7, 1, fija), lerp(4, 9, fija));
  aro(0, cy, r + 20, a * fija * .7, 3, u * .6, u * .6 + TAU_, [14, 12]);
  mono_('SÉ', 0, cy - 40, a * ap(u, .3), 26); mono_('NO SÉ', 0, cy + r + 50 > 250 ? 252 : cy + r + 50, a * ap(u, .5) * (1 - fija), 24);
  // el monito camina hasta el borde y se queda en él
  const mx = lerp(-40, r - 30, eio(P_(u, rem - .4, rem + .4)));
  monito(mx, cy + 80, { s: .9, a, inc: Math.sin(u * 3) * .04, brazos: u > rem + .4 ? .9 : .1 });
  const fin = ap(u, rem + .4); if (fin > 0) { const s = rebote(u, rem + .4, .35) * (1 + .05 * Math.sin(u * 5)); ctx.save(); ctx.translate(r + 50, cy - 70); ctx.scale(s, s); f165_nodo(0, 0, 30, a, 4); palomita(0, 2, 13, P_(u, rem + .5, rem + .8), a, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Pre-mortem: se adelanta al final (que sale mal y se estrella) y regresa con «¿por qué?» antes de empezar.
G.f165_premortem = (u, d) => {
  ctx.save(); ctx.scale(1.27, 1.27); try {
  const a = ap(u, .08), y0 = 90, x0 = -210, x1 = 200, ir = eio(P_(u, .3, d * .38)), rot = d * .42, vuelve = eio(P_(u, d * .55, d * .86));
  // la línea del tiempo
  linea(x0, y0, x1, y0, a * .8, 4); for (let i = 1; i < 8; i++) linea(lerp(x0, x1, i / 8), y0 - 8, lerp(x0, x1, i / 8), y0 + 8, a * .4, 2);
  mono_('HOY', x0, y0 + 40, a * ap(u, .2), 24); mono_('FIN', x1, y0 + 40, a * ap(u, .3), 24);
  // la bandera de salida con el monito
  linea(x0, y0, x0, y0 - 120, a, 4); trazo([[x0, y0 - 120], [x0 + 50, y0 - 105 + Math.sin(u * 6) * 5], [x0, y0 - 90]], 1, a, 4, true);
  monito(x0 - 35, y0, { s: .85, a, brazos: vuelve > .9 ? .8 : 0 });
  // la imaginación viaja al final (punteado)
  if (ir > 0) { const x = lerp(x0 + 20, x1 - 30, ir); linea(x0 + 20, y0 - 30, x, y0 - 30, a * .7, 3, [6, 10]); disco(x, y0 - 30, 10, a); }
  // el final: la caja que se estrella
  const s = rebote(u, rot - .2, .3), tiem = u > rot ? Math.sin(u * 32) * 3 * sal(u, rot + .5, .4) : 0;
  if (s > 0) { ctx.save(); ctx.translate(x1 + tiem, y0 - 85); ctx.scale(s, s); f165_caja(-50, -50, 100, 100, 14, a, 5);
    const gr = eo(P_(u, rot, rot + .3)); trazo([[-50, -20], [-15, -5], [-25, 15], [10, 25], [50, 10]], gr, a, 3); trazo([[-15, -5], [5, -30], [20, -50]], gr, a * .8, 3);
    tache(0, 0, 22, P_(u, rot + .1, rot + .4), a, 7); ctx.restore(); }
  for (let k = 0; k < 7; k++) { const an = -Math.PI / 2 + (k - 3) * .45, q = eo(P_(u, rot, rot + .5)); linea(x1 + Math.cos(an) * (70 + q * 30), y0 - 85 + Math.sin(an) * (70 + q * 30), x1 + Math.cos(an) * (80 + q * 50), y0 - 85 + Math.sin(an) * (80 + q * 50), a * entre(u, rot, rot + .5, .1) * .8, 3); }
  // regresa: arco del final a hoy con la pregunta
  if (vuelve > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const q = i / 30; pts.push([lerp(x1 - 10, x0 + 20, q), y0 - 150 - Math.sin(q * Math.PI) * 90]); } trazo(pts, vuelve, a, 4);
    const q = vuelve, px = lerp(x1 - 10, x0 + 20, q), py = y0 - 150 - Math.sin(q * Math.PI) * 90; if (q < 1) disco(px, py, 7, a); else flecha(x0 + 60, y0 - 152, x0 + 20, y0 - 150, 1, a, 4); }
  mono_('¿POR QUÉ?', 0, -215, a * ap(u, d * .6) * (.75 + .25 * Math.sin(u * 5)), 30);
  } finally { ctx.restore(); }
};

// 6 · El mapa no es el territorio: arriba el mapa con su ruta recta; abajo el terreno con montaña y río, donde el camino de verdad se tuerce.
G.f165_mapa = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), my = -150, ty = 110;
  // el mapa (cuadrícula limpia)
  const mp = rebote(u, .05, .35); ctx.save(); ctx.translate(0, my + Math.sin(u * 1.6) * 4); ctx.scale(mp, mp);
  f165_caja(-190, -85, 380, 170, 14, a, 5);
  for (let i = 1; i < 6; i++) linea(-190 + i * 63, -85, -190 + i * 63, 85, a * .18, 2); for (let i = 1; i < 3; i++) linea(-190, -85 + i * 57, 190, -85 + i * 57, a * .18, 2);
  const rp = eo(P_(u, .3, d * .35)); linea(-140, 30, lerp(-140, 140, rp), lerp(30, -30, rp), a, 5, [14, 10]); disco(-140, 30, 9, a); if (rp >= 1) tache(140, -30, 14, 1, a, 5);
  tache(0, 0, 26, P_(u, m, m + .35), a, 8);
  ctx.restore(); mono_('MAPA', -150, my - 110, a * ap(u, .3), 24);
  // el terreno
  const tp = ap(u, .2); ctx.save(); ctx.translate(0, ty);
  rr(-230, -110, 460, 220, 20); ctx.strokeStyle = fg(a * tp * .5); ctx.lineWidth = 3; ctx.stroke();
  // montaña con curvas de nivel
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-60, -20, 70 - k * 16, 46 - k * 10, 0, 0, TAU_); ctx.strokeStyle = fg(a * tp * (.35 + k * .15)); ctx.lineWidth = 3; ctx.stroke(); }
  // el río
  const rio = []; for (let i = 0; i <= 24; i++) { const q = i / 24; rio.push([60 + Math.sin(q * 7 + u * 1.5) * 16, -110 + q * 220]); } trazo(rio, ap(u, .3), a * .85, 6);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); disco(60 + Math.sin(q * 7 + u * 1.5) * 16, -110 + q * 220, 4, a * .6); }
  // árboles
  for (let i = 0; i < 5; i++) { const x = -200 + i * 22 + (i % 2) * 6, y = 70 + (i % 2) * 14; trazo([[x - 9, y], [x, y - 22], [x + 9, y]], 1, a * tp * .7, 3, true); }
  for (let i = 0; i < 3; i++) { const x = 140 + i * 28, y = -60 + (i % 2) * 20; trazo([[x - 9, y], [x, y - 22], [x + 9, y]], 1, a * tp * .7, 3, true); }
  // el camino real: rodea la montaña y cruza el río por el puente
  const cam = [[-200, 40], [-150, 50], [-90, 55], [-10, 45], [20, 10], [40, -20], [80, -20], [110, 0], [150, 20], [200, -40]], cp = eio(P_(u, d * .3, m - .1));
  trazo(cam, cp, a, 4, false);
  rr(36, -34, 48, 28, 4); ctx.strokeStyle = fg(a * ap(u, d * .5)); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  mono_('TERRITORIO', 140, ty + 140, a * ap(u, .5), 24);
  // ≠ entre los dos
  T('≠', 0, -20, { z: 60, w: 800, a: a * ap(u, m) * (.7 + .3 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

// 7 · Valla de Chesterton: el monito llega a la cerca con «?»; en el remate el suelo de atrás se desmorona: era un precipicio.
G.f165_valla = (u, d) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .08), piso = 110, borde = 110, rem = d * .6, cae = P_(u, rem, rem + 1.2);
  // el piso hasta la orilla
  linea(-200, piso, borde, piso, a, 5); for (let i = 0; i < 4; i++) linea(borde - 6 - i * 3, piso + 30 + i * 35, borde + 4 - i * 2, piso + 55 + i * 35, a * ap(u, rem) * .5, 2);
  if (u > rem) { linea(borde, piso, borde - 15, piso + 40, a * ap(u, rem), 4); linea(borde - 15, piso + 40, borde + 5, piso + 90, a * ap(u, rem), 4); linea(borde + 5, piso + 90, borde - 10, piso + 150, a * ap(u, rem), 4); }
  // lo que parecía piso más allá se cae en pedazos
  for (let i = 0; i < 5; i++) { const x = borde + 12 + i * 24, g = clamp((cae - i * .08) / .7), y = piso + g * g * 260, al = a * (u < rem ? .55 : 1 - g); if (al > .01) { ctx.save(); ctx.translate(x, y); ctx.rotate(g * (i % 2 ? 1.2 : -1)); rr(-11, -4, 22, 10, 3); ctx.strokeStyle = fg(al); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
  if (u < rem) linea(borde, piso, 220, piso, a * .5, 4, [8, 10]);
  // grietas y polvo que bajan
  for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6); disco(borde + 20 + (k * 17) % 80, piso + 30 + q * 180, 3, a * ap(u, rem) * (1 - q) * .6); }
  // la cerca
  const cuida = ap(u, rem + .4) * (.12 + .1 * Math.sin(u * 5));
  for (let i = 0; i < 3; i++) { const x = 10 + i * 38; rr(x - 7, piso - 110, 14, 110, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(cuida * 2); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  for (const y of [piso - 85, piso - 40]) { rr(-10, y - 6, 116, 12, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(cuida * 2); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(48, piso - 55, 90 + q * 50, a * ap(u, rem + .4) * (1 - q) * .45, 3); }
  // el monito llega
  const mx = lerp(-185, -40, eio(P_(u, .15, d * .4))), camina = u < d * .4 ? Math.sin(u * 14) * .06 : 0, asusta = ap(u, rem + .3);
  monito(mx - asusta * 25, piso, { s: 1.15, a, inc: camina - asusta * .15, brazos: lerp(.2, .9, asusta) });
  T('?', mx + 5, piso - 150 + Math.sin(u * 4) * 5, { z: 56, w: 800, a: a * entre(u, d * .3, rem + .2, .2) });
  T('!', mx - 25, piso - 150, { z: 60, w: 800, a: a * asusta * (.7 + .3 * Math.sin(u * 7)) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f165_segundo: [['pop', .18, .3], ['error', .64, .3]],
  f165_inversion: [['vuelta', .3, .35], ['tachar', .55, .3], ['acierto', .84, .3]],
  f165_principios: [['caida', .3, .35], ['chispa', .46, .3], ['metal', .78, .3]],
  f165_circulo: [['pulso_grave', .1, .3], ['acierto', .62, .3]],
  f165_premortem: [['whoosh', .1, .25], ['cristal', .42, .35], ['vuelta', .55, .3]],
  f165_mapa: [['papel', .05, .3], ['pasos', .35, .3], ['error', 'm', .3]],
  f165_valla: [['pasos', .05, .3], ['caida', .6, .4], ['golpe_grave', .7, .3]],
});
