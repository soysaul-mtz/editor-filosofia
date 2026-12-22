// Gráficos de «Las 7 armas de persuasión que usan contigo» (serie filosofía, bloque C, f164). Principios de Robert Cialdini.

// carrito del súper con la canasta en (x, y)
const f164_carrito = (x, y, s, al, giro) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-70, -50); ctx.lineTo(60, -50); ctx.lineTo(45, 10); ctx.lineTo(-55, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  for (let k = 1; k < 4; k++) linea(-70 + k * 32, -50, -55 + k * 25, 10, al * .45, 2 / s);
  linea(-70, -50, -95, -80, al, 4 / s); linea(-55, 10, -50, 30, al, 4 / s); linea(-50, 30, 50, 30, al, 4 / s);
  for (const wx of [-40, 40]) { disco(wx, 40, 10, 1, bg(1)); aro(wx, 40, 10, al, 3.5 / s); linea(wx, 40, wx + Math.cos(giro) * 8, 40 + Math.sin(giro) * 8, al, 2 / s); } ctx.restore(); };

// 1 · Reciprocidad: te dan una probadita gratis; aparece la flecha de «te debo»; en el remate el producto cae al carrito.
G.f164_reciprocidad = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), base = 210, da = eio(P_(u, .3, m * .55)), debe = eo(P_(u, m * .6, m - .1)), compra = eio(P_(u, m + .1, m + .8));
  linea(-235, base, 235, base, a * .4, 3);
  // el mostrador y quien da
  monito(-160, base - 92, { s: 1.15, a, brazos: da > 0 && da < 1 ? .7 : .2 * Math.sin(u * 3) });
  rr(-230, base - 110, 150, 110, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-230, base - 80, -80, base - 80, a * .5, 3);
  // la charola con probaditas
  linea(-220, base - 122, -90, base - 122, a, 5); for (let k = 0; k < 3; k++) { if (k === 1 && da > 0) continue; const x = -200 + k * 45; rr(x - 10, base - 145, 20, 20, 4); ctx.fillStyle = fg(.4 * a); ctx.fill(); linea(x, base - 145, x, base - 165, a, 2.5); }
  // la probadita que viaja
  const px = lerp(-155, 70, da), py = lerp(base - 145, base - 130, da) - Math.sin(da * Math.PI) * 120; if (da > 0) { rr(px - 12, py - 12, 24, 24, 5); ctx.fillStyle = fg(.5 * a * (1 - ap(u, m * .58, .2))); ctx.fill(); ctx.strokeStyle = fg(a * (1 - ap(u, m * .58, .2))); ctx.lineWidth = 3; ctx.stroke(); linea(px, py - 12, px, py - 34, a * (1 - ap(u, m * .58, .2)), 2.5); }
  // quien recibe
  monito(70, base, { s: 1.25, a, brazos: lerp(.1, .5, da) - compra * .3 });
  // te debo: un lazo que regresa
  if (debe > 0) { ctx.save(); ctx.setLineDash([10, 9]); ctx.lineDashOffset = -u * 30; ctx.beginPath(); const p0x = 60, p0y = base - 140; ctx.moveTo(p0x, p0y); ctx.quadraticCurveTo(-40, base - 300, lerp(p0x, -150, debe), lerp(p0y, base - 150, debe)); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    mono_('TE DEBO', -40, base - 250, a * debe, 24); }
  // el carrito y la compra
  f164_carrito(175, base - 40, .85, a * ap(u, .2), u * 3);
  if (compra > 0) { const cx = lerp(-150, 175, compra), cy = lerp(base - 160, base - 80, compra) - Math.sin(compra * Math.PI) * 110; rr(cx - 26, cy - 32, 52, 64, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  } finally { ctx.restore(); }
};

