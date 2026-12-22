// Gráficos de «6 filósofos frente a su peor momento» (serie filosofía, f097, 12 dic 2026).
// Fuentes: Zhuangzi cap. 18 (muerte de su esposa), Boecio (La consolación de la filosofía, 524), Cicerón (Cartas a Ático 12.14, muerte de Tulia, 45 a. C.), Montaigne (Ensayos I.28), Marco Aurelio (Meditaciones IX.40), Zenón (Diógenes Laercio VII.2-5).

// 1 · Zhuangzi: sentado, golpea una vasija como tambor (ondas de sonido); alrededor gira el aro de las estaciones; en m el aro se ilumina y sigue girando.
G.f097_tambor = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 160, est = eio(P_(u, m, m + .7)), beat = cic_(u, 1.6, 0), golpe = Math.max(0, 1 - beat * 4);
  // aro de las estaciones
  const R = 180, g = u * .35; aro(0, 40, R, a * lerp(.25, .6, est), 3, 0, TAU_, est < .5 ? [8, 12] : null);
  for (let i = 0; i < 4; i++) { const an = g + i / 4 * TAU_ - Math.PI / 2, x = Math.cos(an) * R, y = 40 + Math.sin(an) * R, k = a * lerp(.35, 1, est);
    ctx.save(); ctx.translate(x, y); disco(0, 0, 30, 1, bg(1)); aro(0, 0, 30, k, 3.5);
    if (i === 0) { for (let j = 0; j < 5; j++) { const b = j / 5 * TAU_; ctx.beginPath(); ctx.ellipse(Math.cos(b) * 9, Math.sin(b) * 9, 7, 5, b, 0, TAU_); ctx.strokeStyle = fg(k); ctx.lineWidth = 2.5; ctx.stroke(); } }      // flor
    else if (i === 1) { aro(0, 0, 9, k, 3); for (let j = 0; j < 8; j++) { const b = j / 8 * TAU_; linea(Math.cos(b) * 13, Math.sin(b) * 13, Math.cos(b) * 19, Math.sin(b) * 19, k, 2.5); } }   // sol
    else if (i === 2) { ctx.beginPath(); ctx.ellipse(0, 0, 17, 9, -.7, 0, TAU_); ctx.strokeStyle = fg(k); ctx.lineWidth = 3; ctx.stroke(); linea(-12, 12, 12, -12, k, 2.5); }   // hoja
    else { for (let j = 0; j < 3; j++) { const b = j / 3 * Math.PI; linea(-Math.cos(b) * 16, -Math.sin(b) * 16, Math.cos(b) * 16, Math.sin(b) * 16, k, 3); } }   // copo
    ctx.restore(); }
  // la vasija
  ctx.save(); ctx.translate(0, 40); ctx.scale(1.12, 1.12); ctx.translate(0, -62);
  const vx = 40; ctx.beginPath(); ctx.moveTo(vx - 50, piso - 70); ctx.bezierCurveTo(vx - 70, piso - 20, vx - 40, piso, vx, piso); ctx.bezierCurveTo(vx + 40, piso, vx + 70, piso - 20, vx + 50, piso - 70); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(vx, piso - 70, 50, 10, 0, 0, TAU_); ctx.stroke();
  // ondas del tambor
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.6, k / 2); aro(vx, piso - 70, 40 + q * 70, a * .5 * (1 - q), 3.5, -Math.PI * .9, -Math.PI * .1); }
  // Zhuangzi sentado con la baqueta
  const zx = -60; ctx.save(); ctx.translate(zx, piso); ctx.scale(1.35, 1.35);
  disco(0, -66, 15, a); linea(0, -50, 0, -16, a, 5); linea(0, -16, 30, -16, a, 5); linea(30, -16, 30, 0, a, 5); linea(0, -16, -22, -2, a, 5);
  const br = lerp(-.9, .25, golpe); const ex = 22, ey = -38 + 10 * Math.sin(br); linea(0, -40, ex, ey, a, 5); linea(ex, ey, ex + Math.cos(br) * 40, ey + Math.sin(br) * 40, a, 4);
  // boca que canta
  const c = .5 + .5 * Math.sin(u * 9); ctx.beginPath(); ctx.ellipse(8, -60, 3, 2 + 3 * c, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore();
  for (let i = 0; i < 2; i++) { const q = cic_(u, .7, i / 2); const nx = zx - 40 - q * 30, ny = piso - 120 - q * 60, na = a * Math.sin(q * Math.PI) * .8; ctx.beginPath(); ctx.ellipse(nx, ny, 9, 7, -.4, 0, TAU_); ctx.fillStyle = fg(na); ctx.fill(); linea(nx + 8, ny - 2, nx + 8, ny - 36, na, 3.5); linea(nx + 8, ny - 36, nx + 20, ny - 28, na, 3.5); }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 2 · Boecio: tras los barrotes, escribe a la luz de una ventanita; en m aparece la rueda de la fortuna y gira: el puntito que estaba arriba baja.
G.f097_rueda = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -20); try {
  const a = ap(u, .1), rueda = eio(P_(u, m - .1, m + .5)), gira = (u - m) * 1.1, piso = 190;
  // celda: barrotes
  rr(-215, -200, 430, 390, 10); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke();
  // la rueda de la fortuna
  const R = 120 * rueda, cy = -20; if (rueda > 0) { const g = u > m ? gira : 0; aro(0, cy, R, a, 5); aro(0, cy, 14 * rueda, a, 4);
    for (let i = 0; i < 6; i++) { const an = g + i / 6 * TAU_; linea(0, cy, Math.cos(an) * R, cy + Math.sin(an) * R, a * .6, 3); }
    for (let i = 0; i < 4; i++) { const an = g + i / 4 * TAU_ - Math.PI / 2, x = Math.cos(an) * R, y = cy + Math.sin(an) * R; disco(x, y, 9, 1, bg(1)); if (i === 0) { disco(x, y, 13, a); aro(x, y, 22 + 4 * Math.sin(u * 6), a * .6, 3); } else aro(x, y, 10, a * .8, 3.5); }
    trazo([[-160, cy - 140], [-120, cy - 140]], rueda, a * .7, 4); flecha(150, cy - 120, 150, cy + 100, P_(u, m + .3, m + .8), a * .8, 4.5); }
  // Boecio escribiendo (se desvanece un poco cuando entra la rueda)
  const k = a * (1 - .65 * rueda), bx = -120; ctx.save(); ctx.translate(bx, piso); ctx.scale(1.3, 1.3);
  disco(0, -66, 15, k); linea(0, -50, 4, -16, k, 5); linea(4, -16, 34, -16, k, 5); linea(34, -16, 34, 0, k, 5);
  const esc = Math.sin(u * 10) * 3; linea(0, -40, 40 + esc, -30, k, 5); ctx.restore();
  rr(bx + 40, piso - 52, 80, 8, 3); ctx.fillStyle = fg(k * .7); ctx.fill(); linea(bx + 50, piso - 44, bx + 50, piso, k, 4); linea(bx + 110, piso - 44, bx + 110, piso, k, 4);
  rr(bx + 52, piso - 66, 44, 14, 2); ctx.strokeStyle = fg(k); ctx.lineWidth = 3; ctx.stroke();
  // barrotes al frente
  for (let i = 0; i < 7; i++) { const x = -180 + i * 60; linea(x, -200, x, 190, a * lerp(1, .35, rueda), 5); }
  linea(-215, -120, 215, -120, a * lerp(.8, .3, rueda), 4);
  } finally { ctx.restore(); }
};

