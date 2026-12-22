// Gráficos de «7 palabras que usas sin saber su historia» (serie filosofía, bloque D, 12 dic 2026).

const f245_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f245_estrella = (x, y, r, giro, al, relleno = .85) => { ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.beginPath(); for (let j = 0; j < 10; j++) { const g = -Math.PI / 2 + j / 10 * TAU_, rr2 = j % 2 ? r * .45 : r; ctx.lineTo(Math.cos(g) * rr2, Math.sin(g) * rr2); } ctx.closePath(); ctx.fillStyle = fg(relleno * al); ctx.fill(); f245_tr(al, 3.5); ctx.restore(); };

// 1 · Entusiasmo: un monito grande; en su pecho se enciende un pequeño sol (el dios por dentro). En m los rayos le salen por todo el cuerpo y levanta los brazos.
G.f245_entusiasmo = (u, d, m) => {
  const a = ap(u, .05), sol = ap(u, .45, .4), fuera = eio(P_(u, m, m + .6)), S = 2.9, FY = 225;
  mono_('EN + THEOS', 0, -205, a * ap(u, .2), 30);
  // los rayos de fuera (en m)
  const cy = FY - 44 * S;
  if (fuera > 0) for (let i = 0; i < 16; i++) { const g = i / 16 * TAU_ + u * .35, r1 = 70 + 40 * fuera, r2 = r1 + (60 + 25 * Math.sin(u * 6 + i)) * fuera; linea(Math.cos(g) * r1, cy + Math.sin(g) * r1, Math.cos(g) * r2, cy + Math.sin(g) * r2, fuera * .8, 4); }
  { const br = lerp(-.1, 1.1, fuera) + .08 * Math.sin(u * 5); ctx.save(); ctx.translate(0, FY); ctx.scale(S, S);
    disco(0, -74, 15, 1, bg(1)); aro(0, -74, 15, a, 2.2); linea(0, -59, 0, -24, a, 2.2); linea(0, -24, -13, 0, a, 2.2); linea(0, -24, 13, 0, a, 2.2);
    linea(0, -48, -18, -32 - br * 30, a, 2.2); linea(0, -48, 18, -32 - br * 30, a, 2.2); ctx.restore(); }
  // el sol en el pecho
  if (sol > 0) { const r = 19 * sol * (1 + .12 * Math.sin(u * 7)); disco(0, cy, r, sol); for (let i = 0; i < 8; i++) { const g = i / 8 * TAU_ + u * 1.2; linea(Math.cos(g) * (r + 6), cy + Math.sin(g) * (r + 6), Math.cos(g) * (r + 16), cy + Math.sin(g) * (r + 16), sol, 3); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, cy, 30 + q * (40 + fuera * 120), sol * .45 * (1 - q), 3); } }
};

// 2 · Idiota: a la izquierda la ciudad (templo con columnas) y su gente reunida; a la derecha uno solo, de espaldas, metido en su cerco con lo suyo. En m el grupo se une en un aro; él se queda fuera.
G.f245_idiota = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), suelo = 190, une = ap(u, m, .4);
  // el templo
  const TX = -130; ctx.beginPath(); ctx.moveTo(TX - 120, -60); ctx.lineTo(TX, -130); ctx.lineTo(TX + 120, -60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f245_tr(a, 4.5); linea(TX - 120, -48, TX + 120, -48, a, 4.5);
  for (let i = 0; i < 5; i++) linea(TX - 100 + i * 50, -40, TX - 100 + i * 50, 40, a * .8, 5); linea(TX - 125, 48, TX + 125, 48, a, 4.5);
  mono_('POLIS', TX, -82, a * ap(u, .3), 22);
  // la gente que platica
  for (let i = 0; i < 4; i++) { const x = TX - 90 + i * 60; monito(x, suelo, { s: 1.05, a: a * ap(u, .15 + i * .06), brazos: .2 + .35 * Math.sin(u * 4 + i * 1.7) });
    if (i < 3) { const q = cic_(u, .8, i / 3); aro(x + 30, suelo - 105, 10 + q * 12, a * .5 * Math.sin(q * Math.PI), 2.5, -2.4, -.7); } }
  linea(-260, suelo, 30, suelo, a * .5, 3);
  // el aro que los une (en m)
  if (une > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(TX, suelo - 50, 140 + 4 * Math.sin(u * 3), 80, 0, -1.57, -1.57 + TAU_ * eo(une)); f245_tr(une * .8, 4); ctx.restore(); }
  // el que solo ve lo suyo: cerco, de espaldas, encorvado sobre su cajita
  const IX = 175; linea(80, suelo, 265, suelo, a * .5, 3);
  for (let i = 0; i < 6; i++) { const x = 95 + i * 32; linea(x, suelo, x, suelo - 70, a * .7, 3.5); } linea(90, suelo - 55, 270, suelo - 55, a * .7, 3); linea(90, suelo - 25, 270, suelo - 25, a * .7, 3);
  monito(IX, suelo - 4, { s: 1.15, a, inc: .45 + .04 * Math.sin(u * 3), brazos: -.6 });
  rr(IX + 40, suelo - 50, 46, 40, 6); ctx.fillStyle = bg(1); ctx.fill(); f245_tr(a, 4); disco(IX + 63, suelo - 30, 5 + 2 * Math.sin(u * 6), a);
  mono_('IDIOTES', IX, -10, a * ap(u, .5), 24);
  } finally { ctx.restore(); }
};

