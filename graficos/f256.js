// Gráficos de «6 lecciones de El principito que te cambian la mente» (serie filosofía, bloque D, 12 dic 2026). Fuente: Antoine de Saint-Exupéry, El principito (1943), caps. 1, 12, 13, 21 y 20–21.

const f256_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// el contorno del «sombrero» (la boa que se comió un elefante)
const f256_boa = () => { ctx.beginPath(); ctx.moveTo(-270, 130); ctx.bezierCurveTo(-210, 126, -170, -100, -50, -118); ctx.bezierCurveTo(60, -134, 120, 40, 165, 100); ctx.bezierCurveTo(185, 124, 215, 128, 240, 130); ctx.closePath(); };
// elefante de perfil (mira a la derecha), centrado en (0, 0)
const f256_elefante = (al, lw = 4, dash) => { if (al <= .003) return; ctx.save(); if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.ellipse(-20, 10, 105, 62, 0, 0, TAU_); f256_tr(al, lw);
  ctx.beginPath(); ctx.arc(90, -20, 42, 0, TAU_); f256_tr(al, lw);
  ctx.beginPath(); ctx.ellipse(70, -12, 22, 34, -.2, 0, TAU_); f256_tr(al * .8, lw * .8);
  ctx.beginPath(); ctx.moveTo(126, -8); ctx.bezierCurveTo(150, 20, 140, 60, 150, 84); f256_tr(al, lw);
  for (const x of [-95, -60, 20, 55]) linea(x, 60, x, 92, al, lw);
  ctx.restore(); disco(104, -30, 5, al); };
// una rosa chica: tallo, dos hojas y la flor en copa
const f256_rosa = (x, y, s, al, abre = 1) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  linea(0, 0, 0, -70, al, 4); ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(-26, -40, -30, -56); ctx.quadraticCurveTo(-10, -50, 0, -30); f256_tr(al, 3);
  ctx.beginPath(); ctx.moveTo(0, -42); ctx.quadraticCurveTo(24, -50, 28, -66); ctx.quadraticCurveTo(8, -62, 0, -42); f256_tr(al, 3);
  const k = .6 + .4 * abre; ctx.beginPath(); ctx.moveTo(-24 * k, -98); ctx.quadraticCurveTo(-26 * k, -70, 0, -68); ctx.quadraticCurveTo(26 * k, -70, 24 * k, -98); ctx.quadraticCurveTo(12, -88, 0, -104); ctx.quadraticCurveTo(-12, -88, -24 * k, -98); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * al); ctx.fill(); f256_tr(al, 3.5);
  ctx.beginPath(); ctx.moveTo(-10, -86); ctx.quadraticCurveTo(0, -76, 10, -86); f256_tr(al * .7, 2.5); ctx.restore(); };
// estrellita de cinco picos
const f256_estrella = (x, y, r, al, giro = 0) => { if (al <= .003) return; ctx.beginPath(); for (let i = 0; i < 10; i++) { const g = giro - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(g) * q, y + Math.sin(g) * q); } ctx.closePath(); ctx.fillStyle = fg(al * .35); ctx.fill(); f256_tr(al, 2.5); };