// 2 · Compromiso: el pie en la puerta; un «sí» chiquito la abre un poco, el siguiente más… hasta que se abre toda.
G.f164_compromiso = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), x0 = -150, y0 = -200, W = 230, H = 400, s1 = d * .25, s2 = d * .5, s3 = d * .74;
  const abre = .18 * eo(P_(u, s1, s1 + .3)) + .3 * eo(P_(u, s2, s2 + .3)) + .52 * eo(P_(u, s3, s3 + .4)), th = abre * 1.25;
  // el marco
  rr(x0 - 8, y0 - 8, W + 16, H + 8, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke(); linea(-260, y0 + H, 260, y0 + H, a * .4, 3);
  // la luz que entra
  const ancho = W * (1 - Math.cos(th)); ctx.fillStyle = fg(.12 * a * clamp(abre * 2)); ctx.fillRect(x0 + W - ancho, y0, ancho, H);
  // la hoja de la puerta: gira sobre la bisagra derecha hacia nosotros
  const w = W * Math.cos(th), dep = W * Math.sin(th) * .25, hx = x0 + W;
  ctx.beginPath(); ctx.moveTo(hx, y0); ctx.lineTo(hx - w, y0 - dep); ctx.lineTo(hx - w, y0 + H + dep); ctx.lineTo(hx, y0 + H); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  disco(hx - w + 22 * Math.cos(th), y0 + H / 2, 8, a);
  // el pie atorado en la orilla
  const fx = hx - w - 30, fy = y0 + H - 2; ctx.save(); ctx.translate(fx, fy); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(-55, -30, -25, -32); ctx.lineTo(0, -32); ctx.lineTo(0, -70); ctx.lineTo(22, -70); ctx.lineTo(22, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // los «sí», cada vez más grandes
  [[s1, .9, -50], [s2, 1.3, 40], [s3, 1.8, 160]].forEach(([t0, z, yy], i) => { const s = rebote(u, t0, .3) * (1 + .05 * Math.sin(u * 6 + i)); if (s <= 0) return;
    ctx.save(); ctx.translate(165, yy - 130 + i * 20); ctx.scale(s * z, s * z); rr(-42, -26, 84, 52, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / z; ctx.stroke(); T(i ? 'SÍ' : 'sí', 0, -1, { z: 30, w: 800, a }); ctx.restore(); });
  } finally { ctx.restore(); }
};

// puesto de tacos con toldo, centrado en x, piso en base
const f164_puesto = (x, base, al, u, letrero) => { if (al <= .003) return;
  rr(x - 85, base - 95, 170, 95, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
  linea(x - 80, base - 95, x - 80, base - 215, al, 4); linea(x + 80, base - 95, x + 80, base - 215, al, 4);
  for (let k = 0; k < 5; k++) { const x0 = x - 95 + k * 38; ctx.beginPath(); ctx.moveTo(x0, base - 215); ctx.lineTo(x0 + 38, base - 215); ctx.quadraticCurveTo(x0 + 19, base - 185, x0, base - 215); ctx.fillStyle = fg((k % 2 ? .1 : .4) * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3; ctx.stroke(); }
  if (letrero) { rr(x - 55, base - 75, 110, 44, 8); ctx.strokeStyle = fg(al); ctx.lineWidth = 3; ctx.stroke(); mono_(letrero, x, base - 53, al * (.6 + .4 * Math.sin(u * 7)), 24); }
  else for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x - 40 + k * 40, base - 50, 18, Math.PI, TAU_); ctx.strokeStyle = fg(al * .8); ctx.lineWidth = 3; ctx.stroke(); } };

// 3 · Prueba social: un puesto con fila larga y otro vacío con letrero; el que llega se forma en la fila.
G.f164_prueba = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), base = 60, nuevo = eio(P_(u, m - .3, m + .9));
  linea(-230, base, 230, base, a * .4, 3);
  f164_puesto(-135, base, a, u, null); f164_puesto(135, base, a * .8, u, 'RICO');
  for (let k = 0; k < 4; k++) { const an = u * 1.5 + k * 1.57; linea(135 + Math.cos(an) * 105, base - 150 + Math.sin(an) * 40, 135 + Math.cos(an) * 117, base - 150 + Math.sin(an) * 44, a * .5, 3); }
  // la fila: va creciendo
  const n = Math.min(6, Math.floor(P_(u, .1, m * .7) * 6 + .999)), fila = [];
  for (let i = 0; i < 6; i++) fila.push([-150 + 20 + (i % 3) * -0 + 0, 0]);
  for (let i = 0; i < n; i++) { const x = -110 - i * 0 + (i * 26) - 20, y = base + 30 + i * 22, s = ap(u, .1 + i * m * .7 / 6, .25);
    monito(-135 + 30 - (i % 2) * 18 + i * 28, base + 32 + i * 21, { s: .78, a: a * s, inc: Math.sin(u * 2 + i) * .05 }); }
  // el que llega
  const fx = lerp(135, -135 + 30 + 6 * 28, nuevo), fy = lerp(base + 150, base + 32 + 6 * 21, nuevo);
  monito(fx, fy, { s: .85, a, brazos: .1 * Math.sin(u * 8) });
  if (nuevo > 0 && nuevo < 1) for (let k = 0; k < 2; k++) linea(fx + 30 + k * 14, fy - 60 + k * 18, fx + 54 + k * 14, fy - 60 + k * 18, a * .5, 3);
  aro(fx, fy - 40, 55 + 5 * Math.sin(u * 6), a * .5 * (1 - nuevo * .5), 3, 0, TAU_, [6, 8]);
  } finally { ctx.restore(); }
};

