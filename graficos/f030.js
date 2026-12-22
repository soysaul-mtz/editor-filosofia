// Gráficos de «6 peleas de científicos que NO conoces» (serie filosofía f030, 12 dic 2026).

// dado en (x, y) de lado r, girado ang; cara de 1 a 6
function f030_dado(x, y, r, ang, pts, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(-r, -r, 2 * r, 2 * r, r * .22); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[pts];
  for (const [i, j] of P) disco(i * r * .5, j * r * .5, r * .14, a); ctx.restore();
}

// 1 · Einstein contra Bohr: a la izquierda engranes que giran exactos (todo determinado), a la derecha dos dados que ruedan; un «VS» al centro; remate: la palomita cae del lado de los dados.
G.f030_dados = (u, d, m) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .1), gana = ap(u, m, .3);
  // izquierda: engranes
  const ia = a * lerp(1, .4, gana);
  engrane(-150, -40, 62, u * 1.2, ia); engrane(-150 + 108, -40 + 50, 40, -u * 1.2 * 62 / 40 + .2, ia); engrane(-185, 75, 34, -u * 1.2 * 62 / 34, ia);
  mono_('EINSTEIN', -150, 190, a, 24);
  // derecha: dados que caen y ruedan
  for (let k = 0; k < 2; k++) { const per = .9 + k * .25, q = cic_(u, 1 / per, k * .4), n = Math.floor(u / per + k * .4), x = 110 + k * 90 + Math.sin(n * 2.1 + k) * 15, y = lerp(-170, 60 + k * 20, eo(Math.min(1, q * 1.6))) - Math.abs(Math.sin(q * 9)) * 30 * (1 - q);
    f030_dado(x, y, 40, q * 8 + k, 1 + Math.floor(hash(n, k + 3) * 6), a); }
  mono_('BOHR', 150, 190, a, 24);
  T('VS', 0, -150, { z: 46, w: 800, a: a * ap(u, .3) * (1 - gana * .6) });
  linea(0, -110, 0, 160, a * .3, 3, [8, 10]);
  // remate
  if (gana > 0) { palomita(150, -210, 40, P_(u, m + .1, m + .45), a, 9); aro(150, 20, 150 + Math.sin(u * 4) * 6, a * gana * .5, 3, 0, TAU_, [10, 10]); }
  } finally { ctx.restore(); }
};

// 2 · Newton contra Leibniz: dos monitos jalan una ∫ gigante; remate: aparece el informe, la pluma lo firma y una flecha vuelve al propio Newton.
G.f030_calculo = (u, d, m) => {
  ctx.save(); ctx.translate(0, -10); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), jala = Math.sin(u * 3) * 14, inf = ap(u, m, .3);
  linea(-260, 200, 260, 200, a * .5, 3);
  // la ∫ en medio
  T('∫', jala * .4, 120, { z: 260, f: 'serif', w: 400, a: a * lerp(1, .45, inf) });
  // los dos que jalan
  monito(-185 + jala, 200, { s: 2, a, inc: -.25, brazos: .3 }); monito(185 + jala, 200, { s: 2, a, inc: .25, brazos: .3 });
  linea(-140 + jala, 105, -30 + jala, 30, a, 4); linea(140 + jala, 105, 40 + jala, 30, a, 4);
  mono_('NEWTON', -185, 245, a, 22); mono_('LEIBNIZ', 185, 245, a, 22);
  // chispas de pleito
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.5, k / 4), an = -1.57 + (k - 1.5) * .5; linea(Math.cos(an) * (60 + q * 50), -60 + Math.sin(an) * (60 + q * 50), Math.cos(an) * (80 + q * 50), -60 + Math.sin(an) * (80 + q * 50), a * (1 - q) * (1 - inf), 4); }
  // remate: el informe y quien lo escribió
  if (inf > 0) { const k = rebote(u, m, .35); ctx.save(); ctx.translate(40, -110); ctx.scale(k, k); ctx.rotate(.06);
    rr(-80, -100, 160, 190, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    mono_('INFORME', 0, -66, a, 22); for (let j = 0; j < 4; j++) linea(-58, -34 + j * 22, 58 - hash(j, 3) * 30, -34 + j * 22, a * .5, 3);
    const firma = P_(u, m + .3, m + .8); trazo([[-50, 60], [-35, 46], [-22, 66], [-8, 48], [10, 64], [26, 50]], firma, a, 3.5);
    aro(48, 58, 16, a * ap(u, m + .8), 3.5); ctx.restore();
    const fl = P_(u, m + .8, m + 1.3); if (fl > 0) { ctx.save(); ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-200, -60, -185, 60); ctx.strokeStyle = fg(a * fl); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); disco(-185, 60, 7, a * fl); } }
  } finally { ctx.restore(); }
};