// 1 · El sombrero: se traza el «sombrero»; al decir «elefante» se adivina el elefante adentro (punteado); con «sombrero» se apaga y un adulto pone «?». En m (nunca entienden solos) el niño tiene que dibujar el interior: el elefante se enciende entero, como en el dibujo número 2.
G.f256_sombrero = (u, d, m) => {
  ctx.save(); ctx.translate(-30, 10); ctx.scale(1.05, 1.05); try {
  const a = ap(u, .05), traza = eio(P_(u, .05, 1.5)), ele = entre(u, 1.8, 3.3, .3), adulto = ap(u, 3.4, .3), expl = ap(u, m, .45), resp = 1 + .02 * Math.sin(u * 3);
  // el contorno, que se va trazando (puntos de la curva)
  { const pts = []; const B = (p0, p1, p2, p3, t) => { const s = 1 - t; return [s * s * s * p0[0] + 3 * s * s * t * p1[0] + 3 * s * t * t * p2[0] + t * t * t * p3[0], s * s * s * p0[1] + 3 * s * s * t * p1[1] + 3 * s * t * t * p2[1] + t * t * t * p3[1]]; };
    const C = [[[-270, 130], [-210, 126], [-170, -100], [-50, -118]], [[-50, -118], [60, -134], [120, 40], [165, 100]], [[165, 100], [185, 124], [215, 128], [240, 130]]];
    for (const c of C) for (let i = 0; i <= 20; i++) pts.push(B(...c, i / 20)); pts.push([-270, 130]);
    if (expl > 0) { ctx.save(); f256_boa(); ctx.fillStyle = fg(.07 * expl); ctx.fill(); ctx.restore(); }
    trazo(pts, traza, a, 5.5); disco(-252, 124, 4, a * traza); }
  // el elefante adentro
  ctx.save(); f256_boa(); ctx.clip(); ctx.translate(-30, 20); ctx.scale(resp, resp);
  f256_elefante(ele * .6, 3, [8, 9]); f256_elefante(expl, 4.5);
  if (expl > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3); linea(-260, lerp(-110, 120, q), 220, lerp(-110, 120, q), expl * .25 * Math.sin(q * Math.PI), 2); }
  ctx.restore();
  // la cinta del sombrero, mientras los grandes solo ven sombrero
  { const cin = adulto * (1 - expl); if (cin > 0) { ctx.save(); f256_boa(); ctx.clip(); rr(-200, 48, 330, 26, 4); ctx.fillStyle = fg(.3 * cin); ctx.fill(); ctx.restore(); } }
  // el adulto con su «?»
  if (adulto > 0) { const x = 230, y = 250; monito(x, y, { s: 1.25, a: adulto, inc: -.05 + .04 * Math.sin(u * 2) });
    T('?', x, y - 160 + Math.sin(u * 4) * 5, { z: 64 * (1 + .25 * expl), w: 800, a: adulto * (1 - expl * .2) }); }
  } finally { ctx.restore(); }
};

// 2 · El bebedor: un monito encorvado con su botella, dentro de una flecha circular que se va cerrando: BEBE → VERGÜENZA → BEBE. En m el círculo se cierra y gira cada vez más rápido.
G.f256_bebedor = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), R = 190, cierra = eio(P_(u, .2, m)), giro = u * .6 + Math.max(0, u - m) ** 2 * 1.3, enc = ap(u, m, .35);
  // la flecha circular (dos arcos con punta, que giran)
  for (let s = 0; s < 2; s++) { const a0 = giro + s * Math.PI + .25, a1 = a0 + (Math.PI - .5) * cierra; aro(0, 0, R, a, lerp(5, 7, enc), a0, a1);
    if (cierra > .05) { const px = Math.cos(a1) * R, py = Math.sin(a1) * R, t = a1 + Math.PI / 2; linea(px, py, px - Math.cos(t - .5) * 26, py - Math.sin(t - .5) * 26, a, 6); linea(px, py, px - Math.cos(t + .5) * 26, py - Math.sin(t + .5) * 26, a, 6); } }
  if (enc > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(0, 0, R + 10 + q * 50, enc * .35 * (1 - q), 3); }
  // letreros arriba y abajo
  mono_('BEBE', 0, -R - 38, a * ap(u, .5), 26); mono_('VERGÜENZA', 0, R + 38, a * ap(u, 1.3), 26);
  // el monito sentado, cabeza agachada, con su botella
  ctx.save(); ctx.translate(0, -30); ctx.scale(1.65, 1.65);
  { const y = 70, inc = .12 + .05 * Math.sin(u * 1.6); ctx.save(); ctx.translate(-20, y); ctx.rotate(inc);
    disco(0, -102, 18, a); linea(0, -84, 0, -36, a, 5); linea(0, -36, 34, -36, a, 5); linea(34, -36, 34, 0, a, 5); linea(0, -70, 30, -56, a, 5); ctx.restore();
    linea(-70, y, 70, y, a * .5, 3);
    // la botella que sube a la boca y baja
    const sube = .5 + .5 * Math.sin(u * 2.2), bx = 60, by = y - 40 - sube * 40, rot = -.3 - sube * .7; ctx.save(); ctx.translate(bx, by); ctx.rotate(rot); rr(-13, -40, 26, 56, 7); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); f256_tr(a, 4); rr(-6, -60, 12, 22, 3); f256_tr(a, 3.5); ctx.restore(); }
  ctx.restore();
  } finally { ctx.restore(); }
};

