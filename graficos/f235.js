// Gráficos de «6 frases de filósofos que te dejan pensando» (serie filosofía, bloque D, 12 dic 2026).
// En cada punto la voz dice la frase, luego el autor (m) y luego una frase que la aterriza.

// 1 · Sócrates: una lupa recorre el camino de una vida; en m se detiene y adentro aparece la pregunta, que late.
G.f235_socrates = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), cam = (k) => [lerp(-250, 250, k), 120 + Math.sin(k * 9) * 50 - k * 60];
  const pts = []; for (let i = 0; i <= 60; i++) pts.push(cam(i / 60));
  trazo(pts, eo(P_(u, 0, .5)), a * .8, 4);
  for (let i = 1; i < 6; i++) { const [x, y] = cam(i / 6); disco(x, y, 7, a * .7); }
  // la lupa: recorre y se para en m
  const k = u < m ? lerp(.05, .62, eio(P_(u, .3, m))) : .62 + Math.sin((u - m) * 1.5) * .02, [cx, cy] = cam(k), lx = cx, ly = cy - 110, R = 78;
  disco(lx, ly, R, 1, bg(1)); disco(lx, ly, R, a * .1); aro(lx, ly, R, a, 7);
  linea(lx + R * .7, ly + R * .7, lx + R * 1.35, ly + R * 1.35, a, 13);
  // lo que se ve por dentro: el camino, más grande
  ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R - 5, 0, TAU_); ctx.clip(); ctx.translate(lx, ly); ctx.scale(1.8, 1.8); ctx.translate(-cx, -cy); trazo(pts, 1, a * .5, 3); ctx.restore();
  const q = ap(u, m, .3); if (q > 0) { T('?', lx, ly + 8, { z: 96 * (1 + .06 * Math.sin(u * 5)) * rebote(u, m), w: 800, a: q }); for (let r = 0; r < 2; r++) { const c = cic_(u, .7, r / 2); aro(lx, ly, R + 12 + c * 60, q * .4 * (1 - c), 2.5); } }
  } finally { ctx.restore(); }
};

// 2 · Rousseau: alguien nace con los brazos abiertos y libre; de los dos lados se le acercan cadenas que salen de unas casas. En m se cierran sobre sus muñecas.
G.f235_rousseau = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), suelo = 150, cierra = eio(P_(u, .4, m)), baja = eio(P_(u, m, m + .5));
  linea(-260, suelo, 260, suelo, a * .5, 3);
  monito(0, suelo, { s: 1.6, a, brazos: lerp(.9, -.3, baja) });
  const libre = 1 - cierra; for (let i = 0; i < 8; i++) { const an = -Math.PI / 2 + (i - 3.5) * .3; linea(Math.cos(an) * 160, 30 + Math.sin(an) * 160, Math.cos(an) * 185, 30 + Math.sin(an) * 185, a * libre * .6 * (.6 + .4 * Math.sin(u * 4 + i)), 3); }
  // las casas de donde salen las cadenas
  for (const s of [-1, 1]) { const hx = s * 185; rr(hx - 34, suelo - 70, 68, 70, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); trazo([[hx - 42, suelo - 66], [hx, suelo - 108], [hx + 42, suelo - 66]], 1, a, 4); rr(hx - 10, suelo - 30, 20, 30, 3); ctx.stroke(); }
  // las cadenas: eslabones de la casa hacia la muñeca
  const wy = suelo - 1.6 * (32 + lerp(.9, -.3, baja) * 30), wx = 1.6 * 18;
  for (const s of [-1, 1]) {
    const x0 = s * 160, y0 = suelo - 50, x1 = s * wx, y1 = wy, n = 9, vis = Math.ceil(n * cierra);
    for (let i = 0; i < vis; i++) { const t = (i + .5) / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * 20 * (1 - baja), an = Math.atan2(y1 - y0, x1 - x0);
      ctx.save(); ctx.translate(x, y); ctx.rotate(an + (i % 2 ? Math.PI / 2 : 0) * 0); ctx.beginPath(); ctx.ellipse(0, 0, 14, i % 2 ? 4 : 8, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    if (baja > 0) { aro(x1, y1, 12, baja, 6); }
  }
  // el candado del cierre
  const cand = ap(u, m + .3, .3); if (cand > 0) { for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(0, wy, 60 + q * 60, cand * .3 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 3 · Pascal: a la izquierda una cabeza con engranes y signo de pregunta; a la derecha un corazón que late y traza su camino hacia una estrella. En m el camino brilla.
const f235_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };
G.f235_pascal = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), luz = ap(u, m, .4);
  // la cabeza que razona
  const hx = -150, hy = 20; aro(hx, hy, 95, a, 5); engrane(hx - 22, hy + 12, 26, u * 1.6, a * .8); engrane(hx + 30, hy - 26, 18, -u * 2.2, a * .8);
  T('?', hx + 10, hy - 125 + Math.sin(u * 3) * 6, { z: 64, w: 800, a: ap(u, .5, .3) * (.6 + .4 * Math.sin(u * 4)) });
  // el corazón
  const cx = 120, cy = 120, lat = 1 + .1 * Math.max(0, Math.sin(u * 7)); f235_corazon(cx, cy, 5.2 * lat); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(lerp(.15, .3, luz) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // su camino hacia la estrella
  const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([lerp(cx, 190, t) + Math.sin(t * 8) * 30, lerp(cy - 70, -190, t)]); }
  trazo(pts, eio(P_(u, .4, m)), a * lerp(.45, 1, luz), lerp(3, 5, luz)); if (luz < .5) { }
  const sx = 190, sy = -205, sa = ap(u, m * .7, .4); ctx.save(); ctx.translate(sx, sy); ctx.rotate(u * .6); ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k / 10 * TAU_, r = k % 2 ? 13 : 32; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg(sa * lerp(.3, .9, luz)); ctx.fill(); ctx.strokeStyle = fg(sa); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(sx, sy, 40 + q * 50, luz * .45 * (1 - q), 2.5); }
  // un pulso que viaja por el camino
  const q = cic_(u, .6), j = Math.floor(q * 40); disco(pts[j][0], pts[j][1], 7, luz);
  } finally { ctx.restore(); }
};

