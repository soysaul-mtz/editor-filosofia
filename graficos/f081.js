// Gráficos de «Las 7 ideas budistas que NO conoces» (serie filosofía, f081, 12 dic 2026).

// helper local: una flecha de arquero (vara, punta y plumas) en (x, y) apuntando a «an»
function f081_saeta(x, y, an, L, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an);
  linea(-L, 0, 0, 0, a, 5); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-16, -11); ctx.lineTo(-16, 11); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  for (const s of [-1, 1]) { linea(-L, 0, -L - 16, s * 13, a, 3.5); linea(-L + 14, 0, -L - 2, s * 13, a, 3.5); }
  ctx.restore();
}

// 1 · La segunda flecha: la primera llega de afuera; en m sale otra de tu propia cabeza, da la vuelta y te la clavas tú.
G.f081_flecha = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .1), base = 170, mx = -20, t1 = .2, h1 = .7, golpe1 = ap(u, h1, .1), dolor = Math.sin(pr(u, h1, h1 + .3) * Math.PI);
  const t2 = m + .15, h2 = m + (d - m) * .5, golpe2 = ap(u, h2, .1), dolor2 = Math.sin(pr(u, h2, h2 + .35) * Math.PI);
  const enc = Math.max(golpe1 * .1, golpe2 * .25), tiem = (dolor + dolor2 * 1.4) * Math.sin(u * 40) * 3;
  monito(mx + tiem, base, { s: 1.5, a, inc: enc * .5, brazos: -.3 });
  // primera flecha: de afuera, se clava en el brazo
  const p1 = eo(P_(u, t1, h1)), tx1 = mx - 24, ty1 = base - 66; f081_saeta(lerp(-330, tx1, p1), ty1, 0, 70, a * ap(u, t1, .1));
  if (dolor > 0) for (let k = 0; k < 3; k++) aro(tx1, ty1, 10 + k * 12 + dolor * 16, dolor * .6, 2.5);
  mono_('1', tx1 - 70, ty1 + 30, golpe1 * a, 26);
  // segunda: nace del pensamiento (espiral sobre la cabeza), da la vuelta y se clava en el pecho
  const sx = mx + 95, sy = base - 215, ps = ap(u, m - .3, .3) * (1 - golpe2 * .6);
  if (ps > 0) { const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, an = t * 12 + u * 6, r = 5 + t * 34; pts.push([sx + Math.cos(an) * r, sy + Math.sin(an) * r * .75]); } trazo(pts, 1, ps * .85, 3); linea(mx + 18, base - 150, sx - 26, sy + 22, ps * .4, 2.5, [4, 6]); }
  const B = (t) => { const P0 = [sx, sy], P1 = [mx + 250, sy - 40], P2 = [mx + 230, base - 40], P3 = [mx + 12, base - 92], k = 1 - t; return [k * k * k * P0[0] + 3 * k * k * t * P1[0] + 3 * k * t * t * P2[0] + t * t * t * P3[0], k * k * k * P0[1] + 3 * k * k * t * P1[1] + 3 * k * t * t * P2[1] + t * t * t * P3[1]]; };
  if (u > t2) { const q = eio(P_(u, t2, h2)), [x, y] = B(q), [x2, y2] = B(Math.max(0, q - .02)), an = Math.atan2(y - y2, x - x2 || .001); const tr = []; for (let i = 0; i <= 24; i++) tr.push(B(q * i / 24)); trazo(tr, 1, a * .3 * (1 - golpe2 * .7), 2.5, false); f081_saeta(x, y, q < .02 ? .6 : an, 70, a); }
  if (dolor2 > 0) for (let k = 0; k < 4; k++) aro(mx + 4, base - 92, 14 + k * 14 + dolor2 * 26, dolor2 * .7, 3);
  mono_('2', mx + 175, base - 40, golpe2 * a, 26);
  } finally { ctx.restore(); }
};

