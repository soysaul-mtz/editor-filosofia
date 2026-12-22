// Gráficos de «6 accidentes que cambiaron el mundo» (serie filosofía f019, 12 dic 2026).

// 1 · La penicilina: placa llena de bacterias; crece un hongo y a su alrededor se abre un círculo limpio; remate: el claro late y se expande.
G.f019_penicilina = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), R = 215, mx = -62, my = -38;
  // la placa
  disco(0, 10, R, 1, bg(1)); disco(0, 10, R, .06 * a); aro(0, 10, R, a, 5); aro(0, 10, R - 14, a * .45, 2.5);
  // el hongo: mancha con bordes de algodón
  const hk = eo(P_(u, .5, m * .55)), hr = 46 * hk;
  // el claro alrededor del hongo
  const halo = hr + 120 * eio(P_(u, 1.2, m * .9)) + (u > m ? 14 * eio(P_(u, m, m + .5)) + 4 * Math.sin(u * 5) : 0);
  // bacterias
  for (let i = 0; i < 120; i++) {
    const an = hash(i, 1) * TAU_, rr0 = Math.sqrt(hash(i, 2)) * (R - 30), bx = Math.cos(an) * rr0, by = 10 + Math.sin(an) * rr0;
    const dist = Math.hypot(bx - mx, by - my), muere = clamp((halo - dist) / 18 + 1), vive = 1 - clamp(muere);
    const k = ap(u, .05 + hash(i, 3) * .7, .25) * vive; if (k <= .01) continue;
    const jx = Math.sin(u * 3 + i) * 1.5, jy = Math.cos(u * 2.6 + i * 1.7) * 1.5;
    ctx.save(); ctx.translate(bx + jx, by + jy); ctx.rotate(hash(i, 4) * 3); ctx.beginPath(); ctx.ellipse(0, 0, 9 * k, 4.5 * k, 0, 0, TAU_); ctx.fillStyle = fg(.75 * a * k); ctx.fill(); ctx.restore();
  }
  if (halo > hr + 4) aro(mx, my, halo, a * .55, 3, 0, TAU_, [8, 10]);
  if (hr > 1) { ctx.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * TAU_, r = hr * (1 + .14 * Math.sin(an * 9 + u * 2)); k ? ctx.lineTo(mx + Math.cos(an) * r, my + Math.sin(an) * r) : ctx.moveTo(mx + Math.cos(an) * r, my + Math.sin(an) * r); }
    ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < 7; k++) { const an = k / 7 * TAU_ + .3; disco(mx + Math.cos(an) * hr * .45, my + Math.sin(an) * hr * .45, 5 * hk, a * .7); } }
  // remate: ondas que salen del claro (salvó vidas)
  const on = ap(u, m, .3);
  if (on > 0) { disco(mx, my, halo, .07 * on * (1 + .3 * Math.sin(u * 5)));
    for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(mx, my, lerp(hr + 6, halo, q), on * (1 - q) * .8, 3); }
    // cruces de salud que brotan a los lados
    [[-252, -70], [250, -40], [-250, 110], [252, 140]].forEach(([x, y], i) => { const k = rebote(u, m + .15 + i * .15, .35) * (1 + .06 * Math.sin(u * 5 + i)), al = ap(u, m + .15 + i * .15);
      if (al <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rr(-9, -26, 18, 52, 4); ctx.fillStyle = fg(al); ctx.fill(); rr(-26, -9, 52, 18, 4); ctx.fill(); ctx.restore(); }); }
  } finally { ctx.restore(); }
};

