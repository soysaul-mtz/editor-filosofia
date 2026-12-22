// Gráficos de «6 ideas de Borges que te rompen la cabeza» (serie filosofía, bloque D, 12 dic 2026).

const f250_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f250_hoja = (x, y, s, rot, al, rel = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(0, -14, 20, 0); ctx.quadraticCurveTo(0, 14, -20, 0); ctx.closePath(); if (rel) { ctx.fillStyle = fg(rel * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 2.5 / s; ctx.stroke(); ctx.restore(); };
const f250_hex = (x, y, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const g = i / 6 * TAU_ + Math.PI / 6; ctx.lineTo(x + Math.cos(g) * r, y + Math.sin(g) * r); } ctx.closePath(); };

// 1 · Funes el memorioso: cada hoja del árbol se copia, una por una, a su cabeza, que se llena. En m la cabeza se atasca; al final todas las hojas se juntan en una sola: pensar es olvidar diferencias.
G.f250_funes = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), N = 22, atasco = entre(u, m, m + 1, .2), junta = eio(P_(u, m + .9, m + 1.6)), TX = -150, HX = 110, HY = -20, HR = 125;
  // el árbol
  linea(TX, 210, TX, 30, a, 6); linea(TX, 90, TX - 50, 40, a, 4); linea(TX, 70, TX + 45, 20, a, 4);
  // la cabeza (perfil)
  ctx.beginPath(); ctx.arc(HX, HY, HR, -Math.PI * .95, Math.PI * .55); ctx.lineTo(HX - 20, HY + HR + 60); f250_tr(a, 5);
  ctx.beginPath(); ctx.moveTo(HX - HR * .99, HY - 15); ctx.lineTo(HX - HR - 22, HY + 30); ctx.lineTo(HX - HR + 4, HY + 38); f250_tr(a, 5);
  for (let i = 0; i < N; i++) { const g = hash(i, 1) * TAU_, rr2 = 30 + hash(i, 2) * 70, lx = TX + Math.cos(g) * rr2 * .9, ly = -20 + Math.sin(g) * rr2 * .7, rot = hash(i, 3) * 3, t0 = .2 + i / N * m * .75, q = P_(u, t0, t0 + .35);
    // en el árbol
    f250_hoja(lx, ly, 1.1, rot + Math.sin(u * 2 + i) * .1, a * .9, q > 0 ? .3 : 0);
    if (q <= 0) continue;
    // su copia en la cabeza
    const cx = HX - 20 + (hash(i, 4) - .5) * 160, cy = HY + (hash(i, 5) - .5) * 160, j = atasco * 5, tx = lerp(cx, HX - 10, junta) + Math.sin(u * 30 + i) * j, ty = lerp(cy, HY, junta) + Math.cos(u * 27 + i) * j;
    const vx = lerp(lx, tx, eo(q)), vy = lerp(ly, ty, eo(q)) - Math.sin(q * Math.PI) * 50; f250_hoja(vx, vy, lerp(.8, 1, junta), lerp(rot, 0, junta), a * (1 - junta * .9));
  }
  if (atasco > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, 2, k / 2); aro(HX - 10, HY, HR + 6 + q * 30, atasco * .5 * (1 - q), 3); }
  if (junta > 0) { f250_hoja(HX - 10, HY, 2.6 * (1 + .05 * Math.sin(u * 4)), 0, junta, .25); mono_('HOJA', HX - 10, HY + 70, junta, 26); }
  } finally { ctx.restore(); }
};

// 2 · La biblioteca de Babel: galerías hexagonales que no se acaban, llenas de libros. En un hexágono brilla un libro; en m una lupa busca y pasa de largo.
G.f250_babel = (u, d, m) => {
  ctx.save(); try {
  const a = ap(u, .05), R = 78, z = 1 + u * .03, busca = ap(u, m, .3), off = u * 10;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 270, 0, TAU_); ctx.clip(); ctx.scale(z, z);
  const hw = R * Math.sqrt(3), CL = [1, -1];
  for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const x = c * hw + (r & 1 ? hw / 2 : 0) - off, y = r * R * 1.5, dd = Math.hypot(x, y), al = a * clamp(1.15 - dd / 300);
    if (al <= .02) continue; f250_hex(x, y, R - 4); ctx.fillStyle = bg(1); ctx.fill(); f250_tr(al, 3.5);
    for (let k = 0; k < 3; k++) { linea(x - 40, y - 26 + k * 24, x + 40, y - 26 + k * 24, al * .55, 2); for (let b = 0; b < 8; b++) { const h = 8 + hash(r * 9 + c, b, k) * 10; linea(x - 36 + b * 10, y - 28 + k * 24, x - 36 + b * 10, y - 28 + k * 24 - h, al * .7, 3); } }
    if (r === CL[0] && c === CL[1]) { const br = .55 + .45 * Math.sin(u * 5); disco(x, y - 4, 10, br); aro(x, y - 4, 20 + br * 10, br * .5, 2.5); } }
  ctx.restore();
  aro(0, 0, 270, a * .6, 3);
  // la lupa que busca
  if (busca > 0) { const q = u - m, lx = Math.cos(q * 1.6) * 120 + 20, ly = Math.sin(q * 2.3) * 90 + 30; aro(lx, ly, 52, busca, 6); disco(lx, ly, 52, busca * .1); linea(lx + 38, ly + 38, lx + 90, ly + 90, busca, 10); T('?', lx, ly, { z: 54, w: 800, a: busca * (.6 + .4 * Math.sin(u * 6)) }); }
  } finally { ctx.restore(); }
};

