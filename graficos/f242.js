// Gráficos de «6 palabras en sánscrito que usas sin saberlo» (serie filosofía, bloque D, 12 dic 2026).

const f242_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f242_hoja = (x, y, g, s, al) => { if (al <= .01 || s <= .01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(g); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(20, -22, 46, 0); ctx.quadraticCurveTo(20, 22, 0, 0); ctx.closePath(); ctx.fillStyle = fg(.2 * al); ctx.fill(); f242_tr(al, 3.5); linea(0, 0, 40, 0, al * .5, 2); ctx.restore(); };

// 1 · Karma: el monito lanza algo (una acción); cae en la tierra. En m, de ahí brota una planta y una flecha punteada regresa hacia él.
G.f242_karma = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), suelo = 150, X = -170, SX = 120, tira = P_(u, .25, Math.max(.9, m - .1)), brota = eo(P_(u, m, m + 1.4)), vuelve = P_(u, m + .8, m + 1.8);
  linea(-250, suelo, 250, suelo, a * .6, 4); for (let k = 0; k < 8; k++) { const x = -230 + k * 64; linea(x, suelo + 18, x + 26, suelo + 18, a * .25, 3); }
  monito(X, suelo, { s: 1.55, a, brazos: tira > 0 && tira < .3 ? 1 : (tira >= .3 ? .3 : -.2) });
  // la semilla en el aire
  if (tira > 0) { const q = eio(tira), x = lerp(X + 25, SX, q), y = lerp(suelo - 110, suelo - 6, q) - Math.sin(q * Math.PI) * 170;
    if (q < 1) { disco(x, y, 9, a); for (let k = 1; k < 6; k++) { const qq = Math.max(0, q - k * .04); disco(lerp(X + 25, SX, qq), lerp(suelo - 110, suelo - 6, qq) - Math.sin(qq * Math.PI) * 170, 6 - k, a * .3); } }
    else { ctx.save(); ctx.beginPath(); ctx.ellipse(SX, suelo - 4, 12, 7, 0, 0, TAU_); ctx.fillStyle = fg(a); ctx.fill(); ctx.restore(); } }
  const imp = P_(u, Math.max(.9, m - .1), Math.max(.9, m - .1) + .6); if (imp > 0 && imp < 1) ctx.save(), ctx.beginPath(), ctx.ellipse(SX, suelo, 20 + imp * 70, 4 + imp * 12, 0, 0, TAU_), f242_tr(a * .6 * (1 - imp), 3), ctx.restore();
  // la planta que brota
  if (brota > 0) { const h = brota * 210, sw = Math.sin(u * 2) * 6; const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([SX + Math.sin(t * 3) * 14 * t + sw * t, suelo - t * h]); } trazo(pts, 1, a, 5);
    for (let k = 0; k < 4; k++) { const t = .3 + k * .18, gl = ap(u, m + .3 + k * .25, .35); if (t * h < 20) continue; const px = SX + Math.sin(t * 3) * 14 * t + sw * t, py = suelo - t * h; f242_hoja(px, py, k % 2 ? -.5 : Math.PI + .5, 1.2 * gl, a * gl); }
    if (brota > .8) { const ty = suelo - h; aro(SX + sw, ty - 14, 16, a, 4); disco(SX + sw, ty - 14, 7, a); } }
  // lo que regresa
  if (vuelve > 0) { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([lerp(SX - 30, X + 40, t), -60 - Math.sin(t * Math.PI) * 120]); } ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; trazo(pts, eo(vuelve), a * .8, 4); ctx.restore();
    if (vuelve >= 1) { const an = Math.atan2(pts[24][1] - pts[22][1], pts[24][0] - pts[22][0]), [ex, ey] = pts[24]; linea(ex, ey, ex - Math.cos(an - .5) * 22, ey - Math.sin(an - .5) * 22, a, 4); linea(ex, ey, ex - Math.cos(an + .5) * 22, ey - Math.sin(an + .5) * 22, a, 4); } }
  } finally { ctx.restore(); }
};

