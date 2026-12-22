// Gráficos de «6 formas en que el grupo te cambia sin notarlo» (serie filosofía, bloque C, f179).

// estrellita
const f179_estrella = (x, y, r, al) => { if (al <= .003) return; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(an) * q, y + Math.sin(an) * q); } ctx.closePath(); ctx.fillStyle = fg(al); ctx.fill(); };

// cabeza vista desde arriba (para la mesa)
const f179_cabeza = (x, y, r, al) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); disco(x, y, r, .18 * al); aro(x, y, r, al, 4); };

// 1 · Pensamiento de grupo: una mesa redonda vista desde arriba; cada asesor tiene su «?» y se lo traga para asentir con «✓». En la segunda frase la mesa se raja con un ✗.
G.f179_pensamiento = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), cy = 20, N = 6, R = 150;
  disco(0, cy, 88, 1, bg(1)); disco(0, cy, 88, .08 * a); aro(0, cy, 88, a, 5);
  for (let i = 0; i < N; i++) { const an = -Math.PI / 2 + i * TAU_ / N, t0 = d * .25 + i * (m * .55 - d * .25) / N, calla = eio(P_(u, t0, t0 + .35)), asiente = i === 0 ? 0 : Math.sin(u * 7 + i) * 4 * calla;
    const x = Math.cos(an) * R, y = cy + Math.sin(an) * R + asiente; f179_cabeza(x, y, 30, a * ap(u, .1 + i * .04));
    const bx = x + Math.cos(an) * 58, by = y + Math.sin(an) * 50;
    if (i === 0) { disco(x, y, 10, a); continue; }   // el que manda
    T('?', bx, by + 2, { z: 40, w: 800, a: a * (1 - calla) * ap(u, .2 + i * .05) * (.8 + .2 * Math.sin(u * 6 + i)) });
    palomita(bx, by, 14, P_(u, t0 + .2, t0 + .5), a * (1 - .4 * ap(u, m)), 5); }
  // la grieta y el ✗
  const g = eo(P_(u, m, m + .4)); if (g > 0) { trazo([[-88, cy - 10], [-50, cy + 12], [-20, cy - 18], [14, cy + 16], [48, cy - 12], [88, cy + 6]], g, a, 5); tache(0, cy, 46, P_(u, m + .3, m + .7), a, 9); aro(0, cy, 96 + 6 * Math.sin(u * 5), a * .4 * g, 3); }
  } finally { ctx.restore(); }
};

// 2 · Polarización de grupo: en una regla de «−» a «+», un grupito de monitos que platica (globitos) se recorre junto hasta la orilla.
G.f179_polar = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y = 150, va = eio(P_(u, d * .5, d * .85)), cx = lerp(30, 140, va);
  linea(-230, y, 230, y, a * .7, 4); for (let k = -4; k <= 4; k++) linea(k * 52, y - 8, k * 52, y + 8, a * .4, 3); linea(0, y - 16, 0, y + 16, a * .7, 4);
  T('−', -215, y + 52, { z: 56, w: 800, a }); T('+', 215, y + 52, { z: 56, w: 800, a });
  const pos = [-80, -40, 0, 40, 80]; pos.forEach((dx, i) => { const x = cx + dx * lerp(1, .75, va), h = Math.sin(u * 5 + i) * 3; monito(x, y - 4, { s: 1.5, a: a * ap(u, .1 + i * .05), inc: lerp(0, .12, va) + Math.sin(u * 3 + i) * .03, brazos: .15 * Math.sin(u * 6 + i) }); void h; });
  // globitos de plática
  const pl = entre(u, d * .12, d * .55, .25); for (let i = 0; i < 3; i++) { const q = cic_(u, .7, i / 3), x = cx - 75 + i * 75, yy = y - 200 - q * 30; ctx.save(); ctx.translate(x, yy); rr(-30, -18, 60, 36, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * pl * (1 - q * .6)); ctx.lineWidth = 3; ctx.stroke(); for (let k = -1; k <= 1; k++) disco(k * 12, 0, 3.5, a * pl * (1 - q * .6)); ctx.restore(); }
  // de dónde salieron y a dónde llegaron
  aro(30, y + 50, 8, a * .6 * ap(u, d * .5), 3); flecha(30, -150, 30 + 110 * va + 10, -150, va, a, 6); disco(cx, y + 50, 8, a * ap(u, d * .5));
  } finally { ctx.restore(); }
};

// globo de pensamiento con monitos chiquitos dentro; conLetrero = cuántos traen letrero
const f179_globo = (x, y, r, al, conLetrero, u) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, al, 4); for (let k = 0; k < 5; k++) { const mx = x - r * .62 + k * r * .31, my = y + r * .42, b = Math.sin(u * 4 + k) * 2;
  monito(mx, my + b, { s: .45, a: al }); if (k < conLetrero) { rr(mx - 11, my - 28 + b, 22, 18, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 2.5; ctx.stroke(); } } };

