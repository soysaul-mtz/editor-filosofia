// Gráficos de «6 ideas de Viktor Frankl que te cambian la mente» (serie filosofía, bloque D, 12 dic 2026).

const f237_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };
const f237_trazar = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// monito punteado (el que ya no está, o el que «pudo ser»)
const f237_fantasma = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.arc(0, -74, 15, 0, TAU_); ctx.moveTo(0, -58); ctx.lineTo(0, -24); ctx.lineTo(-13, 0); ctx.moveTo(0, -24); ctx.lineTo(13, 0); ctx.moveTo(-18, -32); ctx.lineTo(0, -48); ctx.lineTo(18, -32); f237_trazar(al, 4); ctx.restore(); };

// 1 · La última libertad: detrás, alambre de púas. Al monito le van quitando lo que tiene (casa, maleta, reloj, libro, anillo); en m le queda una sola cosa: la luz que sostiene en las manos.
G.f237_libertad = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), suelo = 190;
  // alambre de púas al fondo
  for (const y of [-40, 40]) { linea(-270, y, 270, y, a * .3, 2.5); for (let x = -240; x <= 240; x += 60) { const xx = x + ((u * 8) % 60); if (xx > 260) continue; linea(xx - 8, y - 8, xx + 8, y + 8, a * .3, 2.5); linea(xx - 8, y + 8, xx + 8, y - 8, a * .3, 2.5); } }
  for (const x of [-230, 230]) linea(x, -80, x, suelo, a * .35, 4);
  linea(-270, suelo, 270, suelo, a * .5, 3);
  // lo que le quitan: cinco cosas alrededor que salen volando una por una
  const N = 5, tq = (i) => .35 + i * (m - .6) / N;
  for (let i = 0; i < N; i++) {
    const an = -Math.PI / 2 + (i - 2) * .66, r0 = 175, q = eio(P_(u, tq(i), tq(i) + .45)), r = r0 + q * 110, x = Math.cos(an) * r, y = 40 + Math.sin(an) * r * .85, al = a * ap(u, .05 + i * .04) * (1 - q);
    if (al <= .01) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(q * 1.5 * (i % 2 ? 1 : -1)); ctx.scale(1.55, 1.55);
    if (i === 0) { ctx.beginPath(); ctx.moveTo(-26, 22); ctx.lineTo(-26, -4); ctx.lineTo(0, -26); ctx.lineTo(26, -4); ctx.lineTo(26, 22); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(al); rr(-7, 6, 14, 16, 2); f237_trazar(al, 3); }
    if (i === 1) { rr(-28, -14, 56, 38, 6); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(al); rr(-10, -24, 20, 12, 4); f237_trazar(al, 3); linea(-28, 2, 28, 2, al * .6, 2.5); }
    if (i === 2) { disco(0, 0, 26, 1, bg(1)); reloj(0, 0, 26, u * 6, al, 3.5); }
    if (i === 3) { rr(-26, -20, 52, 40, 4); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(al); linea(0, -20, 0, 20, al, 3); for (let k = 0; k < 3; k++) { linea(-20, -8 + k * 9, -6, -8 + k * 9, al * .5, 2); linea(6, -8 + k * 9, 20, -8 + k * 9, al * .5, 2); } }
    if (i === 4) { aro(0, 6, 18, al, 4.5); ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(0, -26); ctx.lineTo(10, -12); ctx.closePath(); f237_trazar(al, 3.5); }
    ctx.restore();
    if (q > 0 && q < 1) flecha(Math.cos(an) * 90, 40 + Math.sin(an) * 76, Math.cos(an) * (r - 40), 40 + Math.sin(an) * (r - 40) * .85, 1, al * .7, 3);
  }
  // el monito, y lo que nadie le quita
  const luz = ap(u, m, .35); monito(0, suelo, { s: 1.5, a, brazos: lerp(-.3, 1, luz) });
  if (luz > 0) { const fy = -15 + Math.sin(u * 2) * 4; foco(0, fy, 1.15 * rebote(u, m), luz, .7 + .3 * Math.sin(u * 5)); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, fy, 70 + q * 70, luz * .4 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 2 · Voluntad de sentido: una brújula; la aguja duda entre PLACER y PODER. En m apunta firme a SENTIDO, que se enciende.
G.f237_voluntad = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), R = 170, cy = 25, fija = eio(P_(u, m - .1, m + .45));
  aro(0, cy, R, a, 5); aro(0, cy, R - 18, a * .3, 2.5);
  for (let i = 0; i < 24; i++) { const g = i / 24 * TAU_, l = i % 6 ? 8 : 18; linea(Math.cos(g) * (R - 18), cy + Math.sin(g) * (R - 18), Math.cos(g) * (R - 18 - l), cy + Math.sin(g) * (R - 18 - l), a * .6, 2.5); }
  // los tres rumbos
  const RUM = [[-2.45, 'PLACER'], [-.69, 'PODER'], [Math.PI / 2 + Math.PI, 'SENTIDO']];
  const dudas = Math.sin((u - .2) * 3.1);   // va y viene entre placer y poder
  const ang = lerp(lerp(-2.45, -.69, (dudas + 1) / 2), -Math.PI / 2, fija) + .03 * Math.sin(u * 9) * (1 - fija);
  RUM.forEach(([g, s], i) => { const on = i === 2 ? fija : (1 - fija) * clamp(1 - Math.abs(ang - g) * 1.4), x = Math.cos(g) * (R + 52), y = cy + Math.sin(g) * (R + 40);
    mono_(s, x, y + (i === 2 ? -6 : 0), a * lerp(.55, 1, on), i === 2 ? 28 : 24); });
  // la estrella del sentido
  const sx = 0, sy = cy - R + 62, br = fija; ctx.save(); ctx.translate(sx, sy); ctx.rotate(u * .4); ctx.beginPath(); for (let k = 0; k < 10; k++) { const g = -Math.PI / 2 + k / 10 * TAU_, r = k % 2 ? 9 : 22; ctx.lineTo(Math.cos(g) * r, Math.sin(g) * r); } ctx.closePath(); ctx.fillStyle = fg(.15 + .7 * br); ctx.fill(); f237_trazar(a * lerp(.5, 1, br), 3); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(sx, sy, 30 + q * 50, br * .45 * (1 - q), 2.5); }
  // la aguja
  ctx.save(); ctx.translate(0, cy); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(R - 52, 0); ctx.lineTo(0, -16); ctx.lineTo(-R + 70, 0); ctx.lineTo(0, 16); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(a, 4.5);
  ctx.beginPath(); ctx.moveTo(R - 52, 0); ctx.lineTo(0, -16); ctx.lineTo(0, 16); ctx.closePath(); ctx.fillStyle = fg(.85 * a); ctx.fill(); ctx.restore();
  disco(0, cy, 10, a);
  } finally { ctx.restore(); }
};

