// Gráficos de «Las 6 filósofas que NO conoces» (serie filosofía, bloque D, 12 dic 2026).

const f247_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// mujer de palo: monito con pelo largo y falda
const f247_mujer = (x, y, o = {}) => { const { s = 1, a = 1, brazos = 0, inc = 0, pelo = 1 } = o; if (a <= .003) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(inc); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-14, -80); ctx.quadraticCurveTo(-26, -60, -20 * pelo, -44); ctx.moveTo(14, -80); ctx.quadraticCurveTo(26, -60, 20 * pelo, -44); f247_tr(a, 4);
  disco(0, -74, 15, a); linea(0, -58, 0, -36, a, 5);
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-20, -8); ctx.lineTo(20, -8); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); f247_tr(a, 4);
  linea(-8, -8, -10, 0, a, 5); linea(8, -8, 10, 0, a, 5);
  linea(0, -50, -18, -34 - brazos * 30, a, 5); linea(0, -50, 18, -34 - brazos * 30, a, 5); ctx.restore(); };

// 1 · Hipatia: ella señala un gran dibujo que se va trazando: un círculo con un triángulo dentro y una órbita con su planeta. En m llegan dos personas a escucharla.
G.f247_hipatia = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 185, dib = P_(u, .3, m * .9), llegan = eio(P_(u, m, m + 1.1));
  linea(-250, suelo, 250, suelo, a * .5, 3);
  f247_mujer(-180, suelo, { s: 1.35, a, brazos: .7 + .1 * Math.sin(u * 3) });
  // el dibujo: círculo, triángulo inscrito, órbita y planeta
  const CX = 40, CY = -20, R = 120;
  trazo(Array.from({ length: 49 }, (_, i) => [CX + Math.cos(i / 48 * TAU_ - 1.57) * R, CY + Math.sin(i / 48 * TAU_ - 1.57) * R]), clamp(dib * 2.2), a, 4.5);
  const tri = [[CX, CY - R], [CX + Math.cos(.52) * R, CY + Math.sin(.52) * R], [CX - Math.cos(.52) * R, CY + Math.sin(.52) * R]]; trazo(tri, clamp(dib * 2.5 - .9), a * .85, 3.5, true);
  const orb = clamp(dib * 2.5 - 1.4); if (orb > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(CX, CY, 175, 56, -.35, 0, TAU_ * orb); f247_tr(a * .6, 3); ctx.restore();
    const g = u * 1.6, px = CX + Math.cos(g) * 175 * Math.cos(-.35) - Math.sin(g) * 56 * Math.sin(-.35), py = CY + Math.cos(g) * 175 * Math.sin(-.35) + Math.sin(g) * 56 * Math.cos(-.35); disco(px, py, 11 * orb, a); }
  disco(CX, CY, 7 + 2 * Math.sin(u * 4), a);
  // el dedo que señala
  linea(-155, suelo - 90, -110, suelo - 125, a * .5, 2.5, [6, 8]);
  // los que llegan a escucharla
  for (let i = 0; i < 2; i++) { const x = lerp(300 + i * 60, 120 + i * 70, llegan), al = a * ap(u, m, .3); monito(x, suelo, { s: 1.05, a: al, brazos: .1 * Math.sin(u * 6 + i) });
    if (llegan >= 1) { const q = cic_(u, .8, i / 2); aro(x - 22, suelo - 80, 10 + q * 14, al * .5 * Math.sin(q * Math.PI), 2.5, 2.4, 3.9); } }
  } finally { ctx.restore(); }
};