// 3 · Cicerón: una hoja que se va llenando de renglones con la pluma; en m la carta se dobla y una flecha la regresa a él mismo.
G.f097_carta = (u, d, m) => {
  ctx.save(); ctx.scale(1.42, 1.42); ctx.translate(0, -5); try {
  const a = ap(u, .1), piso = 185, escribe = P_(u, .2, m), dobla = eio(P_(u, m, m + .4)), vuelve = eio(P_(u, m + .35, m + 1.1)), mx = -140;
  // él
  monito(mx, piso, { s: 1.5, a, brazos: .1 + .1 * Math.sin(u * 2) }); linea(-230, piso, 230, piso, a * .45, 3);
  // la hoja
  const hx = 80, hy = -60, W = 170 * lerp(1, .5, dobla), H = 220 * lerp(1, .45, dobla);
  ctx.save(); ctx.translate(lerp(hx, mx + 20, vuelve), lerp(hy, piso - 210, vuelve) - Math.sin(vuelve * Math.PI) * 60); ctx.scale(lerp(1, .6, vuelve), lerp(1, .6, vuelve));
  rr(-W / 2, -H / 2, W, H, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  if (dobla < .5) { for (let i = 0; i < 8; i++) { const ll = clamp(escribe * 8 - i); if (ll > 0) linea(-W / 2 + 20, -H / 2 + 26 + i * 24, -W / 2 + 20 + (W - 40) * ll * (i === 7 ? .5 : 1), -H / 2 + 26 + i * 24, a * .7 * (1 - dobla * 2), 3); } }
  else { trazo([[-W / 2, -H / 2], [0, 4], [W / 2, -H / 2]], 1, a, 4); }
  ctx.restore();
  // la pluma
  if (dobla < 1) { const i = Math.min(7, Math.floor(escribe * 8)), ll = escribe * 8 - i, px = hx - 65 + 130 * (i === 7 ? Math.min(ll, .5) : ll) + Math.sin(u * 20) * 2, py = hy - 84 + i * 24;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -50, 10, -100); ctx.quadraticCurveTo(-2, -50, 0, 0); ctx.strokeStyle = fg(a * (1 - dobla)); ctx.lineWidth = 4; ctx.stroke(); linea(0, 0, 8, -70, a * (1 - dobla) * .6, 2.5); ctx.restore(); }
  // remate: la carta llega a su pecho y late
  const llega = ap(u, m + 1.05, .3); if (llega > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(mx, piso - 85, 50 + q * 50, llega * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · Montaigne: dos círculos que se cruzan, un monito en cada uno; uno se apaga y queda punteado; en m aparecen ÉL y YO y el hueco late.
G.f097_amigo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); ctx.translate(0, -15); try {
  const a = ap(u, .1), se_va = eio(P_(u, m * .3, m * .75)), rem = ap(u, m, .35), cy = -10, dx = 70, R = 130;
  aro(-dx, cy, R, a, 5);
  aro(dx, cy, R, a * lerp(1, .5, se_va), lerp(5, 3.5, se_va), 0, TAU_, se_va > .5 ? [10, 10] : null);
  // la intersección
  ctx.save(); ctx.beginPath(); ctx.arc(-dx, cy, R, 0, TAU_); ctx.clip(); ctx.beginPath(); ctx.arc(dx, cy, R, 0, TAU_); ctx.fillStyle = fg((.14 + .06 * Math.sin(u * 3)) * a * lerp(1, .6, se_va)); ctx.fill(); ctx.restore();
  // los dos
  monito(-dx - 45, cy + 70, { s: 1.25, a, brazos: .05 });
  monito(dx + 45, cy + 70, { s: 1.25, a: a * (1 - .8 * se_va), brazos: .05 });
  if (se_va > 0) for (let i = 0; i < 5; i++) { const q = cic_(u, .5, i / 5); disco(dx + 45 + Math.sin(i * 2) * 20, cy - 30 - q * 120, 3.5, a * se_va * .6 * (1 - q)); }
  // ÉL · YO
  if (rem > 0) { mono_('ÉL', dx + 45, cy - 80, a * rem, 30); mono_('YO', -dx - 45, cy - 80, a * rem, 30);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, cy, 40 + q * 40, rem * .4 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 5 · Marco Aurelio: el padre de la mano de su hijo; encima crece una nube negra con espinas (el miedo); en m la nube se deshace y los dos quedan tomados de la mano con un latido.
G.f097_miedo = (u, d, m) => {
  ctx.save(); ctx.scale(1.55, 1.55); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 180, crece = eio(P_(u, .2, m * .9)), deshace = eio(P_(u, m, m + .8)), nube = crece * (1 - deshace);
  linea(-170, piso, 170, piso, a * .45, 3);
  // la nube del miedo
  if (nube > 0) { const cx = 0, cy = -75, r = 92 * nube; ctx.beginPath(); for (let i = 0; i <= 26; i++) { const an = i / 26 * TAU_, rr_ = r * (i % 2 ? .72 : 1) * (1 + .07 * Math.sin(u * 8 + i)); const px = cx + Math.cos(an) * rr_ * 1.3, py = cy + Math.sin(an) * rr_ * .7; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a * nube); ctx.fill(); ctx.strokeStyle = fg(a * nube); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    for (let i = 0; i < 4; i++) { const q = cic_(u, 1.2, i / 4); linea(-90 + i * 60, cy + 70 + q * 70, -96 + i * 60, cy + 85 + q * 70, a * nube * .5 * (1 - q), 3); } }
  // partículas cuando se deshace
  if (deshace > 0 && deshace < 1) for (let i = 0; i < 14; i++) { const an = hash(i, 1) * TAU_, r = 60 + deshace * 160 * (.5 + hash(i, 2)); disco(Math.cos(an) * r, -75 + Math.sin(an) * r * .6, 3.5, a * (1 - deshace)); }
  // padre e hijo de la mano
  const px = -45, hx = 45, enc = 1 - .1 * crece * (1 - deshace);
  monito(px, piso, { s: 1.6 * enc, a, brazos: -.1 }); monito(hx, piso, { s: .95 * enc, a, brazos: .25 });
  linea(px + 18 * 1.6 * enc, piso - 32 * 1.6 * enc + 4, hx - 18 * .95 * enc, piso - (32 + 7.5) * .95 * enc, a, 5);
  // remate: latido sobre las manos
  if (deshace > 0) { const hy = piso - 50, hb = 1 + .12 * Math.sin(u * 7); ctx.save(); ctx.translate(0, hy - 60); ctx.scale(hb * deshace, hb * deshace); ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-30, -6, -18, -30, 0, -14); ctx.bezierCurveTo(18, -30, 30, -6, 0, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, piso - 80, 80 + q * 60, deshace * .25 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 6 · Zenón: el barco con su carga se hunde entre olas y las cajas flotan; en m sale un templo de columnas con un libro abierto que brilla.
G.f097_naufragio = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -10); try {
  const a = ap(u, .1), hunde = eio(P_(u, .25, m * .9)), templo = eio(P_(u, m, m + .6)), mar = 1 - .7 * templo, y0 = 70;
  // olas
  for (let r = 0; r < 3; r++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -230 + i * 11.5; pts.push([x, y0 + r * 34 + Math.sin(x / 28 + u * 3 + r) * (8 + 6 * (1 - templo))]); } trazo(pts, 1, a * (.7 - r * .18) * mar, 3.5); }
  // el barco que se hunde
  if (templo < 1) { const by = y0 - 10 + hunde * 140, inc = hunde * .5 + Math.sin(u * 2.5) * .05; ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, y0 + 20 + 300); ctx.clip(); ctx.translate(-30, by); ctx.rotate(inc);
    ctx.beginPath(); ctx.moveTo(-110, -20); ctx.lineTo(110, -20); ctx.lineTo(80, 30); ctx.lineTo(-80, 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * mar); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    linea(0, -20, 0, -190, a * mar, 5); trazo([[6, -180], [90, -50], [6, -50]], 1, a * mar, 4, true); ctx.restore(); }
  // cajas que flotan
  for (let i = 0; i < 3; i++) { const k = ap(u, .4 + i * .3, .3), x = -150 + i * 120 + hunde * 30 * (i - 1), y = y0 - 22 + Math.sin(u * 3 + i * 2) * 8; if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(u * 2 + i) * .2); rr(-22, -22, 44, 44, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k * mar); ctx.lineWidth = 4; ctx.stroke(); linea(-22, -22, 22, 22, a * k * mar * .5, 2.5); ctx.restore(); }
  // el templo (Atenas) con el libro
  if (templo > 0) { ctx.save(); ctx.translate(0, lerp(60, 0, templo) + 25); ctx.scale(.8, .8); const tb = 40, k = a * templo;
    ctx.beginPath(); ctx.moveTo(-170, -150); ctx.lineTo(0, -235); ctx.lineTo(170, -150); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    rr(-170, -150, 340, 18, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) { const x = -140 + i * 70; rr(x - 13, -132, 26, 165, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4; ctx.stroke(); } rr(-185, tb - 7, 370, 16, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4.5; ctx.stroke();
    // libro abierto que brilla en la entrada
    const lb = 1 + .05 * Math.sin(u * 4); ctx.save(); ctx.translate(0, 100); ctx.scale(lb, lb); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(s * 30, -20, s * 60, -14); ctx.lineTo(s * 60, 26); ctx.quadraticCurveTo(s * 30, 20, 0, 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4.5; ctx.stroke(); for (let j = 0; j < 3; j++) linea(s * 12, j * 10, s * 48, j * 10 - 2, k * .6, 2.5); } ctx.restore();
    for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + (i - 2.5) * .35; linea(Math.cos(an) * 80, 100 + Math.sin(an) * 80 * .6 - 10, Math.cos(an) * (96 + 8 * Math.sin(u * 5 + i)), 100 + Math.sin(an) * (96 + 8 * Math.sin(u * 5 + i)) * .6 - 10, k * .7, 3); }
    ctx.restore(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f097_tambor: [['golpe_grave', .05, .3], ['golpe_grave', .3, .25], ['campanilla', 'm', .3]],
  f097_rueda: [['cierre_metal', .05, .3], ['vuelta', 'm', .35]],
  f097_carta: [['teclear', .15, .2], ['papel', 'm', .35], ['latido', .9, .3]],
  f097_amigo: [['latido', .1, .3], ['descenso', .4, .3], ['pulso_grave', 'm', .3]],
  f097_miedo: [['zumbido', .2, .3], ['viento', 'm', .3], ['latido', .85, .3]],
  f097_naufragio: [['caida', .2, .3], ['burbujas', .45, .3], ['ascenso', 'm', .35]],
});