// casa chiquita con foco
function f030_casa(x, y, a, luz) {
  ctx.beginPath(); ctx.moveTo(x - 55, y); ctx.lineTo(x - 55, y - 60); ctx.lineTo(x, y - 100); ctx.lineTo(x + 55, y - 60); ctx.lineTo(x + 55, y); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(x - 22, y - 50, 44, 34, 4); ctx.fillStyle = fg((.08 + luz * .7) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
}

// 3 · Edison contra Tesla: arriba la línea recta de la directa, abajo la onda de la alterna; remate: la alterna llega a la casa y la directa, al celular que carga.
G.f030_corriente = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), fin = ap(u, m, .3), y1 = -110, y2 = 90, x0 = -240, x1 = lerp(240, 80, eio(P_(u, m - .2, m + .2)));
  mono_('EDISON', x0 + 50, y1 - 60, a, 24); mono_('TESLA', x0 + 40, y2 - 90, a, 24);
  // directa: línea recta con chispas que corren
  linea(x0, y1, x1, y1, a, 6); for (let k = 0; k < 5; k++) { const q = cic_(u, .8, k / 5); disco(lerp(x0, x1, q), y1, 6, a * .9); }
  // alterna: onda
  ctx.beginPath(); for (let i = 0; i <= 60; i++) { const x = lerp(x0, x1, i / 60), y = y2 + Math.sin(i / 60 * 14 - u * 8) * 40; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  T('VS', 0, 10, { z: 44, w: 800, a: a * ap(u, .3) * (1 - fin) });
  // remate: a dónde llega cada una
  if (fin > 0) {
    f030_casa(170, y2 + 60, a * fin, .5 + .5 * Math.sin(u * 6)); palomita(170, y2 - 80, 26, P_(u, m + .3, m + .6), a, 7);
    // el celular cargando
    rr(140, y1 - 80, 70, 125, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * fin); ctx.lineWidth = 5; ctx.stroke();
    const carga = cic_(u, .6); rr(155, y1 + 20 - carga * 70, 40, carga * 70, 4); ctx.fillStyle = fg(.5 * a * fin); ctx.fill();
    linea(x1, y1, 140, y1, a * fin, 6); linea(x1, y2, 115, y2 + 30, a * fin, 6); }
  } finally { ctx.restore(); }
};

// micrófono de radio antiguo
function f030_micro(x, y, a, u) {
  ctx.save(); ctx.translate(x, y);
  rr(-38, -110, 76, 120, 36); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 5; k++) linea(-24, -80 + k * 18, 24, -80 + k * 18, a * .5, 3);
  linea(0, 10, 0, 90, a, 6); linea(-50, 90, 50, 90, a, 6);
  for (let k = 0; k < 3; k++) aro(10, -50, 60 + k * 22 + cic_(u, 1.2) * 14, a * (.5 - k * .14), 3.5, -.7, .7);
  ctx.restore();
}

