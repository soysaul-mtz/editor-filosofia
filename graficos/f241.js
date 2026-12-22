// Gráficos de «6 palabras nórdicas sin traducción» (serie filosofía, bloque D, 12 dic 2026).

const f241_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// vela con flama que tiembla
const f241_vela = (x, y, s, al, u) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-16, -60, 32, 60, 4); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(al, 4); linea(0, -60, 0, -70, al, 3);
  const fl = 1 + .12 * Math.sin(u * 13) + .06 * Math.sin(u * 29); ctx.beginPath(); ctx.moveTo(0, -72); ctx.quadraticCurveTo(-12, -86, 0, -72 - 34 * fl); ctx.quadraticCurveTo(12, -86, 0, -72); ctx.fillStyle = fg(.9 * al); ctx.fill(); ctx.restore(); };
// monito sentado (mirando a la derecha si dir = 1)
const f241_sentado = (x, y, s, al, dir = 1, brazo = 0) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); disco(0, -84, 15, al); linea(0, -68, 0, -30, al, 5); linea(0, -30, 32, -30, al, 5); linea(32, -30, 32, 0, al, 5); linea(0, -58, 26 + brazo * 6, -42 - brazo * 14, al, 5); ctx.restore(); };
// taza con vapor
const f241_taza = (x, y, s, al, u) => { if (al <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-26, -44); ctx.lineTo(-22, 0); ctx.lineTo(22, 0); ctx.lineTo(26, -44); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(al, 4); aro(30, -24, 12, al, 4, -1.6, 1.6);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3), pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([-10 + k * 10 + Math.sin(t * 6 + u * 4 + k) * 6, -52 - t * 40 - q * 20]); } trazo(pts, 1, al * .6 * Math.sin(q * Math.PI), 3); } ctx.restore(); };

// 1 · Hygge: dos monitos sentados con una cobija y una vela que tiembla entre ellos. En m, una casa se dibuja alrededor: no se compra, se arma.
G.f241_hygge = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .05), suelo = 180, casa = eo(P_(u, m - .1, m + .8));
  linea(-230, suelo, 230, suelo, a * .5, 3);
  // el resplandor de la vela
  for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3); aro(0, suelo - 100, 40 + q * 120, a * .3 * (1 - q), 2.5); }
  // mesita y vela
  linea(-46, suelo - 40, 46, suelo - 40, a, 5); linea(-30, suelo - 40, -30, suelo, a, 4); linea(30, suelo - 40, 30, suelo, a, 4);
  f241_vela(0, suelo - 44, 1.1, a * ap(u, .1), u);
  // las dos personas, juntas, con una cobija sobre las piernas
  f241_sentado(-150, suelo, 1.45, a * ap(u, .25), 1, Math.sin(u * 2) * .3); f241_sentado(150, suelo, 1.45, a * ap(u, .4), -1, Math.sin(u * 2 + 1) * .3);
  for (const s of [-1, 1]) { const al = a * ap(u, .6 + (s + 1) * .1); ctx.save(); ctx.beginPath(); ctx.moveTo(s * 160, suelo - 52); ctx.bezierCurveTo(s * 120, suelo - 70 + Math.sin(u * 2) * 3, s * 80, suelo - 56, s * 96, suelo - 4); ctx.lineTo(s * 160, suelo - 4); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * al); ctx.fill(); f241_tr(al, 4); ctx.restore();
    for (let i = 0; i < 3; i++) linea(s * (150 - i * 18), suelo - 46 + i * 2, s * (140 - i * 18), suelo - 10, al * .4, 2.5); }
  // la casa que se arma
  if (casa > 0) { trazo([[-230, suelo], [-230, -30], [0, -190], [230, -30], [230, suelo]], casa, a, 5);
    const ch = ap(u, m + .6, .3); if (ch > 0) { rr(120, -140, 36, 56, 3); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(ch, 4); for (let k = 0; k < 3; k++) { const q = cic_(u, .5, k / 3); aro(138 + Math.sin(q * 6) * 8, -155 - q * 40, 7 + q * 8, ch * .5 * (1 - q), 2.5); } } }
  } finally { ctx.restore(); }
};

