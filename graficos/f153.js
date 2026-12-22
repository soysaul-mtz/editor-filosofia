// Gráficos de «Las 7 falacias que NO conoces» (serie filosofía, bloque C, f153).

// globo de diálogo con renglones; cola hacia (tx, ty)
const f153_globo = (x, y, w, h, a, tx, ty, ola = 0, lin = 3) => {
  if (a <= .003) return;
  ctx.save(); ctx.beginPath();
  if (!ola) { ctx.roundRect(x - w / 2, y - h / 2, w, h, 18); }
  else { const N = 40; for (let i = 0; i <= N; i++) { const q = i / N, an = q * TAU_, r = 1 + ola * Math.sin(an * 7 + u153 * 6) * .06; const px = x + Math.cos(an) * w * .55 * r, py = y + Math.sin(an) * h * .6 * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); }
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  trazo([[x - 18, y + h / 2 - 2], [tx, ty], [x + 12, y + h / 2 - 2]], 1, a, 4);
  for (let i = 0; i < lin; i++) { const ww = (w - 60) * (i === lin - 1 ? .6 : 1); if (!ola) linea(x - (w - 60) / 2, y - h / 2 + 28 + i * 22, x - (w - 60) / 2 + ww, y - h / 2 + 28 + i * 22, a * .7, 4); else { const pts = []; for (let k = 0; k <= 12; k++) { const xx = x - (w - 60) / 2 + ww * k / 12; pts.push([xx, y - h / 2 + 30 + i * 22 + (k % 2 ? 7 : -7)]); } trazo(pts, 1, a * .7, 3); } }
};
let u153 = 0;