// 2 · Christine de Pizan: de un libro abierto se levantan muros y torres: una ciudad. Llegan flechas de desprecio y rebotan en la muralla.
G.f247_pizan = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), BY = 170, sube = eio(P_(u, .4, d * .55)), fl = P_(u, d * .5, d);
  // el libro abierto
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(0, BY); ctx.scale(s, 1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(110, -22, 220, -8); ctx.lineTo(220, 40); ctx.quadraticCurveTo(110, 24, 0, 48); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(a, 5); ctx.restore(); }
  linea(0, BY, 0, BY + 48, a, 4);
  // la ciudad que crece
  ctx.save(); ctx.beginPath(); ctx.rect(-240, -300, 480, BY - 4 + 300); ctx.clip();
  const H = sube * 300, base = BY - 8 + 300 * (1 - sube) * 0;
  const torre = (x, w, h, al) => { const top = BY - 8 - h * sube; rr(x - w / 2, top, w, h * sube, 2); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(al, 4.5); for (let k = 0; k < 3; k++) rr(x - w / 2 + k * w / 3 + 3, top - 14, w / 3 - 6, 14, 2), ctx.fillStyle = bg(1), ctx.fill(), f247_tr(al, 3); if (h * sube > 60) { rr(x - 8, top + 24, 16, 24, 8); f247_tr(al * .7, 2.5); } return top; };
  rr(-170, BY - 8 - 110 * sube, 340, 110 * sube, 2); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(a, 4.5);
  rr(-24, BY - 8 - 60 * sube, 48, 60 * sube, 24); f247_tr(a * .8, 3.5);
  const tops = [torre(-170, 60, 190, a), torre(170, 60, 190, a), torre(-70, 46, 150, a * .9), torre(70, 46, 150, a * .9), torre(0, 54, 250, a)];
  // banderita
  const ft = tops[4]; if (sube > .9) { linea(0, ft - 14, 0, ft - 60, a, 3); ctx.beginPath(); ctx.moveTo(0, ft - 60); ctx.quadraticCurveTo(20, ft - 56 + 6 * Math.sin(u * 6), 38, ft - 50); ctx.lineTo(0, ft - 40); ctx.closePath(); ctx.fillStyle = fg(.85 * a); ctx.fill(); }
  ctx.restore();
  // las flechas de desprecio que rebotan
  for (let k = 0; k < 6; k++) { const t0 = d * .45 + k * (d * .075), q = P_(u, t0, t0 + .8); if (q <= 0 || q >= 1) continue; const s = k % 2 ? 1 : -1, yy = -40 + k * 26, hit = .45;
    let x, y, r; if (q < hit) { const e = q / hit; x = s * lerp(300, 190, e); y = yy; r = s > 0 ? Math.PI : 0; } else { const e = (q - hit) / (1 - hit); x = s * (190 + e * 50); y = yy + e * e * 160; r = (s > 0 ? Math.PI : 0) + s * e * 3; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); linea(-60, 0, 8, 0, a * (1 - ei(q)), 5); linea(8, 0, -8, -11, a, 5); linea(8, 0, -8, 11, a, 5); linea(-60, 0, -70, -10, a * .7, 3); linea(-60, 0, -70, 10, a * .7, 3); ctx.restore();
    if (q > hit && q < hit + .25) { const e = (q - hit) / .25; aro(s * 192, yy, 12 + e * 24, (1 - e) * .8, 3); } }
  } finally { ctx.restore(); }
};

