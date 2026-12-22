// Gráficos de «6 palabras griegas sin traducción» (serie filosofía, bloque D, 12 dic 2026).

const f228_corazon = (cx, cy, s) => {   // traza un corazón (sin pintar) centrado en (cx, cy)
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const t = i / 60 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); }
  ctx.closePath();
};

// 1 · Eudaimonía: chispas que se apagan (felicidad de un rato) contra un árbol que crece entero; en m, todas las flechas apuntan a él.
G.f228_eudaimonia = (u, d, m) => {
  const a = ap(u, .05), g = eio(P_(u, .15, m * .95)), mece = Math.sin(u * 1.6) * .04;
  linea(-260, 235, 260, 235, a * .5, 3);
  // chispas de un rato: aparecen y se apagan
  for (let k = 0; k < 4; k++) {
    const q = cic_(u, .7, k * .27), x = -215 + (k % 2) * 60, y = -150 + k * 70, s = Math.sin(q * Math.PI) * (1 - ap(u, m, .4) * .7);
    for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + k; linea(x + Math.cos(an) * 8, y + Math.sin(an) * 8, x + Math.cos(an) * (10 + 26 * s), y + Math.sin(an) * (10 + 26 * s), s * .7, 3); }
  }
  // el árbol: cada nivel crece después del anterior
  const NIV = 5, hojas = [];
  const rama = (x, y, an, len, n) => {
    const k = clamp(g * NIV - n); if (k <= 0) return;
    const x2 = x + Math.cos(an) * len * k, y2 = y + Math.sin(an) * len * k;
    linea(x, y, x2, y2, a, Math.max(2.5, 8 - n * 1.4));
    if (k < 1) return;
    if (n === NIV - 1) { hojas.push([x2, y2]); return; }
    const ab = .42 + .05 * Math.sin(u * 1.3 + n);
    rama(x2, y2, an - ab + mece, len * .74, n + 1); rama(x2, y2, an + ab + mece, len * .74, n + 1);
  };
  ctx.save(); ctx.translate(60, 0); rama(0, 235, -Math.PI / 2 + mece * .5, 138, 0);
  const fl = ap(u, m * .8, .4);
  hojas.forEach(([x, y], i) => { const lat = 1 + .2 * Math.sin(u * 3 + i); disco(x, y, 9 * lat, fl); aro(x, y, 16 * lat, fl * .35, 2); });
  // remate en m: flechas de todas partes apuntan a la copa
  const fa = P_(u, m, m + .5);
  for (let i = 0; i < 6; i++) { const an = -2.9 + i * .55 + (i > 2 ? .6 : 0), r0 = 330, r1 = 175; flecha(Math.cos(an) * r0 * .82, -40 + Math.sin(an) * r0 * .55, Math.cos(an) * r1 * .82, -40 + Math.sin(an) * r1 * .55, eo(clamp(fa * 1.4 - i * .07)), .75, 4); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, -40, 120 + q * 110, ap(u, m + .3) * .5 * (1 - q), 3); }
  ctx.restore();
};

// 2 · Areté: el cuchillo corta limpio la fruta; en m, la silueta de lo que puedes ser se llena.
G.f228_arete = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -8); try {
  const a = ap(u, .05), fx = -140, fy = 90, R = 92, tc = m * .62, corte = eio(P_(u, tc - .35, tc)), abre = eo(P_(u, tc, tc + .4));
  // la fruta, que se parte en dos
  for (const s of [-1, 1]) {
    const dx = s * abre * 30, rot = s * abre * .18;
    ctx.save(); ctx.translate(fx + dx, fy); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, 0, R, s < 0 ? Math.PI / 2 : -Math.PI / 2, s < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath();
    ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    if (abre > 0) for (let i = 0; i < 3; i++) disco(s * 22, -30 + i * 30, 6, abre * a);
    ctx.restore();
  }
  linea(fx, fy - R, fx + 8, fy - R - 28, a, 4);
  // el cuchillo baja y corta
  const ky = lerp(0, fy + R + 20, corte) - (u > tc ? eio(P_(u, tc + .3, tc + .8)) * 100 : 0), ka = a * (1 - P_(u, tc + .4, tc + .8));
  if (ka > .01) { ctx.save(); ctx.translate(fx, ky); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-4, -110); ctx.quadraticCurveTo(30, -80, 26, -15); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ka); ctx.lineWidth = 4.5; ctx.stroke(); rr(-14, -168, 28, 58, 10); ctx.fillStyle = fg(.25 * ka); ctx.fill(); ctx.strokeStyle = fg(ka); ctx.stroke(); ctx.restore(); }
  if (corte > 0 && corte < 1) for (let i = 0; i < 5; i++) disco(fx + (hash(i, 2) - .5) * 40, ky + hash(i, 3) * 30, 3, .7);
  // la silueta de lo que puedes ser: se llena desde los pies
  const mx = 130, my = 200, am = ap(u, .2), lleno = eio(P_(u, m + .1, d * .92)), S = 2.5, h = 175;
  monito(mx, my, { s: S, a: am * .25, brazos: .15 });
  ctx.save(); ctx.beginPath(); ctx.rect(mx - 90, my - h * lleno - 4, 180, h * lleno + 8); ctx.clip(); monito(mx, my, { s: S, a: am, brazos: .15 + .4 * lleno }); ctx.restore();
  if (lleno > 0 && lleno < 1) linea(mx - 70, my - h * lleno, mx + 70, my - h * lleno, am, 3);
  if (lleno >= 1) for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(mx, my - 100, 90 + q * 70, (1 - q) * .5, 3); }
  } finally { ctx.restore(); }
};

