// Gráficos de «6 dilemas de la tecnología que NO conoces» (serie filosofía f025, 12 dic 2026).

// cabeza de robot (caja con antena) o humana (óvalo con pelo); k = 0 robot … 1 humano
function f025_cabeza(x, y, s, k, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const rad = lerp(6, 48, k); rr(-46, -56, 92, 112, rad); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  if (k < .5) { linea(0, -56, 0, -84, a * (1 - k * 2), 4); disco(0, -88, 7, a * (1 - k * 2)); rr(-28, -20, 20, 14, 3); ctx.stroke(); rr(8, -20, 20, 14, 3); ctx.stroke(); linea(-22, 26, 22, 26, a, 4); }
  else { ctx.beginPath(); ctx.moveTo(-46, -20); ctx.quadraticCurveTo(-40, -70, 0, -62); ctx.quadraticCurveTo(40, -70, 46, -20); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    disco(-17, -8, 5, a); disco(17, -8, 5, a); ctx.beginPath(); ctx.moveTo(-18, 26); ctx.quadraticCurveTo(0, 38, 18, 26); ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore();
}

// 1 · La prueba de Turing: tú escribes; los mensajes cruzan una pared; detrás, una silueta que cambia entre robot y persona; remate: queda mitad y mitad, con «?».
G.f025_turing = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), rem = ap(u, m, .3);
  // la pared
  rr(-14, -175, 28, 390, 6); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // tú, con la pantalla
  { const br = .2 + .08 * Math.sin(u * 14); ctx.save(); ctx.translate(-185, 215); ctx.rotate(.05); ctx.scale(1.8, 1.8); const lw = 2.8; aro(0, -76, 14, a, lw); linea(0, -61, 0, -24, a, lw); linea(0, -24, -13, 0, a, lw); linea(0, -24, 13, 0, a, lw); linea(0, -48, -18, -32, a, lw); linea(0, -48, 18, -32 - br * 30, a, lw); ctx.restore(); }
  rr(-150, 30, 110, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-95, 110, -95, 140, a, 4); linea(-125, 140, -65, 140, a, 4);
  for (let k = 0; k < 3; k++) linea(-138, 50 + k * 18, -138 + 60 + 25 * Math.sin(u * 3 + k), 50 + k * 18, a * .6, 3);
  // los mensajes que cruzan
  for (let k = 0; k < 4; k++) { const q = cic_(u, .55, k / 4), ida = k % 2 === 0, x = ida ? lerp(-150, 150, q) : lerp(150, -150, q), y = -150 + k * 34;
    const al = a * Math.sin(q * Math.PI); rr(x - 34, y - 14, 68, 28, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke();
    for (let j = 0; j < 3; j++) disco(x - 16 + j * 16, y, 3.5, al); }
  // detrás de la pared: ¿robot o persona?
  const cam = (Math.sin(u * 2.4) + 1) / 2, k = lerp(cam > .5 ? 1 : 0, .5, rem);
  if (rem < 1) f025_cabeza(165, 70, 1.35, k > .5 ? 1 : 0, a * (1 - rem) * (.6 + .4 * Math.abs(cam - .5) * 2), u);
  if (rem > 0) { ctx.save(); ctx.beginPath(); ctx.rect(100, -40, 65, 220); ctx.clip(); f025_cabeza(165, 70, 1.35, 0, a * rem, u); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(165, -40, 80, 220); ctx.clip(); f025_cabeza(165, 70, 1.35, 1, a * rem, u); ctx.restore(); linea(165, -20, 165, 160, a * rem * .7, 3, [6, 8]); }
  // cortina punteada sobre la silueta
  aro(165, 70, 112, a * .35, 3, 0, TAU_, [8, 10]);
  T('?', 165, -110 + Math.sin(u * 3) * 5, { z: 100 * rebote(u, m + .2, .4), w: 800, a: ap(u, m + .2) });
  } finally { ctx.restore(); }
};