// bata blanca de doctor (el cuello en (x, y))
const f164_bata = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-48, 12); ctx.lineTo(-62, 70); ctx.lineTo(-46, 74); ctx.lineTo(-40, 40); ctx.lineTo(-40, 120); ctx.lineTo(40, 120); ctx.lineTo(40, 40); ctx.lineTo(46, 74); ctx.lineTo(62, 70); ctx.lineTo(48, 12); ctx.lineTo(18, 0); ctx.lineTo(0, 34); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5 / s; ctx.stroke();
  linea(0, 34, 0, 120, al * .7, 3 / s); rr(14, 50, 18, 20, 3); ctx.strokeStyle = fg(al); ctx.lineWidth = 3 / s; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, 6); ctx.quadraticCurveTo(-30, 70, 0, 72); ctx.quadraticCurveTo(22, 70, 14, 6); ctx.strokeStyle = fg(al * .8); ctx.lineWidth = 3 / s; ctx.stroke(); disco(0, 74, 6, al); ctx.restore(); };

// 4 · Autoridad: los demás le hacen caso a la bata; en el remate la persona sale y siguen mirando a la bata colgada.
G.f164_autoridad = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), rem = d * .55, sale = eio(P_(u, rem, rem + .6)), base = 200, cx = -70;
  linea(-260, base, 260, base, a * .4, 3);
  // la persona sin bata se va a la izquierda
  const px = lerp(cx, -210, sale); monito(px, base, { s: 1.6, a: a * lerp(1, .45, sale) });
  // el gancho
  const ga = ap(u, rem + .2); trazo([[cx - 40, base - 158], [cx, base - 178], [cx + 40, base - 158]], ga, a, 4); aro(cx, base - 192, 12, a * ga, 3, Math.PI, TAU_ * .95);
  // la bata: se queda flotando donde estaba
  f164_bata(cx, base - 155 + sale * 2 * Math.sin(u * 3), 1.45, a);
  // quienes obedecen
  const gente = [[90, base], [170, base], [245, base]];
  gente.forEach(([x, y], i) => { const t0 = .4 + i * .3, asiente = Math.sin(u * 7 + i) * 4 * ap(u, t0);
    monito(x, y + asiente * .3, { s: 1.1, a: a * ap(u, .15 + i * .1), inc: -.08 });
    palomita(x, y - 150 + asiente, 14, P_(u, t0, t0 + .3), a, 5);
    flecha(x - 30, y - 90, cx + 75, base - 90 - (i - 1) * 25, eo(P_(u, t0, t0 + .3)), a * .55, 3); });
  mono_('BATA', cx, base + 34, a * ap(u, rem + .3), 24);
  } finally { ctx.restore(); }
};