// 3 · Tres caminos al sentido: tres veredas suben a un mismo punto. Se encienden en orden: crear (pincel), amar (corazón), actitud (monito de pie ante la piedra). En m+ el punto de arriba brilla.
G.f237_caminos = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), top = [0, -175], T0 = [.25, Math.max(.9, m * .55), m], fin = ap(u, m + .55, .4);
  const bases = [[-200, 150], [0, 170], [200, 150]];
  bases.forEach(([bx, by], i) => {
    const on = ap(u, T0[i], .35), pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30, x = lerp(bx, top[0], t) + Math.sin(t * 9 + i * 2) * 16 * Math.sin(t * Math.PI), y = lerp(by - 70, top[1] + 28, t); pts.push([x, y]); }
    trazo(pts, 1, a * .25, 3); if (on > 0) trazo(pts, on, a, 5);
    // la luz que sube por la vereda
    if (on >= 1) { const q = cic_(u, .8, i / 3), [x, y] = pts[Math.floor(q * 30)]; disco(x, y, 6, a * (1 - q * .5)); }
    const al = a * lerp(.4, 1, on); ctx.save(); ctx.translate(bx, by); ctx.scale(lerp(1.4, 1.65, on), lerp(1.4, 1.65, on));
    if (i === 0) { ctx.save(); ctx.rotate(.6 + .15 * Math.sin(u * 4) * on); rr(-7, -40, 14, 52, 4); f237_trazar(al, 4); ctx.beginPath(); ctx.moveTo(-7, 12); ctx.quadraticCurveTo(-10, 30, 0, 40); ctx.quadraticCurveTo(10, 30, 7, 12); ctx.fillStyle = fg(al); ctx.fill(); ctx.restore(); trazo([[-40, 30], [-20, 18], [0, 34], [24, 20]], on, al, 4); }
    if (i === 1) { f237_corazon(0, -4, 2.3 * (1 + .08 * Math.max(0, Math.sin(u * 7)) * on)); ctx.fillStyle = fg(.1 + .3 * on); ctx.fill(); f237_trazar(al, 4); }
    if (i === 2) { ctx.beginPath(); ctx.moveTo(-6, 34); ctx.lineTo(10, -4); ctx.lineTo(30, -14); ctx.lineTo(48, 8); ctx.lineTo(52, 34); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(al, 4); monito(-24, 34, { s: .72, a: al, brazos: on * .2 }); }
    ctx.restore();
  });
  // el punto de llegada
  disco(top[0], top[1], 14 + 3 * Math.sin(u * 5), a * lerp(.3, 1, fin)); aro(top[0], top[1], 26, a * .5, 3);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(top[0], top[1], 34 + q * 50, fin * .5 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 4 · Neurosis del domingo: la semana corre (L a S) con ruido y prisa; al llegar al domingo el ruido se apaga y en m queda un hueco grande con el monito sentado solo.
G.f237_domingo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], w = 64, x0 = -3.5 * w, y0 = -190, llega = m - .25;
  const dia = Math.min(6, Math.floor(P_(u, .2, llega) * 6.999)), calma = eio(P_(u, llega - .1, llega + .4)), vac = ap(u, m, .45);
  DIAS.forEach((s, i) => { const x = x0 + i * w, on = i === dia, al = a * ap(u, .05 + i * .04);
    rr(x + 5, y0, w - 10, w - 6, 9); ctx.fillStyle = fg(on ? .9 * al : (i < dia ? .14 * al : 0)); ctx.fill(); ctx.strokeStyle = fg(al * .8); ctx.lineWidth = 3; ctx.stroke();
    T(s, x + w / 2, y0 + (w - 6) / 2 + 2, { z: 28, w: 800, a: al, col: on ? bg(1) : undefined }); });
  // el ruido de la semana: una onda agitada que se aplana en domingo
  const amp = lerp(1, .03, calma), yR = -95; ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const x = lerp(-250, 250, i / 80), y = yR + amp * (Math.sin(x * .09 + u * 14) * 22 + Math.sin(x * .23 - u * 21) * 14 + (hash(i, Math.floor(u * 12)) - .5) * 26); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  // la prisa: flechitas que corren mientras hay semana
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.4, k / 6), x = lerp(-260, 220, q), y = 20 + (k % 3) * 40; flecha(x, y, x + 46, y, 1, a * .55 * (1 - calma) * Math.sin(q * Math.PI), 3.5); }
  // el vacío del domingo
  if (vac > 0) { const cy = 95, R = 120 * lerp(.6, 1, eo(vac)) + 4 * Math.sin(u * 2);
    aro(0, cy, R, vac, 4, u * .3, u * .3 + TAU_, [12, 12]); ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R - 4, 0, TAU_); ctx.fillStyle = fg(.05 * vac); ctx.fill(); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .45, k / 2); aro(0, cy, R + 10 + q * 40, vac * .3 * (1 - q), 2.5); }
    // el monito sentado
    ctx.save(); ctx.translate(0, cy + 40); ctx.scale(1.1, 1.1); const hd = Math.sin(u * 1.5) * 2; disco(0, -64 + hd, 14, vac); linea(0, -50, 4, -14, vac, 5); linea(4, -14, 34, -14, vac, 5); linea(34, -14, 34, 14, vac, 5); linea(2, -40, 24, -22, vac, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Intención paradójica: alguien en la cama con el ojo bien abierto y el reloj corriendo. En m deja de pelear: el ojo se cierra y suben las Z.
G.f237_paradojica = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), duerme = eio(P_(u, m, m + .5)), by = 120;
  // la cama
  rr(-250, by, 500, 50, 10); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(a, 4.5); linea(-240, by + 50, -240, by + 100, a, 5); linea(240, by + 50, 240, by + 100, a, 5); linea(-250, by - 70, -250, by + 50, a, 5);
  // la cobija (respira)
  const resp = Math.sin(u * lerp(4.5, 2, duerme)) * lerp(6, 10, duerme);
  ctx.beginPath(); ctx.moveTo(-110, by); ctx.bezierCurveTo(-90, by - 70 - resp, 150, by - 76 - resp, 235, by - 8); ctx.lineTo(235, by); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); f237_trazar(a, 4.5);
  // la almohada y la cabeza
  ctx.save(); ctx.beginPath(); ctx.ellipse(-180, by - 18, 62, 24, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f237_trazar(a, 4); ctx.restore();
  const hx = -168, hy = by - 62; disco(hx, hy, 52, 1, bg(1)); aro(hx, hy, 52, a, 5);
  // el ojo: muy abierto y nervioso; en m se cierra
  const ex = hx + 18, ey = hy - 8, ab = lerp(15, 1.5, duerme);
  ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 20, ab, 0, 0, TAU_); f237_trazar(a, 4); ctx.restore();
  if (duerme < .9) disco(ex + 6 * Math.sin(u * 7) * (1 - duerme), ey, 6 * (1 - duerme), a);
  if (duerme > .5) { ctx.save(); ctx.beginPath(); ctx.arc(ex, ey - 4, 20, .3, Math.PI - .3); f237_trazar(a * duerme, 4); ctx.restore(); }
  // el reloj que corre y se calma
  const rx = 120, ry = -110; disco(rx, ry, 62, 1, bg(1)); reloj(rx, ry, 62, u * lerp(9, 1.2, duerme), a * lerp(1, .5, duerme), 4.5);
  for (const s of [-1, 1]) aro(rx + s * 40, ry - 58, 16, a * lerp(1, .5, duerme), 4, Math.PI, TAU_);
  if (duerme < 1) for (let k = 0; k < 3; k++) { const g = -1.9 + k * .4 + Math.sin(u * 30 + k) * .05; linea(rx + Math.cos(g) * 92, ry + Math.sin(g) * 92, rx + Math.cos(g) * 108, ry + Math.sin(g) * 108, a * (1 - duerme), 3); }
  // las Z que suben
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3), al = duerme * Math.sin(q * Math.PI); T('Z', hx + 50 + q * 90 + k * 8, hy - 70 - q * 140, { z: 34 + k * 10, w: 800, a: al }); }
  } finally { ctx.restore(); }
};