// 2 · Impermanencia: un mandala de arena se dibuja con cuidado; en m el viento se lo lleva y vuelve a empezar.
G.f081_impermanencia = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), dib = eo(P_(u, .1, m * .95)), sopla = ei(P_(u, m, m + (d - m) * .7)), otra = eo(P_(u, m + (d - m) * .6, d * 1.05));
  const anillos = (k, al, vi) => {   // vi = viento (0 a 1): cada punto se va a la derecha según su distancia
    const pts = [];
    for (let r = 0; r < 4; r++) { const R = 50 + r * 50, n = 10 + r * 8; for (let i = 0; i < n; i++) { const t = i / n; if (t > clamp(k * 4 - r)) break; const an = t * TAU_; pts.push([Math.cos(an) * R, Math.sin(an) * R, 3.5 + (r % 2) * 1.5, r * 100 + i]); } }
    for (let p = 0; p < 12; p++) { const pk = clamp(k * 4 - 3.2) * 1.25; if (p / 12 > pk) break; const an = p / 12 * TAU_; for (let j = 0; j < 8; j++) { const rr2 = 60 + j * 18, w = Math.sin(j / 7 * Math.PI) * .2; pts.push([Math.cos(an + w) * rr2, Math.sin(an + w) * rr2, 3, 900 + p * 10 + j]); } }
    for (const [x, y, r, id] of pts) { const h = hash(id, 3), dx = vi * (360 + h * 300) + Math.sin(u * 3 + id) * 20 * vi, dy = -vi * (60 + h * 160) + Math.sin(id) * 30 * vi; const al2 = al * (1 - clamp(vi * 1.6 - h * .5)); if (al2 > .01) disco(x + dx, y + dy, r * (1 - vi * .4), al2); }
  };
  anillos(dib, a, sopla);
  if (otra > 0) { ctx.save(); ctx.rotate(u * .6); anillos(otra * .55, otra * .75, 0); ctx.restore(); disco(0, 0, 8 + 3 * Math.sin(u * 6), otra); }
  aro(0, 0, 232, a * .3, 2.5, u * .5, u * .5 + TAU_, [6, 14]);
  disco(0, 0, 10, a * (1 - sopla));
  // líneas de viento
  for (let i = 0; i < 5; i++) { const q = cic_(u, 1.2, i / 5), y = -160 + i * 75; linea(-280 + q * 500, y, -200 + q * 500, y, ap(u, m, .2) * (1 - otra) * .6 * Math.sin(q * Math.PI), 3); }
  } finally { ctx.restore(); }
};

// 3 · El camino medio: tres cuerdas; la floja no suena, la tensa se revienta, la de en medio vibra y suena.
G.f081_medio = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), tr = d * .6, rompe = P_(u, tr, tr + .25), suena = ap(u, .05, .2) * lerp(.4, 1, ap(u, d * .3, .3)), x0 = -175, x1 = 175, yF = -135, yM = 0, yT = 135;
  const clavija = (x, y) => { disco(x, y, 12, 1, bg(1)); aro(x, y, 12, a, 4); };
  // la floja: cuelga y no suena
  const pf = []; for (let i = 0; i <= 30; i++) { const t = i / 30, x = lerp(x0, x1, t); pf.push([x, yF + Math.sin(t * Math.PI) * (52 + 10 * Math.sin(u * 2.6))]); } trazo(pf, ap(u, .1), a * .7, 4); clavija(x0, yF); clavija(x1, yF);
  tache(x1 + 40, yF + 10, 12, ap(u, .4), a * .7, 4);
  // la de en medio: vibra con ondas de sonido
  const pm = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = lerp(x0, x1, t); pm.push([x, yM + Math.sin(t * Math.PI) * Math.sin(u * 38) * 12 * suena]); } trazo(pm, ap(u, .15), a, 5); clavija(x0, yM); clavija(x1, yM);
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.1, k / 3); for (const sd of [-1, 1]) aro(0, yM, 40 + q * 120, suena * .5 * (1 - q), 3, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); }
  if (u > tr) palomita(x1 + 42, yM, 16, P_(u, tr + .2, tr + .5), a, 6);
  // la tensa: tiembla recta y luego se revienta
  clavija(x0, yT); clavija(x1, yT);
  if (rompe <= 0) { const tm = Math.sin(u * 70) * lerp(1.2, 3, pr(u, .2, tr)); linea(x0, yT + tm, x1, yT - tm, a, 3); }
  else { const r = eo(rompe); for (const sd of [-1, 1]) { const xa = sd < 0 ? x0 : x1, pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14, L = 175 * (1 - r * .25); pts.push([xa - sd * t * L * (1 - r * .3), yT + Math.sin(t * 9 + u * 6) * 30 * r * t + 70 * r * t * t]); } trazo(pts, 1, a, 3); }
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_, q = P_(u, tr, tr + .5); disco(Math.cos(an) * q * 80, yT + Math.sin(an) * q * 50, 5 * (1 - q), a); } }
  mono_('FLOJA', x0 + 30, yF - 34, a * .7, 22); mono_('JUSTA', x0 + 30, yM - 34, a, 22); mono_('TENSA', x0 + 30, yT - 34, a * .7, 22);
  } finally { ctx.restore(); }
};

