// Gráficos de «Las 7 ideas estoicas que NO conoces» (serie filosofía, f078, 12 dic 2026).

// 1 · Dicotomía del control: lo que depende de ti (centro) y lo que no (afuera). «Tu energía va solo a las primeras» → la energía se junta adentro.
G.f078_control = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), junta = eio(P_(u, m, m + .7)), R1 = 100, R2 = 235, rot = u * .22;
  // lo que no depende de ti: anillo de afuera con cosas que giran
  aro(0, 0, R2, a * .7, 3, rot, rot + TAU_, [12, 12]); aro(0, 0, R1, a, 5);
  disco(0, 0, R1 - 3, 1, fg(lerp(.04, .2, junta) * a));
  for (let i = 0; i < 5; i++) {
    const an = -rot * 1.3 + i / 5 * TAU_, x = Math.cos(an) * 168, y = Math.sin(an) * 168, ai = a * (1 - junta * .55);
    if (i % 3 === 0) { reloj(x, y, 26, u * 4 + i, ai, 3); }
    else if (i % 3 === 1) { aro(x - 12, y + 4, 15, ai, 3); aro(x + 6, y - 6, 19, ai, 3); aro(x + 22, y + 6, 13, ai, 3); linea(x - 26, y + 18, x + 34, y + 18, ai, 3); }
    else { monito(x, y + 26, { s: .55, a: ai, lw: 6 }); }
  }
  // la energía: puntos sueltos por todo el cuadro que al final se juntan en el centro
  for (let i = 0; i < 34; i++) {
    const an0 = hash(i, 1) * TAU_ + u * (.3 + hash(i, 2) * .4), r0 = 40 + hash(i, 3) * 210, x0 = Math.cos(an0) * r0, y0 = Math.sin(an0) * r0;
    const an1 = hash(i, 4) * TAU_ + u * 1.2, r1 = 12 + hash(i, 5) * 72, x1 = Math.cos(an1) * r1, y1 = Math.sin(an1) * r1;
    const k = eio(clamp(junta * 1.4 - hash(i, 6) * .4));
    disco(lerp(x0, x1, k), lerp(y0, y1, k), 5 + 2 * Math.sin(u * 5 + i), a * ap(u, .15 + hash(i, 7) * .4) * (.55 + .45 * k));
  }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, 0, R1 + q * 40, junta * .5 * (1 - q), 3); }
  mono_('SÍ', 0, 0, a * (1 - junta * .7), 34); mono_('NO', 0, R2 + 2, a * .8, 26);
  } finally { ctx.restore(); }
};