// 2 · Yoga: un yugo baja sobre dos piezas sueltas (CUERPO y MENTE) que se mueven cada una por su lado. En m se juntan en un monito en postura de árbol, que brilla.
G.f242_yoga = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), baja = eio(P_(u, .3, m - .3)), une = eio(P_(u, m - .2, m + .5)), yy = lerp(-185, -70, baja);
  // las dos piezas
  const sep = lerp(150, 0, une), bx = -sep + Math.sin(u * 3) * 14 * (1 - une), mx = sep + Math.sin(u * 3 + 2) * 14 * (1 - une);
  const al1 = a * (1 - une);
  if (al1 > .01) { rr(bx - 45, 0, 90, 130, 14); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(al1, 5); mono_('CUERPO', bx, 172, al1, 24);
    disco(mx, 60, 56, 1, bg(1)); aro(mx, 60, 56, al1, 5); for (let k = 0; k < 3; k++) aro(mx, 60, 14 + k * 13, al1 * .4, 2.5, u * (k + 1), u * (k + 1) + 4); mono_('MENTE', mx, 172, al1, 24); }
  // el yugo
  const yal = a * (1 - une * .7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-230, yy - 10); ctx.quadraticCurveTo(0, yy - 40, 230, yy - 10); ctx.lineTo(230, yy + 12); ctx.quadraticCurveTo(0, yy - 18, -230, yy + 12); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * yal); ctx.fill(); f242_tr(yal, 5); ctx.restore();
  for (const s of [-1, 1]) { const x = s * lerp(150, 60, une); aro(x, yy + 6, 40, yal, 5, 0, Math.PI); }
  // el monito en árbol
  const ar = ap(u, m + .1, .4); if (ar > 0) { const cy = 150, s = 1.7 * (.8 + .2 * eo(ar)), resp = Math.sin(u * 2) * 3; ctx.save(); ctx.translate(0, cy); ctx.scale(s, s);
    disco(0, -84 + resp * .3, 13, ar); linea(0, -70, 0, -30, ar, 5); linea(0, -30, 0, 0, ar, 5); linea(0, -30, 16, -18, ar, 5); linea(16, -18, 0, -12, ar, 5);
    linea(0, -62, -12, -100, ar, 5); linea(0, -62, 12, -100, ar, 5); linea(-12, -100, 0, -114, ar, 4); linea(12, -100, 0, -114, ar, 4); ctx.restore();
    for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(0, cy - 90, 80 + q * 110, ar * .4 * (1 - q), 2.5); } linea(-120, cy, 120, cy, ar * .5, 3); }
  } finally { ctx.restore(); }
};