// 3 · Falso consenso: el monito con letrero imagina a casi todos con letrero; en la segunda frase, el que se negó imagina a casi nadie.
G.f179_consenso = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y = 205;
  // el del letrero
  const x1 = -130; monito(x1, y, { s: 1.4, a, brazos: .1 * Math.sin(u * 3) }); ctx.save(); ctx.translate(x1, y - 58); ctx.rotate(Math.sin(u * 2) * .04); rr(-36, -12, 72, 50, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-24, 4, 24, 4, a * .7, 3); linea(-24, 18, 14, 18, a * .7, 3); ctx.restore();
  const g1 = rebote(u, d * .2, .4); if (g1 > 0) { disco(x1 + 25, 50, 6 * g1, a); disco(x1 + 10, 25, 9 * g1, a); ctx.save(); ctx.translate(x1, -60); ctx.scale(g1, g1); f179_globo(0, 0, 100, a, 4, u); ctx.restore(); }
  // el que se negó
  const on = ap(u, m - .1, .35), x2 = 130; if (on > 0) { monito(x2, y, { s: 1.4, a: a * on, brazos: -.3 }); tache(x2 + 60, y - 110, 16, P_(u, m, m + .3), a * on, 6);
    const g2 = rebote(u, m + .2, .4); if (g2 > 0) { disco(x2 - 25, 50, 6 * g2, a); disco(x2 - 10, 25, 9 * g2, a); ctx.save(); ctx.translate(x2, -60); ctx.scale(g2, g2); f179_globo(0, 0, 100, a, 1, u); ctx.restore(); } }
  } finally { ctx.restore(); }
};