// 2 · El valle inquietante: cuatro caras, de robot a persona; la que mira sonríe más y más; remate: con la casi humana, se le borra la sonrisa y tiembla.
G.f025_valle = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), xs = [-170, -57, 57, 170], ks = [0, .35, .85, 1], foco = clamp(eio(P_(u, .3, m)) * 2.05 + eio(P_(u, m + .5, d - .2)) * .95, 0, 3);
  // las cuatro caras
  xs.forEach((x, i) => { const on = clamp(1 - Math.abs(foco - i) * 1.2), y = -110 - on * 14 + Math.sin(u * 2 + i) * 3, al = a * ap(u, .1 + i * .1) * (.55 + .45 * on);
    if (i === 2) { const g = ap(u, m, .2) * Math.sin(u * 40) * 4; f025_cabeza(x + g, y, .92, .85, al, u); ctx.save(); ctx.translate(x + g, y); ctx.scale(.92, .92);
      // ojos fijos, sin brillo (lo raro)
      aro(-17, -8, 11, al, 3); aro(17, -8, 11, al, 3); ctx.restore(); }
    else f025_cabeza(x, y, .92, ks[i], al, u);
    linea(x, -40, x, -28, al * .5, 3); });
  // marcador bajo la cara mirada
  const mx = lerp(xs[0], xs[3], foco / 3); flecha(mx, -15, mx, -35, 1, a * .8, 4);
  // quien mira: su boca depende de la cara
  const fx = 0, fy = 125, sonr = [.3, .6, -1, 1], i0 = Math.floor(foco), f = foco - i0, s = lerp(sonr[Math.min(3, i0)], sonr[Math.min(3, i0 + 1)], eio(f));
  const tiembla = clamp(1 - Math.abs(foco - 2) * 1.6) * Math.sin(u * 45) * 5;
  aro(fx + tiembla, fy, 95, a, 5); disco(fx - 32 + tiembla, fy - 22, 8, a); disco(fx + 32 + tiembla, fy - 22, 8, a);
  ctx.beginPath(); ctx.moveTo(fx - 40 + tiembla, fy + 38); ctx.quadraticCurveTo(fx + tiembla, fy + 38 + s * 36, fx + 40 + tiembla, fy + 38); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  // escalofrío
  const esc = clamp(1 - Math.abs(foco - 2) * 1.6);
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const x = fx + sd * (118 + k * 18), y0 = fy - 40 + k * 20; trazo([[x, y0], [x + sd * 8, y0 + 12], [x - sd * 4, y0 + 24], [x + sd * 8, y0 + 36]], 1, a * esc * .8, 3); }
  } finally { ctx.restore(); }
};

// 3 · Las leyes de Asimov: un robot con tres aros (1, 2, 3) que giran a su alrededor; remate: los aros se cruzan, chocan y salen chispas.
G.f025_asimov = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .1), lio = eio(P_(u, m, m + .6)), vib = lio * Math.sin(u * 50) * 3;
  // el robot
  ctx.save(); ctx.translate(vib, 0);
  f025_cabeza(0, -40, 1.25, 0, a, u);
  rr(-60, 45, 120, 120, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  disco(0, 100, 12 + 2 * Math.sin(u * 5), a * (1 - lio * .5 + lio * .5 * (Math.sin(u * 20) > 0 ? 1 : 0)));
  linea(-60, 70, -105, 140, a, 6); linea(60, 70, 105, 140, a, 6); linea(-30, 165, -30, 215, a, 6); linea(30, 165, 30, 215, a, 6);
  ctx.restore();
  // los tres aros con su número
  for (let i = 0; i < 3; i++) { const t0 = .25 + i * (m * .25), on = ap(u, t0, .3), inc = i * 1.05 + lio * (hash(i, 7) - .5) * 1.6, rx = 230, ry = 70 + lio * 40 * (i - 1);
    ctx.save(); ctx.translate(0, 40); ctx.rotate(inc + Math.sin(u * .8) * .05); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU_); ctx.strokeStyle = fg(a * on * .8); ctx.lineWidth = 4; ctx.stroke();
    const an = u * (1.4 + i * .3) + i * 2, px = Math.cos(an) * rx, py = Math.sin(an) * ry; ctx.restore();
    const c = Math.cos(inc), s = Math.sin(inc), X = px * c - py * s, Y = px * s + py * c + 40;
    disco(X, Y, 24, 1, bg(1)); aro(X, Y, 24, a * on, 4); T(String(i + 1), X, Y + 1, { z: 28, w: 800, a: a * on }); }
  // chispas del choque
  for (let k = 0; k < 8; k++) { const q = cic_(u, 1.4, k / 8), an = k / 8 * TAU_ + 1, r = 140 + q * 110; linea(Math.cos(an) * r, 40 + Math.sin(an) * r * .7, Math.cos(an) * (r + 22), 40 + Math.sin(an) * (r + 22) * .7, a * lio * (1 - q), 4); }
  mono_('ERROR', 0, -180, a * ap(u, m + .4) * (Math.sin(u * 10) > -.3 ? 1 : .3), 30);
  } finally { ctx.restore(); }
};