// 3 · Kairós: el aro gira con una sola rendija; la bola sale justo a tiempo y pasa. Después, las que salen antes o después rebotan.
G.f228_kairos = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), R = 200, w = 1.9, th = m * .72, gw = .5, gap = (u - th) * w;   // en th la rendija está a la derecha (ángulo 0)
  aro(0, 0, R, a, 6, gap + gw / 2, gap + TAU_ - gw / 2);
  for (let i = 0; i < 24; i++) { const an = gap + i / 24 * TAU_; if (i === 0) continue; linea(Math.cos(an) * (R - 16), Math.sin(an) * (R - 16), Math.cos(an) * (R - 6), Math.sin(an) * (R - 6), a * .5, 2.5); }
  for (const s of [-1, 1]) { const an = gap + s * gw / 2; disco(Math.cos(an) * R, Math.sin(an) * R, 6, a); }
  // la manecilla del reloj, que sigue sola
  const h = u * 2.4; linea(0, 0, Math.cos(h) * 120, Math.sin(h) * 120, a * .6, 4); disco(0, 0, 12, a);
  // la bola justa
  const t0 = th - .4, r = 300 * (u - t0) / .6;
  if (u > t0 && r < 340) { for (let k = 0; k < 4; k++) disco(Math.max(0, r - k * 18), 0, 13 - k * 2.5, 1 - k * .22); }
  const fl = entre(u, th, th + .35, .1); if (fl > 0) for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_; linea(R + Math.cos(an) * 26, Math.sin(an) * 26, R + Math.cos(an) * 50, Math.sin(an) * 50, fl, 3); }
  if (u > th + .2) mono_('AHORA', R - 10, -75, ap(u, th + .2) * (1 - ap(u, m + .2)), 24);
  // antes y después: chocan con la pared y regresan
  for (let k = 0; k < 2; k++) {
    const ts = m + .15 + k * .55, q = P_(u, ts, ts + .7), an = (k ? 1 : -1) * 1.05, rr2 = q < .5 ? lerp(0, R - 20, eo(q * 2)) : lerp(R - 20, 60, ei((q - .5) * 2));
    if (q > 0 && q < 1) disco(Math.cos(an) * rr2, Math.sin(an) * rr2, 12, .85);
    if (q > .5) tache(Math.cos(an) * (R + 40), Math.sin(an) * (R + 40), 16, P_(u, ts + .35, ts + .6), 1 - P_(u, ts + 1.2, ts + 1.5), 6);
  }
  } finally { ctx.restore(); }
};