// 4 · Kierkegaard: el monito camina hacia adelante; atrás, el camino ya recorrido se une en puntos claros; adelante todo es niebla con preguntas. En m salen las dos flechas: entender atrás, vivir adelante.
G.f235_kierkegaard = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), suelo = 60, x = lerp(-120, 20, eio(P_(u, .1, d * .95)));
  // el camino recorrido: puntos unidos
  const P = []; for (let i = 0; i < 7; i++) { const px = -260 + i * 40; if (px > x - 20) break; P.push([px, suelo - 30 - Math.sin(i * 1.9) * 40 - hash(i, 2) * 30]); }
  P.forEach(([px, py], i) => { disco(px, py, 7, a); if (i) linea(P[i - 1][0], P[i - 1][1], px, py, a * .8, 3.5); });
  if (P.length) linea(P[P.length - 1][0], P[P.length - 1][1], x - 10, suelo - 70, a * .4, 2.5, [5, 7]);
  linea(-260, suelo, x, suelo, a, 4); linea(x, suelo, 260, suelo, a * .4, 3, [8, 10]);
  // la niebla de adelante
  for (let k = 0; k < 5; k++) { const fx = 80 + k * 40 + Math.sin(u * 1.2 + k) * 14, fy = suelo - 60 - (k % 3) * 45; ctx.save(); ctx.beginPath(); ctx.ellipse(fx, fy, 60, 24, 0, 0, TAU_); ctx.fillStyle = fg(.06); ctx.fill(); ctx.restore(); }
  for (let k = 0; k < 3; k++) T('?', 110 + k * 60, suelo - 90 - (k % 2) * 60 + Math.sin(u * 2 + k) * 8, { z: 44, w: 800, a: a * (.35 + .25 * Math.sin(u * 3 + k)) });
  // el que camina
  const paso = Math.sin(u * 9); monito(x, suelo, { s: 1.25, a, inc: .05 * paso });
  // las flechas
  const fa = P_(u, m, m + .4), fb = P_(u, m + .5, m + .9);
  flecha(x - 30, suelo + 60, -230, suelo + 60, fa, .9, 5); mono_('ENTENDER', (x - 230) / 2 - 10, suelo + 100, ap(u, m + .2, .3), 24);
  flecha(x + 30, suelo + 60, 230, suelo + 60, fb, 1, 5); mono_('VIVIR', (x + 230) / 2 + 10, suelo + 100, ap(u, m + .7, .3), 24);
  } finally { ctx.restore(); }
};