// 3 · Sor Juana: libros con un tache (prohibidos). Ella mueve la olla en el fuego y el vapor sube. En m el vapor se vuelve una hoja que se escribe sola, con pluma.
G.f247_sorjuana = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), suelo = 195, pro = P_(u, .3, .9), hoja = ap(u, m, .4), esc = P_(u, m + .2, d - .1);
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // los libros prohibidos
  for (let i = 0; i < 3; i++) { rr(-215, suelo - 26 - i * 26, 90 - i * 8, 24, 3); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(a * (1 - hoja * .4), 4); }
  tache(-175, suelo - 50, 50, pro, a * (1 - hoja * .4), 6);
  // el fogón y la olla
  const OX = 40, OY = suelo - 30; for (let i = 0; i < 3; i++) f247_llama(OX - 40 + i * 40, suelo, .55, u + i, a);
  ctx.beginPath(); ctx.moveTo(OX - 80, OY - 70); ctx.lineTo(OX - 70, OY); ctx.quadraticCurveTo(OX, OY + 14, OX + 70, OY); ctx.lineTo(OX + 80, OY - 70); f247_tr(a, 5); linea(OX - 92, OY - 70, OX + 92, OY - 70, a, 5);
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.2, k / 4); aro(OX - 50 + k * 32, OY - 74 - q * 8, 5 * (1 - q) + 2, a * (1 - q), 2.5); }
  // la cuchara
  const g = Math.sin(u * 3) * .3; ctx.save(); ctx.translate(OX + 30, OY - 80); ctx.rotate(.5 + g); linea(0, -70, 0, 20, a, 4); ctx.restore();
  // ella
  f247_mujer(170, suelo, { s: 1.3, a, brazos: .5 + .2 * Math.sin(u * 3), inc: -.08 });
  // el vapor que sube
  for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); ctx.save(); ctx.beginPath(); for (let i = 0; i <= 16; i++) { const t2 = i / 16, x = OX - 30 + k * 30 + Math.sin(t2 * 6 + u * 3 + k) * 14, y = OY - 90 - t2 * 120 * (.4 + q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } f247_tr(a * .55 * (1 - q) * (1 - hoja), 3); ctx.restore(); }
  // en m: la hoja que se escribe
  if (hoja > 0) { const HX = OX, HY = -105 + (1 - hoja) * 50; ctx.save(); ctx.translate(HX, HY); ctx.rotate(-.06 + .03 * Math.sin(u * 2)); rr(-110, -62, 220, 124, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06); ctx.fill(); f247_tr(hoja, 4.5);
    for (let k = 0; k < 4; k++) { const e = clamp(esc * 4 - k), w = k === 3 ? 110 : 170; if (e <= 0) continue; ctx.beginPath(); for (let i = 0; i <= 24 * e; i++) { const x = -85 + i / 24 * w, y = -38 + k * 26 + Math.sin(i * 1.9 + k) * 5; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } f247_tr(hoja * .85, 3); }
    const k = Math.min(3, Math.floor(esc * 4)), e = clamp(esc * 4 - k), px = -85 + e * (k === 3 ? 110 : 170), py = -38 + k * 26;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -50, 40, -90); ctx.quadraticCurveTo(14, -60, 0, 0); ctx.fillStyle = fg(.4 * hoja); ctx.fill(); f247_tr(hoja, 3); ctx.restore(); ctx.restore(); }
  } finally { ctx.restore(); }
};
const f247_llama = (x, y, s, u, al) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + .1 * Math.sin(u * 12))); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-22, -8, -20, -34, -4 + 3 * Math.sin(u * 9), -58); ctx.bezierCurveTo(4, -40, 22, -30, 0, 0); ctx.closePath(); ctx.fillStyle = fg(.7 * al); ctx.fill(); f247_tr(al, 3); ctx.restore(); };