// 4 · Hoyle contra el Big Bang: un universo quieto con un «inicio» tachado; el micrófono lanza el nombre; remate: el punto explota y el nombre se queda.
G.f030_bigbang = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .1), boom = eo(P_(u, m, m + 1.4)), px = 90, py = -10;
  f030_micro(-170, 60, a, u);
  // el punto del inicio, tachado mientras él lo niega
  const nieg = ap(u, d * .1, .3) * (1 - ap(u, m - .1, .2));
  disco(px, py, 12 * (1 + .2 * Math.sin(u * 5)), a); tache(px, py, 40, P_(u, d * .15, d * .3), a * nieg, 7);
  // estrellas quietas (universo sin inicio)
  for (let k = 0; k < 22; k++) { const an = hash(k, 1) * TAU_, r0 = 60 + hash(k, 2) * 140, r = r0 + boom * (r0 * 1.2), x = px + Math.cos(an) * r, y = py + Math.sin(an) * r * .9;
    if (Math.abs(x) > 270 || Math.abs(y) > 260) continue; disco(x, y, 3 + hash(k, 3) * 3, a * (.4 + .4 * Math.sin(u * 3 + k)) * (u > m ? 1 : .6)); }
  // el nombre sale del micrófono y vuela al punto
  const vuela = eio(P_(u, d * .45, m)), nx = lerp(-150, px, vuela), ny = lerp(-60, -170, vuela);
  const zz = lerp(28, 50, ap(u, m, .3));
  if (u > d * .45) T('BIG BANG', nx, ny, { z: zz * (1 + .03 * Math.sin(u * 6)), w: 800, a });
  // remate: la explosión
  if (boom > 0) { for (let k = 0; k < 3; k++) aro(px, py, boom * (80 + k * 70), a * (1 - boom) * (.8 - k * .2), 5 - k);
    for (let k = 0; k < 14; k++) { const an = k / 14 * TAU_, r = boom * 200; linea(px + Math.cos(an) * r * .6, py + Math.sin(an) * r * .6, px + Math.cos(an) * r, py + Math.sin(an) * r, a * (1 - boom) * .8, 4); } }
  } finally { ctx.restore(); }
};

// hueso
function f030_hueso(x0, y0, x1, y1, a, lw = 6) { linea(x0, y0, x1, y1, a, lw); for (const [x, y] of [[x0, y0], [x1, y1]]) { const an = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2; disco(x + Math.cos(an) * 5, y + Math.sin(an) * 5, lw * .9, a); disco(x - Math.cos(an) * 5, y - Math.sin(an) * 5, lw * .9, a); } }

// 5 · La guerra de los huesos: dos cazadores con su pico a los lados; uno rompe un hueso en pedazos; remate: aun así se arma el esqueleto de un dinosaurio con su brillo.
G.f030_huesos = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), rompe = P_(u, d * .25, d * .45), arma = eio(P_(u, m, m + .8));
  linea(-260, 200, 260, 200, a * .6, 4);
  // los dos cazadores
  for (const s of [-1, 1]) { const x = s * 205, golpe = Math.max(0, Math.sin(u * 7 + (s > 0 ? 1 : 0))); monito(x, 200, { s: 1.9, a: a * lerp(1, .5, arma), brazos: golpe * .8 });
    ctx.save(); ctx.translate(x - s * 26, 95); ctx.rotate(s * (-.6 + golpe * 1.1)); linea(0, 0, -s * 70, -10, a * lerp(1, .5, arma), 5); linea(-s * 70, -30, -s * 70, 14, a * lerp(1, .5, arma), 6); ctx.restore(); }
  // el hueso que se rompe (antes del esqueleto)
  const roto = (1 - arma);
  if (roto > 0) { const sep = eo(rompe) * 60; f030_hueso(-110 - sep, 150 - sep * .3, -8 - sep * .4, 150 + sep * .2, a * roto, 9); f030_hueso(8 + sep * .4, 150 - sep * .1, 110 + sep, 150 + sep * .3, a * roto, 9);
    if (rompe > 0 && rompe < 1) for (let k = 0; k < 6; k++) { const an = k / 6 * TAU_; linea(Math.cos(an) * 20, 150 + Math.sin(an) * 20, Math.cos(an) * (30 + rompe * 40), 150 + Math.sin(an) * (30 + rompe * 40), a * (1 - rompe), 4); } }
  // remate: el esqueleto se arma
  if (arma > 0) { ctx.save(); ctx.translate(0, 40 + Math.sin(u * 1.5) * 3); ctx.scale(.9 + .1 * arma, .9 + .1 * arma);
    const sp = [[-200, 30], [-140, -10], [-70, -40], [0, -45], [60, -30], [100, -70], [120, -140], [150, -170]];
    trazo(sp, arma, a, 7); ctx.beginPath(); ctx.ellipse(168, -176, 26, 14, -.3, 0, TAU_); ctx.strokeStyle = fg(a * ap(u, m + .6)); ctx.lineWidth = 5; ctx.stroke(); disco(172, -180, 3.5, a * ap(u, m + .6));
    for (let k = 0; k < 6; k++) { const q = P_(u, m + .2 + k * .06, m + .5 + k * .06), x = -90 + k * 24, y0 = -40 - Math.sin(k / 5 * Math.PI) * 6; if (q > 0) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + 14, y0 + 40 * q, x + 2, y0 + 70 * q); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); } }
    for (const [x, y] of [[-60, -30], [40, -36]]) { const q = P_(u, m + .4, m + .8); if (q > 0) { f030_hueso(x, y, x - 6, y + 70 * q, a, 6); f030_hueso(x - 6, y + 70 * q, x + 4, y + 140 * q, a, 6); } }
    ctx.restore();
    T('×', -170, -150, { z: 50, w: 800, a: a * ap(u, m + .8) }); mono_('DECENAS', -170, -110, a * ap(u, m + .8), 22); }
  } finally { ctx.restore(); }
};