// 1 · Hombre de paja: en vez de pelear con la persona real, el atacante le pega a un muñeco de paja que él mismo armó.
G.f153_paja = (u, d) => {
  u153 = u; ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), base = 200, golpe = d * .62, roto = P_(u, golpe, golpe + 1.2), sx = 20;
  linea(-250, base, 250, base, a * .45, 3);
  // la persona real y lo que de verdad dijo
  monito(190, base, { s: 1.45, a });
  f153_globo(165, -30, 170, 96, a * ap(u, .2), 185, 60, 0, 3);
  // la copia deformada (lo que el atacante dice que dijo)
  const af = ap(u, .9, .35) * (1 - eio(P_(u, golpe, golpe + .4)));
  if (af > 0) { linea(80, -30, -10, -95, af * .5, 3, [8, 9]); f153_globo(-70, -125, 150, 88, af, sx, -20, 1, 3); }
  // el muñeco de paja: sube del suelo
  const ent = eo(P_(u, .3, .85)), sy = (1 - ent) * 60, as = ent;
  if (roto <= 0) {
    ctx.save(); ctx.translate(sx, sy + Math.sin(u * 3) * 2); ctx.rotate(Math.sin(u * 2.3) * .03);
    linea(0, base, 0, base - 205, as, 5);
    linea(-75, base - 150, 75, base - 150, as, 5);
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) linea(s * 75, base - 150, s * (88 + k * 3), base - 162 + k * 8, as * .7, 2.5);
    ctx.beginPath(); ctx.moveTo(-26, base - 150); ctx.lineTo(26, base - 150); ctx.lineTo(40, base - 70); ctx.lineTo(-40, base - 70); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * as); ctx.fill(); ctx.strokeStyle = fg(as); ctx.lineWidth = 4.5; ctx.stroke();
    for (let k = 0; k < 7; k++) linea(-36 + k * 12, base - 70, -40 + k * 13, base - 50 + (k % 2) * 8, as * .7, 2.5);
    disco(0, base - 196, 28, 1, bg(1)); aro(0, base - 196, 28, as, 4.5);
    tache(-10, base - 200, 5, 1, as, 3); tache(10, base - 200, 5, 1, as, 3);
    for (let k = 0; k < 6; k++) { const an = -2.6 + k * .26; linea(Math.cos(an) * 26, base - 196 + Math.sin(an) * 26, Math.cos(an) * 40, base - 196 + Math.sin(an) * 40, as * .7, 2.5); }
    ctx.restore();
  } else {
    // se deshace en pajas que vuelan y caen
    for (let i = 0; i < 26; i++) {
      const t = roto * 1.2, ox = (hash(i, 1) - .5) * 80, oy = base - 60 - hash(i, 2) * 150, vx = 40 + hash(i, 3) * 160, vy = -120 - hash(i, 4) * 120;
      let x = sx + ox + vx * t, y = oy + vy * t + 360 * t * t; if (y > base - 4) y = base - 4;
      const an = hash(i, 5) * 6 + t * (hash(i, 6) * 8 - 4) + (y >= base - 4 ? 0 : 0), L = 16 + hash(i, 7) * 18;
      linea(x - Math.cos(an) * L / 2, y - Math.sin(an) * L / 2, x + Math.cos(an) * L / 2, y + Math.sin(an) * L / 2, a * .85, 3);
    }
    for (let k = 0; k < 10; k++) { const an = k / 10 * TAU_, q = eo(P_(u, golpe, golpe + .35)), r1 = 30 + 60 * q, r2 = 50 + 90 * q; linea(sx + Math.cos(an) * r1, base - 120 + Math.sin(an) * r1, sx + Math.cos(an) * r2, base - 120 + Math.sin(an) * r2, (1 - q) * a, 4); }
  }
  // el atacante: se lanza y golpea al muñeco
  const lunge = Math.sin(clamp(P_(u, golpe - .25, golpe + .3)) * Math.PI), bx = -200 + lunge * 50, bounce = Math.sin(u * 5) * 3;
  ctx.save(); ctx.translate(bx, base); ctx.scale(1.45, 1.45);
  disco(4 + lunge * 6, -74 + bounce * .3, 15, a); linea(0, -58, 2 + lunge * 6, -24, a, 5); linea(2, -24, -12, 0, a, 5); linea(2, -24, 15, 0, a, 5);
  const reach = lerp(18, 72, lunge); linea(2 + lunge * 4, -48, reach, -52 - lunge * 6 + bounce * .5, a, 5); disco(reach, -52 - lunge * 6 + bounce * .5, 6, a);
  linea(2 + lunge * 4, -48, -16, -30 + bounce, a, 5);
  ctx.restore();
  // la persona real ni se entera: su globo sigue entero y late
  if (roto > 0) aro(165, -30, 110 + 18 * cic_(u, .9), .5 * (1 - cic_(u, .9)) * a, 3);
  } finally { ctx.restore(); }
};

// 2 · Ad hominem: el argumento queda intacto; las flechas van contra la persona.
G.f153_hominem = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), base = 210, px = 150, hx = px, hy = base - 74 * 1.5;
  linea(-250, base, 250, base, a * .4, 3);
  // el argumento: globo con su diana punteada (a donde debería ir la respuesta)
  const gx = -100, gy = -70; f153_globo(gx, gy, 210, 120, a, px - 40, base - 150, 0, 4);
  aro(gx, gy, 140, a * .45, 3, u * .4, u * .4 + TAU_, [10, 14]);
  mono_('ARGUMENTO', gx, gy + 100, a * .9, 22);
  // la persona: se encoge con cada golpe
  const hits = [d * .3, d * .48, d * .64]; let flin = 0; for (const h of hits) flin += Math.sin(P_(u, h, h + .35) * Math.PI) * .18;
  monito(px, base, { s: 1.5, a, inc: flin, brazos: -.3 });
  // flechas que llegan desde la izquierda a la cabeza
  hits.forEach((h, i) => {
    const t0 = h - .45, q = eio(P_(u, t0, h)), y0 = -200 + i * 60, sx0 = -270, ex = hx - 22, ey = hy - 6 + (i - 1) * 14;
    if (u < t0) return;
    const x = lerp(sx0, ex, q), y = lerp(y0, ey, q) - Math.sin(q * Math.PI) * 50, an = Math.atan2(ey - y0, ex - sx0) - Math.cos(q * Math.PI) * .45;
    linea(x - Math.cos(an) * 70, y - Math.sin(an) * 70, x, y, a, 4.5);
    trazo([[x - Math.cos(an - .45) * 20, y - Math.sin(an - .45) * 20], [x, y], [x - Math.cos(an + .45) * 20, y - Math.sin(an + .45) * 20]], 1, a, 4.5);
    for (const s of [-1, 1]) linea(x - Math.cos(an) * 70, y - Math.sin(an) * 70, x - Math.cos(an + s * .5) * 86, y - Math.sin(an + s * .5) * 86, a * .7, 3);
    const k = P_(u, h, h + .4); if (k > 0 && k < 1) for (let r = 0; r < 8; r++) { const b = r / 8 * TAU_; linea(ex + Math.cos(b) * (16 + 30 * k), ey + Math.sin(b) * (16 + 30 * k), ex + Math.cos(b) * (26 + 46 * k), ey + Math.sin(b) * (26 + 46 * k), (1 - k) * a, 3.5); }
  });
  // el argumento sigue sin respuesta: un signo de pregunta que late
  T('?', gx, gy - 102 + Math.sin(u * 4) * 5, { z: 64, w: 800, a: ap(u, d * .66, .3) * a });
  } finally { ctx.restore(); }
};