// 4 · El panóptico: cárcel redonda vista desde arriba, con una torre al centro que barre con su luz; remate: la torre se apaga (nadie mira) y los presos siguen quietos.
G.f025_panoptico = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), N = 12, R0 = 150, R1 = 240, cy = 10, vacia = ap(u, m, .4);
  // anillo de celdas
  aro(0, cy, R0, a, 4); aro(0, cy, R1, a, 5);
  for (let i = 0; i < N; i++) { const an = i / N * TAU_; linea(Math.cos(an) * R0, cy + Math.sin(an) * R0, Math.cos(an) * R1, cy + Math.sin(an) * R1, a * .8, 3);
    const am = an + Math.PI / N, x = Math.cos(am) * 195, y = cy + Math.sin(am) * 195;
    disco(x, y, 9, a * ap(u, .2 + i * .03) * .9);   // el preso (visto desde arriba)
    palomita(x + 2, y - 26, 9, P_(u, m + .4 + i * .03, m + .6 + i * .03), a * .8, 3); }
  // el haz de la torre
  const g = u * 1.3, luz = 1 - vacia;
  if (luz > .01) { ctx.save(); ctx.beginPath(); ctx.moveTo(0, cy); ctx.arc(0, cy, R1 - 5, g - .28, g + .28); ctx.closePath(); ctx.fillStyle = fg(.22 * a * luz); ctx.fill(); ctx.restore();
    linea(0, cy, Math.cos(g) * (R1 - 5), cy + Math.sin(g) * (R1 - 5), a * luz * .6, 2); }
  // la torre
  disco(0, cy, 62, 1, bg(1)); aro(0, cy, 62, a, 5); aro(0, cy, 44, a * .5, 3);
  // el ojo de la torre (se cierra en el remate)
  const ab = 1 - vacia * .95;
  ctx.beginPath(); ctx.moveTo(-30, cy); ctx.quadraticCurveTo(0, cy - 26 * ab, 30, cy); ctx.quadraticCurveTo(0, cy + 26 * ab, -30, cy); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(Math.cos(g) * 8, cy + Math.sin(g) * 5, 9 * ab, a);
  T('?', 0, cy - 95 + Math.sin(u * 3) * 4, { z: 60 * rebote(u, m + .25, .35), w: 800, a: ap(u, m + .25) });
  } finally { ctx.restore(); }
};