// 3 · Escuela: un monito cava con la pala bajo el sol. Deja la pala clavada, se sienta y abre un libro; en m el libro suelta chispas: el tiempo libre era para aprender.
G.f245_escuela = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .05), suelo = 180, deja = eio(P_(u, m * .55, m * .8)), lee = ap(u, m, .35);
  linea(-260, suelo, 260, suelo, a * .55, 3);
  mono_('SCHOLÉ', 0, -190, a * ap(u, .3), 26);
  // el sol que cruza
  const sx = lerp(-160, 170, P_(u, 0, d)), sy = -120 - Math.sin(P_(u, 0, d) * Math.PI) * 30; disco(sx, sy, 22, a * .9); for (let i = 0; i < 8; i++) { const g = i / 8 * TAU_ + u * .6; linea(sx + Math.cos(g) * 30, sy + Math.sin(g) * 30, sx + Math.cos(g) * 42, sy + Math.sin(g) * 42, a * .8, 3); }
  // trabajando: cava
  if (deja < 1) { const al = a * (1 - deja), g = Math.sin(u * 6) * .35, px = -80; monito(px, suelo, { s: 1.35, a: al, inc: .2 + g * .3, brazos: -.3 + g });
    ctx.save(); ctx.translate(px + 30, suelo - 60); ctx.rotate(.5 + g); linea(0, -40, 0, 70, al, 5); rr(-14, 70, 28, 30, 4); f245_tr(al, 4); ctx.restore();
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1, k / 3); disco(px + 60 + q * 40, suelo - 10 - Math.sin(q * Math.PI) * 50, 5, al * (1 - q)); } }
  // la pala clavada y el monito sentado con su libro
  if (deja > 0) { const al = a * deja; ctx.save(); ctx.translate(-150, suelo); ctx.rotate(-.12); linea(0, -120, 0, 10, al, 5); linea(-14, -120, 14, -120, al, 5); ctx.restore();
    // la piedra
    ctx.beginPath(); ctx.ellipse(20, suelo - 18, 70, 20, 0, Math.PI, TAU_); f245_tr(al, 4);
    const hx = 20, hy = suelo - 115; disco(hx, hy, 18, 1, bg(1)); aro(hx, hy, 18, al, 5); linea(hx, hy + 18, hx, suelo - 40, al, 5); linea(hx, suelo - 40, hx + 50, suelo - 38, al, 5); linea(hx + 50, suelo - 38, hx + 54, suelo, al, 5);
    linea(hx, hy + 40, hx + 52, hy + 52, al, 4.5);
    // el libro
    const bx = hx + 70, by = hy + 40, ab = eo(ap(u, m - .1, .4)), fl = Math.sin(u * 5) * .1;
    ctx.save(); ctx.translate(bx, by); for (const s of [-1, 1]) { ctx.save(); ctx.scale(s * lerp(.2, 1, ab), 1); ctx.rotate(fl * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(25, -10, 48, -4); ctx.lineTo(48, 32); ctx.quadraticCurveTo(25, 26, 0, 36); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f245_tr(al, 4); ctx.restore(); } ctx.restore();
    if (lee > 0) for (let k = 0; k < 8; k++) { const q = cic_(u, .55, k / 8), g = -Math.PI / 2 + (hash(k, 4) - .5) * 1.6, r = q * 150; f245_estrella(bx + Math.cos(g) * r, by + Math.sin(g) * r, 9 * (1 - q * .5), u + k, lee * (1 - q)); } }
  } finally { ctx.restore(); }
};