// 2 · Lagom: tres vasos. Uno casi vacío, otro que se derrama; el de en medio se llena justo a la mitad. En m: tache, tache y palomita al de en medio.
G.f241_lagom = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), base = 150, H = 200, W = 110, llen = eio(P_(u, .2, m - .1));
  const niveles = [.12 * llen, .55 * llen, 1.0 * llen];
  [-150, 0, 150].forEach((x, i) => { const al = a * ap(u, .05 + i * .08), lv = niveles[i], top = base - H, y = base - lv * (H - 10);
    // el líquido
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - W / 2, top); ctx.lineTo(x - W / 2 + 12, base); ctx.lineTo(x + W / 2 - 12, base); ctx.lineTo(x + W / 2, top); ctx.closePath(); ctx.clip();
    ctx.beginPath(); ctx.moveTo(x - W, base + 5); for (let k = 0; k <= 20; k++) { const xx = lerp(x - W / 2, x + W / 2, k / 20); ctx.lineTo(xx, y + Math.sin(xx * .08 + u * 5 + i) * 4); } ctx.lineTo(x + W, base + 5); ctx.closePath(); ctx.fillStyle = fg((i === 1 ? .35 : .2) * al); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - W / 2, top); ctx.lineTo(x - W / 2 + 12, base); ctx.lineTo(x + W / 2 - 12, base); ctx.lineTo(x + W / 2, top); f241_tr(al, 5);
    // el que se derrama
    if (i === 2 && lv > .9) for (let k = 0; k < 6; k++) { const q = cic_(u, 1.1, k / 6), s = k % 2 ? 1 : -1; disco(x + s * (W / 2 + 6 + q * 20), top + q * q * 210, 6 * (1 - q * .5), al * (1 - q)); }
  });
  // el veredicto
  tache(-150, -120, 26, P_(u, m, m + .3), 1, 7); tache(150, -120, 26, P_(u, m + .1, m + .4), 1, 7); palomita(0, -122, 32, P_(u, m + .25, m + .6), 1, 8);
  const ok = ap(u, m + .5, .3); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, 50, 80 + q * 50, ok * .4 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 3 · Fika: una mesa, dos tazas con vapor y dos personas platicando; atrás, una pila de pendientes que tiembla y suena. En m, la pila se aquieta y aparece una pausa grande.
