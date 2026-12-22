// Gráficos de «6 experimentos mentales que NO conoces» (serie filosofía f003, 12 dic 2026).

// cerebro de línea (centro x, y; escala s)
function f003_cerebro(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU_, r = 1 + .09 * Math.sin(an * 9 + 1) + .03 * Math.sin(u * 3 + an * 4); ctx.lineTo(Math.cos(an) * 72 * r, Math.sin(an) * 54 * r); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.bezierCurveTo(-8, -25, 8, -10, 0, 20); ctx.stroke();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 18, -30); ctx.bezierCurveTo(sx * 40, -40, sx * 55, -15, sx * 38, 0); ctx.bezierCurveTo(sx * 22, 14, sx * 46, 30, sx * 30, 38); ctx.stroke(); }
  ctx.restore();
}

// mariposa: flap de 0 (alas cerradas) a 1 (abiertas)
function f003_mariposa_(x, y, s, flap, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.scale(sx * (.25 + .75 * flap), 1);
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.bezierCurveTo(30, -70, 95, -62, 80, -12); ctx.bezierCurveTo(74, 6, 30, 6, 0, 0); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(40, 6, 70, 40, 46, 58); ctx.bezierCurveTo(28, 70, 8, 40, 0, 12); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.stroke();
    disco(52, -28, 7, a * .7); ctx.restore();
  }
  ctx.beginPath(); ctx.ellipse(0, 8, 6, 34, 0, 0, TAU_); ctx.fillStyle = fg(a); ctx.fill();
  linea(-2, -24, -16, -48, a, 2.5); linea(2, -24, 16, -48, a, 2.5); disco(-16, -48, 3.5, a); disco(16, -48, 3.5, a);
  ctx.restore();
}

// monito acostado durmiendo (cabeza a la izquierda)
function f003_dormido(x, y, s, a, u = 0) {   // (x, y) = donde apoya la cabeza; el cuerpo va a la derecha
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-30, -6, 56, 22, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke();   // almohada
  const res = 1 + .04 * Math.sin(u * 2.2);
  disco(0, -14, 15, 1, bg(1)); aro(0, -14, 15, a, 4.5); linea(-6, -16, -1, -16, a * .8, 2.5);   // cabeza, ojo cerrado
  ctx.beginPath(); ctx.moveTo(14, 4); ctx.bezierCurveTo(40, -26 * res, 120, -24 * res, 150, -6); ctx.lineTo(150, 8); ctx.lineTo(14, 8); ctx.closePath();   // cobija sobre el cuerpo
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(150, -4, 162, -18, a, 4.5); linea(150, 2, 164, -8, a, 4.5);   // pies
  ctx.restore();
}