// 3 · Falso dilema: parece que solo hay dos puertas; luego aparecen muchos caminos más.
G.f153_dilema = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), fx = 0, fy = 90, mas = eio(P_(u, m, m + .8));
  trazo([[0, 255], [0, fy]], ap(u, .05, .4), a, 6);
  const puerta = (x, y, s, al, letra) => { if (al <= .003) return; rr(x - 34 * s, y - 52 * s, 68 * s, 104 * s, 8 * s); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); disco(x + 18 * s, y + 4 * s, 4.5 * s, al); T(letra, x, y - 74 * s, { z: 36 * s, w: 800, a: al }); };
  const dos = [[-170, -150, 'A'], [170, -150, 'B']];
  dos.forEach(([x, y, l], i) => { const p = ap(u, .25 + i * .15, .5); const pts = []; for (let k = 0; k <= 20; k++) { const q = k / 20; pts.push([lerp(fx, x, q), lerp(fy, y + 52, q) - Math.sin(q * Math.PI) * 30]); } trazo(pts, p, a, 6); puerta(x, y, 1, ap(u, .45 + i * .15) * a, l); });
  // los caminos que no te dijeron
  const extra = [[-250, 40, 'C'], [-90, -235, 'D'], [90, -235, 'E'], [250, 40, 'F'], [-245, -100, 'G'], [245, -100, 'H']];
  extra.forEach(([x, y, l], i) => { const p = clamp(mas * 1.6 - i * .12); if (p <= 0) return; const pts = []; for (let k = 0; k <= 20; k++) { const q = k / 20; pts.push([lerp(fx, x, q), lerp(fy, y + 30, q) - Math.sin(q * Math.PI) * 24]); }
    ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; trazo(pts, p, a * .8, 4); ctx.restore();
    if (p >= 1) puerta(x, y, .55, a * .9 * ap(u, m + .3 + i * .08), l); });
  // quien decide: avanza hasta la bifurcación y se detiene a mirar
  const sube = eio(P_(u, .1, m * .8)), wy = lerp(250, fy + 30, sube), mira = Math.sin(u * 2.2) * (1 - mas) * .3 + Math.sin(u * 1.1) * mas * .9;
  disco(0, wy, 17, a); aro(0, wy, 28 + 4 * Math.sin(u * 5), a * .5, 3); linea(0, wy, Math.sin(mira) * 46, wy - Math.cos(mira) * 46, a * .8, 3);
  } finally { ctx.restore(); }
};

