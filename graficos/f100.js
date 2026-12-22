// Gráficos de «6 lecciones de filósofos para envejecer bien» (serie filosofía, f100, 12 dic 2026).
// Fuentes: Cicerón, De senectute 17 (el piloto en la popa), 24-25 (el verso de Cecilio Estacio: siembra árboles para otra generación), 26 (Catón aprendió griego de viejo; Sócrates, la lira),
// 22 (la mente se conserva si se mantiene el estudio), 71 (la fruta verde y la madura); Séneca, Carta 12 (Felicio y «abracemos la vejez»); Platón, República I 329d (Céfalo: el carácter).

// viejito de bastón (pies en x, y); mira a la derecha si dir = 1
function f100_viejo(x, y, s, a, u, dir = 1, brazos = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  const lw = 5; disco(14, -68, 15, a); linea(10, -52, 0, -24, a, lw); linea(0, -24, -10, 0, a, lw); linea(0, -24, 12, 0, a, lw);
  linea(8, -46, 28, -30 - brazos * 30, a, lw); linea(28, -30, 32, 0, a, 4); trazo([[28, -30], [30, -36], [38, -34]], 1, a, 4); linea(8, -46, -6, -30, a, lw);
  ctx.restore();
}
// 1 · El timonel: el barco con su mástil; un joven sube y baja por el mástil; el viejo en la popa lleva el timón; en m el timón brilla y gira, y el barco corrige su rumbo.
G.f100_timon = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, 10); try {
  const a = ap(u, .1), rem = ap(u, m, .35), giro = u * .6 + eio(P_(u, m, m + .6)) * 2.2, balanceo = Math.sin(u * 1.6) * .04 * (1 - rem * .6);
  // el mar
  for (let r = 0; r < 2; r++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -240 + i * 12; pts.push([x, 150 + r * 34 + Math.sin(x / 30 + u * 2.5 + r * 2) * 7]); } trazo(pts, 1, a * (.6 - r * .25), 3); }
  ctx.save(); ctx.translate(0, 135); ctx.rotate(balanceo);
  // el casco
  ctx.beginPath(); ctx.moveTo(-210, -50); ctx.lineTo(210, -50); ctx.lineTo(160, 10); ctx.lineTo(-170, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // el mástil y la vela
  const mx = 40; linea(mx, -50, mx, -330, a, 6); ctx.beginPath(); ctx.moveTo(mx + 6, -310); ctx.quadraticCurveTo(mx + 120 + Math.sin(u * 2) * 8, -210, mx + 6, -100); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 6; i++) linea(mx - 14, -80 - i * 40, mx + 0, -80 - i * 40, a * .5, 3);
  // el joven que trepa
  const sube = .5 - .5 * Math.cos(u * 1.8), jy = lerp(-60, -235, sube); ctx.save(); ctx.translate(mx - 22, jy); ctx.scale(1.05, 1.05); disco(0, -74, 13, a); linea(0, -60, 0, -26, a, 5); linea(0, -26, 12, -10 + Math.sin(u * 8) * 6, a, 5); linea(0, -26, 16, 0, a, 5); linea(0, -50, 18, -64 + Math.sin(u * 8) * 6, a, 5); linea(0, -50, 20, -40, a, 5); ctx.restore();
  // el viejo y el timón en la popa
  const tx = -150, ty = -110; f100_viejo(tx - 45, -50, 1.25, a, u, 1, .3);
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(giro); aro(0, 0, 36, a, 5); aro(0, 0, 9, a, 4); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_; linea(Math.cos(an) * 9, Math.sin(an) * 9, Math.cos(an) * 50, Math.sin(an) * 50, a, 4); disco(Math.cos(an) * 52, Math.sin(an) * 52, 4.5, a); } ctx.restore();
  linea(tx, ty + 36, tx, -50, a, 5);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(tx, ty, 60 + q * 45, a * rem * .5 * (1 - q), 3); }
  ctx.restore();
  // el rumbo: flecha punteada al frente que se endereza en m
  const ang = lerp(.35 * Math.sin(u * 1.3), 0, rem); ctx.save(); ctx.translate(215, 90); ctx.rotate(-ang); linea(0, 0, 55, 0, a * .7, 4, [8, 8]); flecha(40, 0, 60, 0, 1, a * .8, 4); ctx.restore();
  } finally { ctx.restore(); }
};