// 3 · El Aleph: una escalera baja a un sótano; al fondo, un punto. Hacia el remate el punto se abre en un círculo donde se ve todo a la vez: el mundo, el mar, una montaña, el sol.
G.f250_aleph = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), r = d * .55, abre = eio(P_(u, r, r + .7)), PX = 60, PY = 140;
  // la escalera que baja
  for (let i = 0; i < 7; i++) { const x = -250 + i * 40, y = -150 + i * 44, q = ap(u, .05 + i * .06); linea(x, y, x + 40, y, a * q, 4.5); linea(x + 40, y, x + 40, y + 44, a * q, 4.5); }
  linea(-260, -150 - 50, 20, 158, a * .4, 3); linea(-250 + 280, 158, 260, 158, a * .6, 4); linea(-260, -200, 260, -200, a * .3, 3);
  // el punto
  const pr2 = 7 + 3 * Math.sin(u * 6); disco(PX, PY - 50, pr2 * (1 - abre * .5), a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(PX, PY - 50, 14 + q * 40, a * .5 * (1 - q) * (1 - abre), 2.5); }
  if (abre > 0) { const R = 170 * abre, cx = PX - 10, cy = -10;
    linea(PX, PY - 50, cx, cy + R, abre * .4, 2.5);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.clip();
    globo(cx - 70 * abre, cy - 60 * abre, 42 * abre, u * 1.2, abre);
    // el sol
    disco(cx + 75 * abre, cy - 70 * abre, 18 * abre, abre); for (let i = 0; i < 8; i++) { const g = i / 8 * TAU_ + u; linea(cx + 75 * abre + Math.cos(g) * 26 * abre, cy - 70 * abre + Math.sin(g) * 26 * abre, cx + 75 * abre + Math.cos(g) * 36 * abre, cy - 70 * abre + Math.sin(g) * 36 * abre, abre, 3); }
    // la montaña
    trazo([[cx - 150 * abre, cy + 40 * abre], [cx - 60 * abre, cy - 10 * abre], [cx, cy + 30 * abre], [cx + 70 * abre, cy - 20 * abre], [cx + 160 * abre, cy + 40 * abre]], 1, abre, 4);
    // el mar
    for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 30; i++) { const x = cx - R + i * R / 15; pts.push([x, cy + (70 + k * 26) * abre + Math.sin(x * .05 + u * 3 + k) * 6]); } trazo(pts, 1, abre * (.8 - k * .2), 3); }
    // una persona chiquita
    monito(cx + 20 * abre, cy + 40 * abre, { s: .5 * abre, a: abre, brazos: .5 });
    ctx.restore();
    aro(cx, cy, R, abre, 5); for (let i = 0; i < 16; i++) { const g = i / 16 * TAU_ + u * .3; linea(cx + Math.cos(g) * (R + 10), cy + Math.sin(g) * (R + 10), cx + Math.cos(g) * (R + 22 + 6 * Math.sin(u * 5 + i)), cy + Math.sin(g) * (R + 22 + 6 * Math.sin(u * 5 + i)), abre * .6, 3); } }
  } finally { ctx.restore(); }
};