// 4 · Pendiente resbaladiza: cae una ficha y la cadena «inevitable» hasta el desastre solo existe en la cabeza.
G.f153_pendiente = (u, d) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .08), x0 = -260, y0 = -70, x1 = 250, y1 = 190, sl = Math.atan2(y1 - y0, x1 - x0), rem = d * .68;
  linea(x0, y0, x1, y1, a * .6, 4);
  const fichas = [[.04, 70], [.31, 110], [.58, 150], [.85, 195]];
  const pos = (q) => [lerp(x0, x1, q), lerp(y0, y1, q)];
  const ficha = (q, h, giro, al, dash) => { const [bx, by] = pos(q), w = h * .36; ctx.save(); ctx.translate(bx + w / 2, by + (w / 2) * Math.tan(sl)); ctx.rotate(giro); ctx.beginPath(); ctx.rect(-w, -h, w, h); ctx.fillStyle = bg(dash ? 0 : 1); ctx.fill(); ctx.fillStyle = fg(dash ? 0 : .12 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = dash ? 3 : 4.5; if (dash) ctx.setLineDash([8, 8]); ctx.stroke(); if (!dash) { linea(-w, -h / 2, 0, -h / 2, al * .6, 3); disco(-w / 2, -h * .75, 4, al); disco(-w / 2, -h * .25, 4, al); } ctx.restore(); };
  const tFin = sl + 1.25;
  // la ficha que sí empujaste
  const dedo = eo(P_(u, .2, .5)), cae0 = ei(P_(u, .45, .85));
  ficha(...fichas[0], lerp(0, tFin, cae0), a, false);
  flecha(x0 - 10, y0 - 70, x0 + 4, y0 - 40, dedo * (1 - P_(u, .7, .9)), a, 4);
  // las demás siguen paradas de verdad; su caída imaginada va punteada
  for (let i = 1; i < 4; i++) {
    const t0 = .75 + (i - 1) * (rem - 1.05) / 3, k = ei(P_(u, t0, t0 + .45)), fant = 1 - eio(P_(u, rem + .1, rem + .6));
    ficha(...fichas[i], Math.sin(u * 3 + i) * .015, a, false);
    if (k > 0) ficha(...fichas[i], lerp(0, tFin, k), a * .6 * fant, true);
  }
  // el «desastre» que nunca llegó
  const qx = pos(.98), bq = P_(u, rem - .35, rem), fant = 1 - eio(P_(u, rem + .1, rem + .6));
  for (let k = 0; k < 12; k++) { const an = k / 12 * TAU_ + u * .3, r1 = 18 + 40 * eo(bq), r2 = r1 + 26 + 10 * Math.sin(u * 9 + k); linea(qx[0] - 20 + Math.cos(an) * r1, qx[1] - 280 + Math.sin(an) * r1, qx[0] - 20 + Math.cos(an) * r2, qx[1] - 280 + Math.sin(an) * r2, a * bq * fant * .8, 3, [6, 6]); }
  // los huecos sin prueba entre una ficha y otra
  for (let i = 0; i < 3; i++) { const [gx, gy] = pos((fichas[i][0] + fichas[i + 1][0]) / 2 + .03), k = rebote(u, rem + i * .12, .35); if (u > rem + i * .12) T('?', gx, gy - 160 - i * 22 + Math.sin(u * 4 + i) * 6, { z: 64 * k, w: 800, a: a }); }
  } finally { ctx.restore(); }
};