// árbol (base x, y, alto h; copa redonda)
function f100_arbol(x, y, h, a, u, k = 0) {
  if (h < 2 || a <= .003) return; linea(x, y, x, y - h * .55, a, 4 + h / 60); linea(x, y - h * .4, x - h * .18, y - h * .62, a, 3 + h / 90); linea(x, y - h * .45, x + h * .2, y - h * .68, a, 3 + h / 90);
  const r = h * .32, cy = y - h * .72; for (const [ox, oy, rf] of [[0, -.25, 1], [-.65, .1, .8], [.65, .1, .8], [0, .3, .75]]) disco(x + ox * r, cy + oy * r + Math.sin(u * 1.5 + k) * 2, r * rf, 1, bg(1));
  for (const [ox, oy, rf] of [[0, -.25, 1], [-.65, .1, .8], [.65, .1, .8], [0, .3, .75]]) aro(x + ox * r, cy + oy * r + Math.sin(u * 1.5 + k) * 2, r * rf, a, 4, 0, TAU_);
  for (const [ox, oy, rf] of [[0, -.25, 1], [-.65, .1, .8], [.65, .1, .8], [0, .3, .75]]) disco(x + ox * r, cy + oy * r + Math.sin(u * 1.5 + k) * 2, r * rf - 3, 1, bg(1));
  disco(x, cy, r * .9, a * .08);
}
// 2 · Planta árboles: el viejo cava y planta un arbolito; el arbolito crece; en m el viejo se desvanece y el árbol, ya enorme, da sombra a un niño.
G.f100_arboles = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), piso = 200, cava = u < m * .45, crece = eio(P_(u, m * .35, d * .95)), viejoA = a * (1 - ap(u, m, .6) * .85), nino = ap(u, m + .5, .4), tx = 40;
  linea(-230, piso, 230, piso, a * .5, 3);
  // el árbol que crece (de 30 a 380)
  f100_arbol(tx, piso, lerp(30, 360, crece), a, u);
  // la sombra
  if (crece > .4) { ctx.beginPath(); ctx.ellipse(tx, piso + 8, 150 * crece, 14, 0, 0, TAU_); ctx.fillStyle = fg(.12 * a * crece); ctx.fill(); }
  // el viejo: palea tierra y luego mira
  const vx = -150; f100_viejo(vx, piso, 1.5, viejoA, u, 1, cava ? .5 + Math.sin(u * 7) * .4 : .1);
  if (cava) { const q = cic_(u, 1.2); for (let i = 0; i < 3; i++) disco(lerp(tx - 30, tx - 70, q) + i * 8, piso - 10 - Math.sin(q * Math.PI) * 40 - i * 5, 4, viejoA * (1 - q)); }
  // el niño bajo la sombra
  if (nino > 0) { ctx.save(); ctx.translate(tx + 95, piso); ctx.scale(1.1, 1.1); disco(0, -50, 13, a * nino); linea(0, -36, 0, -12, a * nino, 5); linea(0, -12, 22, -12, a * nino, 5); linea(22, -12, 22, 0, a * nino, 5); linea(0, -28, 18 + Math.sin(u * 4) * 4, -36, a * nino, 5); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Aprende de viejo: el viejo escribe ΑΒΓ en un pizarrón; a la derecha una lira con cuerdas que vibran; en m un engrane enorme gira en su cabeza y se enciende.
G.f100_aprender = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), piso = 200, rem = ap(u, m, .35), letras = ['Α', 'Β', 'Γ', 'Δ'];
  linea(-230, piso, 230, piso, a * .45, 3);
  // el pizarrón
  rr(-225, -150, 230, 150, 8); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-190, 0, -190, 60, a, 4); linea(-30, 0, -30, 60, a, 4);
  letras.forEach((l, i) => { const t0 = .3 + i * m * .15; T(l, -180 + i * 52, -72, { z: 66, w: 700, a: a * ap(u, t0, .2) }); });
  // el viejo con el gis
  const vx = -60, esc = Math.sin(u * 9) * .3; f100_viejo(vx, piso, 1.6, a, u, -1, .9 + esc);
  // la lira
  const lx = 150, ly = 60; ctx.save(); ctx.translate(lx, ly);
  ctx.beginPath(); ctx.moveTo(-50, 70); ctx.bezierCurveTo(-90, 20, -80, -60, -55, -95); ctx.moveTo(50, 70); ctx.bezierCurveTo(90, 20, 80, -60, 55, -95); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  linea(-65, -80, 65, -80, a, 5); rr(-55, 60, 110, 30, 10); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 5; i++) { const x = -30 + i * 15, vib = Math.sin(u * 40 + i) * 4 * (.3 + .7 * Math.abs(Math.sin(u * 2 + i))); ctx.beginPath(); ctx.moveTo(x, -80); ctx.quadraticCurveTo(x + vib, -10, x, 60); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.restore();
  // notitas que salen de la lira
  for (let i = 0; i < 3; i++) { const q = cic_(u, .5, i / 3), x = lx + 40 + q * 60 + i * 10, y = ly - 80 - q * 110; const al = a * Math.sin(q * Math.PI); ctx.beginPath(); ctx.ellipse(x, y, 9, 7, -.4, 0, TAU_); ctx.fillStyle = fg(al); ctx.fill(); linea(x + 8, y - 2, x + 8, y - 34, al, 3); linea(x + 8, y - 34, x + 18, y - 26, al, 3); }
  // en m: el engrane en la cabeza que gira y brilla
  if (rem > 0) { const hx = vx - 22, hy = piso - 68 * 1.6; engrane(hx, hy - 85, 36 * rebote(u, m, .4), u * 2.2, a * rem); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(hx, hy - 85, 55 + q * 40, a * rem * .5 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 4 · La fruta madura: una rama con dos frutas; una mano jala la verde, que se resiste (la rama se dobla); en m la madura se suelta sola y cae suave, con una hojita que baja meciéndose.
G.f100_fruta = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); ctx.translate(0, 25); try {
  const a = ap(u, .1), piso = 190, jala = eio(P_(u, .3, m * .8)), arranca = eio(P_(u, m * .8, m * .95)), cae = P_(u, m + .1, m + 1.2), cy0 = -60;
  linea(-220, piso, 220, piso, a * .45, 3);
  // la rama
  const dob = jala * (1 - arranca) * 30; ctx.beginPath(); ctx.moveTo(-230, -170); ctx.quadraticCurveTo(-60, -150 + dob, 150, -130); ctx.strokeStyle = fg(a); ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 4; i++) { const x = -170 + i * 90, y = -160 + i * 8; ctx.save(); ctx.translate(x, y); ctx.rotate(-.6 + Math.sin(u * 2 + i) * .1); ctx.beginPath(); ctx.ellipse(0, -18, 10, 22, 0, 0, TAU_); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); }
  // la fruta verde: chica, la mano la jala
  const gx = -90, gy = -105 + dob + jala * 30 * (1 - arranca) + arranca * 40; linea(gx, -150 + dob * .8, gx, gy - 24, a, 3.5);
  aro(gx, gy, 24, a, 5); for (let i = 0; i < 3; i++) linea(gx - 8 + i * 8, gy - 6, gx - 8 + i * 8, gy + 6, a * .5, 2.5);
  const hx = gx - 48 + (jala > 0 ? Math.sin(u * 30) * 2 * (1 - arranca) : 0), hy = gy, ha = a * ap(u, .2, .25); ctx.save(); ctx.translate(hx, hy); rr(-30, -26, 36, 52, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ha); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 4; i++) { const y = -18 + i * 12; ctx.beginPath(); ctx.moveTo(6, y); ctx.quadraticCurveTo(36, y - 6, 40 + (i === 0 || i === 3 ? -6 : 0), y + 4); ctx.strokeStyle = fg(ha); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke(); } linea(-30, -14, -160, 30, ha, 5); linea(-30, 14, -160, 58, ha, 5); ctx.restore();
  for (let i = 0; i < 3; i++) if (jala > .2 && arranca < 1) linea(gx + 34 + i * 6, gy - 20 + i * 14, gx + 50 + i * 6, gy - 20 + i * 14, a * .6, 3);
  // la fruta madura: grande, rellena, cae sola y rebota tantito
  const rx = 90, ry0 = -95, ry = lerp(ry0, piso - 40, eio(cae)) - (cae >= 1 ? Math.abs(Math.sin((u - m - 1.2) * 6)) * 10 * Math.max(0, 1 - (u - m - 1.2) * 1.5) : 0);
  if (cae <= 0) linea(rx, -135, rx, ry0 - 40, a, 3.5);
  const sw = cae <= 0 ? Math.sin(u * 2.5) * .06 : 0; ctx.save(); ctx.translate(rx, ry); ctx.rotate(sw + cae * .4);
  disco(0, 0, 40, 1, bg(1)); disco(0, 0, 40, a * .28); aro(0, 0, 40, a, 5); linea(0, -40, 4, -54, a, 4); ctx.beginPath(); ctx.ellipse(16, -52, 14, 6, -.4, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  // la hojita que baja meciéndose
  const hq = P_(u, m + .2, d); if (hq > 0) { const x = 40 + Math.sin(hq * 9) * 40, y = lerp(-130, piso - 10, hq); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(hq * 9) * .8); ctx.beginPath(); ctx.ellipse(0, 0, 18, 7, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Abraza tu vejez: dos viejitos se acercan bajo un plátano viejo; uno reconoce al otro (¡!); en m se abrazan y caen hojitas alrededor.
G.f100_abraza = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 190, camina = eio(P_(u, .1, m * .6)), reconoce = ap(u, m * .55, .3), abrazo = eio(P_(u, m, m + .5));
  linea(-220, piso, 220, piso, a * .45, 3);
  // el árbol viejo de tronco grueso
  const tx = 150; ctx.beginPath(); ctx.moveTo(tx - 22, piso); ctx.quadraticCurveTo(tx - 10, piso - 80, tx - 28, piso - 170); ctx.moveTo(tx + 22, piso); ctx.quadraticCurveTo(tx + 14, piso - 80, tx + 28, piso - 170); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 5; i++) { const an = -2.6 + i * .5, r = 70 + (i % 2) * 18; aro(tx + Math.cos(an) * 30, piso - 230 + Math.sin(an) * 20 + Math.sin(u * 1.4 + i) * 3, r * .7, a * .9, 4); }
  disco(tx, piso - 240, 60, 1, bg(1)); for (let i = 0; i < 6; i++) disco(tx - 50 + i * 20, piso - 245 + hash(i, 8) * 30, 4, a * .6);
  // los dos viejitos
  const sep = lerp(150, 26, camina) * (1 - abrazo) + 16 * abrazo, cx = -50;
  const b1 = abrazo > 0 ? lerp(.3, 1.1, abrazo) : .1 + Math.sin(u * 3) * .05;
  f100_viejo(cx - sep, piso, 1.6, a, u, 1, b1); f100_viejo(cx + sep, piso, 1.6, a, u, -1, b1);
  if (abrazo > 0) { const hy = piso - 50 * 1.6; ctx.beginPath(); ctx.ellipse(cx, hy, 48 * abrazo, 16, 0, 0, TAU_); ctx.strokeStyle = fg(a * abrazo); ctx.lineWidth = 5; ctx.stroke(); }
  T('!', cx + sep + 30, piso - 190 + Math.sin(u * 6) * 4, { z: 60, w: 800, a: a * reconoce * (1 - abrazo) });
  // hojitas que caen
  for (let i = 0; i < 6; i++) { const q = cic_(u, .3, i / 6), x = -180 + i * 60 + Math.sin(u * 2 + i) * 25, y = lerp(-230, piso - 10, q), al = a * Math.sin(q * Math.PI) * (.4 + .6 * abrazo); ctx.save(); ctx.translate(x, y); ctx.rotate(u * 2 + i); ctx.beginPath(); ctx.ellipse(0, 0, 12, 5, 0, 0, TAU_); ctx.strokeStyle = fg(al); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · El carácter, no la edad: dos viejitos con el mismo costal de años; el que se queja se dobla bajo el peso; el sereno camina derecho y su costal se vuelve un globo que lo aligera.
G.f100_caracter = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, 25); try {
  const a = ap(u, .1), piso = 200, carga = eio(P_(u, .2, d * .45)), ligero = eio(P_(u, d * .55, d * .8));
  linea(-230, piso, 230, piso, a * .45, 3); linea(0, piso - 10, 0, -150, a * .25, 3, [8, 10]);
  // el que se queja: doblado, con el costal pesado y una nubecita
  const qx = -120; ctx.save(); ctx.translate(qx, piso); ctx.rotate(.25 * carga + Math.sin(u * 2.2) * .03 * carga); f100_viejo(0, 0, 1.6, a, u, 1, 0);
  const sy = -95; ctx.beginPath(); ctx.moveTo(-66, sy + 50); ctx.lineTo(6, sy + 50); ctx.quadraticCurveTo(14, sy - 10, -20, sy - 42); ctx.lineTo(-40, sy - 42); ctx.quadraticCurveTo(-74, sy - 10, -66, sy + 50); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); trazo([[-42, sy - 52], [-30, sy - 42], [-18, sy - 52]], 1, a, 4); mono_('AÑOS', -30, sy + 14, a, 22); ctx.restore();
  for (let i = 0; i < 3; i++) { const q = cic_(u, 1.4, i / 3); linea(qx - 70 + i * 22, piso - 40 + q * 30, qx - 70 + i * 22, piso - 30 + q * 30, a * carga * (1 - q) * .7, 3); }
  // el sereno: derecho; su costal se infla y sube como globo
  const sx = 120, gy = lerp(-60, -105, ligero) + Math.sin(u * 2) * 6, gr = lerp(46, 58, ligero) * (1 + .03 * Math.sin(u * 3)); f100_viejo(sx, piso, 1.6, a, u, -1, .5 * ligero + .08 * Math.sin(u * 2.5));
  linea(sx - 20, piso - 85, sx - 10 + Math.sin(u * 2) * 4 * ligero, gy + gr, a * (.4 + .6 * ligero), 3);
  ctx.beginPath(); ctx.ellipse(sx - 10, gy, gr, gr * 1.12, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a * (1 - ligero) + .06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); mono_('AÑOS', sx - 10, gy + 4, a, 22);
  if (ligero > 0) palomita(sx + 60, -40, 26, P_(u, d * .7, d * .85), a, 7);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f100_timon: [['viento', .1, .3], ['engranes', 'm', .35]],
  f100_arboles: [['pasos', .1, .25], ['ascenso', .5, .3], ['campanilla', 'm', .3]],
  f100_aprender: [['tachar', .1, .3], ['engranes', 'm', .35]],
  f100_fruta: [['cuerda', .4, .3], ['golpe', .72, .35]],
  f100_abraza: [['pasos', .05, .3], ['latido', 'm', .35]],
  f100_caracter: [['golpe', .3, .3], ['ascenso', .6, .35]],
});