// 4 · Trabajo: tres palos caen uno por uno (1, 2, 3) y se amarran arriba: el tripalium. Una cuerda cuelga y se mece.
G.f245_trabajo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), TP = [d * .1, d * .26, d * .42], ata = ap(u, d * .6, .35), AY = -170, suelo = 200;
  linea(-240, suelo, 240, suelo, a * .5, 3);
  const palos = [[-170, suelo], [170, suelo], [20, suelo + 20]];
  palos.forEach(([x, y], i) => { const q = P_(u, TP[i], TP[i] + .35); if (q <= 0) return; const e = back(q), x0 = lerp(x, 0, 0), ang = Math.atan2(AY - y, 0 - x), L = Math.hypot(x, AY - y) * 1.08;
    const ex = x + Math.cos(ang) * L * e, ey = y + Math.sin(ang) * L * e; linea(x, y, ex, ey, a * (i === 2 ? .7 : 1), i === 2 ? 6 : 8);
    // el número que salta
    const nq = entre(u, TP[i], TP[i] + .9); if (nq > 0) T(String(i + 1), x * .6 + (i === 2 ? 90 : 0), 120 - (u - TP[i]) * 40, { z: 64, w: 800, a: nq }); });
  // la amarra arriba
  if (ata > 0) { for (let k = 0; k < 4; k++) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, AY + 12 + k * 9, 22 * eo(ata), 6, .15 * Math.sin(u * 3 + k), 0, TAU_); f245_tr(ata, 3.5); ctx.restore(); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, AY + 20, 40 + q * 70, ata * .4 * (1 - q), 3); } }
  mono_('TRI + PALIUM', 0, 250, a * ap(u, TP[2] + .3), 28);
  } finally { ctx.restore(); }
};

// 5 · Candidato: entre dos monitos grises, uno con toga se va poniendo blanco (con destellos). En m aparece la palabra: CANDIDUS.
G.f245_candidato = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), suelo = 185, bl = eio(P_(u, .4, m)), pal = ap(u, m, .35), S = 2.1;
  linea(-250, suelo, 250, suelo, a * .5, 3);
  for (const s of [-1, 1]) monito(s * 140, suelo, { s: 1.45, a: a * .35, brazos: .1 * Math.sin(u * 3 + s) });
  // la toga (detrás de los brazos)
  ctx.save(); ctx.translate(0, suelo); ctx.scale(S, S);
  ctx.beginPath(); ctx.moveTo(-16, -56); ctx.quadraticCurveTo(0, -62, 16, -56); ctx.lineTo(24, -2); ctx.quadraticCurveTo(0, 4, -24, -2); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(lerp(.04, .38, bl) * a); ctx.fill(); f245_tr(a, 2.6);
  ctx.beginPath(); ctx.moveTo(-14, -56); ctx.quadraticCurveTo(8, -34, 22, -8); f245_tr(a * .9, 2); ctx.beginPath(); ctx.moveTo(-4, -58); ctx.quadraticCurveTo(14, -40, 24, -20); f245_tr(a * .6, 1.6);
  disco(0, -74, 14, 1, bg(1)); aro(0, -74, 14, a, 2.4); linea(0, -48, -20, -30 - .3 * 30, a, 4.5); const br = lerp(0, 1, pal) + .1 * Math.sin(u * 4); linea(0, -48, 20, -32 - br * 30, a, 4.5);
  ctx.restore();
  // destellos del blanco
  for (let k = 0; k < 5; k++) { const q = cic_(u, .9, k / 5), g = hash(k, 2) * TAU_, x = Math.cos(g) * (70 + q * 40), y = suelo - 70 + Math.sin(g) * (90 + q * 40), s = 10 * Math.sin(q * Math.PI) * bl; linea(x - s, y, x + s, y, bl, 3); linea(x, y - s, x, y + s, bl, 3); }
  // la palabra
  if (pal > 0) { mono_('CANDIDUS', 0, -140 - (1 - pal) * 14, pal, 30); mono_('= BLANCO', 0, -100, pal * .7 * ap(u, m + .4), 24); }
  } finally { ctx.restore(); }
};