// 3 · El hombre de negocios: un escritorio y un monito que anota; cada estrella del cielo tiene una línea que la «ata» a su libreta, y el número corre. En m las líneas se rompen, las estrellas siguen brillando libres y el número se tacha.
G.f256_negocios = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), suelta = eio(P_(u, m, m + .6)), N = 11, LX = 50, LY = 110;
  // estrellas
  for (let i = 0; i < N; i++) { const x = -230 + hash(i, 1) * 460, y = -230 + hash(i, 2) * 170, t0 = .2 + i * (m * .7 / N), at = ap(u, t0, .2), tw = .7 + .3 * Math.sin(u * 3 + i * 2),
      fx = x + suelta * Math.sin(u * .8 + i) * 18, fy = y - suelta * (10 + 8 * Math.sin(u + i));
    f256_estrella(fx, fy, 16 + hash(i, 3) * 8, a * tw, u * .3 + i);
    if (at > 0) { const lp = 1 - suelta; if (lp > 0) linea(LX, LY - 20, lerp(LX, fx, at * lp), lerp(LY - 20, fy, at * lp), a * .35 * lp, 2, [6, 8]); } }
  // el escritorio y el monito
  linea(-150, 200, 200, 200, a, 5); linea(-120, 200, -120, 250, a, 4); linea(170, 200, 170, 250, a, 4);
  monito(-110, 200, { s: 1.35, a, inc: .06, brazos: .25 + .1 * Math.sin(u * 9) * (1 - suelta) });
  // la libreta con el número que corre
  rr(LX - 110, LY - 20, 220, 90, 8); ctx.fillStyle = bg(1); ctx.fill(); f256_tr(a, 4);
  const n = Math.round(cuenta(u, .3, m, 501622731)), s = n.toLocaleString('en-US');
  T(s, LX, LY + 25, { f: 'mono', z: 26, w: 700, a });
  linea(-60, LY + 60, -60 + 40 * Math.sin(u * 9) * (1 - suelta), LY + 50, a * .6 * (1 - suelta), 3);
  tache(LX, LY + 25, 50, P_(u, m + .35, m + .7), a, 6);
  } finally { ctx.restore(); }
};