// 3 · Mantra: MAN (una cabeza) + TRA (un cincel). En m, la voz da vueltas y el cincel talla surcos dentro de la cabeza: lo que repites te da forma.
G.f242_mantra = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), HX = -60, HY = 20, R = 140, junta = eio(P_(u, m - .3, m + .3));
  // la cabeza de perfil (mira a la derecha)
  ctx.save(); ctx.beginPath(); ctx.moveTo(HX - 40, HY + 190); ctx.lineTo(HX - 40, HY + 120); ctx.bezierCurveTo(HX - 150, HY + 80, HX - 150, HY - 150, HX + 10, HY - 150); ctx.bezierCurveTo(HX + 130, HY - 150, HX + 140, HY - 40, HX + 120, HY - 10); ctx.lineTo(HX + 150, HY + 40); ctx.lineTo(HX + 122, HY + 50); ctx.lineTo(HX + 126, HY + 74); ctx.quadraticCurveTo(HX + 120, HY + 110, HX + 70, HY + 112); ctx.lineTo(HX + 70, HY + 190);
  ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a, 5); ctx.restore();
  mono_('MAN', HX - 10, HY + 230, a * ap(u, .2), 30);
  // el cincel, que entra a la cabeza
  const cx = lerp(200, HX + 10, junta), cy = lerp(-40, HY - 40, junta), gol = junta >= 1 ? Math.max(0, Math.sin(u * 9)) * 8 : 0;
  const ci = ap(u, .6, .3); if (ci > 0) { ctx.save(); ctx.translate(cx + gol, cy - gol); ctx.rotate(-.7); rr(-10, -90, 20, 70, 4); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a * ci, 4); ctx.beginPath(); ctx.moveTo(-6, -20); ctx.lineTo(6, -20); ctx.lineTo(4, 30); ctx.lineTo(0, 40); ctx.lineTo(-4, 30); ctx.closePath(); ctx.fillStyle = fg(.85 * a * ci); ctx.fill(); ctx.restore();
    mono_('TRA', 200, 90, a * ci * (1 - junta), 30); T('+', 110, 95, { z: 50, w: 800, a: a * ci * (1 - junta) }); }
  // los surcos que se tallan con cada vuelta
  if (junta > 0) { const n = clamp((u - m) / Math.max(.6, (d - m) / 3.2), 0, 3.2); for (let k = 0; k < 4; k++) { const p = clamp(n - k); if (p <= 0) continue; aro(HX, HY - 30, 22 + k * 22, a, 4.5 - k * .5, -Math.PI / 2 + u * .4 * (k % 2 ? -1 : 1), -Math.PI / 2 + u * .4 * (k % 2 ? -1 : 1) + TAU_ * p); }
    for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(HX + 140, HY + 60, 20 + q * 70, junta * .5 * (1 - q), 3, -.8, .8); } }
  } finally { ctx.restore(); }
};

// 4 · Nirvana: alrededor de una vela arden flamitas (los deseos). Un soplo llega y la apaga: sube el humo. En m las flamitas se apagan una por una y se traza un círculo en calma.
G.f242_nirvana = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), vy = 120, sopla = Math.max(.6, m - .7), apaga = ap(u, sopla, .2), calma = eo(P_(u, m + .2, m + 1.3));
  // la vela
  rr(-28, vy - 120, 56, 120, 6); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a, 5); linea(0, vy - 120, 0, vy - 136, a, 3.5); ctx.beginPath(); ctx.ellipse(0, vy + 4, 80, 12, 0, 0, TAU_); f242_tr(a * .6, 3);
  const fl = (1 - apaga) * (1 + .12 * Math.sin(u * 13) + .06 * Math.sin(u * 31)); if (fl > .01) { ctx.beginPath(); ctx.moveTo(0, vy - 138); ctx.quadraticCurveTo(-20, vy - 160, 0, vy - 138 - 64 * fl); ctx.quadraticCurveTo(20, vy - 160, 0, vy - 138); ctx.fillStyle = fg(.9 * a); ctx.fill(); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, vy - 170, 40 + q * 50, a * .3 * (1 - q) * (1 - apaga), 2.5); } }
  // el soplo
  const sp = P_(u, sopla - .6, sopla + .2); if (sp > 0 && sp < 1) for (let k = 0; k < 3; k++) { const x0 = lerp(-260, -60, sp) - k * 30; linea(x0, vy - 170 + k * 18, x0 + 60, vy - 170 + k * 18, a * Math.sin(sp * Math.PI) * .8, 4); }
  // el humo
  if (apaga > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3), pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([Math.sin(t * 5 + u * 2 + k * 2) * 18 * t, vy - 140 - t * 120 - q * 50]); } trazo(pts, 1, a * .55 * Math.sin(q * Math.PI) * apaga, 3); }
  // las flamitas de alrededor (deseos)
  for (let k = 0; k < 6; k++) { const g = -Math.PI / 2 + (k - 2.5) * .5, R = 210, x = Math.cos(g) * R * 1.05, y = vy - 40 + Math.sin(g) * R * .95 + 40, off = ap(u, m + k * .12, .2), al = a * ap(u, .15 + k * .05) * (1 - off), f = 1 + .2 * Math.sin(u * 11 + k * 3);
    if (al > .01) { ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.quadraticCurveTo(x - 14, y - 16 * f, x, y - 34 * f); ctx.quadraticCurveTo(x + 14, y - 16 * f, x + 10, y); ctx.closePath(); ctx.fillStyle = fg(.6 * al); ctx.fill(); }
    if (off > 0 && off < 1) disco(x, y - 20 - off * 30, 3, a * (1 - off)); }
  // el círculo de calma
  if (calma > 0) { aro(0, vy - 80, 215 + 3 * Math.sin(u * 2), a * .8, 6, -Math.PI / 2 - .2, -Math.PI / 2 - .2 + (TAU_ - .5) * calma); }
  } finally { ctx.restore(); }
};