// 2 · Premeditatio malorum: ves venir la nube y abres el paraguas antes; «si llega» → la lluvia cae y no te toma por sorpresa.
G.f078_premeditatio = (u, d, m) => {
  ctx.save(); ctx.translate(0, 30); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), base = 205, abre = eo(P_(u, m * .45, m * .45 + .5)), llueve = ap(u, m, .3), cy = -170;
  linea(-230, base, 230, base, a * .5, 3);
  // la nube se arma
  const nube = eo(P_(u, .1, m * .5));
  for (const [x, y, r] of [[-70, 0, 42], [-15, -20, 55], [50, -4, 46], [95, 10, 32], [-110, 12, 30]]) { const rr2 = r * nube * (1 + .04 * Math.sin(u * 2 + x)); if (rr2 > 1) { disco(x + Math.sin(u * .8) * 8, cy + y, rr2, 1, bg(1)); aro(x + Math.sin(u * .8) * 8, cy + y, rr2, a, 4); } }
  linea(-140 + Math.sin(u * .8) * 8, cy + 42 * nube, 125 + Math.sin(u * .8) * 8, cy + 42 * nube, a * nube, 4);
  // la lluvia (después de m)
  const cx = 0, cw = 112, top = 2;
  for (let i = 0; i < 26; i++) {
    const x = -135 + (i / 25) * 255 + Math.sin(i * 7.1) * 6, q = cic_(u, 1.4 + hash(i, 1) * .5, hash(i, 2)), dentro = Math.abs(x - cx) < cw * abre - 8;
    const yIni = cy + 50, yFin = dentro ? top - Math.sqrt(Math.max(0, cw * cw - (x - cx) * (x - cx))) * .55 * abre : base, y = lerp(yIni, yFin, q);
    linea(x - 4, y - 16, x, y, llueve * .75 * (1 - pr(q, .9, 1)), 3);
    if (q > .85) aro(x, yFin, 4 + (q - .85) * 70, llueve * .5 * (1 - pr(q, .85, 1)), 2, Math.PI, TAU_);
  }
  // el monito con el paraguas
  monito(0, base, { s: 1.45, a, brazos: .55 });
  linea(0, top, 0, base - 70, a, 5); ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-14, base - 70, 14, 0, Math.PI); ctx.stroke(); ctx.restore();
  if (abre > .02) {
    ctx.save(); ctx.translate(cx, top); ctx.scale(abre, 1);
    ctx.beginPath(); ctx.ellipse(0, 0, cw, 62, 0, Math.PI, TAU_);
    for (let k = 4; k >= 0; k--) { const x0 = cw - k * cw * 2 / 5 - cw * 2 / 5; ctx.quadraticCurveTo(x0 + cw / 5, -14, x0, 0); }
    ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    for (let k = 1; k < 5; k++) { const x = -cw + k * cw * 2 / 5; linea(0, -62, x, -4, a * .5, 2.5); }
    ctx.restore(); disco(0, top - 66, 6, a);
  }
  // calma: un aro tranquilo alrededor cuando ya llueve
  aro(0, base - 110, 150 + 6 * Math.sin(u * 2.5), llueve * .25, 2);
  } finally { ctx.restore(); }
};

// 3 · Memento mori: la vela se consume; «para que no desperdicies el día» → su luz se abre grande.
G.f078_memento = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), base = 205, topY = lerp(-60, 110, eio(P_(u, .15, d))), luz = eio(P_(u, m, m + .6)), fl = Math.sin(u * 13) * .5 + Math.sin(u * 7.3) * .5;
  // plato
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, base + 6, 110, 20, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // cuerpo de la vela
  rr(-38, topY, 76, base - topY, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // escurrimientos que bajan
  for (let i = 0; i < 3; i++) { const x = -26 + i * 24, q = cic_(u, .35, i * .37), l = 18 + q * 50; linea(x, topY + 2, x, topY + l, a * .6 * (1 - pr(q, .8, 1)), 5); disco(x, topY + l, 5, a * .6 * (1 - pr(q, .8, 1))); }
  // los días que ya se fueron: marcas en el plato
  // mecha y flama
  linea(0, topY, 0, topY - 16, a, 3);
  const fx = 0, fy = topY - 16, h = 62 + fl * 8 + luz * 18, w = 22 + luz * 4;
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(fl * .06); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(w, -h * .3, w * .5, -h * .7, 0, -h); ctx.bezierCurveTo(-w * .5, -h * .7, -w, -h * .3, 0, 0); ctx.fillStyle = fg(.85 * a); ctx.fill(); ctx.restore();
  // la luz: aros que respiran y, en el remate, rayos grandes
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); aro(fx, fy - 30, lerp(60, 120 + luz * 140, q), a * (.25 + luz * .3) * (1 - q), 3); }
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .25, r1 = 92, r2 = lerp(92, 200 + 18 * Math.sin(u * 4 + i), luz); if (luz > .02) linea(fx + Math.cos(an) * r1, fy - 30 + Math.sin(an) * r1, fx + Math.cos(an) * r2, fy - 30 + Math.sin(an) * r2, luz * .8, 4); }
  } finally { ctx.restore(); }
};

