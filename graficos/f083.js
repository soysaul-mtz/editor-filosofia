// Gráficos de «7 ideas de Marco Aurelio que NO conoces» (serie filosofía, f083, 12 dic 2026).

// helper: bola de púas (el daño)
function f083_puas(x, y, r, giro, a, relleno = .2) {
  if (a <= .003 || r <= .5) return; ctx.beginPath();
  for (let i = 0; i <= 20; i++) { const an = giro + i / 20 * TAU_, rr2 = i % 2 ? r * .55 : r; ctx.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
}
// helper: abeja (mirando a la derecha)
function f083_abejita(x, y, s, an, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  const ala = .35 + .65 * Math.abs(Math.sin(u * 40));
  for (const dx of [-8, 8]) { ctx.beginPath(); ctx.ellipse(dx, -24, 12, 20 * ala, dx * .03, 0, TAU_); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 21, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 34, 21, 0, 0, TAU_); ctx.clip(); for (const sx of [-14, 2]) { ctx.fillStyle = fg(.75 * a); ctx.fillRect(sx, -24, 9, 48); } ctx.restore();
  disco(24, -5, 4, a); ctx.beginPath(); ctx.moveTo(-34, -5); ctx.lineTo(-48, 0); ctx.lineTo(-34, 5); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  linea(26, -16, 34, -32, a, 2.5); disco(35, -34, 3, a);
  ctx.restore();
}
// helper: monito sentado mirando a la derecha (pies en y)
function f083_sentado(x, y, s, a, lw = 5) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  disco(0, -92, 15, a); linea(0, -76, -4, -30, a, lw); linea(-4, -30, 30, -30, a, lw); linea(30, -30, 34, 0, a, lw);
  ctx.restore();
}

// 1 · Levántate: dormido bajo la cobija, el sol sale y el despertador suena; en m se destapa y se levanta con los brazos arriba.
G.f083_levantate = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), piso = 200, sube = eio(P_(u, m - .1, m + .5)), arriba = ap(u, m + .35, .3);
  linea(-230, piso, 230, piso, a * .45, 3);
  // ventana con el sol que sale
  const vx = -110, vy = -135, vw = 170, vh = 130, sy = lerp(vy + vh / 2 + 40, vy - 5, eo(P_(u, .1, m)));
  ctx.save(); rr(vx - vw / 2, vy - vh / 2, vw, vh, 8); ctx.clip(); disco(vx + 20, sy, 34, a * .8);
  for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .5; linea(vx + 20 + Math.cos(an) * 46, sy + Math.sin(an) * 46, vx + 20 + Math.cos(an) * 64, sy + Math.sin(an) * 64, a * .7, 3); }
  linea(vx - vw / 2, vy + 30, vx + vw / 2, vy + 30, a * .5, 3); ctx.restore();
  rr(vx - vw / 2, vy - vh / 2, vw, vh, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(vx, vy - vh / 2, vx, vy + vh / 2, a * .7, 3);
  // la cama
  const b0 = -225, b1 = 20, by = 110;
  linea(b0, 20, b0, piso, a, 6); linea(b1, by, b1, piso, a, 6); rr(b0, by, b1 - b0, 34, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(b0 + 48, by - 14, 36, 16, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // el monito: acostado → de pie junto a la cama
  const s = 1.3, mx = lerp(b0 + 48 + 74 * s, 195, sube), my = lerp(by - 2, piso, sube), inc = lerp(-Math.PI / 2, 0, sube);
  monito(mx, my, { s: s * (1 + .05 * Math.sin(u * 6) * arriba), a, inc, brazos: lerp(0, 1, arriba) });
  // la cobija (respira mientras duerme; se cae al levantarse)
  const cob = 1 - sube, resp = Math.sin(u * 2.4) * 5;
  if (cob > .02) { ctx.save(); ctx.globalAlpha = cob; ctx.beginPath(); ctx.moveTo(b0 + 80, by + 2); ctx.bezierCurveTo(b0 + 90, by - 50 - resp, b1 - 60, by - 44 - resp, b1 + 6, by + 2); ctx.lineTo(b1 + 6, by + 30); ctx.lineTo(b0 + 80, by + 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) { const q = cic_(u, .6, i / 3); mono_('Z', b0 + 40 + q * 60, by - 50 - q * 90, a * cob * Math.sin(q * Math.PI) * .9, 24 + q * 14); } }
  // el despertador sobre el buró
  rr(60, 120, 60, 80, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const suena = entre(u, .5, m + .2, .1), vib = Math.sin(u * 50) * 4 * suena;
  ctx.save(); ctx.translate(90 + vib, 82); ctx.rotate(vib * .03); reloj(0, 0, 30, u * 3, a, 4); for (const sd of [-1, 1]) aro(sd * 22, -26, 11, a, 4, Math.PI, TAU_); ctx.restore();
  if (suena > 0) for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) aro(90, 82, 46 + k * 16, suena * .5, 3, sd > 0 ? -.6 : Math.PI - .6, sd > 0 ? .6 : Math.PI + .6);
  // remate: rayos alrededor del que se levantó
  if (arriba > 0) for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * .3; linea(195 + Math.cos(an) * 110, piso - 80 + Math.sin(an) * 120, 195 + Math.cos(an) * (126 + 8 * Math.sin(u * 5 + i)), piso - 80 + Math.sin(an) * (138 + 8 * Math.sin(u * 5 + i)), arriba * .6, 3); }
  } finally { ctx.restore(); }
};

