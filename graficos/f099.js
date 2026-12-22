// Gráficos de «6 ideas de Kierkegaard que NO conoces» (serie filosofía, f099, 12 dic 2026).
// Fuentes: O lo uno o lo otro I, Diapsalmata (el payaso y el incendio; «cásate y te arrepentirás…»), «Ese individuo» en Mi punto de vista (la multitud es la mentira),
// Discursos edificantes en diversos espíritus, 1847 (el lirio preocupado), La enfermedad mortal, 1849 (la desesperación de no querer ser uno mismo), carta a su sobrina Henriette Lund, 1847 (caminar).

// llamita (base en x, y; alto h)
function f099_llama(x, y, h, a, u, k) {
  if (a <= .003 || h <= 1) return; const w = h * .38, s = Math.sin(u * 9 + k) * .12;
  ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 1.1, y - h * .5, x + w * s * 3, y - h * .7, x + w * s * 4, y - h); ctx.bezierCurveTo(x + w * .6, y - h * .6, x + w * 1.1, y - h * .45, x + w, y); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
}
// 1 · El payaso y el incendio: escenario con telón; detrás crecen las llamas; el payaso agita los brazos; abajo el público aplaude; en m el fuego crece y los aplausos también.
G.f099_payaso = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), fuego = eio(P_(u, .2, m)) * .7 + eio(P_(u, m, m + .8)) * .5, aplau = ap(u, m * .55, .3), piso = 90;
  // el escenario
  linea(-225, piso, 225, piso, a, 5); linea(-225, -175, 225, -175, a, 5);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 225, -175); ctx.quadraticCurveTo(s * 170, -60, s * 205, piso); ctx.lineTo(s * 225, piso); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    for (let i = 1; i < 4; i++) linea(s * (225 - i * 9), -170, s * (215 - i * 6), piso - 10, a * .4, 2.5); }
  // las llamas detrás
  for (let i = 0; i < 7; i++) { const x = -150 + i * 50, h = (40 + hash(i, 1) * 60) * fuego * (1 + .15 * Math.sin(u * 7 + i)); f099_llama(x, piso - 4, h, a, u, i); }
  // el payaso: gorro, nariz, brazos agitándose
  const px = 0, sp = 1.45; monito(px, piso, { s: sp, a, brazos: .6 + Math.sin(u * 10) * .5 });
  const hy = piso - 74 * sp; ctx.beginPath(); ctx.moveTo(px - 18, hy - 16); ctx.lineTo(px, hy - 58); ctx.lineTo(px + 18, hy - 16); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(px, hy - 60, 6, a);
  aro(px, hy + 2, 7, a, 3); T('!', px + 60, hy - 30 + Math.sin(u * 8) * 4, { z: 64, w: 800, a: a * ap(u, .4) });
  // el público: cabezas de espaldas y manos que aplauden
  for (let i = 0; i < 7; i++) { const x = -195 + i * 65, y = 182 + (i % 2) * 12; ctx.beginPath(); ctx.arc(x, y, 26, Math.PI, 0); ctx.lineTo(x + 34, y + 40); ctx.lineTo(x - 34, y + 40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    disco(x, y - 34, 20, 1, bg(1)); aro(x, y - 34, 20, a, 4);
    if (aplau > 0) { const g = Math.abs(Math.sin(u * 14 + i * 1.3)) * 12; linea(x - 14 - g, y - 64, x - 6 - g, y - 84, a * aplau, 5); linea(x + 14 + g, y - 64, x + 6 + g, y - 84, a * aplau, 5);
      if (g < 3) for (const s of [-1, 1]) linea(x + s * 14, y - 92, x + s * 24, y - 104, a * aplau * .8, 3); } }
  } finally { ctx.restore(); }
};