// 4 · Mary Wollstonecraft: una balanza; ella sube porque a su platillo le falta algo. Cae un libro en su lado y la balanza se empareja. En m, un rayo cae sobre un libro nuevo (Frankenstein).
G.f247_wollstonecraft = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), lib = eio(P_(u, m * .55, m * .8)), iguala = eio(P_(u, m * .78, m)), rayo = ap(u, m, .2);
  const PX = 0, PY = -150, ang = lerp(-.32, 0, iguala) + Math.sin(u * 2.2) * .02, L = 190;
  // el poste
  linea(PX, PY, PX, 210, a, 6); linea(-70, 210, 70, 210, a, 6); ctx.beginPath(); ctx.moveTo(PX - 18, PY - 10); ctx.lineTo(PX, PY - 34); ctx.lineTo(PX + 18, PY - 10); ctx.closePath(); f247_tr(a, 4);
  // el brazo
  const lx = PX - Math.cos(ang) * L, ly = PY - Math.sin(ang) * L, rx = PX + Math.cos(ang) * L, ry = PY + Math.sin(ang) * L;
  linea(lx, ly, rx, ry, a, 6); disco(PX, PY, 9, a);
  const plato = (x, y) => { linea(x, y, x - 60, y + 110, a * .7, 2.5); linea(x, y, x + 60, y + 110, a * .7, 2.5); ctx.beginPath(); ctx.moveTo(x - 75, y + 110); ctx.quadraticCurveTo(x, y + 140, x + 75, y + 110); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(a, 4.5); return y + 110; };
  const ly2 = plato(lx, ly), ry2 = plato(rx, ry);
  // él a la izquierda, ella a la derecha
  monito(lx - 20, ly2, { s: .95, a, brazos: .1 * Math.sin(u * 3) });
  f247_mujer(rx - 26, ry2, { s: .95, a, brazos: lerp(.6, .1, iguala) });
  // el libro que cae en su platillo
  const by = lerp(-235, ry2 - 14, lib); if (lib > 0) { ctx.save(); ctx.translate(rx + 34, by); ctx.rotate((1 - lib) * 2); rr(-24, -14, 48, 28, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.4 * a); ctx.fill(); f247_tr(a, 4); linea(-16, -4, 16, -4, a * .6, 2); ctx.restore(); }
  if (iguala >= 1) { const q = cic_(u, .8); aro(PX, PY, 20 + q * 60, .6 * (1 - q) * (1 - rayo * .5), 3); }
  // en m: el rayo sobre un libro nuevo
  if (rayo > 0) { const fx = -120, fy = 70, on = cic_(u, 1.3) < .25 ? 1 : .55; rr(fx - 34, fy + 50, 68, 50, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * rayo); ctx.fill(); f247_tr(rayo, 4.5); linea(fx - 22, fy + 66, fx + 22, fy + 66, rayo * .6, 2.5); linea(fx - 22, fy + 80, fx + 12, fy + 80, rayo * .6, 2.5);
    trazo([[fx + 12, fy - 62], [fx - 12, fy - 22], [fx + 8, fy - 20], [fx - 8, fy + 14], [fx + 2, fy + 44]], eo(ap(u, m, .25)), rayo * on, 5);
    for (let i = 0; i < 6; i++) { const g = i / 6 * TAU_ + u, r = 26 + 10 * Math.sin(u * 9 + i); linea(fx + Math.cos(g) * 20, fy + 44 + Math.sin(g) * 12, fx + Math.cos(g) * r * 1.4, fy + 44 + Math.sin(g) * r * .8, rayo * on * .6, 2.5); } }
  } finally { ctx.restore(); }
};

// 5 · Simone Weil: uno habla (ondas); la otra escucha inclinada, con atención (un foco de luz sobre ella). En m las ondas que recibe se vuelven un regalo que se amarra con moño entre los dos.
G.f247_weil = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), suelo = 180, at = ap(u, .5, .4), reg = ap(u, m, .35), mono = P_(u, m + .2, m + .8);
  linea(-250, suelo, 250, suelo, a * .5, 3);
  monito(-150, suelo, { s: 1.3, a, brazos: .3 + .25 * Math.sin(u * 5) });
  f247_mujer(160, suelo, { s: 1.3, a, inc: -.14 * at, brazos: -.1 });
  // el cono de atención sobre ella
  if (at > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(160, -180); ctx.lineTo(70, suelo); ctx.lineTo(250, suelo); ctx.closePath(); ctx.fillStyle = fg(.06 * at); ctx.fill(); ctx.restore(); linea(160, -180, 70, suelo, at * .35, 2.5, [8, 10]); linea(160, -180, 250, suelo, at * .35, 2.5, [8, 10]); disco(160, -180, 8, at); }
  // las ondas de la voz
  for (let k = 0; k < 4; k++) { const q = cic_(u, .7, k / 4), x = lerp(-120, 110, q); aro(x, suelo - 100, 18 + q * 10, a * Math.sin(q * Math.PI) * (1 - reg * .7), 3.5, -.9, .9); }
  // el regalo en m
  if (reg > 0) { const s = rebote(u, m, .4), gx = 0, gy = 40 + Math.sin(u * 2.5) * 6; ctx.save(); ctx.translate(gx, gy); ctx.scale(s, s);
    rr(-62, -40, 124, 96, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12); ctx.fill(); f247_tr(1, 5); rr(-70, -58, 140, 26, 6); ctx.fillStyle = bg(1); ctx.fill(); f247_tr(1, 5);
    linea(0, -58, 0, 56, 1, 6); if (mono > 0) { const e = eo(mono); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 24 * e, -72, 24 * e, 13 * e, sx * .4, 0, TAU_); f247_tr(1, 4.5); } disco(0, -66, 7, 1); }
    ctx.restore(); for (let k = 0; k < 4; k++) { const q = cic_(u, .8, k / 4), g = k / 4 * TAU_ + .7, x = gx + Math.cos(g) * (90 + q * 30), y = gy + Math.sin(g) * (70 + q * 30), ss = 10 * Math.sin(q * Math.PI) * reg; linea(x - ss, y, x + ss, y, reg, 3); linea(x, y - ss, x, y + ss, reg, 3); } }
  } finally { ctx.restore(); }
};