// sombrero
const f164_sombrero = (x, y, s, al) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 40, 9, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke();
  rr(-22, -36, 44, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.stroke(); ctx.restore(); };

// 5 · Simpatía: el otro se pone el mismo sombrero, se acercan como imanes y sale un «SÍ» fácil.
G.f164_simpatia = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), base = 180, igual = eio(P_(u, d * .25, d * .45)), junta = eio(P_(u, d * .45, d * .65)), rem = d * .66;
  linea(-220, base, 220, base, a * .4, 3);
  const lx = lerp(-150, -60, junta), rx = lerp(150, 60, junta), s = 1.75;
  monito(lx, base, { s, a, brazos: .2 + junta * .4 }); monito(rx, base, { s, a, brazos: .2 + junta * .4 });
  f164_sombrero(lx, base - 74 * s - 18, 1, a);
  // el otro: primero gorrita distinta, luego el mismo sombrero
  ctx.save(); ctx.globalAlpha = 1 - igual; ctx.beginPath(); ctx.arc(rx, base - 74 * s - 6, 22, Math.PI, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(rx, base - 74 * s - 6, rx + 36, base - 74 * s - 6, a, 4); ctx.restore();
  f164_sombrero(rx, base - 74 * s - 18 - (1 - igual) * 80, 1, a * igual);
  if (igual > .95) T('=', 0, base - 74 * s - 30, { z: 46, w: 800, a: a * (1 - junta) });
  // atracción
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.3, k / 3); aro(lx + (rx - lx) / 2, base - 60, 30 + q * 90, a * .4 * (1 - q) * entre(u, d * .4, rem), 3, -.6, .6); aro(lx + (rx - lx) / 2, base - 60, 30 + q * 90, a * .4 * (1 - q) * entre(u, d * .4, rem), 3, Math.PI - .6, Math.PI + .6); }
  // el sí
  const si = rebote(u, rem, .35) * (1 + .06 * Math.sin(u * 6)); if (si > 0) { ctx.save(); ctx.translate(0, -175); ctx.scale(si, si); rr(-70, -40, 140, 80, 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); T('SÍ', 0, -2, { z: 50, w: 800, a }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Escasez: la repisa se vacía; la última pieza crece y brilla; en el remate «SOLO HOY» y el reloj corre.
G.f164_escasez = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), N = 8, quedan = Math.max(1, N - Math.floor(P_(u, .3, m * .85) * (N - 1) + .001)), y0 = 20;
  // la repisa
  linea(-205, y0 + 45, 205, y0 + 45, a, 6); linea(-195, y0 + 45, -195, y0 + 75, a * .6, 4); linea(195, y0 + 45, 195, y0 + 75, a * .6, 4);
  for (let i = 0; i < N; i++) { const x = -175 + i * 50; if (i < N - quedan) { rr(x - 20, y0 - 30, 40, 74, 6); ctx.strokeStyle = fg(a * .2); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.stroke(); ctx.setLineDash([]); continue; }
    const ult = quedan === 1 && i === N - 1, s = ult ? lerp(1, 1.7, eio(P_(u, m * .85, m))) * (1 + .05 * Math.sin(u * 6)) : 1;
    ctx.save(); ctx.translate(x, y0 + 44); ctx.scale(s, s); rr(-20, -74, 40, 74, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((ult ? .4 : .15) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.stroke(); linea(-12, -50, 12, -50, a * .6, 3 / s); ctx.restore();
    if (ult) for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u, r0 = 85, yy = y0 - 20; linea(x + Math.cos(an) * r0, yy + Math.sin(an) * r0, x + Math.cos(an) * (r0 + 18), yy + Math.sin(an) * (r0 + 18), a * .6, 3); } }
  // las manos que se llevan piezas (flechas hacia arriba)
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.3, k / 2), x = -150 + (Math.floor(u * 1.3 + k / 2) * 50) % 300; flecha(x, y0 - 60 - q * 50, x, y0 - 100 - q * 50, 1, a * (1 - q) * (1 - ap(u, m * .85)) * .7, 4); }
  mono_('QUEDA ' + quedan, -100, -165, a * ap(u, .3), 30);
  // remate: etiqueta y reloj
  const hoy = rebote(u, m, .35); if (hoy > 0) { ctx.save(); ctx.translate(-70, 160); ctx.rotate(-.06); ctx.scale(hoy, hoy); rr(-110, -34, 220, 68, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); mono_('SOLO HOY', 0, 0, a, 30); ctx.restore(); }
  reloj(130, 160, 50, u * 9, a * ap(u, m + .1));
  } finally { ctx.restore(); }
};

