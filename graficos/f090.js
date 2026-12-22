// Gráficos de «6 historias zen que te cambian la mente» (serie filosofía, f090, 12 dic 2026).

// mano abierta de frente (dedos arriba), muñeca en (x, y)
function f090_palma(x, y, s, rot, a, dash) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (dash) ctx.setLineDash(dash); ctx.lineJoin = 'round'; ctx.strokeStyle = fg(a); ctx.lineWidth = 5;
  const parte = () => { ctx.fillStyle = bg(1); ctx.fill(); if (!dash) { ctx.fillStyle = fg(.1 * a); ctx.fill(); } ctx.stroke(); };
  [[-30, 56], [-10, 72], [10, 68], [30, 52]].forEach(([fx, h]) => { rr(fx - 9, -130 - h + 70, 18, h + 40, 9); parte(); });
  ctx.save(); ctx.translate(-40, -40); ctx.rotate(-.75); rr(-9, -58, 18, 70, 9); parte(); ctx.restore();
  rr(-42, -100, 84, 100, 26); parte();
  linea(-24, 0, -24, 40, a, 5, dash); linea(24, 0, 24, 40, a, 5, dash);
  ctx.restore();
}
// monje con túnica (pies en y). inc inclina; anda = cuánto camina; carga = 0..1 se encorva
function f090_monje(x, y, s, a, u, anda = 0, inc = 0, brazo = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(inc); ctx.scale(s, s);
  const p = Math.sin(u * 8) * .35 * anda;
  linea(-6, -10, -6 + Math.sin(p) * 16, 0, a, 5); linea(6, -10, 6 - Math.sin(p) * 16, 0, a, 5);
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-24, -8); ctx.lineTo(24, -8); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, -76, 15, a);
  const an = lerp(1.1, -.6, brazo); linea(0, -52, Math.cos(an) * 34, -52 + Math.sin(an) * 34, a, 5);
  ctx.restore();
}
// monje sentado en flor de loto (base en y)
function f090_sentado(x, y, s, a, cabeza = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(-32, -8); ctx.quadraticCurveTo(0, 6, 32, -8); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -4, 44, 10, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  disco(cabeza * 4, -82 - cabeza * 4, 15, a); ctx.restore();
}

