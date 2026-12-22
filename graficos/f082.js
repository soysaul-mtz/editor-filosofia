// Gráficos de «7 ideas de Séneca que NO conoces» (serie filosofía, f082, 12 dic 2026).

// helper: monito sentado en el piso (pies en y), mirando a la derecha
function f082_sentado(x, y, s, a, lw = 5) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  disco(0, -92, 15, a); linea(0, -76, -4, -30, a, lw); linea(-4, -30, 30, -30, a, lw); linea(30, -30, 34, 0, a, lw);
  linea(-2, -64, 28, -38, a, lw); ctx.restore();
}
// helper: monito que camina (piernas y brazos se mueven)
function f082_camina(x, y, s, a, u, vel = 8) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = Math.sin(u * vel) * .45, lw = 5;
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw);
  linea(0, -24, Math.sin(p) * 26, -24 + Math.cos(p) * 24, a, lw); linea(0, -24, Math.sin(-p) * 26, -24 + Math.cos(-p) * 24, a, lw);
  linea(0, -48, Math.sin(-p) * 22, -48 + Math.cos(-p) * 20, a, lw); linea(0, -48, Math.sin(p) * 22, -48 + Math.cos(p) * 20, a, lw);
  ctx.restore();
}

// 1 · La vida no es corta: un reloj de arena con hoyos por donde se tira la arena; «bien usada» → se tapan y la arena llena abajo.
G.f082_corta = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), tapa = eo(P_(u, m, m + .35)), llena = eio(P_(u, m + .1, d * .95)), piso = 236;
  const forma = () => { ctx.beginPath(); ctx.moveTo(-100, -205); ctx.bezierCurveTo(-100, -90, -14, -52, -14, -10); ctx.lineTo(-14, 10); ctx.bezierCurveTo(-14, 52, -100, 90, -100, 205);
    ctx.lineTo(100, 205); ctx.bezierCurveTo(100, 90, 14, 52, 14, 10); ctx.lineTo(14, -10); ctx.bezierCurveTo(14, -52, 100, -90, 100, -205); ctx.closePath(); };
  // arena (recortada dentro del vidrio)
  const yTop = lerp(-150, -40, eio(P_(u, .1, d))), hAb = lerp(14, 34, P_(u, .1, m)) + llena * 120;
  ctx.save(); forma(); ctx.clip();
  ctx.fillStyle = fg(.32 * a); ctx.fillRect(-110, yTop, 220, -8 - yTop);
  ctx.beginPath(); ctx.moveTo(-110, 206); ctx.quadraticCurveTo(0, 206 - hAb * 2, 110, 206); ctx.closePath(); ctx.fillStyle = fg((.28 + llena * .08) * a); ctx.fill();
  ctx.restore();
  // chorrito por el cuello
  for (let i = 0; i < 6; i++) { const q = cic_(u, 2.2, i / 6), y = lerp(-8, 206 - hAb, q); disco(Math.sin(i * 3 + u * 9) * 2, y, 3.5, a * .9); }
  forma(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(-125, -222, 250, 18, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(-125, 204, 250, 18, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // hoyos en el vidrio de arriba: la arena se tira afuera (tiempo perdido)
  const hoyos = [[-84, -138, -1], [80, -120, 1], [-66, -92, -1]];
  hoyos.forEach(([hx, hy, sd], j) => {
    const sale = ap(u, .3 + j * .25, .2) * (1 - tapa);
    for (let i = 0; i < 9; i++) { const q = cic_(u, 1.3, i / 9 + j * .3), x = hx + sd * q * (70 + j * 18), y = hy + q * q * (piso - hy); disco(x, y, 4, sale * (1 - pr(q, .9, 1))); }
    // montoncito de arena tirada en el piso
    const mont = clamp(P_(u, .4 + j * .25, m) * 1.2) * 16, px = hx + sd * (70 + j * 18);
    if (mont > 1) { ctx.beginPath(); ctx.moveTo(px - 30, piso + 2); ctx.quadraticCurveTo(px, piso - mont * 2, px + 30, piso + 2); ctx.fillStyle = fg(.35 * a); ctx.fill(); }
    aro(hx, hy, 7, a * ap(u, .3 + j * .25, .2), 3);
    // parche que tapa
    if (tapa > 0) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(sd * .5); ctx.scale(tapa, tapa); rr(-17, -11, 34, 22, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.85 * a); ctx.fill(); ctx.restore(); }
  });
  linea(-260, piso + 4, 260, piso + 4, a * .45, 3);
  // remate: la arena de abajo late
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, 160, 60 + q * 110, llena * .45 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 2 · Ningún viento a favor: el barco gira sin rumbo con vientos de todos lados; en m aparece el faro y todos los vientos empujan hacia él.
G.f082_viento = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.36, 1.36); try {
  const a = ap(u, .1), rumbo = eio(P_(u, m, m + .5)), wy = 120;
  // el viento: cambia de dirección cada 0.6 s; luego todo hacia la derecha
  const k = Math.floor(u / .6), f = eio(clamp((u / .6 - k) * 2.5)), an0 = hash(k, 7) * TAU_, an1 = hash(k + 1, 7) * TAU_;
  const anCaos = lerp(an0, an0 + (((an1 - an0 + Math.PI) % TAU_ + TAU_) % TAU_ - Math.PI), f), an = lerp(anCaos, 0, rumbo);
  const ca = Math.cos(an), sa = Math.sin(an);
  for (let i = 0; i < 6; i++) { const q = cic_(u, 1.1, i / 6 + hash(i, 2) * .3), off = (i - 2.5) * 62, along = lerp(-300, 300, q), x = along * ca - off * sa, y = -40 + along * sa + off * ca, L = 70;
    if (Math.abs(x) < 200 && y > -175 && y < wy - 20) flecha(x - ca * L, y - sa * L, x, y, 1, a * .55 * Math.sin(q * Math.PI), 4); }
  // el mar
  for (let j = 0; j < 3; j++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -200 + i * 10; pts.push([x, wy + 18 + j * 34 + Math.sin(x / 30 + u * 3 + j * 2) * 7]); } trazo(pts, 1, a * (.75 - j * .2), 3); }
  // el faro (en m)
  const fa = ap(u, m, .35), fx = 160, fb = wy + 10;
  if (fa > 0) {
    ctx.save(); ctx.translate(fx, fb); ctx.scale(1, back(fa));
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-18, -170); ctx.lineTo(18, -170); ctx.lineTo(30, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(fa); ctx.lineWidth = 5; ctx.stroke();
    for (let i = 1; i < 4; i++) linea(-30 + i * 3, -i * 42, 30 - i * 3, -i * 42, fa * .6, 3);
    rr(-22, -205, 44, 35, 6); ctx.strokeStyle = fg(fa); ctx.lineWidth = 4; ctx.stroke(); disco(0, -188, 9, fa);
    ctx.restore();
    const bAn = Math.PI + Math.sin(u * 2.2) * .5; for (const s of [-1, 1]) linea(fx, fb - 188, fx + Math.cos(bAn + s * .14) * 150, fb - 188 + Math.sin(bAn + s * .14) * 150, fa * .35, 3);
  }
  // el barco: antes da vueltas, luego avanza al faro
  const bx = lerp(-60, 0, eio(P_(u, m + .2, d))), roll = Math.sin(u * 2.6) * .08 * (1 - rumbo) + Math.sin(u * 3) * .03, dir = lerp(Math.cos(u * 2.4), 1, rumbo), by = wy + 8 + Math.sin(u * 3) * 4;
  if (rumbo > 0) trazo([[bx + 70, by - 10], [fx - 40, by - 10]], eo(P_(u, m + .1, m + .6)), a * .5, 3);
  ctx.save(); ctx.translate(bx, by); ctx.rotate(roll);
  ctx.beginPath(); ctx.moveTo(-85, -14); ctx.lineTo(85, -14); ctx.lineTo(60, 22); ctx.lineTo(-60, 22); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(0, -14, 0, -190, a, 5);
  const inf = lerp(.3, 1, rumbo), sw = 110 * dir;
  ctx.beginPath(); ctx.moveTo(4 * Math.sign(dir || 1), -182); ctx.quadraticCurveTo(sw * (.55 + .25 * inf), -110, sw, -32); ctx.lineTo(4 * Math.sign(dir || 1), -32); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.1 + .2 * rumbo) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.restore();
  // la duda (antes de m)
  T('?', bx, -192 + Math.sin(u * 4) * 5, { z: 64, w: 800, a: a * (1 - rumbo) * ap(u, .4, .3) });
  } finally { ctx.restore(); }
};