// 4 · La vista desde arriba: tu problema enorme; te alejas, aparecen millones de vidas y el mundo; el problema queda en un punto.
G.f078_arriba = (u, d, m) => {
  const a = ap(u, .1), z = eio(P_(u, .5, m)), s = lerp(1, .06, z), mundo = eio(P_(u, m - .3, m + .5));
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 268, 0, TAU_); ctx.clip();
  // las otras vidas (aparecen al alejarse)
  for (let i = 0; i < 260; i++) {
    const wx = (hash(i, 1) - .5) * 9000, wy = (hash(i, 2) - .5) * 9000; if (Math.hypot(wx, wy) < 420) continue;
    const x = wx * s, y = wy * s; if (Math.abs(x) > 280 || Math.abs(y) > 280) continue;
    const r = Math.max(2.4, 22 * s), tw = .55 + .45 * Math.sin(u * 3 + i);
    if (s > .45) monito(x, y + 40 * s, { s: s * .9, a: a * .6 }); else disco(x, y, r, a * .7 * tw);
  }
  ctx.restore();
  // el problema (garabato) sobre ti
  ctx.save(); ctx.scale(s, s);
  const pts = []; for (let i = 0; i <= 90; i++) { const an = i / 90 * TAU_ * 5, r = 95 + 40 * Math.sin(i * 1.7 + u * 6) + 20 * Math.sin(i * .6 - u * 3); pts.push([Math.cos(an) * r * .9, -95 + Math.sin(an) * r * .65]); }
  trazo(pts, eo(P_(u, .05, .5)), a, 5 / Math.max(s, .25));
  monito(0, 175, { s: 1.5, a, brazos: -.4, lw: 5 / Math.max(s, .3) * (s < .3 ? .3 : 1) });
  ctx.restore();
  if (s < .3) { disco(0, 0, 7, a); aro(0, 0, 16 + ((u * 30) % 26), a * (1 - ((u * 30) % 26) / 26), 2.5); }
  // el mundo
  if (mundo > 0) { globo(0, 0, lerp(380, 255, mundo), u * .5, mundo * .7, 4); }
};

// 5 · El obstáculo es el camino: la roca estorba; se vuelve escalones; el monito sube y queda arriba, más fuerte.
G.f078_obstaculo = (u, d) => {
  ctx.save(); ctx.translate(48, -10); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), base = 190, t1 = d * .3, t2 = d * .66, esc = eio(P_(u, t1, t1 + .4)), N = 4, sh = 44, sw = 42, x0 = -70;
  linea(-245, base, 185, base, a * .5, 3);
  // la roca
  const roca = [[x0, base], [x0 - 6, base - 70], [x0 + 18, base - 150], [x0 + 70, base - 186], [x0 + 150, base - 190], [x0 + 210, base - 140], [x0 + 230, base - 60], [x0 + 236, base]];
  ctx.beginPath(); roca.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < 4; i++) linea(x0 + 120 + i * 22, base - 120 + i * 18, x0 + 160 + i * 18, base - 100 + i * 22, a * .35, 2.5);
  // escalones que se tallan
  for (let k = 0; k < N; k++) { const e = clamp(esc * N - k), y = base - (k + 1) * sh, x = x0 - 40 + k * sw; if (e <= 0) continue; trazo([[x, y + sh], [x, y], [x + sw * e, y]], 1, a, 5); }
  // el monito: camina, choca, sube
  let mx, my, br = 0, inc = 0;
  const llega = eo(P_(u, .1, t1)), PTS = [[-140, base]];
  for (let k = 0; k < N; k++) PTS.push([x0 - 40 + k * sw + sw / 2, base - (k + 1) * sh]);
  PTS.push([x0 + 110, base - 188]);
  if (u < t1 + .3) { mx = lerp(-250, -140, llega); my = base; inc = u > t1 ? -.14 * Math.sin((u - t1) * 22) * (1 - pr(u, t1, t1 + .3)) : .06 * (1 - llega); }
  else { const q = clamp((u - t1 - .3) / Math.max(.4, t2 - t1 - .3)) * (PTS.length - 1), k = Math.min(PTS.length - 2, Math.floor(q)), f = eo(q - k);
    mx = lerp(PTS[k][0], PTS[k + 1][0], f); my = lerp(PTS[k][1], PTS[k + 1][1], f) - Math.sin(f * Math.PI) * 16; }
  const fuerte = ap(u, t2, .3), late = 1 + .06 * Math.sin(u * 6) * fuerte;
  if (fuerte > 0) { br = 1; for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + (i - 4.5) * .28; linea(mx + Math.cos(an) * 130, my - 70 + Math.sin(an) * 95, mx + Math.cos(an) * (150 + 10 * Math.sin(u * 5 + i)), my - 70 + Math.sin(an) * (112 + 8 * Math.sin(u * 5 + i)), fuerte * .7, 3); } }
  monito(mx, my, { s: 1.2 * lerp(1, 1.18, fuerte) * late, a, brazos: br, inc, lw: lerp(5, 7, fuerte) });
  } finally { ctx.restore(); }
};