// 1 · El sonido de una mano: dos manos aplauden (ondas); luego una se borra y la otra queda sola con su «?»; en m se traza el círculo zen (ensō).
G.f090_mano = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), c = P_(u, .1, d * .42), gap = c > 0 && c < 1 ? 70 * Math.abs(Math.cos(c * Math.PI * 2)) : 70,
        sola = eio(P_(u, d * .45, d * .58)), ens = eio(P_(u, m, m + .75)), by = 120;
  // la mano izquierda: aplaude y después se vuelve punteada y se va
  const ia = a * (1 - .8 * sola);
  f090_palma((-(42 + gap) - sola * 40) * 1.4, by, 1.4, .1, ia, sola > .05 ? [8, 9] : null);
  // la derecha: aplaude y después se queda sola al centro
  const rx = lerp((42 + gap) * 1.4, 0, sola), rot = lerp(-.1, Math.sin(u * 2) * .06, sola);
  f090_palma(rx, by, 1.4, rot, a);
  // ondas de los dos aplausos
  for (const k of [.25, .75]) { const t0 = .1 + (d * .42 - .1) * k, q = P_(u, t0, t0 + .6); if (q > 0 && q < 1) for (let j = 0; j < 3; j++) { const r = 40 + q * (120 + j * 40); aro(0, by - 120, r, a * .6 * (1 - q), 4, -2.6 - j * .1, -.5 + j * .1); }
    const ch = entre(u, t0 - .02, t0 + .15, .06); for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + (i - 2.5) * .45; linea(Math.cos(an) * 80, by - 150 + Math.sin(an) * 80, Math.cos(an) * 115, by - 150 + Math.sin(an) * 115, ch * a, 5); } }
  // el «?» mientras está sola
  const pq = entre(u, d * .55, m + .2, .25); if (pq > 0) T('?', 150, -90 + Math.sin(u * 3) * 8, { z: 110, w: 800, a: pq * a });
  // el ensō: un círculo de pincel que se traza en m
  if (ens > 0) { const cx = 0, cy = 20, R = 215, a0 = -2.1, n = 90, tot = TAU_ * .9 * ens;
    for (let i = 0; i < n; i++) { const k0 = i / n, k1 = (i + 1) / n; if (k0 * TAU_ * .9 > tot) break; const w = 5 + 13 * Math.sin(Math.PI * Math.min(1, k0 * 1.05)) * (1 - .3 * k0);
      ctx.beginPath(); ctx.arc(cx, cy, R + Math.sin(k0 * 9) * 3, a0 + k0 * TAU_ * .9, a0 + Math.min(k1 * TAU_ * .9, tot)); ctx.strokeStyle = fg(a * (.95 - .25 * k0)); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); }
    const resp = ap(u, m + .75, .3); for (let k = 0; k < 2; k++) { const q = cic_(u, .45, k / 2); aro(cx, cy, R + 20 + q * 40, resp * .3 * (1 - q), 3); } }
  // polvo de calma que sube
  for (let i = 0; i < 8; i++) { const q = cic_(u, .25, hash(i, 5)); disco((hash(i, 6) - .5) * 360, 230 - q * 380, 2.5, a * .45 * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

// samurái (pies en y): alza = 0 espada en la funda, 1 espada en alto
function f090_samurai(x, y, s, a, alza) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lw = 5;
  disco(0, -74, 15, a); disco(-4, -94, 7, a); linea(-4, -88, -4, -100, a, 4);
  linea(0, -58, 0, -24, a, lw); linea(0, -24, -20, 0, a, lw); linea(0, -24, 20, 0, a, lw);
  // falda hakama
  ctx.beginPath(); ctx.moveTo(-6, -30); ctx.lineTo(-24, -2); ctx.lineTo(24, -2); ctx.lineTo(6, -30); ctx.closePath(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  const hx = lerp(-16, 30, alza), hy = lerp(-36, -118, alza);
  linea(0, -50, hx, hy, a, lw); linea(0, -50, hx + 4, hy + 6, a, lw);
  // funda en la cadera
  linea(-8, -36, 46, -22, a * .9, 6);
  if (alza < .5) { linea(-8, -36, -30, -44, a, 5); }   // empuñadura asomando
  else { const an = lerp(-.4, -1.05, eio((alza - .5) * 2)); linea(hx, hy, hx + Math.cos(an) * 110, hy + Math.sin(an) * 110, a, 5); linea(hx - 6, hy + 8, hx + 8, hy - 8, a, 5); }
  ctx.restore();
}
function f090_nube(x, y, s, a) { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 16); ctx.arc(-36, 4, 24, Math.PI * .9, Math.PI * 1.7); ctx.arc(0, -8, 32, Math.PI * 1.15, Math.PI * 1.95); ctx.arc(38, 6, 22, Math.PI * 1.4, Math.PI * .3); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }

// 2 · Cielo e infierno: el maestro sentado lo insulta (globo con garabatos), el samurái saca la espada y detrás sube fuego; en m la guarda: el fuego se apaga y salen nubes y luz.
G.f090_puertas = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .1), piso = 185, insulta = entre(u, m * .25, m * .55, .2), alza = eio(P_(u, m * .5, m * .62)) * (1 - eio(P_(u, m, m + .4))),
        fuego = ap(u, m * .55, .4) * sal(u, m + .1, .4), cielo = ap(u, m + .25, .5);
  linea(-220, piso, 220, piso, a * .45, 3);
  // fuego detrás del samurái
  if (fuego > 0) for (let i = 0; i < 6; i++) { const fx = 95 + i * 26, h = fuego * (110 + 50 * hash(i, 2)) * (.85 + .15 * Math.sin(u * 11 + i * 2)), w = 26;
    ctx.beginPath(); ctx.moveTo(fx - w, piso); ctx.quadraticCurveTo(fx - w, piso - h * .5, fx + Math.sin(u * 9 + i) * 10, piso - h); ctx.quadraticCurveTo(fx + w, piso - h * .5, fx + w, piso); ctx.closePath(); ctx.fillStyle = fg(.14 * fuego); ctx.fill(); ctx.strokeStyle = fg(.85 * fuego); ctx.lineWidth = 4; ctx.stroke();
    const q = cic_(u, 1.5, hash(i, 3)); disco(fx + Math.sin(q * 9) * 12, piso - h - q * 60, 3, fuego * (1 - q)); }
  // cielo: rayos y nubes
  if (cielo > 0) { for (let i = 0; i < 9; i++) { const an = Math.PI + .2 + i / 8 * (Math.PI - .4); linea(110 + Math.cos(an) * 70, -40 + Math.sin(an) * 70, 110 + Math.cos(an) * (110 + 12 * Math.sin(u * 3 + i)), -40 + Math.sin(an) * (110 + 12 * Math.sin(u * 3 + i)), cielo * .7, 4); }
    aro(110, -40, 50, cielo * .9, 5, Math.PI, TAU_); f090_nube(20 + Math.sin(u * .8) * 10, -80, 1, cielo); f090_nube(190 + Math.sin(u * .8 + 2) * 10, -110, .8, cielo); }
  // el maestro sentado
  f090_sentado(-150, piso, 1.5, a, insulta * Math.sin(u * 14) * .4);
  if (insulta > 0) { rr(-205, -60, 150, 80, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * insulta); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-150, 20); ctx.lineTo(-140, 50); ctx.lineTo(-120, 20); ctx.strokeStyle = fg(a * insulta); ctx.stroke();
    const pts = []; for (let i = 0; i <= 18; i++) pts.push([-190 + i * 6.8, -20 + (i % 2 ? -18 : 18) * (.6 + .4 * Math.sin(u * 20 + i))]); trazo(pts, P_(u, m * .27, m * .45), a * insulta, 4); }
  // el samurái
  const tiembla = alza > .5 ? Math.sin(u * 30) * 3 : 0;
  f090_samurai(40 + tiembla, piso, 1.6, a, alza);
  // remate: calma alrededor del samurái
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(40, piso - 90, 80 + q * 80, cielo * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// mujer con vestido (pies en y)
function f090_mujer(x, y, s, a, rot = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  linea(-7, -12, -9, 0, a, 5); linea(7, -12, 9, 0, a, 5);
  ctx.beginPath(); ctx.moveTo(-6, -58); ctx.lineTo(-22, -12); ctx.lineTo(22, -12); ctx.lineTo(6, -58); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, -74, 15, a); ctx.beginPath(); ctx.arc(0, -76, 19, Math.PI * .85, Math.PI * 2.15); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-17, -70, -20, -50, a, 4); linea(17, -70, 20, -50, a, 4);
  linea(0, -50, -16, -30, a, 4.5); linea(0, -50, 16, -30, a, 4.5);
  ctx.restore();
}
// 3 · Todavía la cargas: un monje carga a la mujer por el lodo y la deja; el otro lo sigue. En m el que la cargó va ligero; el otro se encorva con su sombra punteada en la espalda.
G.f090_cargar = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -50); try {
  const a = ap(u, .1), piso = 190, cruza = eio(P_(u, .1, m * .5)), deja = ap(u, m * .52, .2), seVa = eio(P_(u, m * .6, m * .95)),
        pesa = eio(P_(u, m, m + .6)), dur = P_(u, m * .65, m);
  // el lodo
  ctx.beginPath(); ctx.moveTo(-80, piso); for (let i = 0; i <= 20; i++) ctx.lineTo(-80 + i * 8, piso - 8 + Math.sin(i * 1.3 + u * 2) * 4); ctx.lineTo(80, piso + 16); ctx.lineTo(-80, piso + 16); ctx.closePath(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3; ctx.stroke();
  linea(-185, piso, -80, piso, a * .45, 3); linea(80, piso, 185, piso, a * .45, 3);
  for (let i = 0; i < 5; i++) { const q = cic_(u, .8, hash(i, 1)); aro(-65 + hash(i, 2) * 130, piso + 4, 3 + q * 6, a * .5 * (1 - q), 2.5); }
  // monje A: cruza cargándola
  const ax = lerp(-150, 100, cruza), andaA = cruza > 0 && cruza < 1 ? 1 : (pesa > 0 ? .0 : 0);
  if (deja < .5) { ctx.save(); ctx.translate(ax - 20, piso - 46); ctx.rotate(-.25 + Math.sin(u * 8) * .04); f090_mujer(0, 0, .9, a); ctx.restore(); }
  else f090_mujer(150 + seVa * 40, piso, 1.2, a * (1 - seVa));
  f090_monje(ax, piso, 1.35, a, u, andaA, 0, deja > .5 ? 0 : .55);
  // monje B: lo sigue sin carga; en m se encorva con la carga que no existe
  const bx = lerp(-200, -70, eio(P_(u, .25, m * .62))), inc = .3 * pesa;
  f090_monje(bx, piso, 1.35, a, u, P_(u, .25, m * .62) < 1 ? 1 : 0, inc, 0);
  // su enojo antes de m: rayitas sobre la cabeza
  if (dur > 0 && pesa < 1) for (let i = 0; i < 3; i++) linea(bx - 18 + i * 18, piso - 150 - (i === 1 ? 10 : 0), bx - 22 + i * 22, piso - 172 - (i === 1 ? 10 : 0), a * dur * (1 - pesa) * (.6 + .4 * Math.sin(u * 12 + i)), 4);
  // la carga fantasma (punteada) en la espalda de B
  if (pesa > 0) { ctx.save(); ctx.translate(bx, piso); ctx.rotate(inc); ctx.translate(-20, -46 - 30 * (1 - pesa)); ctx.rotate(-.25); ctx.setLineDash([7, 7]); f090_mujer(0, 0, .9 + .15 * pesa, pesa * (.7 + .15 * Math.sin(u * 5))); ctx.restore();
    f090_monje(bx, piso, 1.35, a, u, 0, inc, 0);
    for (let i = 0; i < 3; i++) { const q = cic_(u, 1.4, i / 3); disco(bx + 30 + i * 8, piso - 160 + q * 40, 3.5, pesa * (1 - q)); } }
  // A ligero: aros de calma
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(ax, piso - 80, 60 + q * 60, pesa * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · Lava tu tazón: un tazón con arroz y vapor; los palillos se lo comen; en m cae agua y un trapo lo talla en círculos hasta que brilla.
G.f090_tazon = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), cx = 0, cy = 40, R = 170, come = eio(P_(u, .3, m * .95)), agua = entre(u, m, m + .9, .15), talla = P_(u, m + .2, d), brilla = ap(u, m + .9, .3);
  // agua y espuma dentro
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R, 120, 0, 0, Math.PI); ctx.closePath(); ctx.clip();
  // arroz: un montón que baja
  const alto = lerp(95, 0, come); if (alto > 2) { ctx.beginPath(); ctx.moveTo(cx - R, cy); for (let i = 0; i <= 24; i++) { const x = cx - R + i * (2 * R / 24); ctx.lineTo(x, cy - alto * Math.sin(i / 24 * Math.PI) + Math.sin(i * 2.3) * 4 * (alto / 95)); } ctx.lineTo(cx + R, cy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  const nivel = ap(u, m + .15, .5) * sal(u, d * .9, .3); if (nivel > 0) { ctx.beginPath(); ctx.moveTo(cx - R, cy + 20); for (let i = 0; i <= 20; i++) ctx.lineTo(cx - R + i * 17, cy + 20 + Math.sin(i * .9 + u * 6) * 5); ctx.lineTo(cx + R, cy + 130); ctx.lineTo(cx - R, cy + 130); ctx.closePath(); ctx.fillStyle = fg(.15 * nivel); ctx.fill();
    for (let i = 0; i < 8; i++) { const q = cic_(u, .9, hash(i, 4)); aro(cx - 120 + hash(i, 5) * 240, cy + 70 - q * 50, 4 + q * 8, nivel * .6 * (1 - q), 2.5); } }
  ctx.restore();
  // el arroz arriba del borde (montón)
  if (alto > 2) { ctx.save(); ctx.beginPath(); ctx.rect(cx - R, cy - 200, 2 * R, 200); ctx.clip(); ctx.beginPath(); ctx.ellipse(cx, cy, R - 6, alto * .9, 0, Math.PI, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 14; i++) { const x = cx + (hash(i, 7) - .5) * (R * 1.5), y = cy - alto * .7 * hash(i, 8); ctx.beginPath(); ctx.ellipse(x, y, 7, 4, hash(i, 9) * 3, 0, TAU_); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 2.5; ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 3; i++) { const q = cic_(u, .6, i / 3), x = cx - 60 + i * 60 + Math.sin(q * 6 + i) * 10; trazo([[x, cy - alto - 10 - q * 90], [x + 12, cy - alto - 40 - q * 90], [x, cy - alto - 70 - q * 90]], 1, a * .5 * Math.sin(q * Math.PI) * (alto / 95), 3); } }
  // el tazón
  ctx.beginPath(); ctx.ellipse(cx, cy, R, 120, 0, 0, Math.PI); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, R, 26, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(cx - 60, cy + 116, 120, 22, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // palillos que toman arroz (antes de m)
  const pal = 1 - ap(u, m - .1, .25); if (pal > 0) { const q = cic_(u, 1.4), px = cx + 40 + Math.sin(u * 2) * 30, py = cy - lerp(60, 160, Math.sin(q * Math.PI)) - 20;
    linea(px, py, px + 120, py - 150, a * pal, 5); linea(px + 14, py + 2, px + 140, py - 140, a * pal, 5); }
  // chorro de agua
  if (agua > 0) { linea(cx - 40, -230, cx - 40, cy, a * agua * .8, 9); for (let i = 0; i < 6; i++) { const q = cic_(u, 2.5, i / 6); disco(cx - 40 + Math.sin(i * 5) * 5, lerp(-230, cy, q), 4, a * agua); } }
  // trapo que talla en círculos
  const tr = ap(u, m + .25, .2) * sal(u, d * .92, .2); if (tr > 0) { const an = talla * 18, tx = cx + Math.cos(an) * 90, ty = cy + 40 + Math.sin(an) * 30;
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.sin(an) * .3); rr(-40, -24, 80, 48, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * tr); ctx.fill(); ctx.strokeStyle = fg(a * tr); ctx.lineWidth = 4; ctx.stroke(); for (let i = -1; i <= 1; i++) linea(-30, i * 12, 30, i * 12, a * tr * .5, 2.5); ctx.restore(); }
  // brillo final
  if (brilla > 0) { const q = cic_(u, .8); for (const [sx, sy, k] of [[-120, -10, 1], [110, 70, .7], [140, -40, .8]]) { const r = (18 + 10 * Math.sin(u * 6 + sx)) * k * brilla; linea(sx - r, sy, sx + r, sy, brilla, 4); linea(sx, sy - r, sx, sy + r, brilla, 4); }
    aro(cx, cy + 20, R + 20 + q * 40, brilla * .35 * (1 - q), 3, .2, Math.PI - .2); }
  } finally { ctx.restore(); }
};

// choza con techo de paja; puerta en el centro
function f090_choza(x, y, a) {
  ctx.beginPath(); ctx.moveTo(x - 95, y); ctx.lineTo(x - 95, y - 110); ctx.lineTo(x + 95, y - 110); ctx.lineTo(x + 95, y); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 130, y - 100); ctx.lineTo(x, y - 200); ctx.lineTo(x + 130, y - 100); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < 7; i++) linea(x - 100 + i * 33, y - 110, x - 60 + i * 20, y - 165 + Math.abs(i - 3) * 10, a * .4, 2.5);
  rr(x - 30, y - 80, 60, 80, 4); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
}
// 5 · La luna de Ryokan: un ladrón entra a la choza vacía («?»); Ryokan le da su ropa y el ladrón se va con ella; en m sale una luna grande y él la mira.
G.f090_luna = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 190, hx = 20, entra = eio(P_(u, .1, m * .35)), vacio = entre(u, m * .35, m * .6, .2), da = eio(P_(u, m * .55, m * .75)), seVa = eio(P_(u, m * .78, m + .2)),
        luna = eio(P_(u, m, m + .8));
  linea(-205, piso, 205, piso, a * .45, 3);
  // la luna (detrás)
  if (luna > 0) { const lx = 150, ly = lerp(80, -150, luna), r = 66;
    for (let k = 0; k < 3; k++) { const q = cic_(u, .35, k / 3); aro(lx, ly, r + 10 + q * 60, luna * .3 * (1 - q), 3); }
    disco(lx, ly, r, 1, bg(1)); disco(lx, ly, r, luna * .22); aro(lx, ly, r, luna, 5); aro(lx - 18, ly - 12, 12, luna * .4, 3); aro(lx + 20, ly + 18, 8, luna * .4, 3); }
  f090_choza(hx, piso, a);
  // estrellitas
  for (let i = 0; i < 6; i++) { const x = -190 + i * 50, y = -140 + hash(i, 3) * 50; disco(x, y, 3, a * (.3 + .4 * Math.abs(Math.sin(u * 2 + i))) * (.4 + .6 * luna)); }
  // el ladrón: entra a la puerta, sale con la ropa a la derecha
  const lx = seVa > 0 ? lerp(hx, 240, seVa) : lerp(200, hx, entra), la = a * (1 - ap(u, m + .05, .2) * (seVa >= 1 ? 1 : 0)) * (seVa < .98 ? 1 : 0);
  if (la > 0) { monito(lx, piso, { s: 1.25, a: la, inc: entra < 1 ? -.12 : 0, brazos: vacio > .3 ? .8 : .1 }); rr(lx - 18, piso - 101, 36, 10, 4); ctx.fillStyle = fg(la); ctx.fill();
    if (seVa > 0) { ctx.save(); ctx.translate(lx + 22, piso - 70); f090_ropa(0, 0, .7, la); ctx.restore(); } }
  if (vacio > 0) T('?', hx + 60, piso - 240 + Math.sin(u * 4) * 6, { z: 80, w: 800, a: vacio });
  // Ryokan sentado afuera, a la izquierda; mira la luna en m
  f090_sentado(-165, piso, 1.3, a, luna);
  // la ropa que pasa de Ryokan al ladrón
  if (da > 0 && da < 1) f090_ropa(lerp(-160, hx + 20, da), piso - 110 - Math.sin(da * Math.PI) * 70, .8, a);
  } finally { ctx.restore(); }
};
function f090_ropa(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(-16, -40); ctx.lineTo(0, -26); ctx.lineTo(16, -40); ctx.lineTo(50, -30); ctx.lineTo(50, -6); ctx.lineTo(26, -10); ctx.lineTo(26, 46); ctx.lineTo(-26, 46); ctx.lineTo(-26, -10); ctx.lineTo(-50, -6); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); linea(0, -26, -10, 46, a * .6, 3); ctx.restore(); }