// puerta (centro abajo x, y) que se abre: ab 0..1
function f099_puerta(x, y, ab, a, letra, dentro) {
  const w = 120, h = 230; rr(x - w / 2, y - h, w, h, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); if (dentro) dentro();
  const ww = w * (1 - ab * .8); ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + ww, y - h + ab * 18); ctx.lineTo(x - w / 2 + ww, y - ab * 18); ctx.lineTo(x - w / 2, y); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); disco(x - w / 2 + ww - 16, y - h / 2, 6, a * (1 - ab * .5));
  mono_(letra, x, y - h - 30, a, 30);
}
// 2 · Te vas a arrepentir: dos puertas, SÍ y NO; el monito duda entre ellas; en m se abren las dos y detrás de ambas aparece la misma nubecita con lluvia.
G.f099_arrepentir = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); ctx.translate(0, -10); try {
  const a = ap(u, .1), piso = 190, abre = eio(P_(u, m - .1, m + .4)), lx = -120, rx = 120;
  linea(-230, piso, 230, piso, a * .45, 3);
  // detrás de cada puerta, la misma nube triste
  const nube = x => { const na = a * abre; if (na <= .01) return; const cy = piso - 150;
    for (const [ox, oy, r] of [[-22, 0, 22], [0, -12, 26], [22, 0, 20]]) aro(x + ox, cy + oy, r, na, 6); for (const [ox, oy, r] of [[-22, 0, 22], [0, -12, 26], [22, 0, 20]]) disco(x + ox, cy + oy, r, 1, bg(1));
    for (let i = 0; i < 4; i++) { const q = cic_(u, 1.5, i / 4 + (x > 0 ? .5 : 0)); linea(x - 24 + i * 16, cy + 26 + q * 60, x - 28 + i * 16, cy + 40 + q * 60, na * (1 - q), 3); } };
  f099_puerta(lx, piso, abre, a, 'SÍ', () => nube(lx)); f099_puerta(rx, piso, abre, a, 'NO', () => nube(rx));
  // el monito duda: va y viene entre las dos
  const ir = Math.sin(u * 2.4) * 30 * (1 - abre * .7); monito(ir, piso, { s: 1.5, a, brazos: abre * -.3, inc: Math.sin(u * 2.4) * .08 });
  T('?', ir, piso - 160 + Math.sin(u * 4) * 5, { z: 60, w: 800, a: a * ap(u, .3) * (1 - abre) });
  } finally { ctx.restore(); }
};

// 3 · La multitud es la mentira: una multitud de monitos idénticos; una flecha busca al responsable y salta de uno a otro sin quedarse; en m uno sale de la fila, solo, bajo un reflector.
G.f099_multitud = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), sale = eio(P_(u, m, m + .7)), luz = ap(u, m + .3, .4);
  const pos = []; for (let f = 0; f < 3; f++) for (let c = 0; c < 6; c++) pos.push([-200 + c * 80 + (f % 2) * 40, 20 + f * 80]);
  const elegido = 8;
  pos.forEach(([x0, y], i) => { if (i === elegido) return; const x = lerp(x0, x0 * .55 - 110, sale); monito(x + Math.sin(u * 3 + i) * 2, y + 40, { s: .9, a: a * (1 - luz * .55) * ap(u, .05 + i * .015), brazos: Math.sin(u * 4 + i) * .2 }); });
  // la flecha que busca y salta (antes de m)
  if (u < m + .2) { const k = Math.floor(u / .45), i = Math.floor(hash(k, 3) * pos.length), [x, y] = pos[i === elegido ? (i + 1) % pos.length : i], q = (u % .45) / .45;
    flecha(x, y - 120, x, y - 50, eo(clamp(q * 3)), a * (1 - ap(u, m, .2)), 5); T('?', x + 30, y - 110, { z: 40, w: 800, a: a * eo(clamp(q * 3)) * (1 - ap(u, m, .2)) }); }
  // el que sale, solo, al frente
  const [ex, ey] = pos[elegido], x = lerp(ex, 170, sale), y = lerp(ey + 40, 215, sale), s = lerp(.9, 1.6, sale);
  if (luz > 0) { ctx.beginPath(); ctx.moveTo(140, -190); ctx.lineTo(200, -190); ctx.lineTo(250, y); ctx.lineTo(90, y); ctx.closePath(); ctx.fillStyle = fg(.1 * luz * a * (1 + .2 * Math.sin(u * 3))); ctx.fill();
    ctx.beginPath(); ctx.ellipse(170, y, 80, 16, 0, 0, TAU_); ctx.strokeStyle = fg(a * luz); ctx.lineWidth = 4; ctx.stroke(); }
  monito(x, y, { s, a, brazos: sale * (.2 + Math.sin(u * 3) * .1) });
  } finally { ctx.restore(); }
};