// 5 · Avatar: una figura de luz baja del cielo por una línea y al tocar tierra se vuelve otra forma. En m aparece una pantalla y esa forma se vuelve una figurita de cuadritos que te representa.
G.f242_avatar = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), suelo = 175, baja = eio(P_(u, .2, m * .7)), pan = eo(P_(u, m - .1, m + .5));
  linea(-250, suelo, 250, suelo, a * .5 * (1 - pan), 3);
  // la línea del descenso
  ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -u * 40; linea(0, -210, 0, suelo - 10, a * .45 * (1 - pan), 3); ctx.restore();
  const y = lerp(-180, suelo - 70, baja), forma = ap(u, m * .7 - .1, .35);
  // la figura de luz que baja
  const al1 = a * (1 - forma); if (al1 > .01) { disco(0, y, 26, al1); for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u; linea(Math.cos(g) * 38, y + Math.sin(g) * 38, Math.cos(g) * (54 + 6 * Math.sin(u * 7 + i)), y + Math.sin(g) * (54 + 6 * Math.sin(u * 7 + i)), al1, 3.5); } }
  // la forma que toma en la tierra
  if (forma > 0 && pan < 1) { const s = 1.6 * rebote(u, m * .7 - .1); monito(0, suelo, { s, a: a * forma * (1 - pan), brazos: .5 + .2 * Math.sin(u * 4) }); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, suelo - 60, 70 + q * 50, forma * .4 * (1 - q) * (1 - pan), 2.5); } }
  // la pantalla y el avatar de cuadritos
  if (pan > 0) { const W = lerp(60, 330, pan), H = lerp(40, 380, pan), cy = 0; rr(-W / 2, cy - H / 2, W, H, 22); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a * pan, 5); rr(-W / 2 + 16, cy - H / 2 + 24, W - 32, H - 60, 8); f242_tr(a * pan * .5, 3); disco(0, cy + H / 2 - 18, 6, a * pan);
    const px = 26, MAPA = ['..##..', '..##..', '######', '.####.', '.#..#.', '.#..#.'], st = ap(u, m + .4, .3), bob = Math.round(Math.sin(u * 4) * 1.5) * 4;
    MAPA.forEach((fila, j) => [...fila].forEach((c, i) => { if (c !== '#') return; const on = ap(u, m + .3 + (j * 6 + i) * .015, .15); rr((i - 3) * px + 1, cy - 95 + j * px + 1 + bob, px - 3, px - 3, 2); ctx.fillStyle = fg(.85 * a * on); ctx.fill(); }));
    if (st > 0) { const cx = 90 + Math.sin(u * 2) * 10, cy2 = 80 + Math.cos(u * 2) * 8; ctx.beginPath(); ctx.moveTo(cx, cy2); ctx.lineTo(cx, cy2 + 34); ctx.lineTo(cx + 9, cy2 + 26); ctx.lineTo(cx + 17, cy2 + 40); ctx.lineTo(cx + 22, cy2 + 37); ctx.lineTo(cx + 15, cy2 + 23); ctx.lineTo(cx + 26, cy2 + 22); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a * st, 3); } }
  } finally { ctx.restore(); }
};

