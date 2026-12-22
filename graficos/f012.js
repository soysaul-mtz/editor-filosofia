// Gráficos de «Las 6 trampas sociales que NO conoces» (serie filosofía f012, 12 dic 2026).

// vaca de línea, mirando a la derecha; come = cabeza agachada (0..1)
function f012_vaca(x, y, s, a, u, come) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const [lx, f] of [[-34, 0], [-20, 1], [22, 2], [34, 3]]) linea(lx, 10, lx + Math.sin(u * 3 + f) * 2, 46, a, 5);
  rr(-50, -26, 100, 46, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  disco(-18, -6, 10, a * .35); disco(14, 4, 8, a * .35);
  const hy = lerp(-34, 0, come) + Math.sin(u * 4) * 2; ctx.beginPath(); ctx.ellipse(62, hy, 20, 15, .3 + come * .4, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  linea(54, hy - 14, 50, hy - 26, a, 4); linea(66, hy - 14, 70, hy - 26, a, 4); disco(66, hy - 3, 3, a);
  linea(-50, -18, -62, 4 + Math.sin(u * 5) * 6, a, 3.5); ctx.restore();
}

// 1 · La tragedia de los comunes: cada pastor mete una vaca más (+1); el pasto se acaba y la tierra se raja.
G.f012_comunes = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), N = 6, n = 1 + Math.floor(eio(P_(u, .25, m)) * (N - 1) + .001), fin = eio(P_(u, m, lerp(m, d, .7))), rem = ap(u, lerp(m, d, .7), .3);
  const pasto = clamp(1 - (n - 1) / (N - 1) * .55 - fin * .45), gy = 190;
  // el suelo
  ctx.beginPath(); ctx.moveTo(-270, gy); ctx.quadraticCurveTo(0, gy - 30, 270, gy); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // el pasto: briznas que se van acabando
  for (let i = 0; i < 30; i++) { const x = -255 + i * 17.5, base = gy - 30 * (1 - (x / 270) ** 2) + 2, h = (26 + hash(i, 4) * 30) * pasto * (hash(i, 7) < pasto + .2 ? 1 : 0), sw = Math.sin(u * 2.5 + i) * 5;
    if (h > 1) { ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x + sw * .5, base - h * .6, x + sw, base - h); ctx.strokeStyle = fg(a * .75); ctx.lineWidth = 3; ctx.stroke(); } }
  // grietas cuando ya no queda nada
  if (rem > 0) for (const [x0, s] of [[-150, 1], [20, -1], [160, 1]]) trazo([[x0, gy - 22], [x0 + 10 * s, gy - 4], [x0 - 4 * s, gy + 14], [x0 + 12 * s, gy + 34]], rem, rem * .9, 3.5);
  // las vacas que van llegando
  const V = [[-150, 80], [60, 70], [-40, -40], [170, -20], [-195, -30], [175, 125]];
  for (let i = 0; i < N; i++) { if (i >= n) continue; const t0 = i ? lerp(.25, m, i / (N - 1)) : .1, k = ap(u, t0, .3), [vx, vy] = V[i];
    f012_vaca(vx + (1 - k) * 60, vy, .95, a * k, u + i, .5 + .5 * Math.sin(u * 2 + i) * (1 - rem));
    const q = P_(u, t0, t0 + .8); if (i && q > 0 && q < 1) mono_('+1', vx + 10, vy - 60 - q * 40, Math.sin(q * Math.PI), 30); }
  } finally { ctx.restore(); }
};