// 4 · Domesticar: el principito y el zorro; una cuerda se tiende entre los dos (crear lazos). En m, al centro de la cuerda se anuda un ∞ (para siempre) que late.
G.f256_domesticar = (u, d, m) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), GY = 190, lazo = eio(P_(u, .3, m * .9)), nudo = eo(P_(u, m, m + .7)), lat = 1 + .06 * Math.sin(u * 5) * nudo;
  linea(-220, GY, 220, GY, a * .4, 3);
  // el principito (con su bufanda)
  { const x = -175; monito(x, GY, { s: 1.5, a, brazos: .45 }); const w = Math.sin(u * 3) * 8; trazo([[x + 4, GY - 85], [x + 40, GY - 92 + w], [x + 70, GY - 80 - w]], a, a, 4); }
  // el zorro sentado
  { const x = 170, y = GY; ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-40, -70, -5, -95); ctx.quadraticCurveTo(30, -70, 30, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f256_tr(a, 4.5);
    const cola = Math.sin(u * 2.5) * 10; ctx.beginPath(); ctx.moveTo(28, -8); ctx.quadraticCurveTo(90, -10 + cola, 80, -60 + cola); ctx.quadraticCurveTo(60, -20, 26, -24); f256_tr(a, 4);
    ctx.beginPath(); ctx.moveTo(-28, -118); ctx.lineTo(-46, -170); ctx.lineTo(-16, -138); ctx.lineTo(16, -138); ctx.lineTo(42, -170); ctx.lineTo(28, -118); ctx.quadraticCurveTo(10, -78, 0, -80); ctx.quadraticCurveTo(-10, -78, -28, -118); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f256_tr(a, 4.5);
    disco(-12, -118, 4, a); disco(12, -118, 4, a); disco(0, -86, 5, a); ctx.restore(); }
  // la cuerda
  { const x0 = -140, y0 = GY - 70, x1 = 140, y1 = GY - 80, sag = 50 * (1 - nudo * .6) + Math.sin(u * 2) * 6, pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag]); }
    trazo(pts, lazo, a, lerp(3.5, 5, nudo));
    if (nudo > 0) { const cx = 0, cy = lerp(y0, y1, .5) + sag - 10, inf = []; for (let i = 0; i <= 60; i++) { const g = i / 60 * TAU_, den = 1 + Math.sin(g) ** 2; inf.push([cx + 60 * lat * Math.cos(g) / den, cy + 60 * lat * Math.sin(g) * Math.cos(g) / den]); }
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 72, 40, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.restore(); trazo(inf, nudo, 1, 7);
      for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(cx, cy, 70 + q * 60, nudo * .3 * (1 - q), 2.5); } } }
  } finally { ctx.restore(); }
};

// 5 · Lo esencial: un ojo grande mira un campo de puntos sueltos y no ve nada. En m el ojo se cierra, abajo late un corazón y sus rayos unen los puntos: aparece una figura (un zorro).
G.f256_esencial = (u, d, m) => {
  ctx.save(); ctx.translate(10, -10); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), cierra = eio(P_(u, m - .1, m + .3)), une = eio(P_(u, m + .2, d - .2)), late = 1 + .1 * Math.max(0, Math.sin(u * 7)) * ap(u, .3);
  // puntos sueltos (las «estrellas» de lo esencial) que forman un zorro sentado cuando se unen
  const Z = [[-70, 40], [-60, -40], [-35, -80], [-55, -130], [-20, -100], [20, -100], [55, -130], [35, -80], [60, -40], [70, 40], [120, 20], [140, -30]];
  const OX = 60, OY = 20;
  Z.forEach(([x, y], i) => { const tw = .55 + .45 * Math.sin(u * 3 + i * 1.7); disco(OX + x, OY + y, 6 + 2 * une, a * tw * lerp(.6, 1, une)); });
  if (une > 0) { const ruta = [...Z.slice(0, 10).map(([x, y]) => [OX + x, OY + y])]; trazo(ruta, une, une, 3.5); trazo([[OX + 70, OY + 40], [OX + 120, OY + 20], [OX + 140, OY - 30]], une, une, 3.5); trazo([[OX - 70, OY + 40], [OX + 70, OY + 40]], une, une * .6, 3); }
  // el ojo (izquierda arriba) que barre con su mirada
  { const EX = -130, EY = -60, w = 60, ab = 1 - cierra, h = 40 * ab + 2;
    ctx.beginPath(); ctx.moveTo(EX - w, EY); ctx.quadraticCurveTo(EX, EY - h * 2, EX + w, EY); ctx.quadraticCurveTo(EX, EY + h * 2, EX - w, EY); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f256_tr(a, 5);
    if (ab > .1) { ctx.save(); ctx.beginPath(); ctx.moveTo(EX - w, EY); ctx.quadraticCurveTo(EX, EY - h * 2, EX + w, EY); ctx.quadraticCurveTo(EX, EY + h * 2, EX - w, EY); ctx.clip(); const px = EX + 14 * Math.sin(u * 1.8); aro(px, EY, 24, a, 4); disco(px, EY, 11, a); ctx.restore(); }
    // la mirada: un cono que barre y no encuentra
    const sw = Math.sin(u * 1.8) * .35, al = a * ab * .25; for (const s of [-1, 1]) linea(EX + w, EY, EX + w + Math.cos(sw + s * .25) * 210, EY + Math.sin(sw + s * .25) * 210, al, 2, [6, 10]);
    if (cierra > .6) for (let i = 0; i < 5; i++) linea(EX - 40 + i * 20, EY + 4, EX - 44 + i * 22, EY + 18, a * .6, 3); }
  // el corazón abajo a la izquierda
  { const HX = -130, HY = 140, hs = 1.05 * late; ctx.save(); ctx.translate(HX, HY); ctx.scale(hs, hs); ctx.beginPath(); ctx.moveTo(0, 50); ctx.bezierCurveTo(-75, 0, -50, -62, 0, -25); ctx.bezierCurveTo(50, -62, 75, 0, 0, 50); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * cierra); ctx.fill(); f256_tr(a, 5); ctx.restore();
    if (cierra > 0) for (let k = 0; k < 4; k++) { const q = cic_(u, .9, k / 4), [tx, ty] = Z[(k * 3) % Z.length]; disco(lerp(HX + 30, OX + tx, eo(q)), lerp(HY - 10, OY + ty, eo(q)), 5, cierra * Math.sin(q * Math.PI)); } }
  } finally { ctx.restore(); }
};