// 5 · Freud: una casa con su dueño en la ventana; abajo, un sótano grande y oscuro. En m el sótano se enciende: unos ojos y los hilos que mueven al de arriba.
G.f235_freud = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), suelo = 30, luz = ap(u, m, .45), hilos = P_(u, m + .2, m + .8);
  linea(-260, suelo, 260, suelo, a, 4);
  // la casa
  rr(-110, suelo - 150, 220, 150, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); trazo([[-130, suelo - 145], [0, suelo - 240], [130, suelo - 145]], eo(P_(u, 0, .35)), a, 5);
  rr(-50, suelo - 125, 100, 80, 6); ctx.fillStyle = fg(.08); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // el dueño, que cree que manda
  const mueve = hilos > 0 ? Math.sin(u * 4) : Math.sin(u * 1.5) * .2; monito(0, suelo - 48, { s: .85, a, brazos: .3 + .5 * mueve, inc: .1 * mueve });
  // el sótano
  ctx.save(); ctx.beginPath(); ctx.moveTo(-200, suelo + 20); ctx.lineTo(200, suelo + 20); ctx.lineTo(200, suelo + 220); ctx.lineTo(-200, suelo + 220); ctx.closePath(); ctx.fillStyle = fg(.04 + .1 * luz); ctx.fill(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3.5; ctx.setLineDash([10, 10]); ctx.stroke(); ctx.restore();
  // lo que vive abajo
  const parp = Math.abs(Math.sin(u * 1.3)) > .97 ? .1 : 1;
  for (const s of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.ellipse(s * 70, suelo + 140, 46, 26 * parp, 0, 0, TAU_); ctx.strokeStyle = fg(luz); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); disco(s * 70 + Math.sin(u * .8) * 12, suelo + 140, 14 * parp, luz); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, suelo + 140, 90 + q * 60, luz * .3 * (1 - q), 2.5); }
  // los hilos hacia el de arriba
  if (hilos > 0) [[-14, suelo - 48 - 36], [14, suelo - 48 - 36], [-11, suelo - 48], [11, suelo - 48]].forEach(([x, y], i) => { const x0 = (i % 2 ? 1 : -1) * 70, y0 = suelo + 112; linea(x0, y0, lerp(x0, x, hilos), lerp(y0, y, hilos), .75, 2.5); });
  } finally { ctx.restore(); }
};

// 6 · Kant: arriba el cielo con estrellas que titilan; abajo alguien que mira hacia arriba y en el pecho se le prende otra estrella. En m las dos se unen con líneas de constelación.
G.f235_kant = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), suelo = 240, dentro = ap(u, m * .62, .4), une = P_(u, m * .8, m * .8 + .6);
  linea(-240, suelo, 240, suelo, a * .5, 3);
  const est = (x, y, r, al, g) => { ctx.save(); ctx.translate(x, y); ctx.rotate(g); ctx.beginPath(); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_, rr_ = k % 2 ? r * .38 : r; ctx.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_); } ctx.closePath(); ctx.fillStyle = fg(al); ctx.fill(); ctx.restore(); };
  // el cielo
  const S = []; for (let i = 0; i < 16; i++) S.push([-235 + hash(i, 1) * 470, -215 + hash(i, 2) * 170, 12 + hash(i, 3) * 14]);
  S.forEach(([x, y, r], i) => est(x, y, r * (1 + .25 * Math.sin(u * 3 + i)), a * ap(u, .1 + i * .05, .3) * (.7 + .3 * Math.sin(u * 2.3 + i * 1.7)), u * .3 + i));
  // el que mira hacia arriba
  const px = 0, py = suelo; monito(px, py, { s: 2, a, inc: -.12 + .02 * Math.sin(u * 1.5) });
  // la estrella de adentro
  const cx = px + 12, cy = py - 2 * 46; if (dentro > 0) { est(cx, cy, 22 * (1 + .1 * Math.sin(u * 5)), dentro, -u * .5); for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(cx, cy, 24 + q * 40, dentro * .45 * (1 - q), 2.5); } }
  // la constelación que las une
  if (une > 0) { const sel = [3, 7, 11]; sel.forEach((i, k) => { const [x, y] = S[i], t = clamp(une * 1.5 - k * .25); linea(cx, cy, lerp(cx, x, t), lerp(cy, y, t), .55, 2.5, [6, 8]); if (t >= 1) aro(x, y, 22, .6, 2.5); }); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f235_socrates: [['escaner', .1, .3], ['ojo', 'm', .35]],
  f235_rousseau: [['cremallera', .2, .3], ['cierre_metal', 'm', .4]],
  f235_pascal: [['latido', .1, .35], ['campanilla', 'm', .35]],
  f235_kierkegaard: [['pasos', .1, .3], ['whoosh', 'm', .3]],
  f235_freud: [['puerta', .1, .3], ['ojo', 'm', .4]],
  f235_kant: [['campanilla', .1, .3], ['ascenso', .78, .35]],
});