// 2 · La mejor venganza: le avientan una bola de púas; la agarra, ya iba a regresarla y la suelta: se deshace y él brilla tranquilo.
G.f083_venganza = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); try {
  const a = ap(u, .1), piso = 165, ax = -118, bx = 112, t1 = .15, h1 = m * .4, suelta = m * .78, deshace = P_(u, suelta, suelta + .6), calma = ap(u, suelta, .4);
  linea(-180, piso, 180, piso, a * .45, 3);
  // el que hace daño, con su aura de picos
  monito(ax, piso, { s: 1.45, a, brazos: u < h1 ? .6 : -.2, inc: u < h1 ? -.1 : .05 });
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const an = i / 40 * TAU_, r = 40 + (i % 2 ? 0 : 12) + 3 * Math.sin(u * 9 + i); ctx.lineTo(ax + Math.cos(an) * r, piso - 107 + Math.sin(an) * r); } ctx.closePath(); ctx.strokeStyle = fg(a * lerp(.6, .25, calma)); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  // la bola: vuela, pega, la agarra
  const vuela = eio(P_(u, t1, h1)), golpe = Math.sin(pr(u, h1, h1 + .3) * Math.PI), carga = P_(u, h1 + .2, suelta);
  let x, y;
  if (u < h1) { x = lerp(ax + 30, bx - 20, vuela); y = piso - 120 - Math.sin(vuela * Math.PI) * 90; }
  else if (u < suelta) { x = bx + 30; y = piso - 160 - carga * 30; }
  else { x = bx + 30; y = lerp(piso - 190, piso - 30, ei(deshace)); }
  if (deshace < 1) f083_puas(x, y, 30 * (1 - deshace * .6), u * 4, a * (1 - deshace), .3);
  if (deshace > 0) for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_, q = eo(deshace); disco(x + Math.cos(an) * q * 80, y + Math.sin(an) * q * 50 + q * 30, 4 * (1 - q), a); }
  if (golpe > 0) for (let k = 0; k < 3; k++) aro(bx, piso - 110, 16 + k * 14 + golpe * 20, golpe * .6, 3);
  // la tentación de regresarla: trayectoria punteada que se borra
  const tent = entre(u, h1 + .3, suelta, .2);
  if (tent > 0) { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([lerp(bx + 30, ax + 20, t), piso - 190 - Math.sin(t * Math.PI) * 70]); } ctx.save(); ctx.setLineDash([8, 12]); ctx.lineDashOffset = -u * 40; trazo(pts, 1, tent * .5, 3); ctx.restore(); }
  monito(bx, piso, { s: 1.45, a, brazos: u > h1 && u < suelta ? 1 : lerp(0, -.2, calma), inc: golpe * .12 });
  // remate: calma (aros suaves)
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); aro(bx, piso - 70, 50 + q * 60, calma * .45 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 3 · Deja de discutir y sé una: dos discuten con globos que se amontonan, mientras uno está tirado; los globos revientan y uno lo levanta.
G.f083_discutir = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 190, tr = d * .5, revienta = P_(u, tr, tr + .3), va = eio(P_(u, tr + .05, tr + .5)), levanta = eio(P_(u, tr + .45, d * .97));
  linea(-205, piso, 205, piso, a * .45, 3);
  const lx = -170, rx = 170;
  // los globos de la discusión
  const n = Math.min(5, Math.floor(P_(u, .1, tr) * 6));
  for (let i = 0; i < n; i++) {
    const izq = i % 2 === 0, k = ap(u, .1 + i * tr / 6, .2), bxx = (izq ? -80 : 80) + Math.sin(u * 3 + i) * 6, byy = -20 - i * 38 + Math.sin(u * 4 + i) * 4;
    const ex = revienta > 0 ? 1 + revienta * .6 : back(k), al = a * k * (1 - revienta);
    if (al < .01) continue; ctx.save(); ctx.translate(bxx, byy); ctx.scale(ex, ex);
    rr(-70, -22, 140, 44, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
    for (let j = 0; j < 3; j++) linea(-50 + j * 36, 0, -30 + j * 36, 0, al * .8, 5);
    ctx.beginPath(); ctx.moveTo(izq ? -40 : 40, 22); ctx.lineTo(izq ? -60 : 60, 44); ctx.lineTo(izq ? -18 : 18, 22); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  }
  if (revienta > 0 && revienta < 1) for (let i = 0; i < 16; i++) { const an = i / 16 * TAU_, q = eo(revienta); disco(Math.cos(an) * (60 + q * 120), -100 + Math.sin(an) * (40 + q * 80), 5 * (1 - q), a); }
  // los dos que discuten; el de la izquierda camina a ayudar
  const habla = u < tr ? Math.sin(u * 12) * .3 : 0;
  monito(lerp(lx, -100, va), piso, { s: 1.6, a, brazos: va > 0 ? lerp(.3, -.6, levanta) : .3 + habla, inc: va > 0 && va < 1 ? Math.sin(u * 16) * .06 : 0 });
  monito(rx, piso, { s: 1.6, a, brazos: .3 - habla });
  // el que está tirado → de pie
  const cx = -20; monito(cx, piso, { s: 1.6, a, inc: lerp(Math.PI / 2, 0, levanta), brazos: lerp(0, .9, ap(u, d * .9, .2)) });
  if (va > 0) linea(lerp(lx, -100, va) + 22, piso - 76, lerp(cx + 62, cx - 22, levanta), lerp(piso - 22, piso - 76, levanta), a * va, 5);
  if (levanta > .9) for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(cx - 40, piso - 85, 80 + q * 60, .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · El color de tu mente: gotas (pensamientos) caen en un vaso de agua y lo tiñen; en m caen gotas de luz y el agua se ilumina.
G.f083_color = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), luz = eio(P_(u, m, d * .9)), vx = 0, top = -45, bot = 205, w = 180;
  // la nube de pensamientos arriba
  const ny = -168;
  for (const [x, y, r] of [[-60, 0, 32], [-15, -14, 42], [40, -4, 36], [80, 8, 24], [-95, 10, 22]]) { disco(x, ny + y, r, 1, bg(1)); aro(x, ny + y, r, a, 4); }
  linea(-118, ny + 32, 104, ny + 32, a, 4);
  // el agua (tinte que sube con cada gota)
  const n = 7, tinte = clamp(P_(u, .2, m) * .9);
  ctx.save(); rr(vx - w / 2, top, w, bot - top, 14); ctx.clip();
  const ws = top + 40; ctx.beginPath(); ctx.moveTo(vx - w, bot + 10); for (let i = 0; i <= 24; i++) { const x = vx - w / 2 + i / 24 * w; ctx.lineTo(x, ws + Math.sin(i * .8 + u * 4) * 4); } ctx.lineTo(vx + w, bot + 10); ctx.closePath();
  ctx.fillStyle = fg((.04 + tinte * .14 + luz * .14) * a); ctx.fill();
  // remolinos de tinta que bajan
  for (let i = 0; i < n; i++) { const t0 = .2 + i * (m * .75 / n), q = P_(u, t0 + .35, t0 + 2.2); if (q <= 0) continue; const x0 = vx + (hash(i, 3) - .5) * 100, pts = []; for (let j = 0; j <= 30; j++) { const t = j / 30 * q; pts.push([x0 + Math.sin(t * 9 + i) * 26 * t, ws + t * 150]); } trazo(pts, 1, a * .6 * (1 - q * .5), 3); }
  ctx.restore();
  // las gotas que caen
  for (let i = 0; i < n + 5; i++) { const brillante = i >= n, t0 = brillante ? m + (i - n) * (d - m) * .14 : .2 + i * (m * .75 / n), q = P_(u, t0, t0 + .4); if (q <= 0 || q >= 1) continue;
    const x0 = vx + (hash(i, 3) - .5) * 100, y = lerp(ny + 40, ws, ei(q));
    ctx.beginPath(); ctx.moveTo(x0, y - 18); ctx.quadraticCurveTo(x0 + 11, y, x0, y + 8); ctx.quadraticCurveTo(x0 - 11, y, x0, y - 18); ctx.closePath(); ctx.fillStyle = brillante ? fg(.95 * a) : bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
    if (q > .9) aro(x0, ws, 8 + (q - .9) * 300, a * .6, 2.5); }
  // el vaso
  rr(vx - w / 2, top, w, bot - top, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(vx - w / 2 - 10, top, vx + w / 2 + 10, top, a, 5);
  // remate: el vaso brilla
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(vx, (top + bot) / 2 + 20, 140 + q * 60, luz * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · La abeja y la colmena: la abeja vuela junto al panal; una celda se rompe y la grieta corre; en m el rayo de la grieta alcanza a la abeja.
G.f083_abeja = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), R = 46, rompe = P_(u, m * .35, m), alcanza = ap(u, m + .15, .15), cae = eio(P_(u, m + .15, m + .7));
  const celdas = []; for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { const s = -q - r; if (Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) > 2) continue; celdas.push([R * 1.5 * q - 50, R * Math.sqrt(3) * (r + q / 2) + 20]); }
  // orden de daño: de la celda de la izquierda hacia la derecha
  celdas.sort((p, q2) => p[0] - q2[0] || p[1] - q2[1]);
  celdas.forEach(([x, y], i) => {
    const dan = clamp(rompe * celdas.length * 1.1 - i), ai = a * ap(u, .05 + i * .02, .2);
    ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_; ctx.lineTo(x + Math.cos(an) * (R - 4), y + Math.sin(an) * (R - 4)); } ctx.closePath();
    ctx.fillStyle = fg((.22 * (1 - dan) + .02) * ai); ctx.fill(); ctx.strokeStyle = fg(ai * (1 - dan * .5)); ctx.lineWidth = 4; ctx.stroke();
    if (dan > 0) trazo([[x - 18, y - 22], [x - 4, y - 6], [x - 14, y + 4], [x + 4, y + 22]], dan, ai, 3);
  });
  // la abeja: vuela en ochos a la derecha; cuando la alcanza, se tambalea y baja
  const bx0 = 175 + Math.sin(u * 2.2) * 50, by0 = -110 + Math.sin(u * 4.4) * 30, bx = bx0, by = lerp(by0, 150, cae * .8), giro = Math.cos(u * 2.2) * .25 + cae * .9 + Math.sin(u * 20) * .15 * alcanza;
  // el rayo que va de la colmena rota a la abeja
  if (u > m) { const p = eo(P_(u, m, m + .2)), x1 = 80, y1 = 20, pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([lerp(x1, bx, t) + (i % 2 ? 12 : -12) * (i > 0 && i < 8), lerp(y1, by, t)]); } trazo(pts, p, a * (.6 + .4 * Math.abs(Math.sin(u * 15))), 4); }
  f083_abejita(bx, by, 1.5, giro, a, u);
  if (alcanza > 0) { for (let k = 0; k < 3; k++) aro(bx, by, 50 + k * 16 + cae * 20, alcanza * (1 - cae) * .6, 3); T('−', bx + 70, by - 60, { z: 60, w: 800, a: alcanza }); }
  } finally { ctx.restore(); }
};