// 3 · La ira se cura esperando: la olla hierve con cara de enojo y el reloj corre; en m se apaga el fuego y se calma.
G.f082_ira = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), calor = lerp(1, .55, eio(P_(u, .3, m))) * (1 - eio(P_(u, m, m + .8))) + .06, base = 190;
  // reloj que corre
  reloj(-185, -165, 50, u * 7, a * .9, 4);
  // fuego
  for (let i = 0; i < 5; i++) { const x = -80 + i * 40, h = (30 + 38 * calor) * (1 + .25 * Math.sin(u * 14 + i * 2)), w = 16 + 6 * calor;
    ctx.beginPath(); ctx.moveTo(x - w, base + 22); ctx.bezierCurveTo(x - w, base + 22 - h * .5, x, base + 22 - h * .7, x + Math.sin(u * 9 + i) * 4, base + 22 - h); ctx.bezierCurveTo(x, base + 22 - h * .6, x + w, base + 22 - h * .5, x + w, base + 22); ctx.closePath(); ctx.fillStyle = fg((.25 + .5 * calor) * a); ctx.fill(); }
  linea(-140, base + 24, 140, base + 24, a * .5, 4);
  // la olla
  const tiembla = Math.sin(u * 40) * 3 * Math.max(0, calor - .3);
  ctx.save(); ctx.translate(tiembla, 0);
  rr(-130, -10, 260, 160, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (const s of [-1, 1]) { rr(s > 0 ? 128 : -158, 20, 30, 16, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); }
  // cara: cejas enojadas → tranquilas
  const enojo = clamp((calor - .1) / .9);
  for (const s of [-1, 1]) { disco(s * 48, 70, 9, a); linea(s * 72, 38 - 14 * enojo, s * 26, 38 + 10 * enojo, a, 5); }
  ctx.beginPath(); ctx.moveTo(-34, 112); ctx.quadraticCurveTo(0, 112 + lerp(14, -16, enojo), 34, 112); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // tapa que brinca
  const salto = Math.max(0, Math.sin(u * 18)) * 16 * Math.max(0, calor - .25), ladeo = Math.sin(u * 11) * .08 * Math.max(0, calor - .25);
  ctx.save(); ctx.translate(0, -12 - salto); ctx.rotate(ladeo); ctx.beginPath(); ctx.ellipse(0, 0, 140, 20, 0, Math.PI, TAU_); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(-18, -34, 36, 16, 6); ctx.stroke(); ctx.restore();
  ctx.restore();
  // vapor: mucho y agitado → un hilito tranquilo
  const nv = 5; for (let i = 0; i < nv; i++) { const q = cic_(u, .9 + calor * .8, i / nv), x0 = -90 + i * 45, al = a * (i === 2 ? .7 : calor) * Math.sin(q * Math.PI); const pts = []; for (let j = 0; j <= 12; j++) { const t = j / 12; pts.push([x0 + Math.sin(t * 6 + u * 5 + i) * (8 + 14 * calor), -40 - q * 120 - t * 70]); } trazo(pts, 1, al * .8, 4); }
  } finally { ctx.restore(); }
};