// 5 · Ad populum: la multitud vota que sí; luego la idea se tacha igual.
G.f153_populum = (u, d, m) => {
  const a = ap(u, .08), mal = P_(u, m + .15, m + .7);
  // la idea
  const sh = mal > 0 && mal < 1 ? Math.sin(u * 50) * 6 * (1 - mal) : 0;
  rr(-150 + sh, -250, 300, 120, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 3; i++) linea(-110 + sh, -218 + i * 26, (i === 2 ? 20 : 110) + sh, -218 + i * 26, a * .65, 5);
  // la multitud
  const filas = 3, cols = 7;
  for (let r = 0; r < filas; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, x = (c - 3) * 74 + (r % 2 ? 18 : -18), y = 40 + r * 82, t0 = .25 + hash(i, 1) * (m * .7), v = ap(u, t0, .25), nod = Math.sin(u * 4 + i) * 3 * v;
    disco(x, y + nod, 15, 1, bg(1)); aro(x, y + nod, 15, a * (.55 + .45 * (1 - r / 3)), 3.5); aro(x, y + 46, 27, a * (.55 + .45 * (1 - r / 3)), 3.5, Math.PI * 1.1, Math.PI * 1.9);
    palomita(x, y - 34 + nod, 10, eo(P_(u, t0, t0 + .25)), a * lerp(1, .25, mal), 3.5);
  }
  // el contador de votos
  const n = cuenta(u, .3, m, 1000000); mono_(miles(n), 0, -95, a * .85, 26);
  // aunque lo crean millones
  tache(0, -190 + sh, 70, eo(mal), a, 12);
  if (mal >= 1) aro(0, -190, 110 + 30 * cic_(u, .8), (1 - cic_(u, .8)) * .5 * a, 3);
};

// 6 · Post hoc: primero la camisa, luego el trofeo; la flecha de «causa» se rompe.
G.f153_posthoc = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), corta = P_(u, m + .5, m + .9), sep = eio(corta) * 30;
  // línea del tiempo
  linea(-225, 170, 215, 170, a * .6, 3); flecha(190, 170, 230, 170, 1, a * .6, 3);
  mono_('ANTES', -150, 205, ap(u, .2) * a, 22); mono_('DESPUÉS', 150, 205, ap(u, .8) * a, 22);
  linea(-150, 160, -150, 180, a, 3); linea(150, 160, 150, 180, ap(u, .8) * a, 3);
  // la camisa (se mece en su gancho)
  const ac = ap(u, .15, .3); ctx.save(); ctx.translate(-150, -10); ctx.rotate(Math.sin(u * 2) * .06);
  trazo([[-8, -112], [-8, -124], [0, -130], [8, -124]], ac, a, 3);
  ctx.beginPath(); const sp = [[-30, -100], [-75, -78], [-95, -35], [-62, -20], [-55, -45], [-55, 75], [55, 75], [55, -45], [62, -20], [95, -35], [75, -78], [30, -100], [15, -88], [-15, -88]];
  sp.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * ac * a); ctx.fill(); ctx.strokeStyle = fg(ac * a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  T('7', 0, 0, { z: 60, w: 800, a: ac * a * .9 }); ctx.restore();
  // el trofeo
  const at = rebote(u, .85, .4), atr = ap(u, .85);
  ctx.save(); ctx.translate(150, -10); ctx.scale(at, at);
  ctx.beginPath(); ctx.moveTo(-55, -95); ctx.lineTo(55, -95); ctx.quadraticCurveTo(55, 5, 0, 15); ctx.quadraticCurveTo(-55, 5, -55, -95); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * atr); ctx.fill(); ctx.strokeStyle = fg(atr * a); ctx.lineWidth = 4.5; ctx.stroke();
  aro(-55, -60, 28, atr * a, 4.5, Math.PI * .5, Math.PI * 1.5); aro(55, -60, 28, atr * a, 4.5, -Math.PI * .5, Math.PI * .5);
  linea(0, 15, 0, 55, atr * a, 5); rr(-42, 55, 84, 20, 6); ctx.strokeStyle = fg(atr * a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u * .6, r1 = 98, r2 = 108 + 8 * Math.sin(u * 6 + k); linea(Math.cos(an) * r1, -40 + Math.sin(an) * r1, Math.cos(an) * r2, -40 + Math.sin(an) * r2, atr * a * .5, 3); }
  ctx.restore();
  // la flecha de «por eso» y su corte
  const fp = eo(P_(u, 1.1, m * .95)), y = -150, xa = -70, xb = 70;
  if (corta <= 0) flecha(xa, y + 40, xb, y + 40, fp, a, 6);
  else { linea(xa - sep, y + 40, -6 - sep, y + 40 + sep * .6, a * (1 - corta * .5), 6); flecha(6 + sep, y + 40 + sep * .6, xb + sep, y + 40, 1, a * (1 - corta * .5), 6); }
  if (fp > .9) T('?', 0, y - 10, { z: 52, w: 800, a: a * (1 - corta) });
  tache(0, y + 40, 34, eo(P_(u, m + .35, m + .7)), a, 9);
  } finally { ctx.restore(); }
};