// 2 · Los rayos X: una caja tapada que suelta rayos; al otro lado una pantalla brilla; remate: aparecen los huesos de una mano con su anillo.
G.f019_rayosx = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), bx = -180, by = -10, sx = 20, sy = -200, sw = 215, sh = 370;
  // la caja tapada con el tubo adentro (punteado)
  rr(bx - 62, by - 55, 124, 110, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.save(); ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.ellipse(bx, by, 38, 22, 0, 0, TAU_); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  linea(bx, by + 55, bx, by + 120, a * .7, 4); linea(bx - 40, by + 120, bx + 40, by + 120, a * .7, 4);
  // rayos invisibles: puntitos que viajan de la caja a la pantalla
  const ra = ap(u, .6, .4);
  for (let r = 0; r < 5; r++) { const ty = lerp(sy + 60, sy + sh - 60, r / 4);
    for (let k = 0; k < 4; k++) { const q = cic_(u, .9, k / 4 + r * .13), x = lerp(bx + 66, sx - 6, q), y = lerp(by, ty, q); disco(x, y, 3.5, ra * a * Math.sin(q * Math.PI) * .9); } }
  // la pantalla que brilla
  const bri = ap(u, 1.1, .5) * (.75 + .25 * Math.sin(u * 9) * Math.sin(u * 3.1));
  rr(sx, sy, sw, sh, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * bri * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // remate: la mano de su esposa en huesos, con el anillo
  const h = P_(u, m, m + .9), cx = sx + sw / 2, wy = sy + sh - 70;
  if (h > 0) { const b = (k) => clamp(h * 5 - k * .5);
    // antebrazo
    linea(cx - 20, wy + 60, cx - 18, wy, a * b(0), 9); linea(cx + 20, wy + 60, cx + 18, wy, a * b(0), 9);
    // dedos: metacarpo + tres falanges
    const F = [[-36, -.32, [62, 40, 26]], [-12, -.1, [76, 46, 30, 22]], [12, .06, [78, 50, 32, 24]], [34, .22, [72, 44, 28, 20]], [54, .4, [60, 34, 22, 18]]];
    F.forEach(([dx, an, segs], i) => { let x = cx + dx * .7, y = wy - 6, ang = -Math.PI / 2 + an * (i ? 1 : 2.4);
      if (i === 0) { x = cx - 30; y = wy - 2; }
      segs.forEach((L, s) => { const k = b(1 + s + i * .3); if (k <= 0) return; const x2 = x + Math.cos(ang) * L * .82, y2 = y + Math.sin(ang) * L * .82;
        linea(x, y, lerp(x, x2, k), lerp(y, y2, k), a, s ? 7 : 8); disco(x2, y2, 5 * k, a * .9);
        if (i === 3 && s === 1 && k > .9) { const rx = (x + x2) / 2, ry = (y + y2) / 2; ctx.save(); ctx.translate(rx, ry); ctx.rotate(ang + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, 0, 0, TAU_); ctx.strokeStyle = fg(a * (.85 + .15 * Math.sin(u * 6))); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
        x = x2 + Math.cos(ang) * 7; y = y2 + Math.sin(ang) * 7; ang += (i ? .02 : -.1); }); });
    // silueta suave de la carne
    ctx.save(); ctx.globalAlpha = .25 * b(1); ctx.beginPath(); ctx.ellipse(cx + 2, wy - 60, 78, 110, 0, 0, TAU_); ctx.fillStyle = fg(.25); ctx.fill(); ctx.restore();
  }
  } finally { ctx.restore(); }
};

// 3 · El microondas: un radar suelta ondas; el chocolate del bolsillo se derrite; remate: granos de maíz que revientan en palomitas.
function f019_palomita(x, y, s, a, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); for (const [px, py, r] of [[-10, 0, 13], [10, -2, 14], [0, -14, 13], [2, 10, 11]]) { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU_); }
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5 / s; ctx.stroke(); ctx.restore(); }
G.f019_microondas = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), rx = -175, ry = -40;
  // el radar: plato en un poste
  linea(rx, ry + 30, rx, ry + 150, a, 5); linea(rx - 45, ry + 150, rx + 45, ry + 150, a, 5);
  ctx.save(); ctx.translate(rx, ry); ctx.rotate(-.35 + Math.sin(u * 1.2) * .08); ctx.beginPath(); ctx.ellipse(0, 0, 26, 70, 0, -Math.PI / 2, Math.PI / 2); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(0, -70, 0, 70, a, 4); linea(0, 0, 46, 0, a, 4); disco(48, 0, 6, a); ctx.restore();
  // ondas hacia el bolsillo
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.1, k / 4); aro(rx + 40, ry, 30 + q * 220, a * (1 - q) * .7, 3.5, -.5, .5); }
  // el bolsillo (saco) con el chocolate
  const px = 115, py = -40, pw = 170, ph = 150, der = eio(P_(u, .9, m * .95));
  // chocolate: tableta con cuadritos que se dobla
  const cw = 112, ch = 150, cx0 = px - cw / 2, cy0 = py - 100;
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx0, cy0 + ch); ctx.lineTo(cx0, cy0 + 26 * der);
  ctx.bezierCurveTo(cx0 + cw * .3, cy0 + 55 * der, cx0 + cw * .7, cy0 + 15 * der, cx0 + cw, cy0 + 40 * der); ctx.lineTo(cx0 + cw, cy0 + ch); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.32 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.clip();
  for (let i = 1; i < 3; i++) linea(cx0 + i * cw / 3, cy0 - 20, cx0 + i * cw / 3, cy0 + ch, a * .6 * (1 - der * .7), 3);
  for (let j = 1; j < 3; j++) linea(cx0, cy0 + j * 34, cx0 + cw, cy0 + j * 34, a * .6 * (1 - der * .7), 3); ctx.restore();
  rr(px - pw / 2, py, pw, ph, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(px - pw / 2, py + 32, px + pw / 2, py + 32, a * .5, 3, [8, 8]);
  // lo derretido escurre por el frente del bolsillo
  for (let k = 0; k < 4; k++) { const gx = cx0 + 14 + k * 28, l = der * (30 + hash(k, 5) * 70) + (der > .5 ? 5 * Math.sin(u * 3 + k) : 0); if (l > 2) { linea(gx, py, gx, py + l, a * .95, 11); disco(gx, py + l + 4, 8, a * .95); } }
  // remate: los granos revientan en palomitas
  const G0 = [[60, 205], [110, 215], [160, 205], [-10, 215], [210, 218], [35, 222]];
  G0.forEach(([gx, gy], i) => { const t0 = m + .05 + i * .12, q = P_(u, t0, t0 + .7), ok = u > t0;
    if (!ok) { ctx.beginPath(); ctx.ellipse(gx, gy, 9, 12, .3, 0, TAU_); ctx.fillStyle = fg(.5 * a * ap(u, m * .7)); ctx.fill(); return; }
    const y = gy - Math.sin(q * Math.PI) * (70 + i * 12), x = gx + (i % 2 ? 1 : -1) * q * 20; f019_palomita(x, y, rebote(u, t0, .25) * 1.1, a, u * .8 + i); });
  } finally { ctx.restore(); }
};