// 6 · Desastre: una estrella brilla sobre una casita. En m la estrella se parte en dos y cae con su cola: «des-astro», mala estrella.
G.f245_desastre = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), parte = P_(u, m, m + 1.3), cae = ei(parte), SX = 0, SY = -115, suelo = 165;
  mono_('DES + ASTRO', 0, 202, a * ap(u, .3), 28);
  // la casita
  ctx.beginPath(); ctx.moveTo(-70, suelo); ctx.lineTo(-70, suelo - 80); ctx.lineTo(0, suelo - 130); ctx.lineTo(70, suelo - 80); ctx.lineTo(70, suelo); f245_tr(a, 4.5); rr(-16, suelo - 50, 32, 50, 4); f245_tr(a * .8, 3.5); disco(40, suelo - 70, 9, a * (.4 + .3 * Math.sin(u * 3)));
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // la estrella entera, que late
  if (parte <= 0) { const r = 60 * (1 + .06 * Math.sin(u * 4)); for (let i = 0; i < 10; i++) { const g = i / 10 * TAU_ + u * .3, r2 = 90 + 8 * Math.sin(u * 5 + i); linea(SX + Math.cos(g) * 75, SY + Math.sin(g) * 75, SX + Math.cos(g) * r2, SY + Math.sin(g) * r2, a * .7, 3); } f245_estrella(SX, SY, r, Math.sin(u) * .1, a, .2); }
  else { // se parte y cae: dos mitades con su cola
    for (const s of [-1, 1]) { const x = SX + s * (10 + cae * 140), y = SY + cae * 190, rot = s * cae * 2.4;
      for (let k = 1; k < 6; k++) disco(x - s * k * 14 * cae, y - k * 22 * cae, 6 - k * .8, (1 - k / 6) * .7);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.rect(s < 0 ? -80 : 0, -80, 80, 160); ctx.clip(); f245_estrella(0, 0, 60, 0, 1 - parte * .4, .2); ctx.restore(); }
    // la grieta
    linea(SX - 4, SY - 60, SX + 6, SY + 60, (1 - parte) * 1, 3); }
  } finally { ctx.restore(); }
};

// 7 · Crisis: un camino que se parte en dos. El monito llega a la bifurcación y una línea separa los caminos. En m elige uno: ese se enciende con flecha y el otro se apaga.
G.f245_crisis = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), llega = eio(P_(u, .15, m * .75)), sep = P_(u, m * .6, m), elige = ap(u, m, .35), sigue = eio(P_(u, m + .2, d));
  const F = [0, 40], L = [-210, -190], R = [210, -190], B = [0, 250];
  const camino = (p0, p1, al, lw = 5) => { const nx = p1[1] - p0[1], ny = -(p1[0] - p0[0]), n = Math.hypot(nx, ny), ox = nx / n * 26, oy = ny / n * 26; linea(p0[0] - ox, p0[1] - oy, p1[0] - ox, p1[1] - oy, al, lw); linea(p0[0] + ox, p0[1] + oy, p1[0] + ox, p1[1] + oy, al, lw); };
  camino(B, F, a);
  camino(F, L, a * (1 - elige * .75), 5); camino(F, R, a, 5);
  if (elige > 0) { ctx.save(); ctx.setLineDash([10, 12]); linea(F[0], F[1], L[0], L[1], (1 - elige) * .6, 3); ctx.restore(); flecha(F[0] + 30, F[1] - 50, R[0] - 20, R[1] + 30, eo(elige), elige, 6); }
  // la línea que separa
  if (sep > 0) linea(0, F[1] - 10, 0, lerp(F[1] - 10, -230, eo(sep)), a * (1 - elige * .5), 4, [12, 10]);
  // el monito
  const px = lerp(0, 150, sigue), py = lerp(lerp(B[1] - 10, F[1] + 30, llega), -120, sigue);
  monito(px, py, { s: 1.15, a, brazos: llega < 1 ? .2 * Math.sin(u * 8) : .3 + .2 * Math.sin(u * 3) });
  if (llega >= 1 && elige < 1) { const q = cic_(u, 1.2); T('?', px + 6 + (q < .5 ? -60 : 60), py - 140, { z: 46, w: 800, a: .8 * Math.sin(q * Math.PI * 2) ** 2 * (1 - elige) }); }
  mono_('KRÍSIS', -150, 120, a * ap(u, .4), 28);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f245_entusiasmo: [['chispa', .15, .3], ['ascenso', 'm', .35]],
  f245_idiota: [['pasos', .2, .25], ['campanilla', 'm', .3]],
  f245_escuela: [['golpe', .2, .25], ['pagina', .55, .35], ['campanilla', 'm', .3]],
  f245_trabajo: [['golpe', .12, .35], ['golpe', .28, .35], ['golpe', .44, .35], ['cuerda', .62, .3]],
  f245_candidato: [['papel', .1, .3], ['campanilla', .5, .3], ['sello', 'm', .3]],
  f245_desastre: [['campanilla', .05, .3], ['cristal', 'm', .35], ['caida', .8, .3]],
  f245_crisis: [['pasos', .1, .3], ['rasgar', .45, .3], ['acierto', 'm', .3]],
});