// 1 · La caverna de Platón: sombras en la pared; uno se levanta y sale hacia el sol.
G.f003_caverna = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), sale = P_(u, m, d * .98), ws = eio(P_(u, m - .1, m + .5));
  // la pared del fondo, con su textura
  const wx0 = -245, wx1 = 105, wy0 = -205, wy1 = 30;
  const fl = .8 + .2 * Math.sin(u * 13) * Math.sin(u * 7.3);
  rr(wx0, wy0, wx1 - wx0, wy1 - wy0, 10); ctx.fillStyle = fg(.2 * a * fl); ctx.fill(); ctx.strokeStyle = fg(a * .75); ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); rr(wx0, wy0, wx1 - wx0, wy1 - wy0, 10); ctx.clip();   // el fuego hace temblar las sombras
  // sombra de un pájaro que cruza y de un monito que camina
  const bx = -80 + Math.sin(u * .9) * 110, by = -130 + Math.sin(u * 2) * 14;
  ctx.fillStyle = bg(.92 * a); ctx.beginPath(); ctx.ellipse(bx, by, 46, 18, 0, 0, TAU_); ctx.fill(); disco(bx + 44, by - 10, 14, 1, bg(.92 * a));
  const wg = Math.sin(u * 9) * 34; ctx.beginPath(); ctx.moveTo(bx - 18, by - 4); ctx.lineTo(bx + 2, by - 44 - wg); ctx.lineTo(bx + 22, by - 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bx + 54, by - 12); ctx.lineTo(bx + 76, by - 6); ctx.lineTo(bx + 54, by - 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx - 40, by); ctx.lineTo(bx - 70, by - 16); ctx.lineTo(bx - 70, by + 14); ctx.fill();
  const mx = -70 + Math.sin(u * .7 + 2.2) * 120, st = Math.sin(u * 8);
  ctx.save(); ctx.translate(mx, 30); ctx.scale(1.4, 1.4); disco(0, -74, 17, 1, bg(.92 * a));
  for (const [x0, y0, x1, y1] of [[0, -58, 0, -24], [0, -24, -13 * st, 0], [0, -24, 13 * st, 0], [0, -48, -18, -32], [0, -48, 18, -36]]) { ctx.save(); ctx.strokeStyle = bg(.92 * a); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
  ctx.restore(); ctx.restore();
  // rayos de luz desde el fuego hasta la pared
  for (let k = 0; k < 5; k++) linea(-215, 215, lerp(wx0 + 30, wx1 - 30, k / 4), wy1, a * .12 * fl, 2, [6, 10]);
  // el fuego, adelante
  for (let k = 0; k < 3; k++) { const fx = -215 + (k - 1) * 20, h = 50 + 18 * Math.sin(u * 11 + k * 2), w = 16; ctx.beginPath(); ctx.moveTo(fx - w, 240); ctx.bezierCurveTo(fx - w, 220, fx - 4, 220 - h * .6, fx + Math.sin(u * 9 + k) * 6, 240 - h); ctx.bezierCurveTo(fx + 4, 220 - h * .6, fx + w, 220, fx + w, 240); ctx.closePath(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  linea(-270, 244, -160, 244, a * .7, 4);
  // los prisioneros de espaldas (cabeza y hombros), con cadena
  const pres = [-110, -10, 90], para = eio(P_(u, m, m + .35));
  for (let i = 0; i < 3; i++) {
    const libre = i === 2, px = pres[i], py = 150;
    if (libre && para > 0) {   // se levanta y camina hacia el sol
      const wx = px + lerp(0, 100, eio(sale)), b = Math.sin(u * 10) * (sale > 0 && sale < 1 ? 1 : 0);
      ctx.save(); ctx.translate(wx, 240); ctx.scale(1.35, 1.35); const al = a * para;
      disco(4, -74, 15, 1, bg(1)); aro(4, -74, 15, al, 4); linea(0, -58, 4, -24, al, 5); linea(4, -24, 4 + b * 14, 0, al, 5); linea(4, -24, 4 - b * 14, 0, al, 5); linea(2, -50, 22, -62, al, 5); linea(2, -50, -14, -38, al, 5); ctx.restore();
      for (let k = 0; k < 2; k++) aro(px - 10 + k * 22, 232 + k * 6, 9, a * .5 * (1 - para), 3, 0, 4);   // la cadena rota
      if (para >= 1) continue;
    }
    const al = libre ? a * (1 - para) : a;
    ctx.beginPath(); ctx.moveTo(px - 42, py + 70); ctx.quadraticCurveTo(px - 40, py + 26, px, py + 26); ctx.quadraticCurveTo(px + 40, py + 26, px + 42, py + 70); ctx.fillStyle = bg(al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke();
    disco(px, py, 22, 1, bg(al)); aro(px, py, 22, al, 4.5);
    for (let k = 0; k < 3; k++) aro(px - 18 + k * 18, 228, 9, al * .55, 3);
  }
  // la salida: el sol, que aparece cuando uno se levanta
  const sa = ap(u, m, .4), sx = 190, sy = -135;
  disco(sx, sy, 34 * rebote(u, m, .45), sa); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .6, r1 = 44, r2 = 62 + 6 * Math.sin(u * 5 + i); linea(sx + Math.cos(an) * r1, sy + Math.sin(an) * r1, sx + Math.cos(an) * r2, sy + Math.sin(an) * r2, sa * .85, 4); }
  aro(sx, sy, 80 + ((u * 50) % 40), sa * .4 * (1 - ((u * 50) % 40) / 40), 3);
  
  } finally { ctx.restore(); }
};

// 2 · El cerebro en una cubeta: un cerebro en un frasco, cables a una máquina que le «pinta» un mundo.
G.f003_cubeta = (u, d, m) => {
  const a = ap(u, .1), jx = -110, jy = 70, duda = ap(u, m, .35), gl = duda * (Math.sin(u * 23) > .6 ? 1 : 0);
  // el frasco
  rr(jx - 105, jy - 120, 210, 230, 26); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(jx - 115, jy - 142, 230, 26, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  const pts = []; for (let i = 0; i <= 30; i++) { const x = jx - 100 + i * 200 / 30; pts.push([x, jy - 80 + Math.sin(x / 22 + u * 3) * 4]); } trazo(pts, 1, a * .5, 2.5);
  for (let k = 0; k < 6; k++) { const q = cic_(u, .5, hash(k, 1)), bx = jx - 80 + hash(k, 2) * 160; aro(bx + Math.sin(u * 3 + k) * 5, lerp(jy + 95, jy - 78, q), 4 + hash(k, 3) * 4, a * .5 * (1 - q), 2); }
  f003_cerebro(jx, jy - 5, 1.15, a, u);
  // cables a la máquina, con pulsos que viajan
  const mx = 175, my = 90;
  for (let k = 0; k < 3; k++) {
    const y0 = jy + 30 + k * 22, c = [[jx + 60, y0 - 20], [jx + 160, y0 + 90], [mx - 120, my + 60 + k * 10], [mx - 70, my + 10 + k * 16]];
    ctx.save(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...c[0]); ctx.bezierCurveTo(...c[1], ...c[2], ...c[3]); ctx.stroke(); ctx.restore();
    const q = cic_(u, .9, k / 3), b = (t, i) => Math.pow(1 - t, 3) * c[0][i] + 3 * Math.pow(1 - t, 2) * t * c[1][i] + 3 * (1 - t) * t * t * c[2][i] + t * t * t * c[3][i];
    disco(b(1 - q, 0), b(1 - q, 1), 6, a);
  }
  // la máquina
  rr(mx - 72, my - 70, 144, 170, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 3; i++) disco(mx - 34 + i * 34, my - 36, 8, a * (.3 + .7 * (Math.sin(u * 6 + i * 2) > 0 ? 1 : 0)));
  for (let i = 0; i < 4; i++) linea(mx - 50, my + i * 20, mx - 50 + 100 * (.4 + .6 * hash(i, Math.floor(u * 4))), my + i * 20, a * .5, 3);
  // el mundo que «ve»: una burbuja con sol, casa y monito
  const bw = 250, bh = 150, bx = jx + 40, by = -170, ga = ap(u, .35, .4), dx = gl * 14;
  ctx.save(); ctx.translate(dx, 0);
  rr(bx - bw / 2, by - bh / 2, bw, bh, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ga); ctx.lineWidth = 4; ctx.stroke();
  disco(jx + 10, jy - 90, 7, ga * .7); disco(jx + 20, jy - 110, 10, ga * .7);
  ctx.save(); rr(bx - bw / 2, by - bh / 2, bw, bh, 30); ctx.clip();
  linea(bx - bw / 2, by + 45, bx + bw / 2, by + 45, ga * .6, 3);
  disco(bx + 70, by - 30, 18, ga); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(bx + 70 + Math.cos(an) * 25, by - 30 + Math.sin(an) * 25, bx + 70 + Math.cos(an) * 34, by - 30 + Math.sin(an) * 34, ga * .8, 3); }
  trazo([[bx - 90, by + 45], [bx - 90, by + 5], [bx - 62, by - 22], [bx - 34, by + 5], [bx - 34, by + 45]], 1, ga, 3.5);
  monito(bx + 5 + Math.sin(u * 1.5) * 20, by + 45, { s: .72, a: ga, brazos: .4 * Math.sin(u * 4) });
  ctx.restore(); ctx.restore();
  if (gl > 0) { rr(bx - bw / 2 - 8, by - bh / 2 + 4, bw, bh, 30); ctx.strokeStyle = fg(.45); ctx.lineWidth = 3; ctx.stroke(); }
  // remate: la duda
  T('?', 205, -150 + Math.sin(u * 4) * 6, { z: 130 * rebote(u, m, .4), w: 800, a: duda });
};

// 3 · La mariposa de Zhuangzi: el hombre sueña la mariposa… y la mariposa sueña al hombre.
G.f003_mariposa = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), k = eio(P_(u, d * .5, d * .5 + .7)), flap = .5 + .5 * Math.sin(u * 9);
  // escena A: el hombre duerme y sueña una mariposa
  const aA = a * (1 - k);
  if (aA > .01) {
    linea(-250, 190, 70, 190, aA * .6, 4); rr(-250, 165, 320, 25, 10); ctx.strokeStyle = fg(aA * .6); ctx.lineWidth = 3; ctx.stroke();
    f003_dormido(-215, 160, 1.6, aA, u);
    for (let i = 0; i < 3; i++) { const q = cic_(u, .45, i / 3); T('z', -195 + q * 60 + i * 4, 100 - q * 80, { z: 30 + q * 20, w: 800, a: aA * Math.sin(q * Math.PI) }); }
    rr(-40, -210, 280, 200, 60); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(aA); ctx.lineWidth = 4; ctx.stroke();
    disco(-70, 40, 10, aA * .8); disco(-110, 80, 7, aA * .8);
    f003_mariposa_(100 + Math.sin(u * 1.6) * 30, -110 + Math.sin(u * 3.1) * 12, 1, flap, aA);
  }
  // escena B: la mariposa duerme posada y sueña al hombre
  const aB = a * k;
  if (aB > .01) {
    trazo([[-260, 175], [-160, 150], [-40, 162], [60, 140]], 1, aB * .7, 5);   // la rama
    f003_mariposa_(-120, 105, 1.25, .35 + .1 * Math.sin(u * 2), aB);
    disco(-50, 40, 10, aB * .8); disco(-10, 0, 14, aB * .8);
    rr(10, -210, 250, 190, 60); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(aB); ctx.lineWidth = 4; ctx.stroke();
    monito(135, -45, { s: 1.15, a: aB, brazos: .5 + .5 * Math.sin(u * 3) });
    for (let i = 0; i < 2; i++) { const q = cic_(u, .45, i / 2); T('z', -70 + q * 50, 70 - q * 60, { z: 26 + q * 14, w: 800, a: aB * Math.sin(q * Math.PI) }); }
  }
  // al cambiar, una vuelta de flechas
  const g = entre(u, d * .45, d * .5 + .9); if (g > 0) { const r = 230, rot = u * 3; aro(0, 0, r, g * .5, 4, rot, rot + 2.2); aro(0, 0, r, g * .5, 4, rot + 3.14, rot + 5.34); }
  T('?', 230, 150, { z: 90, w: 800, a: ap(u, d * .72, .3) * (.75 + .25 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

// 4 · La habitación china: entran tarjetas con signos, sale la respuesta correcta… y adentro nadie entiende.
function f003_signo(x, y, s, sem, a) {   // un signo inventado, de trazos (no es una letra real)
  for (let i = 0; i < 4; i++) { const h = (k) => hash(sem, i, k); const x0 = lerp(-1, 1, h(1)) * 16, y0 = lerp(-1, 1, h(2)) * 14, hor = h(3) > .5; linea(x + x0 * s, y + y0 * s, x + (hor ? -x0 : x0 + 6) * s, y + (hor ? y0 : -y0) * s, a, 3.5); }
}
G.f003_china = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), duda = ap(u, m, .35);
  // el cuarto, con una ranura a cada lado
  const L = -150, R = 150, Tp = -150, B = 160;
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
  ctx.moveTo(L, -40); ctx.lineTo(L, Tp); ctx.lineTo(R, Tp); ctx.lineTo(R, -40); ctx.moveTo(R, 20); ctx.lineTo(R, B); ctx.lineTo(L, B); ctx.lineTo(L, 20); ctx.stroke(); ctx.restore();
  ctx.save(); rr(L, Tp, R - L, B - Tp, 0); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.restore();
  // la persona leyendo el manual
  const hojea = Math.sin(u * 5);
  monito(-20, 150, { s: 1.25, a, brazos: .45 });
  ctx.save(); ctx.translate(30, 40); ctx.fillStyle = bg(1);
  rr(-6, -46, 120, 92, 8); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(54, -46, 54, 46, a, 3);
  for (let i = 0; i < 4; i++) { linea(6, -28 + i * 18, 44, -28 + i * 18, a * .45, 2.5); linea(64, -28 + i * 18, 102, -28 + i * 18, a * .45, 2.5); }
  ctx.beginPath(); ctx.moveTo(54, -46); ctx.quadraticCurveTo(54 + 30 * hojea, -56, 54 + 54 * hojea, -46); ctx.lineTo(54 + 54 * hojea, 46); ctx.quadraticCurveTo(54 + 30 * hojea, 36, 54, 46); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore(); mono_('MANUAL', 84, 112, a, 22);
  // tarjetas: entran por la izquierda, salen por la derecha
  for (let k = 0; k < 2; k++) {
    const q = cic_(u, .42, k / 2);
    const xi = lerp(-290, L + 10, eo(P_(q, 0, .45))), ai = a * (1 - pr(q, .45, .55));
    if (ai > .01) { rr(xi - 38, -40, 76, 56, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ai); ctx.lineWidth = 4; ctx.stroke(); f003_signo(xi, -12, 1, k * 7 + Math.floor(u * .42 + k / 2), ai); }
    const xo = lerp(R - 10, 290, eo(P_(q, .5, .95))), ao = a * pr(q, .5, .58) * (1 - pr(q, .9, 1));
    if (ao > .01) { rr(xo - 38, -40, 76, 56, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ao); ctx.lineWidth = 4; ctx.stroke(); f003_signo(xo, -12, 1, k * 7 + 3 + Math.floor(u * .42 + k / 2), ao); palomita(xo + 24, 30, 14, pr(q, .6, .75), ao, 5); }
  }
  flecha(-280, 60, -175, 60, ap(u, .25), .5, 4); flecha(175, 60, 280, 60, ap(u, .35), .5, 4);
  // remate: no entiende nada
  T('?', -20, -110 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, m, .4), w: 800, a: duda });
  } finally { ctx.restore(); }
};