// mano vista desde arriba (dedos hacia arriba)
function f019_mano(x, y, s, a, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  for (const [fx, l] of [[-26, 44], [-9, 56], [8, 54], [24, 42]]) linea(fx, -28, fx, -28 - l, a, 15 / s);
  for (const [fx, l] of [[-26, 44], [-9, 56], [8, 54], [24, 42]]) { ctx.strokeStyle = bg(1); ctx.lineWidth = 8 / s; ctx.beginPath(); ctx.moveTo(fx, -30); ctx.lineTo(fx, -27 - l); ctx.stroke(); }
  linea(-38, 22, -66, -10, a, 15 / s); ctx.strokeStyle = bg(1); ctx.lineWidth = 8 / s; ctx.beginPath(); ctx.moveTo(-40, 20); ctx.lineTo(-64, -8); ctx.stroke();
  rr(-38, -32, 76, 84, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.stroke();
  ctx.restore();
}
// estrellita de cuatro puntas
function f019_brillo(x, y, r, a) { if (a <= .003) return; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fillStyle = fg(a); ctx.fill(); }

// 4 · La sacarina: matraz del laboratorio, mano con polvito, pan en el plato que brilla de dulce; remate: el rastro une matraz → mano → pan.
G.f019_sacarina = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), fx = -170, fy = -120;
  // matraz con burbujas
  ctx.beginPath(); ctx.moveTo(fx - 16, fy - 80); ctx.lineTo(fx - 16, fy - 30); ctx.lineTo(fx - 62, fy + 50); ctx.quadraticCurveTo(fx - 66, fy + 62, fx - 52, fy + 62); ctx.lineTo(fx + 52, fy + 62); ctx.quadraticCurveTo(fx + 66, fy + 62, fx + 62, fy + 50); ctx.lineTo(fx + 16, fy - 30); ctx.lineTo(fx + 16, fy - 80);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.moveTo(fx - 44, fy + 20); ctx.lineTo(fx + 44, fy + 20); ctx.lineTo(fx + 62, fy + 50); ctx.lineTo(fx + 52, fy + 62); ctx.lineTo(fx - 52, fy + 62); ctx.lineTo(fx - 62, fy + 50); ctx.closePath(); ctx.fillStyle = fg(.28 * a); ctx.fill(); ctx.restore();
  for (let k = 0; k < 4; k++) { const q = cic_(u, .8, k / 4); aro(fx - 20 + k * 13, fy + 50 - q * 120, 5 + k, a * (1 - q) * .8, 2.5); }
  // el plato con el pan
  const px = 100, py = 140; ctx.beginPath(); ctx.ellipse(px, py + 30, 130, 32, 0, 0, TAU_); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - 100, py + 28); ctx.bezierCurveTo(px - 110, py - 70, px + 110, py - 70, px + 100, py + 28); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 3; k++) trazo([[px - 50 + k * 40, py - 20], [px - 30 + k * 40, py - 2]], 1, a * .6, 3.5);
  // la mano que toma el pan, con polvito en los dedos
  const lleg = eio(P_(u, .4, m * .45)), hx = lerp(-190, px - 150, lleg), hy = lerp(190, py - 10, lleg) + Math.sin(u * 2) * 3;
  f019_mano(hx, hy, 1.2, a, .2);
  for (let k = 0; k < 10; k++) disco(hx - 20 + hash(k, 1) * 60, hy - 95 + hash(k, 2) * 30, 2.5, a * .8 * (.6 + .4 * Math.sin(u * 5 + k)));
  // brillos de dulce sobre el pan
  const dul = ap(u, m * .6, .3);
  for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_ + u * .6, r = 150 + 12 * Math.sin(u * 3 + k); f019_brillo(px + Math.cos(an) * r * .75, py - 10 + Math.sin(an) * r * .5, (12 + 6 * Math.sin(u * 6 + k)) * dul, a * dul); }
  // remate: el rastro del laboratorio a la mano y al pan
  const ras = eio(P_(u, m, m + .7));
  trazo([[fx + 20, fy + 70], [fx + 60, fy + 160], [hx - 30, hy + 30]], ras, a * .7, 3.5);
  if (ras > 0) { ctx.save(); ctx.setLineDash([2, 12]); ctx.lineDashOffset = -u * 30; ctx.beginPath(); ctx.moveTo(fx + 20, fy + 70); ctx.lineTo(fx + 60, fy + 160); ctx.lineTo(hx - 30, hy + 30); ctx.strokeStyle = fg(ras); ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
  aro(fx, fy + 10, 95 + 8 * Math.sin(u * 5), ras * .5, 3);
  } finally { ctx.restore(); }
};