G.f241_fika = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), suelo = 175, ty = 70, pausa = ap(u, m, .35);
  linea(-240, suelo, 240, suelo, a * .5, 3);
  // la pila de trabajo (arriba a la derecha) que vibra hasta m
  const vib = (1 - pausa) * ap(u, .4); for (let i = 0; i < 5; i++) { const x = 150 + Math.sin(u * 30 + i) * 3 * vib, y = -70 - i * 26; rr(x - 60, y, 120, 22, 4); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(a * .7, 3.5); }
  if (vib > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, 1.5, k / 3); T('!', 150 + (k - 1) * 50, -210 - q * 20, { z: 34, w: 800, a: vib * Math.sin(q * Math.PI) }); }
  // mesa y tazas
  linea(-110, ty, 110, ty, a, 5); linea(0, ty, 0, suelo, a, 5); linea(-40, suelo, 40, suelo, a, 4);
  f241_taza(-50, ty - 3, 1, a * ap(u, .15), u); f241_taza(50, ty - 3, 1, a * ap(u, .25), u + .7);
  // los dos que platican
  f241_sentado(-190, suelo, 1.4, a, 1, .6 + .3 * Math.sin(u * 3)); f241_sentado(190, suelo, 1.4, a, -1, .6 + .3 * Math.sin(u * 3 + 2));
  // globitos de plática
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2), x = k ? 160 : -160, al = a * Math.sin(q * Math.PI) * ap(u, .5); for (let j = 0; j < 3; j++) disco(x + (k ? -1 : 1) * (j * 14 - 14), -20 - q * 30, 4, al); }
  // la pausa
  if (pausa > 0) { const s = rebote(u, m) * (1 + .04 * Math.sin(u * 4)); ctx.save(); ctx.translate(-110, -150); ctx.scale(s, s); aro(0, 0, 62, pausa, 5); rr(-24, -30, 16, 60, 4); ctx.fillStyle = fg(pausa); ctx.fill(); rr(8, -30, 16, 60, 4); ctx.fill(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Sisu: el monito camina contra la nieve y su batería se vacía. En m llega a cero y se le enciende una luz en el pecho: sigue caminando.
G.f241_sisu = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), suelo = 175, nivel = 1 - eio(P_(u, .2, m - .1)), luz = ap(u, m, .4);
  // la nieve que le pega de frente
  for (let k = 0; k < 26; k++) { const q = cic_(u, .5 + hash(k, 1) * .4, hash(k, 2)), x = lerp(260, -260, q), y = -190 + hash(k, 3) * 360 + q * 40; disco(x, y, 3 + hash(k, 4) * 3, a * .55); }
  // el suelo que corre (va caminando)
  linea(-250, suelo, 250, suelo, a * .6, 4); for (let k = 0; k < 6; k++) { const x = 250 - ((u * 70 + k * 90) % 520); linea(x, suelo + 14, x + 30, suelo + 14, a * .35, 3); }
  // el monito, inclinado contra el viento, con paso
  const paso = Math.sin(u * 6), X = 20, s = 1.7, inc = .28;
  ctx.save(); ctx.translate(X, suelo); ctx.rotate(inc); ctx.scale(s, s);
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -14 * paso, 0, a, 5); linea(0, -24, 14 * paso, 0, a, 5); linea(0, -48, 16, -30 + 6 * paso, a, 5); linea(0, -48, -14, -30 - 6 * paso, a, 5);
  if (luz > 0) { disco(0, -46, 7 * rebote(u, m), luz); for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, -46, 12 + q * 30, luz * .5 * (1 - q), 2); } }
  ctx.restore();
  // la batería
  const bx = -205, by = -200, bw = 130, bh = 60; rr(bx, by, bw, bh, 10); f241_tr(a, 5); rr(bx + bw, by + 18, 12, 24, 3); ctx.fillStyle = fg(a); ctx.fill();
  const lw = (bw - 16) * nivel; if (lw > 1) { rr(bx + 8, by + 8, lw, bh - 16, 5); ctx.fillStyle = fg(a * (nivel < .2 ? .5 + .5 * Math.sin(u * 14) : .8)); ctx.fill(); }
  mono_(Math.round(nivel * 100) + '%', bx + bw / 2 + 6, by + bh + 36, a * .9, 32);
  // la flecha de que sigue, en m
  const sig = ap(u, m + .3, .3); if (sig > 0) { const q = cic_(u, .9); flecha(110 + q * 30, 20, 190 + q * 30, 20, 1, sig * (1 - q * .6), 5); }
  } finally { ctx.restore(); }
};

