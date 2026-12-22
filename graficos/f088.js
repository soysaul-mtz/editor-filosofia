// Gráficos de «7 ideas de Lao Tse que te cambian la mente» (serie filosofía, f088, 12 dic 2026).

// búfalo que camina (mira a la derecha), patas en y
function f088_bufalo(x, y, s, a, u, anda) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * 7) * .35 * anda;
  for (const [lx, ph] of [[-50, 0], [-30, 1], [40, 1], [60, 0]]) { const q = ph ? p : -p; linea(lx, -50, lx + Math.sin(q) * 20, 0, a, 6); }
  ctx.beginPath(); ctx.ellipse(0, -72, 82, 40, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const hb = Math.sin(u * 3.5) * 3 * anda; ctx.save(); ctx.translate(92, -74 + hb);
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 24, .3, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -20); ctx.quadraticCurveTo(-34, -46, -10, -56); ctx.moveTo(10, -18); ctx.quadraticCurveTo(30, -46, 6, -58); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  disco(10, -4, 4, a); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-80, -80); ctx.quadraticCurveTo(-104, -60 + Math.sin(u * 4) * 8, -98, -30); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
function f088_sentado(x, y, s, a, brazo = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lw = 5;
  disco(0, -92, 15, a); linea(0, -76, -4, -30, a, lw); linea(-4, -30, 26, -24, a, lw); linea(26, -24, 26, 6, a, lw);
  const an = lerp(.9, -.7, brazo); linea(-2, -64, -2 + Math.cos(an) * 40, -64 + Math.sin(an) * 40, a, lw);
  ctx.restore();
}