// 4 · Pobre es quien desea más: un vasito lleno (tiene poco y le alcanza) junto a un frasco que crece más rápido de lo que se llena.
G.f082_pobre = (u, d) => {
  ctx.save(); ctx.scale(1.24, 1.24); try {
  const a = ap(u, .1), piso = 212, tr = d * .62, crece = eio(P_(u, .2, d)), br = ap(u, tr, .3);
  linea(-220, piso, 220, piso, a * .45, 3);
  // el vasito: lleno hasta el borde
  const cx = -150, cw = 100, ch = 140;
  ctx.beginPath(); ctx.moveTo(cx - cw / 2, piso - ch); ctx.lineTo(cx - cw / 2 + 10, piso); ctx.lineTo(cx + cw / 2 - 10, piso); ctx.lineTo(cx + cw / 2, piso - ch); ctx.fillStyle = fg((.35 + .25 * br) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(cx - cw / 2 + 4, piso - ch + 6 + Math.sin(u * 3) * 2, cx + cw / 2 - 4, piso - ch + 6 - Math.sin(u * 3) * 2, a, 3);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(cx, piso - ch / 2, 85 + q * 50, br * .45 * (1 - q), 3); }
  palomita(cx, piso - ch - 70, 28, P_(u, tr, tr + .35), a, 7);
  // el frasco: se llena, pero crece más rápido
  const jx = 95, jw = lerp(140, 200, crece), jh = lerp(200, 420, crece), nivel = lerp(80, 115, crece) + 8 * Math.sin(u * 4);
  const top = piso - jh;
  ctx.fillStyle = fg(.3 * a); ctx.fillRect(jx - jw / 2 + 5, piso - nivel, jw - 10, nivel - 3);
  rr(jx - jw / 2, top, jw, jh, 18); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(jx - jw / 2 - 8, top, jx + jw / 2 + 8, top, a, 5);
  // lo que le cae: un chorro desde arriba
  const sy = Math.max(-222, top - 60);
  for (let i = 0; i < 7; i++) { const q = cic_(u, 2.4, i / 7); disco(jx + Math.sin(i * 5) * 3, lerp(sy, piso - nivel, q), 5, a * .85); }
  // las ganas de más: flechas hacia arriba en los bordes
  for (const s of [-1, 1]) { const q = cic_(u, 1.1, s > 0 ? .5 : 0); flecha(jx + s * (jw / 2 + 26), top + 80 - q * 30 + 30, jx + s * (jw / 2 + 26), top + 20 - q * 30 + 30, 1, a * .7 * Math.sin(q * Math.PI), 4); }
  T('+', jx, piso - nivel - 60 - (u * 40) % 40, { z: 54, w: 800, a: a * .5 * br });
  } finally { ctx.restore(); }
};