// 5 · Friluftsliv: montañas y pinos; el clima cambia (sol, lluvia, nieve) y el monito con mochila sigue caminando. En m arma su tienda: ahí es su casa.
G.f241_friluftsliv = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .05), suelo = 170, tienda = eo(P_(u, m, m + .6));
  // montañas
  trazo([[-250, suelo - 60], [-160, -120], [-90, -20], [-10, -170], [90, -10], [150, -80], [250, suelo - 70]], ap(u, .05, .5), a * .7, 4);
  trazo([[-35, -125], [-10, -170], [15, -130], [0, -138], [-20, -124]], ap(u, .3), a * .5, 3);
  // pinos
  for (const [x, s] of [[-210, 1], [-170, .8], [200, 1.1], [235, .85]]) { ctx.save(); ctx.translate(x, suelo); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(-28, -60); ctx.lineTo(-14, -60); ctx.lineTo(-36, -16); ctx.lineTo(36, -16); ctx.lineTo(14, -60); ctx.lineTo(28, -60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(a, 4); linea(0, -16, 0, 0, a, 4); ctx.restore(); }
  linea(-250, suelo, 250, suelo, a * .7, 4);
  // el clima: sol → lluvia → nieve
  const per = Math.max(.9, (m - .1) / 3), cl = Math.floor(clamp(u / per, 0, 2.99)), fc = (u / per) % 1, entra = u > m ? 0 : 1;
  const wx = 150, wy = -195;
  if (cl === 0 || u > m) { const al = a * (u > m ? ap(u, m, .3) : sal(u, per - .2)); disco(wx, wy, 26, al); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u; linea(wx + Math.cos(g) * 36, wy + Math.sin(g) * 36, wx + Math.cos(g) * 48, wy + Math.sin(g) * 48, al, 3.5); } }
  if (cl >= 1 && u <= m) { const al = a * ap(u, cl * per, .2) * sal(u, (cl + 1) * per - .2) * entra; ctx.save(); ctx.beginPath(); ctx.arc(wx - 30, wy + 6, 22, 0, TAU_); ctx.arc(wx, wy - 8, 30, 0, TAU_); ctx.arc(wx + 32, wy + 4, 22, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(wx - 30, wy + 6, 22, Math.PI * .5, Math.PI * 1.5); ctx.arc(wx, wy - 8, 30, Math.PI, TAU_); ctx.arc(wx + 32, wy + 4, 22, Math.PI * 1.5, Math.PI * .5); ctx.closePath(); f241_tr(al, 4); ctx.restore();
    for (let k = 0; k < 14; k++) { const q = cic_(u, cl === 1 ? 1.4 : .5, hash(k, 5)), x = -240 + hash(k, 6) * 480 + (cl === 2 ? Math.sin(u * 2 + k) * 12 : -q * 20), y = lerp(-160, suelo - 10, q);
      if (cl === 1) linea(x, y, x - 5, y + 18, al * .7, 3); else disco(x, y, 4, al * .8); } }
  // el caminante con mochila, que va y viene
  const X = u < m ? lerp(-120, 70, eio(clamp(u / m))) : 70 - eo(P_(u, m, m + .5)) * 60, paso = u < m ? Math.sin(u * 7) : 0;
  ctx.save(); ctx.translate(X, suelo); ctx.scale(1.3, 1.3); disco(0, -74, 14, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -12 * paso, 0, a, 5); linea(0, -24, 12 * paso, 0, a, 5); linea(0, -48, 14, -30, a, 5); linea(0, -48, -12, -30, a, 5);
  rr(-26, -60, 18, 36, 5); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(a, 4); ctx.restore();
  // la tienda en m
  if (tienda > 0) { const tx = -110; trazo([[tx - 80, suelo], [tx, suelo - 120], [tx + 80, suelo], [tx - 80, suelo]], tienda, a, 5); trazo([[tx, suelo - 120], [tx - 20, suelo], [tx + 20, suelo]], tienda, a * .6, 3.5);
    const fu = ap(u, m + .5, .3); if (fu > 0) { const fx = 150, fl = 1 + .15 * Math.sin(u * 13); linea(fx - 24, suelo, fx + 24, suelo - 10, fu, 4); linea(fx - 24, suelo - 10, fx + 24, suelo, fu, 4); ctx.beginPath(); ctx.moveTo(fx - 16, suelo - 12); ctx.quadraticCurveTo(fx - 10, suelo - 60 * fl, fx, suelo - 70 * fl); ctx.quadraticCurveTo(fx + 12, suelo - 50 * fl, fx + 16, suelo - 12); ctx.closePath(); ctx.fillStyle = fg(.8 * fu); ctx.fill(); } }
  } finally { ctx.restore(); }
};