// 7 · Unidad: tú al centro, los tuyos en el círculo cercano, los demás afuera; en el remate un escudo te rodea.
G.f164_unidad = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .08), cy = 40, esc = eio(P_(u, m, m + .5));
  // los de afuera
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + .2 + u * .08, x = Math.cos(an) * 205, y = cy + Math.sin(an) * 150; monito(x, y + 30, { s: .58, a: a * .35 * ap(u, .2 + i * .04) }); }
  aro(0, cy, 150, a * .5, 3, 0, TAU_ * eo(P_(u, .2, .8)), [10, 9]);
  // los tuyos
  const cerca = [[-85, -55], [85, -55], [-85, 65], [85, 65]];
  cerca.forEach(([x, y], i) => { const t0 = .5 + i * .25, s = ap(u, t0); monito(x, cy + y + 35, { s: .8, a: a * s, brazos: .2 + .15 * Math.sin(u * 4 + i) });
    linea(0, cy - 10, x * .75, cy + y * .75 - 10, a * s * (.5 + .3 * Math.sin(u * 5 + i)), 3); disco(lerp(0, x * .75, cic_(u, .9, i / 4)), lerp(cy - 10, cy + y * .75 - 10, cic_(u, .9, i / 4)), 5, a * s); });
  // tú
  monito(0, cy + 40, { s: 1, a });
  // el escudo
  if (esc > 0) { ctx.save(); ctx.translate(0, cy - 20); ctx.scale(lerp(.6, 1, esc), lerp(.6, 1, esc)); ctx.beginPath(); ctx.moveTo(0, -95); ctx.quadraticCurveTo(55, -80, 70, -75); ctx.quadraticCurveTo(70, 40, 0, 100); ctx.quadraticCurveTo(-70, 40, -70, -75); ctx.quadraticCurveTo(-55, -80, 0, -95); ctx.closePath();
    ctx.strokeStyle = fg(a * esc); ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = fg(.06 * a * esc); ctx.fill(); ctx.restore();
    aro(0, cy - 10, 110 + 30 * cic_(u, 1), a * esc * .5 * (1 - cic_(u, 1)), 3); }
  mono_('LOS TUYOS', 0, cy - 175, a * ap(u, 1.2), 24);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f164_reciprocidad: [['pop', .1, .25], ['campanilla', .35, .3], ['caja', 'm', .3]],
  f164_compromiso: [['puerta', .25, .3], ['puerta', .5, .3], ['puerta', .74, .35]],
  f164_prueba: [['multitud', .1, .25], ['pasos', 'm', .3]],
  f164_autoridad: [['acierto', .2, .25], ['whoosh', .55, .3]],
  f164_simpatia: [['pop', .25, .25], ['resorte', .45, .3], ['campanilla', .66, .35]],
  f164_escasez: [['tic', .2, .25], ['tictac', .5, .25], ['sello', 'm', .35]],
  f164_unidad: [['latido', .15, .3], ['latido', .45, .3], ['cierre_metal', 'm', .3]],
});