// 5 · Ensaya la pobreza: sentado con pan y agua, los días del calendario pasan y una pesa enorme lo amenaza; en m la pesa se desinfla en una pluma y él se para.
G.f082_ensaya = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 200, alivio = eio(P_(u, m, m + .5)), para = ap(u, m + .35, .3);
  linea(-210, piso, 210, piso, a * .45, 3);
  // calendario con hojas que pasan
  const kx = -150, ky = -130, dia = Math.min(3, 1 + Math.floor(P_(u, .3, m) * 3));
  rr(kx - 55, ky - 55, 110, 110, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(kx - 55, ky - 25, kx + 55, ky - 25, a, 4);
  for (const s of [-1, 1]) linea(kx + s * 25, ky - 68, kx + s * 25, ky - 42, a, 5);
  T('DÍA ' + dia, kx, ky + 20, { f: 'mono', z: 26, w: 700, a });
  const hoja = cic_(u * (u < m ? 1 : 0), 1 / Math.max(.4, m / 3)); if (u < m && hoja > .75) { const q = (hoja - .75) / .25; ctx.save(); ctx.translate(kx, ky - 25); ctx.scale(1, 1 - q); rr(-55, 0, 110, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  // pan y jarra
  ctx.beginPath(); ctx.ellipse(85, piso - 18, 40, 18, 0, Math.PI, TAU_); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 3; i++) linea(68 + i * 16, piso - 30, 76 + i * 16, piso - 22, a * .6, 2.5);
  rr(138, piso - 70, 44, 70, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); aro(184, piso - 40, 14, a, 4, -1.4, 1.4); ctx.fillStyle = fg(.3 * a); ctx.fillRect(142, piso - 40 + Math.sin(u * 3) * 2, 36, 36 - Math.sin(u * 3) * 2);
  // él: sentado → parado y ligero
  const mx = -30;
  f082_sentado(mx, piso, 1.5, a * (1 - para));
  if (para > 0) { monito(mx + 10, piso, { s: 1.6 * back(para), a: para, brazos: .9 }); for (let i = 0; i < 8; i++) { const an = -Math.PI / 2 + (i - 3.5) * .3; linea(mx + 10 + Math.cos(an) * 150, piso - 80 + Math.sin(an) * 120, mx + 10 + Math.cos(an) * 172, piso - 80 + Math.sin(an) * 138, para * .55, 3); } }
  // la pesa que amenaza → pluma
  const px = 70, py = -100 + Math.sin(u * 2.2) * 10 + lerp(0, 25, P_(u, .2, m)), s = lerp(1, 0, alivio);
  if (s > .02) { ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.rotate(Math.sin(u * 2.2) * .05);
    aro(0, -82, 26, a, 6, Math.PI, TAU_); ctx.beginPath(); ctx.moveTo(-60, -80); ctx.lineTo(60, -80); ctx.lineTo(85, 40); ctx.lineTo(-85, 40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
    T('KG', 0, -14, { f: 'mono', z: 40, w: 800, a }); ctx.restore();
    linea(px, py - 110 * s, px, -212, a * .4 * s, 3, [8, 8]); }
  const pl = ap(u, m + .15, .3);
  if (pl > 0) { const q = P_(u, m + .15, d), x = px + Math.sin(q * 9) * 50, y = lerp(py - 20, -40, q); ctx.save(); ctx.translate(x, y); ctx.rotate(-.6 + Math.sin(q * 9) * .4);
    ctx.beginPath(); ctx.moveTo(0, -50); ctx.quadraticCurveTo(26, -10, 0, 50); ctx.quadraticCurveTo(-26, -10, 0, -50); ctx.closePath(); ctx.fillStyle = fg(.15 * pl); ctx.fill(); ctx.strokeStyle = fg(pl); ctx.lineWidth = 4; ctx.stroke();
    linea(0, -40, 0, 66, pl, 3); for (let i = 0; i < 5; i++) { linea(0, -30 + i * 16, 14, -40 + i * 16, pl * .5, 2); linea(0, -30 + i * 16, -14, -40 + i * 16, pl * .5, 2); } ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Viajar no te cura: camina por paisajes que pasan (palmera, pirámide, ciudad, montañas) y la nube negra lo sigue; en m la nube se vuelve sol.
G.f082_viajar = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), piso = 200, sol = eio(P_(u, m, m + .6)), off = u * 150;
  ctx.save(); ctx.beginPath(); ctx.rect(-270, -270, 540, 520); ctx.clip();
  linea(-270, piso, 270, piso, a * .6, 4);
  for (let i = 0; i < 9; i++) {
    let x = i * 190 - off; x = ((x + 500) % 1520 + 1520) % 1520 - 500; if (x < -380 || x > 380) continue; const tipo = i % 4;
    ctx.save(); ctx.translate(x, piso); ctx.strokeStyle = fg(a * .75); ctx.lineWidth = 4; ctx.lineJoin = 'round';
    if (tipo === 0) { ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-2, -80, 10, -150); ctx.stroke(); for (let k = 0; k < 5; k++) { const an = -2.9 + k * .62; ctx.beginPath(); ctx.moveTo(10, -150); ctx.quadraticCurveTo(10 + Math.cos(an) * 40, -150 + Math.sin(an) * 40 - 14, 10 + Math.cos(an) * 70, -150 + Math.sin(an) * 50 + 22); ctx.stroke(); } }
    else if (tipo === 1) { ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(0, -140); ctx.lineTo(110, 0); ctx.stroke(); for (let k = 1; k < 4; k++) linea(-110 + k * 27, -k * 35, 110 - k * 27, -k * 35, a * .4, 2); }
    else if (tipo === 2) { [[-70, 110], [-25, 170], [25, 130], [65, 90]].forEach(([bx, bh]) => { rr(bx - 22, -bh, 44, bh, 3); ctx.stroke(); for (let r = 0; r < bh / 34 - 1; r++) for (const c of [-8, 8]) disco(bx + c, -bh + 20 + r * 30, 3, a * .5); }); }
    else { ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-60, -120); ctx.lineTo(-20, -70); ctx.lineTo(40, -160); ctx.lineTo(130, 0); ctx.stroke(); linea(15, -122, 40, -160, a * .8, 5); }
    ctx.restore();
  }
  ctx.restore();
  // el monito camina en su lugar
  const mx = -20; f082_camina(mx, piso, 1.35, a, u);
  // nube de lluvia que lo sigue → sol
  const ny = -150 + Math.sin(u * 2) * 6, nc = 1 - sol;
  if (nc > .02) {
    for (let i = 0; i < 10; i++) { const q = cic_(u, 2, i / 10), x = mx - 60 + i * 13; linea(x, ny + 40 + q * 120, x - 4, ny + 56 + q * 120, a * nc * .7 * (1 - q), 3); }
    for (const [x, y, r] of [[-50, 4, 34], [-5, -18, 46], [45, 2, 36]]) { disco(mx + x, ny + y, r * nc, 1, bg(1)); aro(mx + x, ny + y, r * nc, a, 4); }
    linea(mx - 82 * nc, ny + 36 * nc, mx + 80 * nc, ny + 36 * nc, a, 4);
  }
  if (sol > 0) { disco(mx, ny, 40 * sol, sol * .85); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .6, r1 = 56, r2 = 80 + 10 * Math.sin(u * 5 + i); linea(mx + Math.cos(an) * r1 * sol, ny + Math.sin(an) * r1 * sol, mx + Math.cos(an) * r2 * sol, ny + Math.sin(an) * r2 * sol, sol, 4); } }
  } finally { ctx.restore(); }
};