// 6 · Tu rosa: hileras de rosas iguales (el jardín de cinco mil). En m las demás se apagan y la del frente crece bajo su campana de cristal; un reloj le da vuelta y le caen gotas de agua.
G.f256_rosa = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), suya = eio(P_(u, m, m + .7)), apaga = 1 - .75 * suya;
  // el jardín: tres hileras de rosas iguales
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { if (r === 2 && c === 4) continue; const x = -240 + c * 60 + (r % 2) * 30, y = -60 + r * 75, s = .5 + r * .08, at = ap(u, .1 + (r * 9 + c) * .035, .2);
    f256_rosa(x, y + Math.sin(u * 2 + c + r) * 2, s, a * at * apaga * (.5 + r * .2)); }
  // la suya
  { const x = lerp(0, 0, suya), y = lerp(90, 200, suya), s = lerp(.66, 1.9, suya); f256_rosa(x, y, s, a);
    if (suya > 0) { const cy = y - 105, R = 125 * suya; ctx.beginPath(); ctx.moveTo(-R * .75, y + 5); ctx.lineTo(-R * .75, cy); ctx.arc(0, cy, R * .75, Math.PI, 0); ctx.lineTo(R * .75, y + 5); f256_tr(suya * .8, 4); linea(-R * .95, y + 8, R * .95, y + 8, suya, 5);
      // reflejo en el vidrio
      ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R * .62, Math.PI * 1.15, Math.PI * 1.4); f256_tr(suya * .5, 3); ctx.restore();
      // el reloj que le da vueltas (el tiempo que perdiste)
      aro(0, cy, R * 1.05, suya * .35, 3, 0, TAU_, [4, 10]); const g = u * 1.4; disco(Math.cos(g) * R * 1.05, cy + Math.sin(g) * R * 1.05, 8, suya);
      // gotas
      for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3), gx = -40 + k * 40; ctx.save(); ctx.translate(gx, lerp(cy - R * .9 - 60, cy - R * .2, q)); ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(9, 2, 0, 6); ctx.quadraticCurveTo(-9, 2, 0, -12); ctx.fillStyle = fg(suya * .6 * (1 - q)); ctx.fill(); ctx.restore(); } } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f256_sombrero: [['papel', .02, .25], ['escaner', 'm', .3]],
  f256_bebedor: [['gota', .25, .3], ['vuelta', 'm', .3]],
  f256_negocios: [['contador', .15, .25], ['tachar', 'm', .35]],
  f256_domesticar: [['cuerda', .1, .3], ['campanilla', 'm', .3]],
  f256_esencial: [['ojo', .05, .25], ['latido', 'm', .35]],
  f256_rosa: [['viento', .05, .2], ['cristal', 'm', .3], ['gota', .8, .25]],
});