// 5 · El cuarto de Mary: sabe todo del color en un cuarto gris; se abre la puerta y ve el rojo.
G.f003_mary = (u, d, m) => {
  const a = ap(u, .1), abre = eio(P_(u, m, m + .45)), ve = ap(u, m + .3, .4);
  // el cuarto
  const L = -270, R = 90, Tp = -190, B = 200, py0 = -60, py1 = 120;
  ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(R, py0); ctx.lineTo(R, Tp); ctx.lineTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.lineTo(R, py1); ctx.stroke(); ctx.restore();
  // el pizarrón con la onda de 700 nm
  rr(-245, -165, 210, 130, 10); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke();
  const pts = []; for (let i = 0; i <= 40; i++) { const x = -230 + i * 4.5; pts.push([x, -110 + Math.sin(x / 14 - u * 4) * 18]); } trazo(pts, eo(P_(u, .2, .9)), a, 3);
  mono_('700 nm', -140, -60, a * ap(u, .5), 24);
  // los libros, en gris
  for (let i = 0; i < 6; i++) { const h = 70 + hash(i, 4) * 40, x = 0 + i * 14; rr(x - 6, 190 - h, 12, h, 3); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 2; ctx.stroke(); }
  // rayado gris del cuarto (blanco y negro)
  ctx.save(); rr(L, Tp, R - L, B - Tp, 0); ctx.clip(); for (let i = 0; i < 14; i++) linea(L + i * 30 - 200, B, L + i * 30, Tp, a * .05, 2); ctx.restore();
  // Mary: mira el pizarrón; al abrir, voltea hacia la puerta
  const mx = -100 + 70 * abre;
  monito(mx, 190, { s: 1.35, a, brazos: abre > .5 ? .9 : .15 * Math.sin(u * 3) });
  // la puerta que gira hacia afuera
  const th = abre * 1.25, Ld = py1 - py0; linea(R, py1, R + Ld * Math.sin(th), py1 - Ld * Math.cos(th), a, 6);
  // afuera: la manzana roja, que estalla en luz
  const fx = 200, fy = 40, s = rebote(u, m + .3, .45);
  if (ve > 0) {
    for (let i = 0; i < 16; i++) { const an2 = i / 16 * TAU_ + u * .4, r1 = 70, r2 = 110 + 14 * Math.sin(u * 6 + i); linea(fx + Math.cos(an2) * r1, fy + Math.sin(an2) * r1, fx + Math.cos(an2) * r2, fy + Math.sin(an2) * r2, ve * .8, 4); }
    ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(30, -55, 66, -20, 52, 16); ctx.bezierCurveTo(42, 48, 14, 56, 0, 44); ctx.bezierCurveTo(-14, 56, -42, 48, -52, 16); ctx.bezierCurveTo(-66, -20, -30, -55, 0, -30); ctx.closePath();
    ctx.fillStyle = fg(ve * .85); ctx.fill(); linea(0, -30, 6, -58, ve, 4); ctx.beginPath(); ctx.ellipse(22, -54, 16, 7, -.4, 0, TAU_); ctx.strokeStyle = fg(ve); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    aro(fx, fy, 120 + ((u * 60) % 50), ve * .5 * (1 - ((u * 60) % 50) / 50), 3);
    mono_('ROJO', fx, fy + 150, ap(u, m + .5, .3), 30);
    for (let k = 0; k < 3; k++) linea(mx + 22, 120 - k * 6, fx - 70, fy + (k - 1) * 30, ve * .3, 2, [6, 8]);
  }
};