// 4 · Grupo mínimo: dos cuadros (uno de círculos y otro de cuadritos); unos puntos se van debajo del que prefieren y luego se pasan estrellitas solo entre los suyos.
G.f179_minimo = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), separa = eio(P_(u, d * .2, d * .5)), regala = ap(u, d * .62);
  // los cuadros
  const cuadro = (cx, tipo) => { rr(cx - 95, -200, 190, 140, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(cx - 83, -188, 166, 116, 3); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 2; ctx.stroke();
    if (tipo) { aro(cx - 30, -140, 28 + 2 * Math.sin(u * 2), a, 3); aro(cx + 34, -110, 16, a, 3); disco(cx + 30, -160, 9, a * .8); linea(cx - 70, -90, cx + 60, -175, a * .7, 3); trazo([[cx - 60, -170], [cx - 10, -100], [cx + 60, -120]], 1, a * .5, 2.5); }
    else for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { if ((r * 5 + c) % 3 === 0) continue; rr(cx - 76 + c * 26, -182 + r * 27, 22, 22, 2); ctx.fillStyle = fg((.08 + .28 * hash(r, c, 3)) * a); ctx.fill(); } };
  cuadro(-120, 1); cuadro(120, 0);
  // los puntitos que se separan
  const P = []; for (let i = 0; i < 8; i++) { const g = i % 2, j = Math.floor(i / 2), x0 = -150 + i * 43, y0 = 60, x1 = (g ? 120 : -120) + (j - 1.5) * 50, y1 = 70 + (j % 2) * 50; P.push([lerp(x0, x1, separa), lerp(y0, y1, separa) + Math.sin(u * 3 + i) * 3, g]); }
  P.forEach(([x, y], i) => { disco(x, y, 1, 1, bg(1)); disco(x, y, 17, .25 * a * ap(u, .1 + i * .03)); aro(x, y, 17, a * ap(u, .1 + i * .03), 4); });
  linea(0, -40, 0, 220, a * separa * .6, 3, [10, 10]);
  // estrellitas entre los del mismo equipo
  if (regala > 0) for (let k = 0; k < 4; k++) { const q = cic_(u, .9, k / 4), g = k % 2, de = P[g + 2 * (k % 4 >> 1)], a_ = P[g + 2 * (3 - (k % 4 >> 1))], x = lerp(de[0], a_[0], q), y = lerp(de[1], a_[1], q) - Math.sin(q * Math.PI) * 60;
    f179_estrella(x, y, 13, a * regala * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

// 5 · La cueva de los ladrones: dos grupitos con su banderín se echan rayos; en la segunda frase, todos jalan la misma cuerda y sacan el camión atascado.
G.f179_cueva = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), une = eio(P_(u, m, m + .5)), jala = eio(P_(u, m + .3, d * .95));
  // camión atascado arriba
  const tx = lerp(0, 60, jala), ty = -115, tq = ap(u, m - .2, .4); if (tq > 0) { ctx.save(); ctx.globalAlpha = tq; rr(tx - 80, ty - 50, 110, 70, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(tx + 30, ty - 30, 55, 50, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
    for (const wx of [tx - 50, tx + 55]) { disco(wx, ty + 26, 18, 1, bg(1)); aro(wx, ty + 26, 18, a, 5); const g = jala * 8; linea(wx, ty + 26, wx + Math.cos(g) * 14, ty + 26 + Math.sin(g) * 14, a, 3); }
    trazo([[tx - 100, ty + 46], [tx - 60, ty + 40], [tx, ty + 48], [tx + 60, ty + 40], [tx + 100, ty + 46]], 1, a * .5, 3); ctx.restore(); }
  // los dos grupos
  for (const s of [-1, 1]) { const bx = s * 165, by = 190, tq2 = lerp(1, .55, une);
    // banderín
    linea(bx + s * 70, by, bx + s * 70, by - 140 * tq2, a * (1 - une), 4); ctx.beginPath(); ctx.moveTo(bx + s * 70, by - 140 * tq2); ctx.lineTo(bx + s * 70 - s * 60, by - 120 * tq2); ctx.lineTo(bx + s * 70, by - 100 * tq2); ctx.closePath(); ctx.fillStyle = fg((s < 0 ? .5 : .15) * a * (1 - une)); ctx.fill(); ctx.strokeStyle = fg(a * (1 - une)); ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k < 3; k++) { const x = bx - s * k * 42, inc = lerp(-s * .12, s * .3, une) + Math.sin(u * 4 + k) * .03 * une; monito(x, by, { s: 1.05, a, inc, brazos: lerp(-.2, .7, une) });
      if (une > 0) linea(x + Math.sin(inc) * 60, by - 60, tx - s * 10 - 25, ty + 10, a * une * .9, 3); } }
  // rayos entre los grupos
  const ry = 1 - une; if (ry > .01) for (let k = 0; k < 2; k++) { const f = Math.floor(u * 8 + k * 3), pts = []; for (let i = 0; i <= 6; i++) pts.push([lerp(-60, 60, i / 6), 90 + k * 40 + (hash(f, i, k) - .5) * 40]); trazo(pts, 1, a * ry * (.6 + .4 * Math.sin(u * 20 + k)), 4); }
  } finally { ctx.restore(); }
};

// 6 · Facilitación social: unos ojos grandes se abren y miran; la barra de «DOMINAS» sube y la de «NUEVO» baja.
G.f179_facilita = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), abre = eo(P_(u, .15, .5)), parp = 1 - Math.max(0, Math.sin(clamp((cic_(u, .35) - .9) / .1) * Math.PI)), mira = Math.sin(u * 1.3) * 12;
  for (const s of [-1, 1]) { const ex = s * 80, ey = -115, h = 42 * abre * parp; ctx.beginPath(); ctx.moveTo(ex - 62, ey); ctx.quadraticCurveTo(ex, ey - h * 1.6, ex + 62, ey); ctx.quadraticCurveTo(ex, ey + h * 1.6, ex - 62, ey); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    if (h > 6) { ctx.save(); ctx.clip(); disco(ex + mira, ey + 4, 24, a * .9); disco(ex + mira + 7, ey - 3, 6, 1, bg(1)); ctx.restore(); } }
  const by = 170, bf = lerp(110, 210, eio(P_(u, d * .4, d * .55))), bd = lerp(110, 40, eio(P_(u, d * .68, d * .85)));
  linea(-200, by, 200, by, a * .6, 4);
  rr(-130, by - bf, 90, bf, 8); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  rr(40, by - bd, 90, bd, 8); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  mono_('DOMINAS', -85, by + 30, a, 22); mono_('NUEVO', 85, by + 30, a, 22);
  flecha(-165, by - 40, -165, by - 150, P_(u, d * .4, d * .55), a, 5); flecha(165, by - 150, 165, by - 40, P_(u, d * .68, d * .85), a, 5);
  // líneas de mirada
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); linea(-80 + mira, -70 + q * 40, -85, -20 + q * 40, a * abre * .35 * (1 - q), 2.5, [5, 7]); linea(80 + mira, -70 + q * 40, 85, -20 + q * 40, a * abre * .35 * (1 - q), 2.5, [5, 7]); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f179_pensamiento: [['pop', .25, .25], ['sello', .55, .3], ['rasgar', 'm', .35]],
  f179_polar: [['multitud', .12, .25], ['whoosh', .5, .3]],
  f179_consenso: [['pop', .2, .3], ['pop', 'm', .3]],
  f179_minimo: [['whoosh', .2, .25], ['campanilla', .62, .3]],
  f179_cueva: [['glitch', .1, .25], ['cuerda', 'm', .35], ['motor', .75, .25]],
  f179_facilita: [['ojo', .15, .3], ['subida', .4, .3], ['descenso', .68, .3]],
});