// 7 · El examen de cada noche: la luna sale; el cuaderno se escribe; en m cada renglón recibe su marca: ✓, ✗ y una flecha hacia arriba.
G.f082_noche = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), luna = eo(P_(u, .05, m * .8));
  // luna y estrellas
  const lx = -170, ly = lerp(-120, -200, luna);
  ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, 46, 0, TAU_); ctx.arc(lx + 22, ly - 12, 40, 0, TAU_, true); ctx.fillStyle = fg(.85 * a); ctx.fill('evenodd'); ctx.restore();
  for (let i = 0; i < 9; i++) { const x = -40 + hash(i, 1) * 300, y = -250 + hash(i, 2) * 90, tw = .4 + .6 * Math.abs(Math.sin(u * 2.5 + i * 1.7)); disco(x, y, 3.5, a * tw * ap(u, .2 + i * .06)); }
  // cuaderno abierto
  const cy = 60;
  ctx.save(); ctx.lineJoin = 'round';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, cy - 130); ctx.quadraticCurveTo(s * 110, cy - 150, s * 230, cy - 130); ctx.lineTo(s * 230, cy + 130); ctx.quadraticCurveTo(s * 110, cy + 112, 0, cy + 132); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); }
  ctx.restore();
  // la página izquierda: el día que se escribe (antes de m)
  const esc = P_(u, .3, m);
  for (let r = 0; r < 5; r++) { const k = clamp(esc * 5 - r), y = cy - 82 + r * 40; if (k > 0) linea(-200, y, lerp(-200, -30 - (r % 2) * 30, k), y, a * .7, 3); }
  const pk = clamp(esc * 5 - Math.floor(Math.min(4.99, esc * 5))), pr_ = Math.min(4, Math.floor(esc * 5)), lx2 = lerp(-200, -30 - (pr_ % 2) * 30, pk), ly2 = cy - 82 + pr_ * 40;
  if (u < m + .2) { const pa = a * sal(u, m); ctx.save(); ctx.translate(lx2 + 6, ly2 - 4 + Math.sin(u * 30) * 2); ctx.rotate(.6); rr(-6, -90, 12, 80, 3); ctx.strokeStyle = fg(pa); ctx.lineWidth = 4; ctx.stroke(); linea(0, -10, 0, 0, pa, 4); ctx.restore(); }
  // la página derecha: bien, mal, mejorar
  const t1 = m + .1, paso = Math.max(.35, (d - m) * .27);
  const ys = [cy - 70, cy, cy + 70];
  ys.forEach((y, i) => linea(50, y, 140, y, a * .5, 3));
  palomita(190, ys[0], 20, P_(u, t1, t1 + .25), a, 6);
  tache(190, ys[1], 16, P_(u, t1 + paso, t1 + paso + .25), a, 6);
  flecha(190, ys[2] + 22, 190, ys[2] - 22, eo(P_(u, t1 + paso * 2, t1 + paso * 2 + .25)), a, 6);
  // remate: la luna late
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(lx, ly, 56 + q * 60, ap(u, t1, .3) * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f082_corta: [['caida', .15, .3], ['sello', 'm', .35], ['ascenso', .85, .3]],
  f082_viento: [['viento', .05, .35], ['campanilla', 'm', .35]],
  f082_ira: [['horno', .05, .3], ['tictac', .3, .3], ['descenso', 'm', .35]],
  f082_pobre: [['burbujas', .1, .3], ['acierto', .62, .35]],
  f082_ensaya: [['pagina', .2, .3], ['pagina', .5, .25], ['campanilla', 'm', .35]],
  f082_viajar: [['pasos', .05, .3], ['ascenso', 'm', .35]],
  f082_noche: [['tachar', .2, .3], ['acierto', 'm', .3], ['tachar', .78, .3]],
});