// 4 · Las ruinas circulares: entre columnas rotas en círculo duerme un hombre; en su nube se dibuja otro que baja y se vuelve real. En m todo queda dentro de la nube de alguien más.
G.f250_ruinas = (u, d, m) => {
  const a = ap(u, .05), sueno = eio(P_(u, .3, m * .6)), baja = eio(P_(u, m * .6, m * .95)), otro = eio(P_(u, m, m + .7)), sc = lerp(1.25, .78, otro);
  ctx.save(); ctx.translate(0, lerp(0, 40, otro)); ctx.scale(sc, sc); try {
  const GY = 130;
  // columnas rotas en círculo
  for (let i = 0; i < 9; i++) { const g = i / 9 * TAU_ + .3, x = Math.cos(g) * 210, y = GY - 20 + Math.sin(g) * 45, h = 50 + hash(i, 2) * 70, al = a * (Math.sin(g) > 0 ? 1 : .5); rr(x - 12, y - h, 24, h, 3); ctx.fillStyle = bg(1); ctx.fill(); f250_tr(al, 3.5); trazo([[x - 12, y - h], [x - 4, y - h - 8], [x + 4, y - h + 2], [x + 12, y - h - 6]], 1, al, 3); }
  ctx.beginPath(); ctx.ellipse(0, GY - 20, 215, 50, 0, 0, TAU_); f250_tr(a * .35, 2.5);
  // el que duerme
  { const x = -70, y = GY + 5, br = 1 + .04 * Math.sin(u * 2.5); disco(x - 60, y - 14, 15, a); linea(x - 44, y - 12, x + 40, y - 12 * br, a, 5); linea(x + 40, y - 12, x + 72, y - 4, a, 5); linea(x + 40, y - 12, x + 74, y - 16, a, 5);
    for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); T('z', x - 50 + q * 30, y - 50 - q * 40, { z: 22 + q * 14, w: 800, a: a * Math.sin(q * Math.PI) * .7 }); } }
  // la nube del sueño
  const nx = 60, ny = -110, nb = ap(u, .2, .35);
  if (nb > 0) { for (let k = 0; k < 3; k++) disco(-60 + k * 30, 70 - k * 40, 6 + k * 3, nb * (1 - baja) * .7); ctx.beginPath(); ctx.ellipse(nx, ny, 110, 80, 0, 0, TAU_); f250_tr(nb * (1 - baja), 4); }
  // el soñado: punteado → sólido, baja y queda de pie
  const sx = lerp(nx, 120, baja), sy = lerp(ny + 55, GY + 5, baja);
  if (nb > 0) { ctx.save(); ctx.globalAlpha = 1; monito(sx, sy, { s: lerp(.9, 1.3, baja), a: lerp(.35, 1, sueno) * nb, brazos: .2 * Math.sin(u * 3) }); ctx.restore();
    if (sueno < 1) { ctx.save(); ctx.beginPath(); ctx.rect(sx - 40, sy - 110 * sueno, 80, 120); ctx.restore(); }
    for (let k = 0; k < 4; k++) { const q = cic_(u, .8, k / 4), g = k * 1.6; disco(sx + Math.cos(g) * (20 + q * 40), sy - 60 + Math.sin(g) * (20 + q * 40), 3, nb * sueno * (1 - q) * (1 - baja)); } }
  } finally { ctx.restore(); }
  // la nube de alguien más (en m)
  if (otro > 0) { const al = otro; ctx.beginPath(); for (let i = 0; i <= 48; i++) { const g = i / 48 * TAU_, r = 1 + .06 * Math.sin(g * 9 + u * 2); ctx.lineTo(Math.cos(g) * 250 * r, 10 + Math.sin(g) * 200 * r); } ctx.closePath(); f250_tr(al, 5);
    for (let k = 0; k < 3; k++) disco(180 + k * 28, 230 + k * 18, 8 - k * 2, al * .8); }
};