// 4 · Ataraxia: afuera, tormenta y golpes; adentro de la mente, el agua quieta. En m, la calma brilla.
G.f228_ataraxia = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), R = 130, cy = 10, calma = ap(u, m, .5);
  // olas bravas arriba y abajo
  for (const [y0, f] of [[-205, 0], [-170, 1.3], [195, 2.1], [230, .6]]) { const pts = []; for (let i = 0; i <= 50; i++) { const x = -280 + i * 11.2; pts.push([x, y0 + Math.sin(x / 26 + u * 5 + f) * 14 + Math.sin(x / 11 - u * 7) * 6]); } trazo(pts, 1, a * .55, 3); }
  // golpes que llegan de todos lados y rebotan en el borde
  for (let k = 0; k < 8; k++) {
    const q = cic_(u, .9, hash(k, 4)), an = hash(k, 1) * TAU_ + Math.floor(u * .9 + hash(k, 4)) * 1.7, r = q < .6 ? lerp(300, R + 14, q / .6) : lerp(R + 14, 230, (q - .6) / .4);
    const x = Math.cos(an) * r, y = cy + Math.sin(an) * r * .85; if (Math.abs(y) < 270) { disco(x, y, 7, a * .8 * (q < .6 ? 1 : 1 - (q - .6) / .4)); linea(x, y, x + Math.cos(an) * 24 * (q < .6 ? 1 : -1), y + Math.sin(an) * 20 * (q < .6 ? 1 : -1), a * .4, 3); }
    if (q > .58 && q < .7) aro(Math.cos(an) * (R + 10), cy + Math.sin(an) * (R + 10) * .85, 10 + (q - .58) * 160, (.7 - q) * 6, 2.5);
  }
  // la mente: un círculo con el agua quieta adentro
  disco(0, cy, R, 1, bg(1)); disco(0, cy, R, 1, fg(.06 + .06 * calma)); aro(0, cy, R, a, 5);
  ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R - 3, 0, TAU_); ctx.clip();
  linea(-R, cy + 30, R, cy + 30, a, 4); for (let i = 1; i < 3; i++) linea(-R * .6 + i * 8, cy + 30 + i * 18, R * .6 - i * 8, cy + 30 + i * 18, a * .3, 2.5);
  disco(0, cy - 30, 22, a * .9); aro(0, cy - 30, 22, 1, 1); disco(0, cy + 56, 10, a * .25);   // la luna y su reflejo quieto
  ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(0, cy, R + 12 + q * 50, calma * .55 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · Frónesis: la aguja va de «poco» a «demasiado» y encuentra el punto justo; en m, el punto cambia según el caso y la aguja lo sigue.
G.f228_fronesis = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), cx = 0, cy = 130, R = 230;
  aro(cx, cy, R, a, 6, Math.PI, TAU_);
  for (let i = 0; i <= 20; i++) { const an = Math.PI + i / 20 * Math.PI, l = i % 5 ? 14 : 26; linea(cx + Math.cos(an) * (R - 10), cy + Math.sin(an) * (R - 10), cx + Math.cos(an) * (R - 10 - l), cy + Math.sin(an) * (R - 10 - l), a * .6, i % 5 ? 2.5 : 4); }
  mono_('POCO', cx - R + 40, cy + 40, a * .8, 24); mono_('DEMASIADO', cx + R - 75, cy + 40, a * .8, 24);
  // el punto justo: al centro; en m+0.4 se mueve a otro caso
  const mueve = eio(P_(u, m + .3, m + .8)), mueve2 = eio(P_(u, m + (d - m) * .6, m + (d - m) * .6 + .5)), obj = lerp(lerp(.5, .3, mueve), .66, mueve2), anO = Math.PI + obj * Math.PI;
  disco(cx + Math.cos(anO) * (R + 26), cy + Math.sin(anO) * (R + 26), 11, a); aro(cx + Math.cos(anO) * (R + 26), cy + Math.sin(anO) * (R + 26), 20 + 4 * Math.sin(u * 5), a * .5, 2.5);
  // la aguja: oscila fuerte, se calma en el punto y luego lo sigue
  const calma = eio(P_(u, .2, m * .9)), osc = Math.sin(u * 4.2) * .45 * (1 - calma) + Math.sin(u * 7) * .015, an = Math.PI + clamp(obj + osc, .03, .97) * Math.PI;
  linea(cx, cy, cx + Math.cos(an) * (R - 50), cy + Math.sin(an) * (R - 50), a, 6); disco(cx, cy, 18, a); disco(cx, cy, 8, 1, bg(1));
  palomita(cx, cy - 95, 30, P_(u, m * .85, m * .85 + .3), a * (1 - mueve * (1 - mueve2) * .8), 8);
  } finally { ctx.restore(); }
};

// 6 · Filautía: un corazón late; en m se parte en dos: el sano da hacia afuera, el egoísta jala todo hacia sí.
G.f228_filautia = (u, d, m) => {
  const a = ap(u, .05), sep = eio(P_(u, m, m + .5)), lat = 1 + .07 * Math.max(0, Math.sin(u * 7)), s = lerp(8.5, 6, sep) * lat;
  const dibuja = (x, rel, tr) => { f228_corazon(x, -10, s); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(rel); ctx.fill(); ctx.strokeStyle = fg(tr); ctx.lineWidth = 5; ctx.stroke(); };
  const xl = -140 * sep, xr = 140 * sep;
  if (sep > 0) {
    // el sano: anillos y puntos que salen hacia afuera
    for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(xl, -10, 80 + q * 90, sep * .5 * (1 - q), 3); }
    for (let i = 0; i < 8; i++) { const q = cic_(u, .7, i / 8), an = i / 8 * TAU_; disco(xl + Math.cos(an) * (90 + q * 70), -10 + Math.sin(an) * (90 + q * 70), 6, sep * (1 - q)); }
    // el egoísta: puntos que giran y se los traga
    for (let i = 0; i < 10; i++) { const q = cic_(u, .6, i / 10), an = i / 10 * TAU_ + q * 2.5, r = lerp(200, 30, ei(q)); disco(xr + Math.cos(an) * r, -10 + Math.sin(an) * r * .8, 6, sep * Math.min(1, (1 - q) * 3) * .85); }
  }
  dibuja(xr, .08 * a, a * lerp(1, .7, sep)); dibuja(xl, .14 * a, a);
  if (sep > 0) { palomita(xl, 200, 30, P_(u, m + .6, m + .9), 1, 8); tache(xr, 200, 24, P_(u, m + (d - m) * .55, m + (d - m) * .55 + .3), 1, 7); }
};

Object.assign(SON, {
  f228_eudaimonia: [['chispa', .1, .3], ['ascenso', 'm', .35]],
  f228_arete: [['tijeras', .38, .35], ['subida', 'm', .3]],
  f228_kairos: [['tictac', .05, .3], ['flash', .5, .35], ['error', .85, .25]],
  f228_ataraxia: [['viento', .05, .3], ['campanilla', 'm', .35]],
  f228_fronesis: [['resorte', .1, .3], ['acierto', .27, .35], ['clic', .45, .3]],
  f228_filautia: [['latido', .05, .35], ['burbujas', 'm', .3]],
});