// 6 · La máquina de experiencias: una cápsula que te da la vida perfecta; el enchufe se queda a centímetros.
G.f003_maquina = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), duda = ap(u, m, .35);
  // la cápsula con alguien adentro
  const cx = -40, cy = 120;
  rr(cx - 210, cy - 70, 420, 140, 70); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.save(); rr(cx - 195, cy - 58, 390, 116, 58); ctx.clip(); for (let i = 0; i < 9; i++) linea(cx - 200 + i * 50 + ((u * 30) % 50), cy - 60, cx - 240 + i * 50 + ((u * 30) % 50), cy + 60, a * .12, 6); ctx.restore();
  f003_dormido(cx - 150, cy + 20, 1.5, a, u);
  // la vida perfecta: pantalla que pasa estrella, corazón, sol
  const sx = cx, sy = -110, sw = 300, sh = 170;
  rr(sx - sw / 2, sy - sh / 2, sw, sh, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(sx, sy + sh / 2, sx, cy - 70, a * .5, 3, [8, 8]);
  const fase = u * .9, i0 = Math.floor(fase) % 3, f = fase % 1, sc = .8 + .2 * Math.sin(f * Math.PI), aa = a * Math.min(1, f * 6, (1 - f) * 6);
  ctx.save(); ctx.translate(sx, sy); ctx.scale(sc, sc);
  if (i0 === 0) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -1.5708 + i / 10 * TAU_, r = i % 2 ? 26 : 60; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg(.2 * aa); ctx.fill(); ctx.strokeStyle = fg(aa); ctx.lineWidth = 4.5; ctx.stroke(); }
  if (i0 === 1) { ctx.beginPath(); ctx.moveTo(0, 50); ctx.bezierCurveTo(-80, 0, -50, -60, 0, -24); ctx.bezierCurveTo(50, -60, 80, 0, 0, 50); ctx.closePath(); ctx.fillStyle = fg(.2 * aa); ctx.fill(); ctx.strokeStyle = fg(aa); ctx.lineWidth = 4.5; ctx.stroke(); }
  if (i0 === 2) { disco(0, 0, 30, aa); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u; linea(Math.cos(an) * 40, Math.sin(an) * 40, Math.cos(an) * 58, Math.sin(an) * 58, aa, 4); } }
  ctx.restore();
  for (let k = 0; k < 6; k++) { const q = cic_(u, .7, hash(k, 9)); disco(sx - sw / 2 + 20 + hash(k, 8) * (sw - 40), sy + sh / 2 - 15 - q * (sh - 30), 3, a * .6 * Math.sin(q * Math.PI)); }
  // el cable y el enchufe que no termina de conectarse
  const ox = 235, oy = -40, gap = 24 + 40 * (1 - eio(P_(u, .3, m))) + 10 * Math.sin(u * 3.5);
  ctx.save(); ctx.strokeStyle = fg(a * .75); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + 205, cy); ctx.bezierCurveTo(240, cy + 10, 180, oy + 80, ox - gap - 70, oy); ctx.stroke(); ctx.restore();
  rr(ox - gap - 70, oy - 26, 50, 52, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(ox - gap - 20, oy - 12, ox - gap - 2, oy - 12, a, 5); linea(ox - gap - 20, oy + 12, ox - gap - 2, oy + 12, a, 5);
  rr(ox, oy - 50, 40, 100, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); disco(ox + 14, oy - 12, 5, a); disco(ox + 14, oy + 12, 5, a);
  T('?', ox - 20, oy - 120 + Math.sin(u * 4) * 6, { z: 110 * rebote(u, m, .4), w: 800, a: duda });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f003_caverna: [['horno', .05, .3], ['ojo', 'm', .35]],
  f003_cubeta: [['burbujas', .1, .3], ['zumbido', .45, .25], ['glitch', 'm', .35]],
  f003_mariposa: [['campanilla', .2, .3], ['vuelta', .5, .35]],
  f003_china: [['papel', .15, .3], ['pagina', .45, .3], ['ojo', 'm', .3]],
  f003_mary: [['tic', .2, .25], ['puerta', 'm', .3], ['flash', 'm', .35]],
  f003_maquina: [['encendido', .1, .3], ['zumbido', 'm', .3]],
});