// 6 · El dolor con sentido: él vivo con la nube encima y ella punteada (ya no está). En la pregunta se invierte: ella bajo la nube. En m regresa, y la nube sobre él la cubre a ella como un techo: su dolor la protege.
G.f237_dolor = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), suelo = 190, ts = m * .58, inv = eio(P_(u, ts, ts + .5)) * (1 - eio(P_(u, m - .15, m + .35))), fin = ap(u, m, .45);
  linea(-270, suelo, 270, suelo, a * .5, 3);
  const HX = -110, EX = 110;
  monito(HX, suelo, { s: 1.5, a: a * (1 - inv), brazos: -.3 }); f237_fantasma(HX, suelo, 1.5, a * inv * .8);
  monito(EX, suelo, { s: 1.35, a: a * inv, brazos: -.3 }); f237_fantasma(EX, suelo, 1.35, a * (1 - inv) * .7 * (1 - fin * .3));
  // la nube con lluvia: sobre quien se queda
  const nx = lerp(HX, EX, inv), ny = -105 + 4 * Math.sin(u * 2);
  for (let k = 0; k < 10; k++) { const q = cic_(u, 1.2, hash(k, 3)), x = nx + (hash(k, 4) - .5) * 120, y = lerp(ny + 30, suelo - 160, q); linea(x, y, x - 5, y + 16, a * .6 * (1 - q * .5) * (1 - fin * .6), 3); }
  ctx.save(); ctx.beginPath(); ctx.arc(nx - 42, ny + 4, 28, 0, TAU_); ctx.arc(nx, ny - 14, 38, 0, TAU_); ctx.arc(nx + 44, ny + 2, 30, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(nx - 42, ny + 4, 28, Math.PI * .5, Math.PI * 1.55); ctx.arc(nx, ny - 14, 38, Math.PI * 1.08, Math.PI * 1.95); ctx.arc(nx + 44, ny + 2, 30, Math.PI * 1.45, Math.PI * .5); ctx.closePath(); f237_trazar(a, 4.5); ctx.restore();
  const qq = ap(u, ts + .2, .3) * (1 - fin); if (qq > 0) T('?', 0, -10, { z: 80, w: 800, a: qq });
  // el remate: un techo de luz que va de él hacia ella, y el corazón de él que late
  if (fin > 0) { const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30; pts.push([lerp(HX + 30, EX + 20, t), -70 - Math.sin(t * Math.PI) * 70]); } trazo(pts, eo(P_(u, m + .1, m + .7)), fin, 5);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(EX, suelo - 70, 70 + q * 50, fin * .35 * (1 - q), 2.5); }
    f237_corazon(HX, suelo - 85, 1.5 * (1 + .1 * Math.max(0, Math.sin(u * 6)))); ctx.fillStyle = fg(.9 * fin); ctx.fill(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f237_libertad: [['viento', .2, .3], ['viento', .45, .3], ['campanilla', 'm', .35]],
  f237_voluntad: [['vuelta', .1, .3], ['acierto', 'm', .35]],
  f237_caminos: [['pop', .05, .3], ['pop', .3, .3], ['ascenso', 'm', .35]],
  f237_domingo: [['tictac', .05, .3], ['apagado', .62, .35]],
  f237_paradojica: [['tictac', .1, .3], ['burbujas', 'm', .3]],
  f237_dolor: [['caida', .1, .3], ['ojo', .58, .3], ['latido', 'm', .35]],
});