// ciervo de perfil, mirando a la izquierda
function f012_ciervo(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const [lx, f] of [[-30, 0], [-18, 1], [24, 2], [36, 3]]) linea(lx, 10, lx + Math.sin(u * 6 + f) * 3, 64, a, 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 54, 26, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(-40, -12, -58, -54, a, 9); ctx.beginPath(); ctx.ellipse(-66, -60, 18, 11, -.3, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  trazo([[-60, -70], [-56, -96], [-44, -114]], 1, a, 4); trazo([[-56, -90], [-70, -104]], 1, a, 3.5); trazo([[-70, -70], [-84, -94], [-80, -112]], 1, a, 4); trazo([[-82, -96], [-96, -104]], 1, a, 3.5);
  trazo([[52, -6], [62, -16]], 1, a, 4); ctx.restore();
}
// liebre
function f012_liebre(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 24, 16, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  disco(20, -12, 10, a * .5); aro(20, -12, 11, a, 3.5); ctx.beginPath(); ctx.ellipse(18, -36, 5, 16, -.2, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.ellipse(28, -34, 5, 16, .3, 0, TAU_); ctx.stroke(); disco(-24, -4, 6, a); ctx.restore();
}

// 2 · La caza del ciervo: cuatro cazadores rodean al ciervo; uno se va tras la liebre, se abre el hueco y el ciervo se escapa.
G.f012_ciervo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), tL = m * .42, tE = m * .72, va = eio(P_(u, tL, tE + .3)), esc = eio(P_(u, tE, tE + .8));
  const cx = -10, cy = 50, rx = 215, ry = 140;
  // el cerco punteado (se abre del lado del que se va)
  const hueco = va * .55; ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.lineDashOffset = -u * 20;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, hueco, TAU_ - hueco); ctx.stroke(); ctx.restore();
  // el ciervo: quieto mientras está rodeado, luego sale disparado por el hueco
  const dxv = lerp(0, 330, esc), dy = -Math.sin(esc * Math.PI) * 40;
  f012_ciervo(cx + dxv, cy - 10 + dy + Math.sin(u * 2) * 3 * (1 - esc), 1.35, a * (1 - pr(esc, .6, 1)), u * (esc > 0 ? 3 : .4));
  // los cazadores
  const H = [[-rx, 0], [-rx * .45, -ry * .92], [rx * .45, -ry * .92], [rx, 0]];
  for (let i = 0; i < 4; i++) { let [hx, hy] = H[i]; hx += cx; hy += cy + 50; let al = a;
    if (i === 3) { hx = lerp(hx, 250, va); hy = lerp(hy, 230, va); al = a * (1 - pr(u, lerp(tE, d, .7), d) * .4); }
    monito(hx, hy, { s: 1.3, a: al, brazos: i === 3 ? va * Math.sin(u * 12) * .6 : .25 + .1 * Math.sin(u * 3 + i), inc: i === 3 ? va * .25 : 0 }); }
  // la liebre que brinca
  const la = ap(u, tL * .6, .3), lx = 235 + Math.sin(u * 2) * 12, ly = 230 - Math.abs(Math.sin(u * 7)) * 22; f012_liebre(lx, ly, 1.1, la, u);
  // remate: el ciervo se fue — el cerco queda vacío
  const rem = ap(u, tE + .8, .3); T('?', cx, cy + Math.sin(u * 4) * 5, { z: 110 * rebote(u, tE + .8, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// 3 · El juego del ultimátum: 100 se reparten 90 y 10; el otro dice NO y nadie se queda con nada.
G.f012_ultimatum = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rep = eio(P_(u, .4, m * .6)), no = ap(u, m * .9, .3), cae = ei(P_(u, m + .15, m + .75)), rem = ap(u, m + .75, .3);
  const L = -195, R = 195, py = 220;
  monito(L, py, { s: 1.5, a, brazos: .3 * rep }); monito(R, py, { s: 1.5, a, brazos: no * (.6 + .2 * Math.sin(u * 8)) });
  mono_('100', 0, -205, a * (1 - rep) * .9, 30);
  // diez barras: nueve se van con quien reparte, una con el otro
  for (let i = 0; i < 10; i++) { const x0 = -198 + i * 44, y0 = -150, mio = i < 9;
    const tx = mio ? L - 40 + (i % 3) * 40 - 40 : R - 20, ty = mio ? 20 - Math.floor(i / 3) * 52 : 20;
    let x = lerp(x0, tx, rep), y = lerp(y0, ty, rep) + cae * (380 + i * 12); const rot = cae * (hash(i, 2) - .5) * 3;
    if (cae >= 1) continue; ctx.save(); ctx.translate(x + 18, y + 22); ctx.rotate(rot); rr(-18, -22, 36, 44, 7); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  mono_('90', L, -110, a * rep * (1 - cae), 30); mono_('10', R, -110, a * rep * (1 - cae), 30);
  // el NO
  if (no > 0) { const bx = R - 10, by = -20; rr(bx - 60, by - 120, 120, 70, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(no); ctx.lineWidth = 4.5; ctx.stroke();
    T('NO', bx, by - 84, { z: 44 * rebote(u, m * .9, .35), w: 800, a: no }); trazo([[bx - 10, by - 50], [bx + 4, by - 28], [bx + 20, by - 50]], 1, no, 4); }
  // remate: los dos con cero
  for (const x of [L, R]) { T('0', x, 30 + Math.sin(u * 4 + x) * 4, { z: 64 * rebote(u, m + .75, .4), w: 800, a: rem }); }
  } finally { ctx.restore(); }
};

// 4 · La paradoja de Abilene: un coche con cuatro que dicen SÍ… y por dentro los cuatro piensan NO.
G.f012_abilene = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), gy = 230, bump = Math.abs(Math.sin(u * 9)) * 3;
  // la carretera que corre
  linea(-280, gy, 280, gy, a, 4.5); for (let i = 0; i < 7; i++) { const x = 280 - ((u * 260 + i * 90) % 630); linea(x, gy + 26, x + 40, gy + 26, a * .5, 4); }
  // el letrero ABILENE que se acerca al final
  const sx = lerp(330, 205, eio(P_(u, m, d))); if (sx < 290) { linea(sx, gy, sx, gy - 150, a, 4.5); rr(sx - 78, gy - 200, 156, 50, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_('ABILENE', sx, gy - 175, a, 24); }
  // el coche
  ctx.save(); ctx.translate(-30, -bump);
  ctx.beginPath(); ctx.moveTo(-200, 190); ctx.lineTo(-200, 130); ctx.quadraticCurveTo(-196, 112, -170, 110); ctx.lineTo(-130, 110); ctx.lineTo(-96, 50); ctx.lineTo(110, 50); ctx.lineTo(150, 110); ctx.lineTo(190, 116); ctx.quadraticCurveTo(206, 120, 206, 140); ctx.lineTo(206, 190); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(4, 54, 4, 110, a * .7, 4); linea(-140, 110, 160, 110, a * .5, 3);
  const P4 = [-75, -25, 50, 100];
  for (const x of P4) { disco(x, 82, 17, a); linea(x, 99, x, 110, a, 5); }
  ctx.restore();
  for (const wx of [-150, 110]) { const y = 190 - bump; disco(wx, y + 8, 34, 1, bg(1)); aro(wx, y + 8, 34, a, 5); const g = u * 9; linea(wx, y + 8, wx + Math.cos(g) * 26, y + 8 + Math.sin(g) * 26, a * .7, 3.5); linea(wx, y + 8, wx - Math.cos(g) * 26, y + 8 - Math.sin(g) * 26, a * .7, 3.5); }
  // las burbujas: SÍ que se vuelve NO, una por una
  for (let i = 0; i < 4; i++) { const hxx = P4[i] - 30, x = [-192, -64, 64, 192][i], t0 = m + i * (d - m) * .14, k = ap(u, t0, .25), ent = ap(u, .2 + i * .12, .25), y = -90 + Math.sin(u * 2.5 + i) * 6;
    const dic = k < .5; ctx.save(); if (!dic) ctx.setLineDash([7, 7]); rr(x - 50, y - 44, 100, 74, 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ent); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    if (dic) trazo([[x - 8, y + 30], [lerp(x, hxx, .35), y + 62], [x + 10, y + 30]], 1, a * ent, 4); else { disco(lerp(x, hxx, .25), y + 50, 7, k); disco(lerp(x, hxx, .5), y + 76, 4.5, k); }
    T(dic ? 'SÍ' : 'NO', x, y - 6, { z: 40 * (dic ? 1 : rebote(u, t0 + .12, .3)), w: 800, a: a * ent * (dic ? 1 - k * 2 : 1) }); }
  } finally { ctx.restore(); }
};

// 5 · La subasta del dólar: un billete de $1; dos ofertas que suben por turnos y rebasan la raya del $1.
G.f012_subasta = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), V = [.2, .4, .6, .8, .95, 1.0, 1.1, 1.25, 1.4, 1.55];
  const i1 = Math.floor(P_(u, .3, m) * 4.999), i2 = u > m ? 5 + Math.floor(P_(u, m, d * .92) * 4.999) : i1, idx = u > m ? i2 : i1;
  const base = 215, esc = 175, yv = v => base - v * esc, lineaY = yv(1);
  // el billete
  const bw = 200, bh = 96, by = -170 + Math.sin(u * 2) * 4; ctx.save(); ctx.translate(0, by); ctx.rotate(Math.sin(u * 1.5) * .04);
  rr(-bw / 2, -bh / 2, bw, bh, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(-bw / 2 + 10, -bh / 2 + 10, bw - 20, bh - 20, 6); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 2.5; ctx.stroke();
  T('$1', 0, 3, { z: 54, w: 800, a }); ctx.restore();
  // la raya del $1
  const cruz = u > m ? ap(u, m, .3) : 0;
  linea(-250, lineaY, 250, lineaY, a * (.55 + .45 * cruz * (.5 + .5 * Math.sin(u * 10))), 3.5, [12, 10]); mono_('$1', 240, lineaY - 24, a, 26);
  // los dos postores y sus barras
  for (const [x, lado] of [[-90, 0], [90, 1]]) { let v = 0; for (let k = 0; k <= idx; k++) if (k % 2 === lado) v = V[k];
    const ult = idx % 2 === lado, top = yv(v), hh = base - top, crec = 1;
    if (hh > 0) { rr(x - 40, top, 80, hh, 8); ctx.fillStyle = fg((ult ? .35 : .18) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
      if (v > 1) { ctx.save(); rr(x - 40, top, 80, lineaY - top, 8); ctx.clip(); for (let s = -6; s < 6; s++) linea(x - 60 + s * 18 + (u * 20) % 18, top, x - 60 + s * 18 + 40 + (u * 20) % 18, top + 60, a * .8, 3); ctx.restore(); }
      mono_('$' + v.toFixed(2), x, top - 26, a * (ult ? 1 : .7), 26); }
    monito(x * 2.4, 250, { s: 1.15, a, brazos: ult ? .8 + .15 * Math.sin(u * 10) : 0 }); }
  linea(-250, base, 250, base, a * .5, 3);
  } finally { ctx.restore(); }
};