// 6 · Si no está bien, no lo hagas / si no es verdad, no lo digas: la mano va al botón y se detiene (✗); en m el globo de la mentira sale, se tacha y la boca se cierra.
G.f083_verdad = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .1), piso = 172, hx = 10, hy = -62, s = 2.1;
  linea(-190, piso, 190, piso, a * .45, 3);
  // cuerpo grande
  const cuello = hy + 52;
  aro(hx, hy, 48, a, 5); linea(hx, cuello, hx, 100, a, 6); linea(hx, 100, hx - 30, piso, a, 6); linea(hx, 100, hx + 30, piso, a, 6);
  // brazo izquierdo: va al botón y se regresa
  const t1 = m * .55, va = eio(P_(u, .2, t1)) * (1 - eio(P_(u, t1 + .3, m))), bx = -135, by = 105;
  const mano = [lerp(hx - 50, bx + 10, va), lerp(60, by - 30, va)]; linea(hx, cuello + 20, mano[0], mano[1], a, 6);
  linea(hx, cuello + 20, hx + 45, 80, a, 6);
  rr(bx - 45, by, 90, piso - by, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.ellipse(bx, by - 8, 36, 14, 0, 0, TAU_); ctx.fillStyle = fg(.7 * a); ctx.fill();
  tache(bx, by - 62, 24, P_(u, t1, t1 + .25), a, 7);
  // cara: ojos y boca
  disco(hx - 16, hy - 8, 5, a); disco(hx + 16, hy - 8, 5, a);
  const cierra = eio(P_(u, m + (d - m) * .6, m + (d - m) * .6 + .3));
  if (cierra < .5) { ctx.beginPath(); ctx.ellipse(hx, hy + 20, 12 * (1 - cierra * 2) + 2, 8 * (1 - cierra * 2) + 1, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  else { linea(hx - 22, hy + 20, hx + 22, hy + 20, a, 4); for (let i = -2; i <= 2; i++) linea(hx + i * 8, hy + 14, hx + i * 8, hy + 26, a * .8, 2.5); }
  // el globo (después de m)
  const sale = ap(u, m, .3), tacha = P_(u, m + (d - m) * .45, m + (d - m) * .45 + .25), desinfla = 1 - eio(P_(u, m + (d - m) * .6, m + (d - m) * .6 + .35));
  const gk = back(sale) * desinfla, gx = lerp(hx + 30, 112, gk), gy = lerp(hy + 20, -128, gk);
  if (gk > .02) { ctx.save(); ctx.translate(gx, gy); ctx.scale(gk * .72, gk * .72); rr(-95, -55, 190, 110, 40); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    for (let j = 0; j < 2; j++) { const pts = []; for (let i = 0; i <= 20; i++) pts.push([-60 + i * 6, -14 + j * 30 + Math.sin(i * .9 + u * 8) * 7]); trazo(pts, 1, a * .8, 4); }
    ctx.beginPath(); ctx.moveTo(-60, 50); ctx.lineTo(-90, 80); ctx.lineTo(-30, 52); ctx.stroke(); tache(0, 0, 50, tacha, a, 8); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 7 · Para sí mismo: el emperador con corona de laurel escribe; en m las letras salen del papel, dan la vuelta y le regresan al pecho.
G.f083_simismo = (u, d, m) => {
  ctx.save(); ctx.scale(1.42, 1.42); try {
  const a = ap(u, .1), piso = 175, ty = 100, sx = -140, s = 1.6, st = piso - 50;
  linea(-190, piso, 190, piso, a * .45, 3);
  // banco, mesa y papel
  linea(sx - 34, st, sx + 30, st, a, 5); linea(sx - 26, st, sx - 26, piso, a, 4); linea(sx + 22, st, sx + 22, piso, a, 4);
  linea(-50, ty, 180, ty, a, 6); linea(-30, ty, -30, piso, a, 5); linea(160, ty, 160, piso, a, 5);
  ctx.beginPath(); ctx.moveTo(30, ty - 4); ctx.lineTo(170, ty - 4); ctx.lineTo(150, ty - 30); ctx.lineTo(50, ty - 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // el emperador sentado (con corona de laurel)
  const cx = sx, hipY = st - 4, headY = hipY - 62 * s, cy = hipY + 30 * s;
  disco(cx, headY, 15 * s, a); linea(cx, headY + 16 * s, cx - 4, hipY, a, 6);
  linea(cx - 4, hipY, cx + 44, hipY, a, 6); linea(cx + 44, hipY, cx + 48, piso, a, 6);
  { const hy = headY - 15 * s - 2; ctx.beginPath(); ctx.moveTo(cx - 20, hy + 8); ctx.lineTo(cx - 20, hy - 14); ctx.lineTo(cx - 10, hy - 3); ctx.lineTo(cx, hy - 18); ctx.lineTo(cx + 10, hy - 3); ctx.lineTo(cx + 20, hy - 14); ctx.lineTo(cx + 20, hy + 8); ctx.closePath(); ctx.fillStyle = fg(.8 * a); ctx.fill(); }

  // brazo que escribe
  const pen = [lerp(80, 130, (Math.sin(u * 7) + 1) / 2), ty - 22 + Math.sin(u * 23) * 3], sh = [cx + 2, cy - 64 * s];
  linea(sh[0], sh[1], pen[0], pen[1], a, 6); linea(pen[0], pen[1], pen[0] + 14, pen[1] - 40, a, 4);
  // renglones que aparecen en el papel
  const esc = P_(u, .2, d); for (let r = 0; r < 3; r++) { const k = clamp(esc * 4 - r); if (k > 0) linea(62 + r * 4, ty - 24 + r * 7, lerp(62 + r * 4, 140 - r * 4, k), ty - 24 + r * 7, a * .6, 2.5); }
  // en m: lo escrito sale, da la vuelta y regresa a él
  const vuelta = P_(u, m, m + (d - m) * .7);
  const B = (t) => { const P0 = [100, ty - 40], P1 = [150, -170], P2 = [-190, -175], P3 = [cx + 10, cy - 60 * s], k = 1 - t; return [k * k * k * P0[0] + 3 * k * k * t * P1[0] + 3 * k * t * t * P2[0] + t * t * t * P3[0], k * k * k * P0[1] + 3 * k * k * t * P1[1] + 3 * k * t * t * P2[1] + t * t * t * P3[1]]; };
  if (vuelta > 0) { const pts = []; for (let i = 0; i <= 40; i++) pts.push(B(i / 40)); ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -u * 50; trazo(pts, eo(vuelta), a * .7, 4); ctx.restore();
    const [ex, ey] = B(eo(vuelta)), [px, py] = B(Math.max(0, eo(vuelta) - .03)); if (vuelta < 1) flecha(px, py, ex, ey, 1, a, 5);
    for (let i = 0; i < 4; i++) { const q = clamp(eo(vuelta) - i * .06); if (q > 0 && q < 1) { const [lx, ly] = B(q); disco(lx, ly, 5, a); } } }
  const llega = ap(u, m + (d - m) * .7, .2);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(cx, cy - 64 * s, 30 + q * 90, llega * .55 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f083_levantate: [['tictac', .1, .25], ['campana', .3, .3], ['ascenso', 'm', .35]],
  f083_venganza: [['whoosh', .05, .3], ['golpe', .25, .35], ['caida', .6, .3]],
  f083_discutir: [['notificacion', .15, .25], ['pop', .64, .35], ['ascenso', .85, .3]],
  f083_color: [['burbujas', .1, .3], ['campanilla', 'm', .35]],
  f083_abeja: [['zumbido', .05, .2], ['cristal', .3, .3], ['descenso', 'm', .3]],
  f083_verdad: [['error', .35, .3], ['pop', 'm', .3], ['cremallera', .85, .3]],
  f083_simismo: [['teclear', .1, .25], ['whoosh', 'm', .3], ['latido', .9, .35]],
});