// 6 · La bandera y el viento: una bandera ondea, el viento corre y dos monjes señalan cada quien lo suyo; en m la escena se encoge y un perfil de cabeza gigante se traza alrededor.
G.f090_bandera = (u, d, m) => {
  const a = ap(u, .1), cab = eio(P_(u, m, m + .8)), k = lerp(1.3, .62, cab);
  ctx.save(); ctx.translate(lerp(0, 10, cab), lerp(0, -10, cab)); ctx.scale(k, k);
  const piso = 180;
  linea(-230, piso, 230, piso, a * .45, 3);
  // viento
  for (let i = 0; i < 5; i++) { const q = cic_(u, .9, i / 5), y = -150 + i * 30, x0 = -240 + q * 420; trazo([[x0, y], [x0 + 40, y - 6], [x0 + 80, y], [x0 + 110, y + 6]], 1, a * .45 * Math.sin(q * Math.PI), 3); }
  // mástil y bandera ondeando
  linea(-20, piso, -20, -170, a, 6); disco(-20, -176, 7, a);
  ctx.beginPath(); const n = 24, W = 170, Hh = 100, y0 = -165;
  for (let i = 0; i <= n; i++) { const x = -20 + i / n * W, y = y0 + Math.sin(u * 7 - i * .45) * 12 * (i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  for (let i = n; i >= 0; i--) { const x = -20 + i / n * W, y = y0 + Hh + Math.sin(u * 7 - i * .45) * 12 * (i / n); ctx.lineTo(x, y); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // los dos monjes discutiendo: cada uno señala lo suyo
  const turno = Math.floor(u * 2.2) % 2, disc = 1 - cab;
  f090_monje(-160, piso, 1.35, a, u, 0, 0, turno === 0 ? 1 * disc : .2);
  f090_monje(170, piso, 1.35, a, u, 0, 0, turno === 1 ? 1 * disc : .2);
  for (const [sx, t] of [[-160, 0], [170, 1]]) { const k2 = (turno === t ? 1 : 0) * disc; for (let i = 0; i < 3; i++) { const an = -Math.PI / 2 + (i - 1) * .5; linea(sx + Math.cos(an) * 46, piso - 150 + Math.sin(an) * 46, sx + Math.cos(an) * 64, piso - 150 + Math.sin(an) * 64, a * k2, 4); } }
  ctx.restore();
  // el perfil de la cabeza que lo contiene todo
  if (cab > 0) { const pts = [], C = [[-60, 270], [-150, 190], [-215, 40], [-200, -120], [-120, -235], [20, -260], [140, -200], [170, -110], [175, -60], [215, 0], [178, 22], [185, 55], [170, 80], [178, 105], [150, 135], [90, 150], [85, 270]];
    for (let i = 0; i < C.length - 1; i++) for (let j = 0; j < 6; j++) { const t = j / 6, p0 = C[Math.max(0, i - 1)], p1 = C[i], p2 = C[i + 1], p3 = C[Math.min(C.length - 1, i + 2)];
      const f = (q0, q1, q2, q3) => .5 * (2 * q1 + (-q0 + q2) * t + (2 * q0 - 5 * q1 + 4 * q2 - q3) * t * t + (-q0 + 3 * q1 - 3 * q2 + q3) * t * t * t); pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
    pts.push(C[C.length - 1]); trazo(pts, cab, a, 6);
    const brillo = ap(u, m + .8, .3); for (let i = 0; i < 2; i++) { const q = cic_(u, .5, i / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(0, -60, 120 + q * 60, 90 + q * 40, 0, 0, TAU_); ctx.strokeStyle = fg(brillo * .25 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
};

Object.assign(SON, {
  f090_mano: [['golpe', .12, .35], ['golpe', .32, .35], ['ojo', 'm', .35]],
  f090_puertas: [['tachar', .2, .3], ['cierre_metal', .4, .35], ['horno', .45, .3], ['campanilla', 'm', .35]],
  f090_cargar: [['pasos', .05, .3], ['burbujas', .2, .25], ['golpe_grave', 'm', .35]],
  f090_tazon: [['burbujas', .1, .25], ['gota', 'm', .3], ['campanilla', .9, .3]],
  f090_luna: [['pasos', .05, .3], ['papel', .45, .3], ['ascenso', 'm', .3]],
  f090_bandera: [['viento', .05, .3], ['ojo', 'm', .35]],
});