// 6 · Gurú: una balanza; de un lado una pluma, del otro cae un peso grande que la inclina. En m, GURÚ y GRAVE se unen en la misma raíz y un monito maestro se para sobre el peso.
G.f242_guru = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), cae = eio(P_(u, .3, .75)), inc = lerp(0, .32, cae) + .02 * Math.sin(u * 3), PY = -30, L = 170;
  // el poste
  linea(0, PY, 0, 175, a, 6); linea(-70, 175, 70, 175, a, 6); disco(0, PY, 10, a);
  // la barra
  const lx = -Math.cos(inc) * L, ly = PY - Math.sin(inc) * L, rx = Math.cos(inc) * L, ry = PY + Math.sin(inc) * L; linea(lx, ly, rx, ry, a, 5);
  const plato = (x, y) => { linea(x, y, x - 50, y + 70, a * .7, 3); linea(x, y, x + 50, y + 70, a * .7, 3); ctx.save(); ctx.beginPath(); ctx.moveTo(x - 62, y + 70); ctx.quadraticCurveTo(x, y + 96, x + 62, y + 70); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f242_tr(a, 4.5); ctx.restore(); };
  plato(lx, ly); plato(rx, ry);
  // la pluma (izquierda)
  ctx.save(); ctx.translate(lx, ly + 52 + Math.sin(u * 3) * 3); ctx.rotate(-.9 + Math.sin(u * 2) * .1); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -18, 34, 0); ctx.quadraticCurveTo(0, 14, -30, 0); f242_tr(a, 3.5); linea(-40, 2, 30, 0, a, 2.5); ctx.restore();
  // el peso (derecha) que cae
  const wy = lerp(-150, ry + 20, cae), wx = lerp(rx, rx, cae); ctx.save(); ctx.translate(wx, wy); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(24, -56); ctx.lineTo(-24, -56); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); f242_tr(a, 4.5); aro(0, -66, 12, a, 4); ctx.restore();
  const golpe = P_(u, .75, 1.3); if (golpe > 0 && golpe < 1) for (let k = 0; k < 5; k++) { const g = -Math.PI / 2 + (k - 2) * .4; linea(wx + Math.cos(g) * (50 + golpe * 30), wy - 30 + Math.sin(g) * (50 + golpe * 30), wx + Math.cos(g) * (66 + golpe * 40), wy - 30 + Math.sin(g) * (66 + golpe * 40), a * (1 - golpe), 3.5); }
  // en m: la misma raíz y el maestro sobre el peso
  const ra = ap(u, m, .35); if (ra > 0) { mono_('GURÚ', -165, -180, ra, 30); mono_('GRAVE', 165, -180, ra, 30); trazo([[-165, -160], [-165, -145], [0, -118], [165, -145], [165, -160]], eo(P_(u, m + .2, m + .7)), ra * .8, 3.5); disco(0, -118, 8 * pulso(u, m + .7, .4, .4), ra); }
  const ma = ap(u, m + .5, .35); if (ma > 0) monito(wx, wy - 80, { s: 1.05 * ma, a: ma, brazos: .3 + .2 * Math.sin(u * 3) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f242_karma: [['whoosh', .06, .25], ['gota', .2, .3], ['subida', 'm', .35]],
  f242_yoga: [['descenso', .1, .3], ['campanilla', 'm', .35]],
  f242_mantra: [['pop', .1, .3], ['metal', 'm', .3]],
  f242_nirvana: [['viento', .3, .35], ['apagado', 'm', .3]],
  f242_avatar: [['descenso', .05, .3], ['encendido', 'm', .35]],
  f242_guru: [['golpe_grave', .12, .4], ['acierto', 'm', .3]],
});