// lirio (base x, y): tallo con caída; marchito 0..1
function f099_lirio(x, y, h, cae, a, u, marchito = 0) {
  const tx = x + Math.sin(cae) * h, ty = y - Math.cos(cae) * h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x, y - h * .6, tx, ty); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.save(); ctx.translate(x + 4, y - h * .35); ctx.rotate(.6); ctx.beginPath(); ctx.ellipse(18, 0, 24, 8, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(cae + marchito * 1.2);
  for (const s of [-1, 0, 1]) { const ab = s * (.5 + .15 * Math.sin(u * 2)) * (1 - marchito * .5); ctx.save(); ctx.rotate(ab); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 16 - 14, -30, s * 10, -62 + marchito * 24); ctx.quadraticCurveTo(s * 16 + 14, -30, 0, 0); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// pajarito (centro x, y), mira a la izquierda
function f099_pajaro(x, y, s, a, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 24, 16, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  aro(-20, -12, 11, a, 4); disco(-23, -14, 2.5, a); trazo([[-30, -12], [-42, -8], [-30, -6]], 1, a, 3.5); const al = Math.sin(u * 14) * 14; trazo([[-4, -6], [10, -24 - al], [18, -4]], 1, a, 4); trazo([[22, 0], [38, -6], [36, 6]], 1, a, 3.5); ctx.restore();
}
// 4 · El lirio preocupado: el lirio en su lugar; llega el pajarito y le enseña otros lirios más grandes (globo punteado); el lirio se encoge preocupado; en m el pájaro lo arranca y se lo lleva, y el lirio se marchita en el aire.
G.f099_lirio = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 190, llega = eo(P_(u, .1, m * .35)), cuenta = ap(u, m * .35, .3) * sal(u, m, .25), preo = eio(P_(u, m * .5, m)), vuela = eio(P_(u, m, d * .98));
  linea(-220, piso, 220, piso, a * .45, 3);
  // el globo con lirios más bonitos
  if (cuenta > 0) { ctx.save(); ctx.globalAlpha = 1; rr(30, -180, 190, 140, 40); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * cuenta); ctx.lineWidth = 3.5; ctx.setLineDash([10, 9]); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(70 + i * 55, -55); ctx.scale(.55 + i * .05, .55 + i * .05); f099_lirio(0, 0, 120 + i * 15, Math.sin(u * 2 + i) * .06, a * cuenta, u); ctx.restore(); } }
  // el lirio: en el piso hasta m; luego colgando del pico del pájaro
  const bx = lerp(-60, 260, vuela), by = lerp(-40, -165, vuela) + Math.sin(u * 6) * 6;
  if (vuela <= 0) f099_lirio(-60, piso, 210 * (1 - preo * .25), -preo * .45 + Math.sin(u * 2) * .03, a, u, preo * .3);
  else { const ly = by + 20; ctx.save(); ctx.translate(bx - 30, ly); ctx.rotate(Math.PI + Math.sin(u * 4) * .1); f099_lirio(0, 0, 150, 0, a * (1 - vuela * .4), u, .3 + vuela * .7); ctx.restore();
    for (let i = 0; i < 3; i++) trazo([[bx - 30 + (i - 1) * 8, ly], [bx - 34 + (i - 1) * 12, ly - 26]], 1, a * .7, 2.5);
    for (let i = 0; i < 4; i++) { const q = P_(u, m + .3 + i * .25, m + 1.3 + i * .25); if (q <= 0 || q >= 1) continue; const px = lerp(bx - 40, bx - 120 - i * 20, q), py = lerp(ly + 100, piso, q); ctx.save(); ctx.translate(px, py); ctx.rotate(u * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 12, 5, 0, 0, TAU_); ctx.strokeStyle = fg(a * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
  // el hoyo donde estaba
  if (vuela > 0) { ctx.beginPath(); ctx.ellipse(-60, piso + 4, 30 * vuela, 8 * vuela, 0, 0, TAU_); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke(); }
  // el pajarito
  const px = vuela > 0 ? bx : lerp(260, 0, llega), py = vuela > 0 ? by : lerp(-170, -70, llega) + Math.sin(u * 5) * 6; f099_pajaro(px, py, 1.4, a, u);
  if (cuenta > 0) for (let i = 0; i < 3; i++) { const q = cic_(u, 1.6, i / 3); aro(px - 40, py - 20, 10 + q * 30, a * cuenta * (1 - q), 3, 3.4, 4.6); }
  // gotitas de preocupación
  if (preo > .2 && vuela <= 0) for (let i = 0; i < 2; i++) { const q = cic_(u, 1.2, i / 2); disco(-60 + 60 + i * 20, -30 + q * 40 + piso * 0, 5, a * (1 - q) * preo); }
  } finally { ctx.restore(); }
};

// 5 · La enfermedad mortal: el monito frente a su espejo; se pone una máscara para ser otro; el espejo se agrieta; la grieta sigue creciendo.
G.f099_desesperacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), piso = 200, mascara = eio(P_(u, m * .45, m * .8)), grieta = eio(P_(u, m, m + .6)), sigue = P_(u, m + .6, d);
  linea(-230, piso, 230, piso, a * .45, 3);
  // el espejo
  const ex = 110, ey = -10, ew = 170, eh = 330; ctx.beginPath(); ctx.ellipse(ex, ey, ew / 2, eh / 2, 0, 0, TAU_); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  linea(ex, ey + eh / 2, ex, piso, a, 5); linea(ex - 50, piso, ex + 50, piso, a, 5);
  // el reflejo: el monito tal cual (sin máscara), con la cara triste
  ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, ew / 2 - 6, eh / 2 - 6, 0, 0, TAU_); ctx.clip();
  monito(ex - 10, ey + 120, { s: 1.6, a: a * .6, brazos: -.2 }); const rhy = ey + 120 - 74 * 1.6; disco(ex - 16, rhy - 4, 3, a * .7); disco(ex - 4, rhy - 4, 3, a * .7); aro(ex - 10, rhy + 14, 8, a * .7 * mascara, 3, 3.6, 5.8);
  // la grieta
  if (grieta > 0) { const g = [[ex + 10, ey - 150], [ex - 5, ey - 90], [ex + 25, ey - 40], [ex - 10, ey + 10], [ex + 20, ey + 70], [ex - 5, ey + 150]]; trazo(g, grieta, a, 4);
    trazo([[ex + 25, ey - 40], [ex + 70, ey - 60]], grieta * .8 + sigue * .2, a, 3); trazo([[ex - 10, ey + 10], [ex - 60, ey + 40], [ex - 75, ey + 30]], grieta * .5 + sigue * .5, a, 3); trazo([[ex + 20, ey + 70], [ex + 70, ey + 110]], sigue, a, 3); }
  ctx.restore();
  // el monito de este lado, con la máscara
  const mx = -120; monito(mx, piso, { s: 2, a, brazos: lerp(-.2, .55, mascara) * (1 - .3 * Math.sin(u * 3) * mascara) });
  const hy = piso - 74 * 2; disco(mx - 6, hy - 4, 3.5, a * (1 - mascara)); disco(mx + 8, hy - 4, 3.5, a * (1 - mascara));
  if (mascara > 0) { const my = lerp(hy - 140, hy, mascara), mxx = lerp(mx + 90, mx + 4, mascara); ctx.beginPath(); ctx.ellipse(mxx, my, 30, 36, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(mxx - 11, my - 8, 7, 4, 0, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.ellipse(mxx + 11, my - 8, 7, 4, 0, 0, TAU_); ctx.stroke(); aro(mxx, my + 8, 13, a, 4, .3, 2.84); }
  } finally { ctx.restore(); }
};