// 6 · La paradoja de Braess: dos rutas repartidas; se abre un atajo, todos lo toman, se atora… y el reloj marca más.
G.f012_braess = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), tN = m * .45, nueva = eio(P_(u, tN, tN + .5)), cambio = P_(u, tN + .4, tN + 1.1), rem = ap(u, m, .3);
  const A = [-240, 40], B = [240, 40], Tn = [0, -140], Bn = [0, 220];
  // calles: angostas (una raya) y anchas (doble raya)
  const angosta = (p, q) => linea(p[0], p[1], q[0], q[1], a * .9, 4.5);
  const ancha = (p, q, al = a) => { const an = Math.atan2(q[1] - p[1], q[0] - p[0]), ox = -Math.sin(an) * 10, oy = Math.cos(an) * 10; linea(p[0] + ox, p[1] + oy, q[0] + ox, q[1] + oy, al, 4); linea(p[0] - ox, p[1] - oy, q[0] - ox, q[1] - oy, al, 4); };
  angosta(A, Tn); ancha(Tn, B); ancha(A, Bn); angosta(Bn, B);
  // el atajo nuevo
  if (nueva > 0) { const y1 = lerp(Tn[1], Bn[1], nueva); ancha(Tn, [0, y1], a); mono_('NUEVA', 52, 40, ap(u, tN + .3) * (.6 + .4 * Math.sin(u * 4)), 24); }
  for (const [p, s] of [[A, 'A'], [B, 'B']]) { disco(p[0], p[1], 30, 1, bg(1)); aro(p[0], p[1], 30, a, 4.5); T(s, p[0], p[1] + 2, { z: 32, w: 800, a }); }
  disco(Tn[0], Tn[1], 9, a); disco(Bn[0], Bn[1], 9, a);
  // los coches: antes repartidos (rápido), después todos por el atajo (lento y amontonados)
  const pos = (ruta, q) => { const L = []; let tot = 0; for (let i = 1; i < ruta.length; i++) { const l = Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]); L.push(l); tot += l; }
    let r = q * tot; for (let i = 1; i < ruta.length; i++) { if (r <= L[i - 1]) { const k = r / L[i - 1]; return [lerp(ruta[i - 1][0], ruta[i][0], k), lerp(ruta[i - 1][1], ruta[i][1], k)]; } r -= L[i - 1]; } return ruta[ruta.length - 1]; };
  for (let k = 0; k < 10; k++) { const q0 = cic_(u, .32, k / 10), ruta0 = k % 2 ? [A, Tn, B] : [A, Bn, B], [x0, y0] = pos(ruta0, q0); disco(x0, y0, 9, a * (1 - cambio)); }
  if (cambio > 0) for (let k = 0; k < 14; k++) { const q = cic_(u, .12, k / 14 * .55), [x, y] = pos([A, Tn, Bn, B], q); rr(x - 9, y - 9, 18, 18, 4); ctx.fillStyle = fg(a * cambio); ctx.fill(); }
  // el reloj del viaje: el tiempo se alarga
  const cx = 190, cy = -150, R = 54, f = lerp(.45, .85, eio(P_(u, tN + .6, m + .4)));
  aro(cx, cy, R, a, 4.5); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 8, -Math.PI / 2, -Math.PI / 2 + f * TAU_); ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill();
  linea(cx, cy, cx + Math.sin(f * TAU_) * (R - 6), cy - Math.cos(f * TAU_) * (R - 6), a, 4.5); disco(cx, cy, 5, a);
  T('+', cx + 84, cy - 4, { z: 64 * rebote(u, m, .4), w: 800, a: rem * pulso(u, m + .3, .4, .2) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f012_comunes: [['campanilla', .1, .3], ['pop', .4, .3], ['rasgar', .85, .3]],
  f012_ciervo: [['pasos', .25, .3], ['whoosh', .55, .3], ['error', .8, .25]],
  f012_ultimatum: [['caja', .15, .3], ['error', .5, .3], ['caida', .62, .35]],
  f012_abilene: [['motor', .05, .3], ['pop', 'm', .3], ['pop', .85, .3]],
  f012_subasta: [['mazo', .1, .3], ['contador', .4, .3], ['golpe', 'm', .35]],
  f012_braess: [['motor', .1, .25], ['cremallera', .3, .3], ['tictac', 'm', .3]],
});