// 4 · La balsa: cruza el río en su balsa; luego la carga en la espalda y se dobla; en m la suelta y camina ligero.
G.f081_balsa = (u, d, m) => {
  ctx.save(); ctx.translate(-30, -40); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .1), wy = 150, cruza = eio(P_(u, .15, m * .5)), carga = P_(u, m * .55, m), suelta = eio(P_(u, m, m + .35)), camina = P_(u, m + .2, d);
  // río y orillas
  for (let j = 0; j < 3; j++) { const pts = []; for (let i = 0; i <= 26; i++) { const x = -120 + i * 9.5; pts.push([x, wy + 10 + j * 22 + Math.sin(x / 22 + u * 3 + j) * 5]); } trazo(pts, 1, a * (.6 - j * .15), 3); }
  linea(-200, wy, -125, wy, a, 5); linea(125, wy, 215, wy, a, 5); linea(-125, wy, -125, wy + 80, a * .6, 4); linea(125, wy, 125, wy + 80, a * .6, 4);
  // la balsa y el monito
  let bx, by, bAng = 0, mx, my, inc = 0;
  if (carga <= 0) { bx = lerp(-60, 60, cruza); by = wy + 6 + Math.sin(u * 3) * 4; mx = bx; my = by - 6; }
  else { const sube = eo(clamp(carga * 3)); mx = lerp(60, 150, eo(carga)) + camina * 40; my = wy; inc = lerp(0, .45, sube) * (1 - suelta);
    bx = mx - 20; by = lerp(wy + 6, my - 140, sube); bAng = lerp(0, -.35, sube);
    if (suelta > 0) { bx = lerp(mx - 20, 175, suelta); by = lerp(my - 140, wy - 10, eo(suelta)); bAng = lerp(-.35, .05, suelta); mx = 150 + camina * 50; } }
  if (suelta > 0) { bx = lerp(130, -10, eio(suelta)) - camina * 25; by = lerp(wy - 125, wy + 6, eo(suelta)) - Math.sin(suelta * Math.PI) * 40 + Math.sin(u * 3) * 4 * suelta; bAng = lerp(-.35, 0, suelta); }
  ctx.save(); ctx.translate(bx, by); ctx.rotate(bAng); for (let i = 0; i < 5; i++) { rr(-80 + i * 32, -12, 30, 22, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); } linea(-80, -4, 80, -4, a * .6, 2.5); ctx.restore();
  const b = Math.sin(u * 7) * (camina > 0 ? 1 : 0);
  ctx.save(); ctx.translate(mx, my); ctx.rotate(inc); ctx.scale(1.5, 1.5); disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13 + b * 6, 0, a, 5); linea(0, -24, 13 - b * 6, 0, a, 5);
  const brz = carga > 0 && suelta < 1 ? 1 : .2 * Math.sin(u * 3); linea(0, -48, -18, -32 - brz * 30, a, 5); linea(0, -48, 18, -32 - brz * 30, a, 5); ctx.restore();
  // gotas de sudor mientras carga; luz al soltar
  if (carga > 0 && suelta < 1) for (let i = 0; i < 2; i++) { const q = cic_(u, 1.4, i / 2); disco(mx + 40 + q * 10, my - 120 + q * 40, 5, (1 - q) * (1 - suelta)); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(mx, my - 70, 70 + q * 70, suelta * .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 5 · El dedo y la luna: el monito mira el dedo; en m su mirada sube a la luna y la luna se enciende.
G.f081_luna = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gira = eio(P_(u, m, m + .5)), lx = 160, ly = -170, base = 220;
  // la luna (creciente)
  const brillo = .35 + .65 * gira, lr = 62 * (1 + .04 * Math.sin(u * 2));
  disco(lx, ly, lr, 1, fg(.85 * a * brillo)); disco(lx + 30, ly - 18, lr * .82, 1, bg(1));
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(lx, ly, lr + 14 + q * 90, a * gira * .4 * (1 - q), 3); }
  for (let i = 0; i < 5; i++) { const x = -230 + hash(i, 1) * 200, y = -230 + hash(i, 2) * 120, tw = .4 + .6 * Math.abs(Math.sin(u * 2 + i)); disco(x, y, 3, a * tw * .7); }
  // la mano que señala (abajo a la izquierda, apuntando a la luna)
  const hx = -80, hy = 20, an = Math.atan2(ly - hy, lx - hx);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(an + Math.sin(u * 2) * .02);
  // manga
  rr(-175, -40, 70, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-160, -40, -160, 40, a * .5, 3);
  // puño
  rr(-108, -42, 104, 84, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // dedos doblados (tres curvas en el frente)
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-14, -8 + k * 20, 11, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke(); }
  // pulgar encima
  ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(-50, -66, -18, -46); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // índice extendido con su uña
  rr(-12, -40, 112, 26, 13); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(76, -36, 16, 18, 6); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 2.5; ctx.stroke(); linea(40, -40, 40, -14, a * .4, 2.5);
  ctx.restore();
  // línea punteada de la punta del dedo a la luna
  const tipx = hx + Math.cos(an) * 104 + Math.sin(an) * 27, tipy = hy + Math.sin(an) * 104 - Math.cos(an) * 27;
  linea(tipx, tipy, lerp(tipx, lx - 50, .9), lerp(tipy, ly + 40, .9), a * .4, 3, [8, 10]);
  // el monito y su mirada
  const mx = 140, my = base; monito(mx, my, { s: 1.35, a, inc: lerp(-.08, .05, gira) });
  const ox = mx - 6, oy = my - 105, tgx = lerp(hx + 20, lx, gira), tgy = lerp(hy - 10, ly, gira);
  const rg = lerp(26, 84, gira), dg = Math.hypot(tgx - ox, tgy - oy), kg = Math.max(0, 1 - rg / dg); linea(ox, oy, lerp(ox, tgx, kg), lerp(oy, tgy, kg), a * .75, 3, [4, 9]);
  aro(tgx, tgy, rg + 4 * Math.sin(u * 6), a * .8, 3);
  } finally { ctx.restore(); }
};