// 6 · No dejes de caminar: el monito camina y el camino corre hacia atrás con árboles; arriba una nube gris que se va deshaciendo; en m se enciende un foco sobre su cabeza.
G.f099_caminar = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 170, idea = ap(u, m, .35), nube = 1 - eio(P_(u, .3, m));
  linea(-230, piso, 230, piso, a * .6, 4);
  // el camino corre: rayas y árboles
  for (let i = 0; i < 8; i++) { const x = ((i * 70 - u * 90) % 560 + 560) % 560 - 280; linea(x, piso + 22, x + 30, piso + 22, a * .35, 3); }
  for (let i = 0; i < 3; i++) { const x = ((i * 190 - u * 60) % 570 + 570) % 570 - 285, fa = a * clamp((250 - Math.abs(x)) / 60); if (fa <= .01) continue; linea(x, piso, x, piso - 90, fa, 5); aro(x, piso - 130, 42, fa, 4); aro(x - 20, piso - 115, 26, fa * .6, 3); }
  // el monito camina (piernas y brazos alternos)
  const sx = -10, sp = 2, f = Math.sin(u * 7); ctx.save(); ctx.translate(sx, piso); ctx.scale(sp, sp); const by = -Math.abs(f) * 2;
  disco(0, -74 + by, 15, a); linea(0, -58 + by, 0, -24 + by, a, 5); linea(0, -24 + by, f * 14, 0, a, 5); linea(0, -24 + by, -f * 14, 0, a, 5); linea(0, -48 + by, -f * 16, -28 + by, a, 5); linea(0, -48 + by, f * 16, -28 + by, a, 5); ctx.restore();
  // la nube de la preocupación que se deshace
  const hy = piso - 74 * sp - 70; if (nube > .02) { for (let i = 0; i < 5; i++) { const an = i / 5 * TAU_, sep = (1 - nube) * 60; aro(sx + Math.cos(an) * (22 + sep) + Math.sin(u * 3 + i) * 3, hy - 20 + Math.sin(an) * (10 + sep * .4), 24 * nube, a * nube, 4); } }
  // el foco de la idea
  foco(sx, hy - 20, 1.6 * rebote(u, m, .4), a * idea, .6 + .4 * Math.sin(u * 5));
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f099_payaso: [['horno', .15, .3], ['aplausos', .45, .35], ['aplausos', 'm', .35]],
  f099_arrepentir: [['pasos', .1, .25], ['puerta', 'm', .35]],
  f099_multitud: [['tic', .2, .25], ['flash', 'm', .35]],
  f099_lirio: [['viento', .1, .3], ['descenso', 'm', .35]],
  f099_desesperacion: [['papel', .3, .3], ['cristal', 'm', .35]],
  f099_caminar: [['pasos', .05, .3], ['campanilla', 'm', .35]],
});