// 5 · El teflón: tanque de gas con su aguja en cero; se abre en dos y cae polvo blanco; remate: sartén donde un huevo resbala solo.
G.f019_teflon = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), tx = -105, ty = -10, ab = eio(P_(u, m * .4, m * .7)), sep = 34 * ab, vete = eio(P_(u, m, m + .5));
  const ta = a * (1 - vete * .45);
  // medidor arriba con la aguja en cero (tiembla)
  const gx = tx, gy = -205; aro(gx, gy, 30, ta, 4); linea(gx, gy + 30, gx, gy + 50, ta, 6);
  const ag = -2.4 + Math.sin(u * 9) * .05; linea(gx, gy, gx + Math.cos(ag) * 22, gy + Math.sin(ag) * 22, ta, 4); mono_('0', gx - 22, gy + 2, ta * .7, 22);
  // el tanque: dos mitades que se separan
  for (const s of [-1, 1]) { const ox = tx + s * sep; ctx.save(); ctx.beginPath(); ctx.rect(s < 0 ? ox - 80 : ox, ty - 160, 80, 360); ctx.clip();
    rr(ox - 72, ty - 150, 144, 330, 60); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * ta); ctx.fill(); ctx.strokeStyle = fg(ta); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    if (ab > .02) linea(ox, ty - 140, ox, ty + 172, ta, 4, [12, 8]); }
  // el polvo blanco: montón que crece y granitos que caen
  const pol = eo(P_(u, m * .55, m * 1.1)), base = 230;
  ctx.beginPath(); ctx.moveTo(tx - 110 * pol, base); ctx.quadraticCurveTo(tx, base - 70 * pol, tx + 110 * pol, base); ctx.closePath(); ctx.fillStyle = fg(.55 * ta); ctx.fill();
  for (let k = 0; k < 14; k++) { const q = cic_(u, 1.2, hash(k, 3)), x = tx + (hash(k, 1) - .5) * sep * 1.6, y = lerp(ty + 20, base - 30, q); disco(x, y, 3, ta * ab * (1 - q)); }
  // remate: la sartén (vista desde arriba) y el huevo que resbala
  const sa = ap(u, m - .1, .35), sx = 150 + (1 - sa) * 80, sy = 40;
  linea(sx + 70, sy + 70, sx + 125, sy + 160, a * sa, 16); ctx.strokeStyle = bg(1); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sx + 70, sy + 70); ctx.lineTo(sx + 125, sy + 160); ctx.stroke();
  disco(sx, sy, 104, 1, bg(1)); aro(sx, sy, 104, a * sa, 6); aro(sx, sy, 86, a * sa * .45, 3); disco(sx, sy, 86, .12 * a * sa);
  const ex = sx + Math.sin(u * 2.4) * 42 * sa, ey = sy + Math.cos(u * 1.7) * 18 * sa;
  ctx.beginPath(); for (let k = 0; k <= 24; k++) { const an = k / 24 * TAU_, r = 40 * (1 + .12 * Math.sin(an * 4 + 1)); k ? ctx.lineTo(ex + Math.cos(an) * r, ey + Math.sin(an) * r * .9) : ctx.moveTo(ex + Math.cos(an) * r, ey + Math.sin(an) * r * .9); }
  ctx.closePath(); ctx.fillStyle = fg(.25 * sa); ctx.fill(); ctx.strokeStyle = fg(sa); ctx.lineWidth = 3.5; ctx.stroke(); disco(ex + 4, ey - 2, 15, sa * .9);
  for (const s of [-1, 1]) linea(ex - s * 50, ey, ex - s * 70, ey, sa * .6 * Math.abs(Math.cos(u * 2.4)), 3);
  } finally { ctx.restore(); }
};