// 6 · Döstädning: el monito encorvado bajo una pila de cajas; una por una salen volando a las manos de su familia. En m, sin carga, se endereza y da un brinquito: más ligero.
G.f241_dostadning = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), suelo = 175, N = 5, X = -130, lig = eio(P_(u, m, m + .5));
  linea(-250, suelo, 250, suelo, a * .5, 3);
  const tq = (i) => .5 + i * (m - .9) / N, quedan = Array.from({ length: N }, (_, i) => u < tq(N - 1 - i) ? 1 : 0).reduce((s, v) => s + v, 0);
  const inc = lerp(.42, 0, 1 - quedan / N) * (1 - lig), brin = lig > 0 ? Math.abs(Math.sin((u - m) * 5)) * 26 * Math.exp(-(u - m) * 1.2) : 0;
  // el monito
  ctx.save(); ctx.translate(X, suelo - brin); ctx.rotate(inc); ctx.scale(1.45, 1.45); disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5);
  const br = lerp(-.1, .9, lig); linea(0, -48, -18, -32 - br * 30, a, 5); linea(0, -48, 18, -32 - br * 30, a, 5);
  // la pila sobre la espalda
  for (let i = 0; i < N; i++) { const k = N - 1 - i; if (u >= tq(k)) continue; rr(-34, -104 - i * 24, 50, 22, 4); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(a, 3.5); linea(-9, -104 - i * 24, -9, -82 - i * 24, a * .4, 2); }
  ctx.restore();
  // las cajas que vuelan a la familia
  const FAM = [[110, 1.25], [175, 1.05], [230, .85]];
  FAM.forEach(([fx, s], j) => monito(fx, suelo, { s, a: a * ap(u, .15 + j * .08), brazos: .4 + .1 * Math.sin(u * 4 + j) }));
  for (let k = 0; k < N; k++) { const q = eio(P_(u, tq(k), tq(k) + .55)); if (q <= 0) continue; const [fx, s] = FAM[k % 3], i = N - 1 - k;
    const lx = -9 * 1.45, ly = (-93 - i * 24) * 1.45, ic = .42 * (1 - k / N), sx = X + lx * Math.cos(ic) - ly * Math.sin(ic), sy = suelo + lx * Math.sin(ic) + ly * Math.cos(ic), ex = fx, ey = suelo - 74 * s - 20 - Math.floor(k / 3) * 26, x = lerp(sx, ex, q), y = lerp(sy, ey, q) - Math.sin(q * Math.PI) * 50;
    ctx.save(); ctx.translate(x, y); ctx.rotate((1 - q) * 1.5); rr(-25, -14, 50, 28, 4); ctx.fillStyle = bg(1); ctx.fill(); f241_tr(a, 3.5); ctx.restore(); }
  // en m: las flechitas de ligereza
  if (lig > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3), x = X - 60 + k * 60; flecha(x, suelo - 40 - q * 60, x, suelo - 90 - q * 60, 1, lig * .7 * Math.sin(q * Math.PI), 4); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f241_hygge: [['chispa', .05, .3], ['puerta', 'm', .3]],
  f241_lagom: [['burbujas', .15, .3], ['acierto', 'm', .35]],
  f241_fika: [['notificacion', .2, .25], ['clic', 'm', .35]],
  f241_sisu: [['viento', .05, .3], ['descenso', .5, .25], ['encendido', 'm', .35]],
  f241_friluftsliv: [['pasos', .1, .3], ['viento', .4, .3], ['chispa', 'm', .3]],
  f241_dostadning: [['caja', .15, .3], ['caja', .45, .3], ['subida', 'm', .35]],
});