// 6 · Iris Murdoch: él está dentro de su burbuja; la otra persona afuera es una silueta punteada y tenue. La burbuja se abre, ella se vuelve sólida y en el remate él voltea y entre los dos late un corazón.
G.f247_murdoch = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 180, abre = eio(P_(u, .5, d * .55)), real = eio(P_(u, d * .35, d * .62)), vol = ap(u, d * .62, .3), cor = ap(u, d * .7, .35);
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // la burbuja del yo
  const BX = -95, BY = 80, R = 122 + 4 * Math.sin(u * 2.4), hueco = abre * 2.6;
  aro(BX, BY, R, a * (1 - abre * .5), 5, hueco / 2, TAU_ - hueco / 2); if (abre > 0) for (let k = 0; k < 6; k++) { const q = cic_(u, .9, k / 6), g = (hash(k, 5) - .5) * hueco; disco(BX + Math.cos(g) * (R + q * 60), BY + Math.sin(g) * (R + q * 60), 4 * (1 - q), abre * (1 - q)); }
  // él
  ctx.save(); ctx.translate(BX, suelo); if (vol <= 0) ctx.scale(-1, 1); monito(0, 0, { s: 1.35, a, inc: vol > 0 ? .08 : 0, brazos: vol > 0 ? .4 : -.2 }); ctx.restore();
  // ella: de punteada y tenue a sólida
  const OX = 140; if (real < 1) { ctx.save(); ctx.setLineDash([7, 9]); ctx.translate(OX, suelo); ctx.scale(1.35, 1.35); ctx.strokeStyle = fg(a * .45 * (1 - real)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -74, 15, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -8); ctx.moveTo(-18, -32); ctx.lineTo(0, -48); ctx.lineTo(18, -32); ctx.moveTo(-10, 0); ctx.lineTo(0, -20); ctx.lineTo(10, 0); ctx.stroke(); ctx.restore(); }
  f247_mujer(OX, suelo, { s: 1.35, a: a * real, brazos: vol > 0 ? .4 : 0 });
  if (real > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(OX, suelo - 60, 60 + q * 70, real * .45 * (1 - q), 3); }
  // el corazón entre los dos
  if (cor > 0) { const s = 2.1 * (1 + .12 * Math.max(0, Math.sin(u * 6))) * rebote(u, d * .7, .35), cx = 20, cy = -10; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); ctx.fillStyle = fg(.85 * cor); ctx.fill(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f247_hipatia: [['tachar', .1, .25], ['radar', .4, .3], ['pasos', 'm', .3]],
  f247_pizan: [['pagina', .05, .3], ['ascenso', .15, .3], ['golpe', .6, .3], ['golpe', .75, .3]],
  f247_sorjuana: [['tachar', .1, .3], ['burbujas', .3, .3], ['teclear', 'm', .3]],
  f247_wollstonecraft: [['metal', .45, .35], ['acierto', .58, .3], ['zumbido', 'm', .35]],
  f247_weil: [['latido', .2, .25], ['pop', 'm', .35], ['campanilla', .8, .3]],
  f247_murdoch: [['burbujas', .1, .3], ['ojo', .4, .3], ['latido', .72, .35]],
});