// 6 · El Post-it: una nota que se pega y se despega sola; remate: el libro de cantos con notas de separador.
G.f019_postit = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), lib = eio(P_(u, m, m + .6)), pre = 1 - lib;
  // antes: la nota sobre la pared, se despega y se vuelve a pegar
  if (pre > .01) { const wy = 40; linea(-240, wy - 130, 240, wy - 130, a * pre * .5, 3);
    const peel = .5 - .5 * Math.cos(u * 3.2), ang = peel * .55, cae = peel * 30;
    ctx.save(); ctx.translate(-10, wy - 130 + cae * .2); ctx.rotate(ang);
    rr(-95, 0, 190, 190, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a * pre); ctx.fill(); ctx.strokeStyle = fg(a * pre); ctx.lineWidth = 5; ctx.stroke();
    linea(-95, 22, 95, 22, a * pre * .6, 3, [6, 6]);
    for (let k = 0; k < 3; k++) linea(-65, 70 + k * 34, 40 - k * 20, 70 + k * 34, a * pre * .5, 4);
    ctx.restore();
    // pegamento débil: hilitos que se estiran
    for (let k = 0; k < 4; k++) linea(-80 + k * 50, wy - 128, -80 + k * 50 + Math.sin(ang) * 10, wy - 128 + 14 * peel, a * pre * .5 * peel, 2);
    mono_('?', 150, wy + 40, a * pre * .8, 60); }
  // remate: el libro abierto con separadores
  if (lib > .01) { const by = 70 + (1 - lib) * 60, L = a * lib, fl = Math.sin(u * 2.2) * 6;
    ctx.beginPath(); ctx.moveTo(0, by - 110); ctx.quadraticCurveTo(-120, by - 140 + fl, -250, by - 110); ctx.lineTo(-250, by + 110); ctx.quadraticCurveTo(-120, by + 80 + fl, 0, by + 110);
    ctx.quadraticCurveTo(120, by + 80 - fl, 250, by + 110); ctx.lineTo(250, by - 110); ctx.quadraticCurveTo(120, by - 140 - fl, 0, by - 110); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * L); ctx.fill(); ctx.strokeStyle = fg(L); ctx.lineWidth = 5; ctx.stroke(); linea(0, by - 110, 0, by + 110, L, 4);
    // renglones de los cantos
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) linea(s * 30, by - 70 + k * 32, s * (200 - (k % 2) * 40), by - 72 + k * 32, L * .45, 4);
    // notas que asoman arriba
    [[-170, 0], [-60, .12], [90, .24], [190, .36]].forEach(([nx, t]) => { const k = eio(P_(u, m + .3 + t, m + .65 + t)), ny = by - 120 - 70 * k;
      if (k <= 0) return; rr(nx - 28, ny, 56, 80, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * L); ctx.fill(); ctx.strokeStyle = fg(L); ctx.lineWidth = 4; ctx.stroke(); }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f019_penicilina: [['burbujas', .1, .3], ['zumbido', .35, .25], ['ascenso', 'm', .3]],
  f019_rayosx: [['zumbido', .1, .3], ['flash', .2, .3], ['obturador', 'm', .35]],
  f019_microondas: [['radar', .05, .3], ['gota', .4, .3], ['pop', 'm', .35]],
  f019_sacarina: [['burbujas', .05, .3], ['chispa', .5, .3], ['campanilla', 'm', .3]],
  f019_teflon: [['metal', .1, .3], ['cierre_metal', .32, .3], ['whoosh', 'm', .3]],
  f019_postit: [['papel', .1, .3], ['rasgar', .45, .25], ['pagina', 'm', .35]],
});