// 5 · Borges y yo: dos monitos espejo. A la izquierda el hombre que vive; a la derecha el escritor, bajo un reflector. En m la pluma escribe en una hoja entre los dos y va y viene de uno al otro.
G.f250_borgesyyo = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), GY = 200, luz = ap(u, .4, .4), duda = ap(u, m, .35);
  linea(0, -230, 0, GY, a * .4, 3, [10, 10]);
  linea(-260, GY, 260, GY, a * .4, 3);
  // el reflector del famoso
  if (luz > 0) { ctx.beginPath(); ctx.moveTo(150, -200); ctx.lineTo(70, GY); ctx.lineTo(230, GY); ctx.closePath(); ctx.fillStyle = fg(.08 * luz); ctx.fill(); f250_tr(luz * .35, 2.5);
    for (let k = 0; k < 5; k++) { const q = cic_(u, .5, k / 5), x = 150 + (hash(k, 3) - .5) * 140, y = 40 - q * 80; linea(x - 8, y, x + 8, y, luz * Math.sin(q * Math.PI), 2.5); linea(x, y - 8, x, y + 8, luz * Math.sin(q * Math.PI), 2.5); } }
  monito(-150, GY, { s: 1.7, a, brazos: .1 * Math.sin(u * 2.2) });
  monito(150, GY, { s: 1.7, a, brazos: .6 + .1 * Math.sin(u * 3) });
  // bastón de uno, libro del otro
  linea(-118, GY - 60, -105, GY, a, 4);
  rr(178, GY - 120, 34, 26, 3); f250_tr(a, 3);
  // la hoja y la pluma
  const hp = ap(u, m * .5, .35); if (hp > 0) { rr(-50, -185, 100, 130, 6); ctx.fillStyle = bg(1); ctx.fill(); f250_tr(hp, 4);
    const esc = P_(u, m * .5, d); for (let k = 0; k < 5; k++) { const q = clamp(esc * 6 - k); if (q > 0) linea(-34, -159 + k * 22, -34 + 68 * q, -159 + k * 22, hp * .6, 2.5); }
    const lado = duda > 0 ? Math.sin((u - m) * 3.2) : 0, px = 25 + lado * 120, py = -100 + Math.abs(lado) * 60;
    ctx.save(); ctx.translate(px, py); ctx.rotate(.6 + lado * .3); linea(0, 0, 0, -70, hp, 5); trazo([[0, 0], [-6, -14], [6, -14]], 1, hp, 3, true); ctx.restore();
    if (duda > 0) T('?', 0, -40, { z: 60, w: 800, a: duda * (.6 + .4 * Math.sin(u * 5)) }); }
  } finally { ctx.restore(); }
};

// 6 · Los libros y la noche: estantes llenos de libros y un monito con bastón; la vista se va cerrando en un círculo oscuro. En m sale la luna y los libros siguen ahí, como estrellas.
G.f250_noche = (u, d, m) => {
  ctx.save(); ctx.translate(0, 18); ctx.scale(1.0, 1.0); try {
  const a = ap(u, .05), cierra = eio(P_(u, .4, m)), noche = ap(u, m, .5), GY = 210;
  // estantes
  for (const s of [-1, 1]) { const x0 = s < 0 ? -255 : 85; rr(x0, -220, 170, 430, 6); f250_tr(a, 4);
    for (let k = 0; k < 5; k++) { const y = -140 + k * 80; linea(x0, y, x0 + 170, y, a * .7, 3); for (let b = 0; b < 9; b++) { const h = 40 + hash(b, k, s + 3) * 30, bx = x0 + 12 + b * 17, gl = noche * (.4 + .6 * Math.max(0, Math.sin(u * 3 + b + k * 2))); linea(bx, y - 2, bx, y - h, a * (.75 - .3 * cierra) + gl * .3, 6); if (noche > 0 && hash(b, k, s) > .7) disco(bx, y - h - 8, 3, gl); } } }
  // el monito con bastón, caminando lento
  const px = -10 + Math.sin(u * .8) * 15; monito(px, GY, { s: 1.6, a, inc: .05 + .03 * Math.sin(u * 2), brazos: -.2 });
  linea(px + 26, GY - 52, px + 48, GY, a, 4);
  // la vista que se cierra
  if (cierra > 0) { const r0 = lerp(420, 120, cierra); const gr = ctx.createRadialGradient(px, GY - 90, r0 * .55, px, GY - 90, r0); gr.addColorStop(0, bg(0)); gr.addColorStop(1, bg(.82 * cierra)); ctx.fillStyle = gr; ctx.fillRect(-300, -300, 600, 600);
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, 600); ctx.arc(px, GY - 90, r0, 0, TAU_, true); ctx.fillStyle = bg(.82 * cierra); ctx.fill('evenodd'); ctx.restore(); }
  // la luna y las estrellas
  if (noche > 0) { const mx = -10, my = -150; disco(mx, my, 40 * noche, noche); disco(mx + 18, my - 10, 36 * noche, 1, bg(1));
    for (let k = 0; k < 7; k++) { const x = (hash(k, 21) - .5) * 460, y = -200 + hash(k, 22) * 110, tw = .5 + .5 * Math.sin(u * 4 + k * 2); disco(x, y, 2.5 + 2 * tw, noche * tw); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f250_funes: [['pagina', .2, .25], ['glitch', 'm', .3], ['acierto', .85, .3]],
  f250_babel: [['viento', .1, .25], ['escaner', 'm', .3]],
  f250_aleph: [['pasos', .1, .3], ['ojo', .55, .35], ['flash', .58, .25]],
  f250_ruinas: [['viento', .1, .2], ['campanilla', .35, .3], ['ojo', 'm', .35]],
  f250_borgesyyo: [['clic', .2, .25], ['tachar', .5, .25], ['vuelta', 'm', .3]],
  f250_noche: [['pasos', .1, .25], ['descenso', .4, .3], ['campanilla', 'm', .3]],
});