// 1 · El guardia de la frontera: Lao Tse llega en búfalo a la puerta; el guardia levanta la mano; en m se desenrolla el libro.
G.f088_frontera = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), piso = 200, llega = eio(P_(u, .05, m * .75)), alto = ap(u, m * .65, .25), libro = eio(P_(u, m + .1, m + .9)), letras = P_(u, m + .5, d * .95);
  linea(-250, piso, 250, piso, a * .45, 3);
  // la puerta de la frontera
  const gx = 140; for (const sx of [-1, 1]) { rr(gx + sx * 70 - 9, -40, 18, piso + 40, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); }
  linea(gx - 82, -20, gx + 82, -20, a, 6);
  ctx.beginPath(); ctx.moveTo(gx - 115, -70); ctx.quadraticCurveTo(gx - 90, -58, gx - 60, -62); ctx.lineTo(gx + 60, -62); ctx.quadraticCurveTo(gx + 90, -58, gx + 115, -70); ctx.lineTo(gx + 95, -44); ctx.lineTo(gx - 95, -44); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // el guardia con su lanza
  const gdx = gx + 30; monito(gdx, piso, { s: 1.3, a, brazos: 0 }); linea(gdx + 26, piso - 4, gdx + 26, piso - 160, a, 4); ctx.beginPath(); ctx.moveTo(gdx + 20, piso - 160); ctx.lineTo(gdx + 26, piso - 184); ctx.lineTo(gdx + 32, piso - 160); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  if (alto > 0) { const sh = [gdx, piso - 48 * 1.3]; linea(sh[0], sh[1], sh[0] - 40 * alto, sh[1] - 30 * alto, a, 5); aro(sh[0] - 44 * alto, sh[1] - 34 * alto, 8, a * alto, 4); }
  // Lao Tse en su búfalo
  const bx = lerp(-330, -110, llega), anda = llega < 1 ? 1 : 0;
  f088_bufalo(bx, piso, 1.05, a, u, anda);
  f088_sentado(bx - 10, piso - 108, 1.0, a, libro > 0 ? .4 : 0);
  // barba
  linea(bx - 4, piso - 192, bx + 2, piso - 172, a * .7, 3);
  // el libro (rollo) que se desenrolla entre los dos
  if (libro > 0) { const cx = -10, cy = -160, w = 300 * libro, h = 90;
    rr(cx - w / 2, cy - h / 2, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (const sx of [-1, 1]) { rr(cx + sx * w / 2 - 9, cy - h / 2 - 10, 18, h + 20, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
    const cols = Math.floor((w - 30) / 24); for (let i = 0; i < cols; i++) { const vis = clamp(letras * cols * 1.2 - i); for (let j = 0; j < 4; j++) { const x = cx + w / 2 - 28 - i * 24, y = cy - 30 + j * 20; linea(x - 6, y, x + 6, y + (hash(i, j) - .5) * 6, a * .75 * vis, 3); } }
    const br = ap(u, m + .9, .3); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, w / 2 + 20 + q * 40, h / 2 + 10 + q * 14, 0, 0, TAU_); ctx.strokeStyle = fg(br * .35 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 2 · Lo útil es el hueco: un vaso cuyo hueco se llena de agua; una casa por cuya puerta y ventana entra la luz y él entra.
G.f088_vacio = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), piso = 200, llena = eio(P_(u, .1 * d, .5 * d)), casa = ap(u, .4 * d, .3), luz = ap(u, .55 * d, .4), entra = eio(P_(u, .6 * d, .95 * d));
  linea(-250, piso, 250, piso, a * .45, 3);
  // el vaso
  const vx = -125, top = 0, bot = piso; const forma = () => { ctx.beginPath(); ctx.moveTo(vx - 78, top); ctx.lineTo(vx - 56, bot); ctx.lineTo(vx + 56, bot); ctx.lineTo(vx + 78, top); };
  ctx.save(); forma(); ctx.closePath(); ctx.clip(); const ny = lerp(bot, top + 30, llena) + Math.sin(u * 4) * 3 * llena;
  ctx.beginPath(); ctx.moveTo(vx - 90, ny); for (let i = 0; i <= 20; i++) ctx.lineTo(vx - 90 + i * 9, ny + Math.sin(u * 5 + i * .7) * 4); ctx.lineTo(vx + 90, bot); ctx.lineTo(vx - 90, bot); ctx.closePath(); ctx.fillStyle = fg(.25 * a); ctx.fill();
  const hue = .1 + .08 * Math.sin(u * 3); ctx.fillStyle = fg(hue * a * (1 - llena)); ctx.fillRect(vx - 90, top, 180, ny - top); ctx.restore();
  forma(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
  // chorro
  const ch = entre(u, .08 * d, .5 * d, .15); if (ch > 0) { linea(vx, -170, vx, ny, a * ch * .7, 7); for (let i = 0; i < 6; i++) { const q = cic_(u, 2.4, i / 6); disco(vx + Math.sin(i * 3) * 4, lerp(-170, ny, q), 4, a * ch); } }
  // la casa
  const hx = 120; if (casa > 0) { const al = a * casa;
    ctx.beginPath(); ctx.moveTo(hx - 105, piso); ctx.lineTo(hx - 105, 20); ctx.lineTo(hx, -70); ctx.lineTo(hx + 105, 20); ctx.lineTo(hx + 105, piso); ctx.strokeStyle = fg(al); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
    // huecos: puerta y ventana, con luz
    rr(hx - 70, 100, 56, piso - 100, 4); ctx.fillStyle = fg((.12 + .35 * luz + .05 * Math.sin(u * 5)) * a); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
    rr(hx + 22, 50, 56, 56, 4); ctx.fillStyle = fg((.12 + .35 * luz + .05 * Math.sin(u * 5 + 1)) * a); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); linea(hx + 50, 50, hx + 50, 106, al, 3); linea(hx + 22, 78, hx + 78, 78, al, 3);
    if (luz > 0) { ctx.beginPath(); ctx.moveTo(hx + 22, 50); ctx.lineTo(hx + 78, 50); ctx.lineTo(hx + 150, 0); ctx.lineTo(hx + 150, -60); ctx.closePath(); ctx.fillStyle = fg(.06 * luz); ctx.fill();
      for (let i = 0; i < 5; i++) { const q = cic_(u, .5, i / 5); disco(hx + 60 + q * 80, 60 - q * 90 + Math.sin(i * 7) * 15, 2.5, luz * .7 * Math.sin(q * Math.PI)); } }
    // él entra por la puerta
    if (entra < 1) { const px = lerp(hx - 180, hx - 42, entra), sal_ = 1 - ap(u, .92 * d, .1); ctx.save(); ctx.translate(px, piso); ctx.scale(1.15, 1.15); const p = Math.sin(u * 8) * .4 * (entra > 0 && entra < 1 ? 1 : 0); disco(0, -74, 15, al * sal_); linea(0, -58, 0, -24, al * sal_, 5); linea(0, -24, Math.sin(p) * 24, 0, al * sal_, 5); linea(0, -24, -Math.sin(p) * 24, 0, al * sal_, 5); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 3 · Wu wei: un bote rema contra la corriente y no avanza; en m deja el remo, se voltea y la corriente lo lleva tranquilo.
G.f088_wuwei = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); ctx.translate(0, -25); try {
  const a = ap(u, .1), suelta = eio(P_(u, m, m + .6)), vel = lerp(160, 90, suelta);
  // río: líneas onduladas que corren a la derecha
  for (let r = 0; r < 6; r++) { const y = 40 + r * 34, off = (u * vel * (1 + r * .08)) % 120; for (let k = -1; k < 5; k++) { const x0 = -260 + k * 120 + off, w = 60 + 20 * hash(r, k); if (x0 > 250) continue;
      const pts = []; for (let j = 0; j <= 10; j++) { const x = x0 + j * w / 10; pts.push([Math.min(250, x), y + Math.sin(x * .05 + u * 2) * 4]); } trazo(pts, 1, a * (.25 + .1 * (r % 2)), 3); } }
  // el bote: antes de m mira a la izquierda (contra), luego gira a la derecha
  const dir = lerp(-1, 1, suelta), bx = lerp(-10, 60, eio(P_(u, m + .2, d))) + (1 - suelta) * Math.sin(u * 18) * 3, by = 20 + Math.sin(u * 2.5) * 5;
  ctx.save(); ctx.translate(bx, by); ctx.scale(Math.abs(dir) < .03 ? .03 : dir, 1); ctx.rotate(Math.sin(u * 2.5) * .04);
  ctx.beginPath(); ctx.moveTo(-120, -10); ctx.lineTo(120, -10); ctx.quadraticCurveTo(100, 40, 60, 40); ctx.lineTo(-80, 40); ctx.quadraticCurveTo(-110, 30, -120, -10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // remero
  const rema = (1 - suelta), rw = Math.sin(u * 12) * rema, s = 1.25;
  ctx.save(); ctx.translate(10, -10); ctx.scale(s, s); disco(0, -74, 15, a); linea(0, -58, -4 * rema, -24, a, 5); linea(-4 * rema, -24, 20, -16, a, 5); linea(20, -16, 20, 0, a, 5);
  if (rema > .05) { const hx = -34 + rw * 16, hy = -44; linea(0, -50, hx, hy, a, 5); linea(hx + 30, hy - 30, hx - 50, hy + 70, a * rema, 5); ctx.beginPath(); ctx.ellipse(hx - 56, hy + 82, 8, 18, -.6, 0, TAU_); ctx.strokeStyle = fg(a * rema); ctx.lineWidth = 4; ctx.stroke(); }
  else { linea(0, -50, -24, -60, a, 5); linea(0, -50, 24, -60, a, 5); }
  ctx.restore();
  // gotas de sudor mientras rema
  if (rema > .1) for (let i = 0; i < 3; i++) { const q = cic_(u, 1.6, i / 3); disco(40 + i * 8, -120 + q * 30, 3.5, a * rema * (1 - q)); }
  ctx.restore();
  // flechas de la corriente (empujan en contra antes de m)
  for (let i = 0; i < 2; i++) { const q = cic_(u, .9, i / 2); flecha(-200 + q * 120, 140 + i * 40, -140 + q * 120, 140 + i * 40, 1, a * .5 * Math.sin(q * Math.PI) * (1 - suelta), 4); }
  // remate: calma
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(bx, by + 40, 120 + q * 90, 20 + q * 16, 0, 0, TAU_); ctx.strokeStyle = fg(suelta * .35 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · De puntillas: con corona y sobre zancos que crecen, se tambalea más y más; en m+ se cae; queda sentado y mareado.
G.f088_puntillas = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .1), piso = 185, h = lerp(10, 120, eio(P_(u, .1, m))), wob = Math.sin(u * 5) * lerp(.04, .2, P_(u, .2, m + .3)), cae = ei(P_(u, m + .3, m + .75)), mareo = ap(u, m + .75, .2);
  linea(-240, piso, 240, piso, a * .45, 3);
  if (mareo < 1) { ctx.save(); ctx.translate(0, piso); ctx.rotate(wob * (1 - cae) + cae * 1.45); ctx.globalAlpha = 1 - mareo;
    linea(-10, 0, -10, -h, a, 5); linea(10, 0, 10, -h, a, 5); linea(-22, -h * .4, -10, -h * .4, a, 4); linea(22, -h * .4, 10, -h * .4, a, 4);
    monito(0, -h, { s: 1.4, a, brazos: .6 + .3 * Math.sin(u * 9) });
    const cy = -h - 74 * 1.4 - 24; ctx.beginPath(); ctx.moveTo(-20, cy + 6); ctx.lineTo(-20, cy - 14); ctx.lineTo(-10, cy - 2); ctx.lineTo(0, cy - 18); ctx.lineTo(10, cy - 2); ctx.lineTo(20, cy - 14); ctx.lineTo(20, cy + 6); ctx.closePath(); ctx.fillStyle = fg(.85 * a); ctx.fill();
    ctx.restore(); }
  // líneas de tambaleo
  if (cae < .2) for (const sx of [-1, 1]) { const k = Math.abs(wob) * 4; aro(sx * 6, piso - h - 60, 70, a * clamp(k) * .5, 3, sx > 0 ? -.6 : Math.PI - .6 + 0, sx > 0 ? .6 : Math.PI + .6); }
  // después: sentado en el piso, mareado, con la corona tirada
  if (mareo > 0) { ctx.save(); ctx.translate(-20, piso); ctx.scale(1.4, 1.4); ctx.globalAlpha = mareo; disco(0, -62, 15, a); linea(0, -46, -4, -14, a, 5); linea(-4, -14, 34, -14, a, 5); linea(34, -14, 40, 0, a, 5); linea(-2, -38, -26, -10, a, 5); linea(-2, -38, 24, -20, a, 5); ctx.restore();
    for (let i = 0; i < 4; i++) { const an = u * 4 + i * TAU_ / 4; T('*', -20 + Math.cos(an) * 40, piso - 125 + Math.sin(an) * 12, { z: 40, w: 800, a: mareo * .9 }); }
    ctx.save(); ctx.translate(140, piso - 8); ctx.rotate(.4); ctx.beginPath(); ctx.moveTo(-20, 6); ctx.lineTo(-20, -14); ctx.lineTo(-10, -2); ctx.lineTo(0, -18); ctx.lineTo(10, -2); ctx.lineTo(20, -14); ctx.lineTo(20, 6); ctx.closePath(); ctx.fillStyle = fg(.85 * mareo); ctx.fill(); ctx.restore();
    linea(-120, piso - 4, 60, piso - 10, a * mareo, 5); linea(-110, piso - 14, 70, piso - 4, a * mareo, 5); }
  } finally { ctx.restore(); }
};

// 5 · El que sabe no habla: uno habla sin parar (globo lleno de garabatos) y su cabeza está vacía; el otro calla y su foco brilla.
G.f088_habla = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), piso = 210, rem = ap(u, .5 * d, .3);
  linea(-240, piso, 240, piso, a * .45, 3);
  // el que habla
  const hx = -130; monito(hx, piso, { s: 1.5, a, brazos: .4 + .4 * Math.sin(u * 10), inc: Math.sin(u * 7) * .05 });
  const bw = 210 + 10 * Math.sin(u * 8); rr(hx - 80, -170, bw, 150, 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx - 20, -20); ctx.lineTo(hx - 10, 40); ctx.lineTo(hx + 20, -20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  for (let r = 0; r < 4; r++) { const pts = []; for (let i = 0; i <= 24; i++) pts.push([hx - 60 + i * 7.5 * (bw - 40) / 180, -140 + r * 32 + Math.sin(i * 1.7 + u * 14 + r) * 7]); trazo(pts, 1, a * .7, 3); }
  // su cabeza: hueca (punteada) al remate
  const hy = piso - 74 * 1.5; aro(hx, hy - 50, 30, a * rem * .8, 3, 0, TAU_, [5, 7]); T('?', hx, hy - 50, { z: 34, w: 800, a: a * rem * .8 });
  // el que sabe: calla, foco que brilla
  const sx = 140; monito(sx, piso, { s: 1.5, a });
  foco(sx, -50, 1.5 + .3 * rem, a, .5 + rem * .5 + .2 * Math.sin(u * 4));
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(sx, -50, 60 + q * 70, rem * .45 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 6 · El pez pequeño: un pescadito en el sartén, chisporroteando; en m entra la espátula, lo mueve de más y se deshace.
G.f088_pez = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), cx = -30, cy = 80, mueve = ap(u, m, .2), rompe = eio(P_(u, m + .5, m + 1.1));
  // vapor
  for (let i = 0; i < 4; i++) { const q = cic_(u, .5, i / 4), x = cx - 90 + i * 60 + Math.sin(q * 6 + i) * 12; trazo([[x, cy - 40 - q * 140], [x + 10, cy - 70 - q * 140], [x, cy - 100 - q * 140]], 1, a * .4 * Math.sin(q * Math.PI), 3); }
  // sartén
  ctx.save(); ctx.translate(cx + 170, cy); ctx.rotate(-.15); rr(0, -14, 150, 28, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.ellipse(cx, cy + 14, 190, 100, 0, 0, Math.PI); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, 190, 90, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, 160, 70, 0, 0, TAU_); ctx.strokeStyle = fg(a * .3); ctx.lineWidth = 2.5; ctx.stroke();
  // burbujas de aceite
  for (let i = 0; i < 10; i++) { const q = cic_(u, 1.3, hash(i, 1)), x = cx + (hash(i, 2) - .5) * 260, y = cy + (hash(i, 3) - .5) * 100; aro(x, y, 3 + q * 7, a * .5 * (1 - q), 2.5); }
  // el pescado: entero o en pedazos
  const sac = mueve * (1 - rompe * .5) * Math.sin(u * 22) * 12;
  if (rompe < 1) pez(cx + sac, cy + Math.sin(u * 3) * 2, Math.sin(u * 22) * .2 * mueve, 1.35, a * (1 - rompe));
  if (rompe > 0) for (let i = 0; i < 7; i++) { const an = i / 7 * TAU_ + .3, r = rompe * (50 + hash(i, 4) * 50), x = cx + Math.cos(an) * r * 1.4 + Math.sin(u * 20 + i) * 4 * mueve, y = cy + Math.sin(an) * r * .5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(i + rompe * 2); ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(10, -12); ctx.lineTo(16, 6); ctx.lineTo(-6, 12); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * rompe); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); }
  // espátula: entra en m y menea
  if (mueve > 0) { const ex = cx + 40 + Math.sin(u * 14) * 70, ey = cy - 20; ctx.save(); ctx.translate(ex, ey); ctx.rotate(-.9 + Math.sin(u * 14) * .25);
    linea(0, -40, 0, -230 * mueve, a, 6); rr(-24, -40, 48, 60, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); for (let i = -1; i <= 1; i++) linea(i * 12, -30, i * 12, 10, a * .6, 3); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 7 · El mejor líder: la gente pone los bloques y arma la casa; el líder se queda atrás; al terminar todos festejan y él se desvanece contento.
G.f088_lider = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 195, fin = .62 * d, fest = ap(u, fin, .3);
  linea(-250, piso, 250, piso, a * .45, 3);
  // bloques
  const bw = 60, bh = 40, filas = [[-90, -30, 30, 90], [-60, 0, 60], [-30, 30]], cx = -20;
  let n = 0; const tot = 9;
  filas.forEach((f, r) => f.forEach((x) => { const t0 = .08 * d + n * (fin - .08 * d - .4) / tot, q = eio(P_(u, t0, t0 + .35)); n++; if (q <= 0) return;
    const y = piso - (r + 1) * bh, yy = lerp(-190, y, q); rr(cx + x - bw / 2 + 2, yy, bw - 4, bh - 4, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); }));
  const techo = eio(P_(u, fin - .4, fin)); if (techo > 0) { const y = lerp(-200, piso - 3 * bh, techo); ctx.beginPath(); ctx.moveTo(cx - 90, y); ctx.lineTo(cx, y - 70); ctx.lineTo(cx + 90, y); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); }
  // la gente
  const xs = [-215, -165, 135, 185]; xs.forEach((x, i) => { const salta = fest * Math.abs(Math.sin(u * 7 + i)) * 22; monito(x, piso - salta, { s: 1.15, a, brazos: fest > 0 ? 1 : .3 + .3 * Math.sin(u * 6 + i), inc: (1 - fest) * Math.sin(u * 4 + i) * .06 }); });
  // el líder: atrás, punteado, se desvanece al final
  const lx = 230, la = a * (1 - .7 * ap(u, fin + .4, .6)); ctx.save(); ctx.translate(lx, piso - 80); ctx.scale(.9, .9); disco(0, -74, 15, la * .7); linea(0, -58, 0, -24, la * .7, 4, [6, 6]); linea(0, -24, -13, 0, la * .7, 4, [6, 6]); linea(0, -24, 13, 0, la * .7, 4, [6, 6]); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(lx, piso - 150, 30 + q * 40, la * .4 * (1 - q), 3); }
  // festejo: chispas sobre la casa
  if (fest > 0) for (let i = 0; i < 10; i++) { const q = cic_(u, .8, hash(i, 2)), an = hash(i, 3) * TAU_; disco(cx + Math.cos(an) * (40 + q * 120), piso - 200 + Math.sin(an) * (20 + q * 80) - q * 30, 3.5, fest * .7 * (1 - q)); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f088_frontera: [['pasos', .05, .3], ['papel', 'm', .4], ['campanilla', .85, .3]],
  f088_vacio: [['gota', .12, .3], ['burbujas', .25, .25], ['puerta', .62, .3]],
  f088_wuwei: [['gota', .1, .25], ['gota', .3, .25], ['viento', 'm', .3]],
  f088_puntillas: [['resorte', .2, .3], ['caida', .7, .35], ['golpe', .85, .35]],
  f088_habla: [['teclear', .05, .25], ['encendido', .5, .35]],
  f088_pez: [['burbujas', .05, .3], ['metal', 'm', .3], ['rasgar', .8, .35]],
  f088_lider: [['caja', .2, .3], ['caja', .45, .3], ['aplausos', .65, .35]],
});