// 6 · No son las cosas: una cosa chiquita frente a la lámpara proyecta una sombra de monstruo; en el remate la sombra vuelve a su tamaño real.
G.f078_cosas = (u, d) => {
  const a = ap(u, .1), tr = d * .62, real = eio(P_(u, tr, tr + .6)), lx = 0, ly = 250, ox = 0, oy = 150, ob = 26;
  // pantalla iluminada
  const sx0 = -240, sy0 = -260, sw = 480, sh = 300;
  rr(sx0, sy0, sw, sh, 14); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 4; ctx.stroke();
  // rayos de la lámpara que pasan junto a la cosa
  for (const sd of [-1, 1]) { linea(lx, ly - 10, sd * 230, sy0 + sh, a * .35, 3, [8, 10]); }
  // la sombra: monstruo con picos que tiembla → cuadrito real
  const S = lerp(4.2, 1.15, real), cy = lerp(-110, oy - 160, real), pic = 1 - real;
  ctx.save(); ctx.beginPath(); ctx.rect(sx0 + 3, sy0 + 3, sw - 6, sh - 6); ctx.clip();
  ctx.beginPath(); const n = 28;
  for (let i = 0; i <= n; i++) { const an = i / n * TAU_, cuad = Math.min(1 / Math.abs(Math.cos(an) || 1e-3), 1 / Math.abs(Math.sin(an) || 1e-3)), r = ob * cuad * S * (1 + pic * (i % 2 ? .45 + .12 * Math.sin(u * 7 + i) : 0)); ctx.lineTo(Math.cos(an) * r * Math.min(1, 1.35), cy + Math.sin(an) * r * .95); }
  ctx.closePath(); ctx.fillStyle = bg(.95 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // ojos del monstruo (se apagan)
  if (pic > .02) { disco(-30 * S * .5, cy - 12, 9 * pic + 2, a * pic); disco(30 * S * .5, cy - 12, 9 * pic + 2, a * pic); }
  ctx.restore();
  // la cosa real
  rr(ox - ob, oy - ob, ob * 2, ob * 2, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // la lámpara
  ctx.save(); ctx.translate(lx, ly); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(16, -26); ctx.lineTo(-16, -26); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  disco(lx, ly - 30, 8 + 2 * Math.sin(u * 9), a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(lx, ly - 30, 14 + q * 34, a * .45 * (1 - q), 2.5); }
  if (real > .5) palomita(ox + 70, oy - 4, 22, P_(u, tr + .45, tr + .75), 1, 6);
};

// 7 · La ciudadela interior: las flechas pegan en la muralla y caen; adentro la flama sigue quieta; «sin tu permiso» → la reja baja y la luz late.
G.f078_ciudadela = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), base = 205, wy = 40, tr = d * .62, cierra = eio(P_(u, tr, tr + .35)), late = ap(u, tr + .3, .3);
  linea(-270, base, 270, base, a * .5, 3);
  // la torre del centro con su ventana y su flama
  rr(-55, -150, 110, base + 150, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 4; i++) { rr(-55 + i * 30, -176, 20, 28, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  rr(-22, -110, 44, 64, 22); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const fl = Math.sin(u * 11) * .5 + Math.sin(u * 6.7) * .5; ctx.save(); ctx.translate(0, -56); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(12, -12, 8, -30, 0, -40 - fl * 3); ctx.bezierCurveTo(-8, -30, -12, -12, 0, 0); ctx.fillStyle = fg(.9 * a); ctx.fill(); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, -80, 40 + q * (60 + late * 90), a * (.2 + late * .4) * (1 - q), 3); }
  // la muralla de enfrente con almenas
  const W2 = 245; ctx.beginPath(); ctx.moveTo(-W2, base); ctx.lineTo(-W2, wy);
  for (let i = 0; i < 9; i++) { const x = -W2 + i * (2 * W2 / 9), w = 2 * W2 / 9; ctx.lineTo(x, wy - 28); ctx.lineTo(x + w * .55, wy - 28); ctx.lineTo(x + w * .55, wy); ctx.lineTo(x + w, wy); }
  ctx.lineTo(W2, base); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = -W2 + (i + (r % 2) * .5) * (2 * W2 / 6); if (x > -W2 + 4 && x < W2 - 4 && Math.abs(x) > 70) linea(x, wy + 40 + r * 45, x + 34, wy + 40 + r * 45, a * .3, 2); }
  // la puerta con su reja que baja
  ctx.save(); ctx.beginPath(); ctx.moveTo(-50, base); ctx.lineTo(-50, 110); ctx.arc(0, 110, 50, Math.PI, TAU_); ctx.lineTo(50, base); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.clip();
  const ry = lerp(60 - 150, base, lerp(.45, 1, cierra)) ; for (let i = -2; i <= 2; i++) linea(i * 20, 50, i * 20, ry, a * .9, 4); for (let j = 0; j < 4; j++) { const y = ry - 20 - j * 34; if (y > 60) linea(-50, y, 50, y, a * .7, 3); }
  ctx.restore();
  // flechas que llegan de los dos lados, pegan y caen
  for (let i = 0; i < 6; i++) {
    const sd = i % 2 ? 1 : -1, q = cic_(u, .75, i / 6 + .05), y0 = wy + 30 + hash(i, 1) * 110, xImp = sd * (W2 + 2);
    if (q < .55) { const k = q / .55, x = lerp(sd * 470, xImp, k), y = y0 - Math.sin(k * Math.PI) * 40 - 30 * (1 - k); flecha(x + sd * 60, y - 6, x, y, 1, a * Math.min(1, k * 4) * .9, 4); }
    else { const k = (q - .55) / .45, x = xImp + sd * 40 * k, y = lerp(y0, base - 6, k * k); ctx.save(); ctx.translate(x, y); ctx.rotate(sd * k * 2.4); linea(0, 0, sd * 50, 0, a * (1 - k) * .8, 4); ctx.restore(); if (k < .3) aro(xImp, y0, 10 + k * 60, a * (1 - k / .3) * .7, 3); }
  }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f078_control: [['radar', .2, .3], ['ascenso', 'm', .35]],
  f078_premeditatio: [['viento', .15, .3], ['resorte', .4, .25], ['burbujas', 'm', .3]],
  f078_memento: [['horno', .05, .3], ['ojo', 'm', .35]],
  f078_arriba: [['whoosh', .2, .3], ['despegue', .35, .3], ['campanilla', 'm', .35]],
  f078_obstaculo: [['pasos', .05, .3], ['golpe', .3, .35], ['ascenso', .66, .35]],
  f078_cosas: [['subida', .1, .3], ['descenso', .62, .35]],
  f078_ciudadela: [['golpe', .3, .3], ['golpe', .55, .25], ['cierre_metal', .62, .4]],
});