// 6 · Mente de mono: el mono brinca de rama en rama sin parar; en m baja el ritmo y se sienta quieto en una rama.
G.f081_mono = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), calma = eio(P_(u, m, m + (d - m) * .6));
  const R = [[-190, -150], [140, -170], [-60, -40], [190, 20], [-200, 110], [60, 150], [0, 60]];
  for (const [x, y] of R) { linea(x - 70, y, x + 70, y + 6, a * .8, 5); linea(x + 20, y + 3, x + 45, y - 22, a * .5, 3); }
  // salto entre ramas (antes) → se queda en la del centro
  const P = .42, k = Math.floor(u / P), f = (u - k * P) / P, i0 = Math.floor(hash(k, 1) * 6), i1 = Math.floor(hash(k + 1, 1) * 6), A = R[i0], B = R[i1 === i0 ? (i0 + 1) % 6 : i1];
  const jx = lerp(A[0], B[0], eio(f)), jy = lerp(A[1], B[1], eio(f)) - Math.sin(f * Math.PI) * 90;
  const fin = R[6], x = lerp(jx, fin[0], calma), y = lerp(jy, fin[1], calma) - 6;
  ctx.save(); ctx.translate(x, y); ctx.rotate((1 - calma) * Math.sin(u * 9) * .4); const s = 1.4;
  ctx.scale(s, s);
  // cola
  const cola = []; for (let i = 0; i <= 24; i++) { const t = i / 24, an = t * 5 + Math.sin(u * 3) * .3; cola.push([28 + t * 40 + Math.cos(an) * 10 * t, -10 + t * 30 - Math.sin(an) * 30 * t]); } trazo(cola, 1, a, 4);
  ctx.beginPath(); ctx.ellipse(0, -36, 28, 34, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (const sd of [-1, 1]) { disco(sd * 34, -92, 12, 1, bg(1)); aro(sd * 34, -92, 12, a, 4); }
  disco(0, -92, 30, 1, bg(1)); aro(0, -92, 30, a, 4.5); ctx.beginPath(); ctx.ellipse(0, -84, 18, 14, 0, 0, TAU_); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3; ctx.stroke();
  if (calma > .6) { linea(-12, -98, -4, -98, a, 3); linea(4, -98, 12, -98, a, 3); } else { disco(-9, -98, 4, a); disco(9, -98, 4, a); }
  const brz = Math.sin(u * 12) * (1 - calma); linea(-20, -50, -44, -80 - brz * 20, a, 4.5); linea(20, -50, 44, -80 + brz * 20, a, 4.5); linea(-14, -6, -18, 6, a, 4.5); linea(14, -6, 18, 6, a, 4.5);
  ctx.restore();
  // estela de saltos (se apaga con la calma)
  for (let j = 1; j < 4; j++) { const kk = k - j; if (kk < 0) continue; const p0 = R[Math.floor(hash(kk, 1) * 6)]; disco(p0[0], p0[1] - 20, 6, a * (1 - calma) * (.5 - j * .12)); }
  for (let q2 = 0; q2 < 2; q2++) { const q = cic_(u, .6, q2 / 2); aro(fin[0], fin[1] - 50, 70 + q * 80, calma * .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 7 · La taza llena: la tetera sirve y la taza se derrama; en el remate la taza se vacía y recibe una sola gota nueva que brilla.
G.f081_taza = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), base = 200, llena = clamp(P_(u, .2, m * .7)), derrama = P_(u, m * .7, m + (d - m) * .35), vacia = eio(P_(u, m + (d - m) * .35, m + (d - m) * .6)), nueva = P_(u, m + (d - m) * .65, d * .95);
  linea(-260, base, 260, base, a * .5, 3);
  // la taza
  const cx = 40, ct = base - 130, cw = 95, nivel = lerp(base - 6, ct + 4, llena) + vacia * (base - 6 - (ct + 4));
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx - cw, ct); ctx.lineTo(cx - cw * .72, base); ctx.lineTo(cx + cw * .72, base); ctx.lineTo(cx + cw, ct); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = fg(.4 * a); ctx.beginPath(); ctx.moveTo(cx - cw, nivel); for (let i = 0; i <= 12; i++) ctx.lineTo(cx - cw + i * cw / 6, nivel + Math.sin(u * 6 + i) * 3); ctx.lineTo(cx + cw, base); ctx.lineTo(cx - cw, base); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.moveTo(cx - cw, ct); ctx.lineTo(cx - cw * .72, base); ctx.lineTo(cx + cw * .72, base); ctx.lineTo(cx + cw, ct); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  aro(cx + cw + 10, ct + 45, 26, a, 5, -1.3, 1.3);
  // derrame por los lados y charcos
  if (derrama > 0 && vacia < 1) for (const sd of [-1, 1]) { for (let i = 0; i < 3; i++) { const q = cic_(u, 1.6, i / 3 + (sd > 0 ? .5 : 0)), x = cx + sd * (cw + 4 + q * 20), y = lerp(ct, base - 4, q * q); disco(x, y, 6, a * (1 - vacia) * Math.min(1, derrama * 4)); } ctx.save(); ctx.beginPath(); ctx.ellipse(cx + sd * (cw + 60), base - 2, 50 * derrama, 7, 0, 0, TAU_); ctx.fillStyle = fg(.3 * a * (1 - vacia * .6)); ctx.fill(); ctx.restore(); }
  // la tetera, arriba a la izquierda, inclinada mientras sirve
  const incl = lerp(.1, .55, ap(u, .15, .3)) * (1 - vacia), tx = -150, ty = -70;
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(incl);
  ctx.beginPath(); ctx.ellipse(0, 0, 80, 62, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(72, 0); ctx.quadraticCurveTo(110, -6, 128, -44); ctx.strokeStyle = fg(a); ctx.lineWidth = 8; ctx.stroke(); aro(-82, 0, 30, a, 5, 1.6, 4.7); rr(-20, -76, 40, 16, 6); ctx.stroke(); disco(0, -84, 7, a);
  ctx.restore();
  // el chorro hacia la taza (mientras sirve)
  const sp = [tx + Math.cos(incl) * 128 - Math.sin(incl) * -44, ty + Math.sin(incl) * 128 + Math.cos(incl) * -44];
  const ch = ap(u, .2, .15) * (1 - ap(u, m + (d - m) * .3, .15)); if (ch > 0) { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([lerp(sp[0], cx - 10, t) + Math.sin(u * 20 + i) * 1.5, lerp(sp[1], ct + 10, t * t * .6 + t * .4)]); } trazo(pts, 1, a * ch, 5); }
  // la gota nueva que cae en la taza vacía
  if (nueva > 0) { const y = lerp(-240, base - 20, ei(clamp(nueva * 1.6))); disco(cx, y, 11, 1); if (nueva > .62) for (let k = 0; k < 3; k++) aro(cx, base - 20, 12 + (nueva - .62) * 200 + k * 16, (1 - nueva) * 1.5, 3, Math.PI, TAU_); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f081_flecha: [['whoosh', .05, .3], ['golpe', .14, .35], ['golpe_grave', .75, .4]],
  f081_impermanencia: [['caida', .15, .25], ['viento', 'm', .4]],
  f081_medio: [['cuerda', .3, .3], ['cuerda', .6, .4]],
  f081_balsa: [['burbujas', .1, .3], ['subida', .45, .25], ['golpe', 'm', .35]],
  f081_luna: [['ojo', 'm', .35], ['campanilla', .8, .3]],
  f081_mono: [['resorte', .1, .3], ['pasos', .3, .25], ['campana', 'm', .3]],
  f081_taza: [['burbujas', .1, .3], ['caida', .5, .3], ['pop', .85, .35]],
});