// 5 · El dilema de Collingridge: un brote que se mueve con un dedo, con un «?» encima; crece hasta árbol con raíces que rompen el suelo; remate: un candado, ya no se mueve.
G.f025_collingridge = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), crece = eio(P_(u, m * .55, m + .3)), gy = 110, tam = lerp(.6, 1, crece), mece = Math.sin(u * 3) * .18 * (1 - crece) + Math.sin(u * 1.5) * .015;
  linea(-260, gy, 260, gy, a, 5);
  for (let k = 0; k < 10; k++) linea(-250 + k * 55, gy + 18, -235 + k * 55, gy + 30, a * .35, 2.5);
  // raíces (crecen y rompen el suelo)
  for (let k = 0; k < 5; k++) { const an = .35 + k * .6, L = 160 * crece; trazo([[0, gy], [Math.cos(an) * L * .5 - 10, gy + Math.sin(an) * L * .3], [Math.cos(an) * L, gy + 25 + Math.sin(an) * L * .45]], crece, a * .8, 4); }
  if (crece > .7) for (const x of [-150, 140]) trazo([[x, gy], [x + 12, gy + 14], [x - 4, gy + 28], [x + 10, gy + 44]], P_(u, m, m + .3), a, 4);
  // el árbol
  ctx.save(); ctx.translate(0, gy); ctx.rotate(mece); ctx.scale(tam, tam);
  ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-12, -170); ctx.lineTo(12, -170); ctx.lineTo(18, 0); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / Math.max(.4, tam); ctx.stroke();
  for (const [x, y, r] of [[0, -260, 95], [-80, -200, 70], [80, -200, 70]]) { disco(x, y, r, 1, bg(1)); disco(x, y, r, .12 * a); aro(x, y, r + 3 * Math.sin(u * 2 + x), a, 5 / Math.max(.4, tam)); }
  ctx.restore();
  // el dedo que lo mueve (al principio)
  const dedo = 0; if (dedo > 0) { const x = 40 + Math.sin(u * 3) * 10; rr(x, 10, 70, 26, 13); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * dedo); ctx.lineWidth = 4; ctx.stroke(); }
  T('?', 0, -150 + Math.sin(u * 3) * 4, { z: 80, w: 800, a: a * (1 - ap(u, m * .75, .3)) * ap(u, .3) });
  // remate: candado
  const ca = ap(u, m + .2), lx = 190, ly = -120, rb = rebote(u, m + .2, .35);
  if (ca > 0) { ctx.save(); ctx.translate(lx, ly); ctx.scale(rb, rb); aro(0, -28, 26, a * ca, 6, Math.PI, TAU_); linea(-26, -28, -26, -8, a * ca, 6); linea(26, -28, 26, -8, a * ca, 6); rr(-40, -10, 80, 62, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a * ca); ctx.fill(); ctx.strokeStyle = fg(a * ca); ctx.lineWidth = 5; ctx.stroke(); disco(0, 18, 8, a * ca); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · La ley de Amara: lo que esperamos (punteado) sube rápido y se aplana; lo real (sólido) empieza lento y al final rebasa por mucho; remate: el cruce.
G.f025_amara = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), x0 = -220, x1 = 230, yb = 180, H = 380, av1 = eio(P_(u, .25, m * .95)), av2 = eio(P_(u, .4, d - .3));
  linea(x0, yb, x1 + 10, yb, a * .7, 3); linea(x0, yb, x0, yb - H, a * .7, 3);
  mono_('TIEMPO', x1 - 50, yb + 30, a * .7, 22);
  const esp = t => 1 - Math.exp(-t * 6) * 1, real = t => Math.pow(t, 3.2) * 1.25;
  const cur = (f, av, dash, lw) => { ctx.save(); ctx.beginPath(); for (let k = 0; k <= 60 * av; k++) { const t = k / 60, x = lerp(x0, x1, t), y = yb - Math.min(1.25, f(t)) * H * .74; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    if (dash) ctx.setLineDash(dash); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); return [lerp(x0, x1, av), yb - Math.min(1.25, f(av)) * H * .74]; };
  const [ex, ey] = cur(esp, av1, [10, 10], 4); disco(ex, ey, 7, a * .7 * (av1 > 0 ? 1 : 0));
  mono_('LO QUE ESPERAS', -60, yb - H * .74 - 30, a * ap(u, m * .4), 22);
  const [rx, ry] = cur(real, av2, null, 6); disco(rx, ry, 10 + Math.sin(u * 6), a * (av2 > 0 ? 1 : 0));
  // remate: el cruce
  const tc = 0.93, cx = lerp(x0, x1, tc), cyy = yb - esp(tc) * H * .74; aro(cx, cyy, 22 * rebote(u, m + .6, .35), a * ap(u, m + .6), 4);
  mono_('LO REAL', 150, yb - 30, a * ap(u, m), 22);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f025_turing: [['teclear', .05, .3], ['notificacion', .4, .25], ['ojo', 'm', .35]],
  f025_valle: [['pasos', .2, .25], ['subida', .45, .25], ['glitch', 'm', .35]],
  f025_asimov: [['motor', .05, .3], ['engranes', .4, .25], ['error', 'm', .35]],
  f025_panoptico: [['radar', .1, .3], ['escaner', .4, .25], ['apagado', 'm', .35]],
  f025_collingridge: [['ascenso', .3, .3], ['cristal', 'm', .3], ['cierre_metal', .85, .35]],
  f025_amara: [['subida', .1, .25], ['despegue', 'm', .35], ['acierto', .85, .3]],
});