// 6 · Boltzmann contra Mach: una lupa sobre la nada y un ojo tachado («nadie los ha visto»); remate: una gota con un granito de polvo que tiembla, empujado por átomos chiquitos, dejando su camino.
G.f030_atomos = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), gota = ap(u, m, .35), antes = 1 - gota;
  // antes: la lupa sobre la nada y el ojo tachado
  if (antes > 0) { const lx = -40 + Math.sin(u * 1.5) * 40, ly = -40 + Math.cos(u * 1.2) * 20;
    aro(lx, ly, 100, a * antes, 7); linea(lx + 70, ly + 70, lx + 160, ly + 160, a * antes, 12);
    T('?', lx, ly + 22, { z: 70, w: 800, a: a * antes * ap(u, .4) });
    const ox = 175, oy = -125; ctx.beginPath(); ctx.moveTo(ox - 50, oy); ctx.quadraticCurveTo(ox, oy - 40, ox + 50, oy); ctx.quadraticCurveTo(ox, oy + 40, ox - 50, oy); ctx.strokeStyle = fg(a * antes); ctx.lineWidth = 4.5; ctx.stroke(); disco(ox, oy, 12, a * antes);
    linea(ox - 50, oy + 40, ox + 50, oy - 40, a * antes * ap(u, d * .3), 6); }
  // remate: la gota y el polvo que tiembla
  if (gota > 0) { const R = 230 * (.85 + .15 * gota); aro(0, 0, R, a * gota, 6); disco(0, 0, R - 3, .05 * a * gota);
    // átomos chiquitos por todas partes
    for (let k = 0; k < 70; k++) { const an = hash(k, 1) * TAU_, r = Math.sqrt(hash(k, 2)) * (R - 14), x = Math.cos(an) * r + Math.sin(u * (5 + hash(k, 3) * 4) + k) * 8, y = Math.sin(an) * r + Math.cos(u * (5 + hash(k, 4) * 4) + k) * 8;
      disco(x, y, 3.2, a * gota * ap(u, m + .3 + hash(k, 5) * .4) * .7); }
    // el granito: camino al azar fijo, que se va dibujando
    const pts = []; let x = 0, y = 0; for (let i = 0; i < 40; i++) { pts.push([x, y]); x = clamp(x + (hash(i, 7) - .5) * 70, -130, 130); y = clamp(y + (hash(i, 8) - .5) * 70, -130, 130); }
    const avance = P_(u, m + .1, d), idx = Math.min(39, Math.floor(avance * 39)), f = avance * 39 - idx;
    trazo(pts.slice(0, idx + 1), 1, a * gota * .55, 3);
    const p0 = pts[idx], p1 = pts[Math.min(39, idx + 1)], gx = lerp(p0[0], p1[0], f), gy = lerp(p0[1], p1[1], f);
    disco(gx, gy, 22, 1, bg(1)); disco(gx, gy, 22, .5 * a * gota); aro(gx, gy, 22, a * gota, 4); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f030_dados: [['engranes', .05, .3], ['caja', .3, .3], ['acierto', 'm', .35]],
  f030_calculo: [['cuerda', .1, .3], ['pagina', 'm', .3], ['sello', .9, .3]],
  f030_corriente: [['zumbido', .05, .3], ['encendido', 'm', .35]],
  f030_bigbang: [['radar', .1, .25], ['whoosh', .5, .3], ['golpe_grave', 'm', .4]],
  f030_huesos: [['golpe', .2, .3], ['cristal', .3, .3], ['ascenso', 'm', .35]],
  f030_atomos: [['ojo', .1, .3], ['tachar', .3, .3], ['burbujas', 'm', .35]],
});