// 7 · Tu quoque: el fumador dice «no fumes»; tú le regresas el «tú también»… y aun así su consejo vale.
G.f153_quoque = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), base = 210, sx = -170, ox = 175;
  linea(-250, base, 250, base, a * .4, 3);
  // el fumador
  monito(sx, base, { s: 1.45, a });
  const hx = sx + 22, hy = base - 96; linea(sx, base - 68, hx, hy - 4, a, 5);   // brazo a la boca
  rr(hx - 2, hy - 18, 40, 9, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); disco(hx + 40, hy - 13, 4 + Math.sin(u * 8) * 1.5, a);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .45, k / 3), pts = []; for (let j = 0; j <= 16; j++) { const s = j / 16; pts.push([hx + 42 + Math.sin(s * 9 + u * 3 + k) * 12 * s, hy - 16 - s * 110 * (.6 + q)]); } trazo(pts, 1, a * .45 * (1 - q), 2.5); }
  // su consejo
  const cx = -40, cy = -110; f153_globo(cx, cy, 230, 96, a * ap(u, .25), sx + 20, base - 170, 0, 0);
  mono_('NO FUMES', cx, cy + 2, a * ap(u, .3), 30);
  // tú, que le regresas la crítica
  monito(ox, base, { s: 1.45, a, brazos: .6 * ap(u, m * .35) });
  const ida = eio(P_(u, .6, m * .45)), vuelta = eio(P_(u, m * .45, m * .9)), fv = 1 - eio(P_(u, m + .4, m + .8));
  if (vuelta <= 0) flecha(cx + 120, cy + 20, lerp(cx + 120, ox - 30, ida), lerp(cy + 20, base - 130, ida), ida > 0 ? 1 : 0, a * .8, 4);
  else { const pts = []; for (let j = 0; j <= 24; j++) { const s = j / 24; pts.push([lerp(ox - 30, sx + 40, s), lerp(base - 130, base - 150, s) - Math.sin(s * Math.PI) * 120]); } ctx.save(); ctx.setLineDash([10, 9]); trazo(pts, vuelta, a * .8 * fv, 4); ctx.restore(); if (vuelta > .2) mono_('TÚ TAMBIÉN', (ox + sx) / 2 + 30, base - 270 + 40, a * fv * ap(u, m * .55), 22); }
  // remate: el consejo sigue siendo cierto
  const ok = eo(P_(u, m + .2, m + .55)); palomita(cx + 160, cy - 8, 30, ok, a, 9);
  if (ok >= 1) { rr(cx - 125, cy - 58, 250, 116, 24); ctx.strokeStyle = fg(a * (.25 + .25 * Math.sin(u * 5))); ctx.lineWidth = 3; ctx.stroke(); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f153_paja: [['pop', .12, .3], ['golpe', .62, .4], ['rasgar', .64, .3]],
  f153_hominem: [['whoosh', .22, .3], ['golpe', .3, .3], ['golpe', .48, .3], ['golpe', .64, .35]],
  f153_dilema: [['pasos', .05, .3], ['ojo', 'm', .35]],
  f153_pendiente: [['golpe', .2, .3], ['caida', .3, .3], ['pop', .7, .35]],
  f153_populum: [['contador', .1, .3], ['error', 'm', .35]],
  f153_posthoc: [['pop', .18, .3], ['campana', .3, .3], ['tijeras', 'm', .35]],
  f153_quoque: [['viento', .1, .25], ['vuelta', .35, .3], ['acierto', 'm', .35]],
});
