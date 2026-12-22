// Gráficos de «6 verdades de tus emociones que NO conoces» (serie filosofía, bloque C, f177).

// carita: s = 1 sonríe, −1 triste
const f177_cara = (x, y, r, s, al, lw = 4) => { if (al <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, al, lw); disco(x - r * .35, y - r * .2, r * .1, al); disco(x + r * .35, y - r * .2, r * .1, al);
  ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = lw * .8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .42, y + r * .3); ctx.quadraticCurveTo(x, y + r * .3 + s * r * .45, x + r * .42, y + r * .3); ctx.stroke(); ctx.restore(); };

// estrella de 5 picos
const f177_estrella = (x, y, r, llena, al) => { if (al <= .003) return; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr_ = k % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); } ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (llena > 0) { ctx.fillStyle = fg(.45 * al * llena); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); };

// 1 · Ponerle nombre: una sirena (la alarma del cerebro) suena y tiembla; le cuelgan una etiqueta con «ENOJO» y se calma.
G.f177_nombre = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .62, calma = eio(P_(u, rem, rem + .6)), k = 1 - calma, sh = Math.sin(u * 42) * 5 * k;
  ctx.save(); ctx.translate(sh, 0);
  // rayos de alarma
  for (let i = 0; i < 7; i++) { const an = -Math.PI + (i + .5) / 7 * Math.PI, L = 18 + (44 + 18 * Math.sin(u * 16 + i)) * k + 6 * Math.sin(u * 3 + i) * calma, r0 = 112;
    linea(Math.cos(an) * r0, 30 + Math.sin(an) * r0, Math.cos(an) * (r0 + L), 30 + Math.sin(an) * (r0 + L), a * lerp(.35, 1, k), 5); }
  // cúpula y base
  ctx.beginPath(); ctx.arc(0, 30, 92, Math.PI, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.1 + .25 * k * (.5 + .5 * Math.sin(u * 16))) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  disco(0, 0, 18 + 3 * Math.sin(u * 3), a * lerp(.9, .45, calma));
  rr(-120, 30, 240, 44, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.restore();
  // la etiqueta que llega y se cuelga
  const e = eo(P_(u, d * .38, rem)), ey = lerp(330, 150, e), sw = Math.sin(u * 2.4) * .06;
  if (e > 0) { linea(-50 + sh, 74, -60, ey - 30, a * e, 3); linea(50 + sh, 74, 60, ey - 30, a * e, 3);
    ctx.save(); ctx.translate(0, ey); ctx.rotate(sw); rr(-110, -30, 220, 64, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * e); ctx.lineWidth = 4; ctx.stroke(); disco(-86, 2, 6, a * e); mono_('ENOJO', 12, 2, a * e, 30); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 2 · Granularidad emocional: a la izquierda tres cajitas con nombre fino (cada una con su gris) y palomita; a la derecha, una bola enredada que solo dice «MAL».
G.f177_granular = (u, d) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .08), N = ['FRUSTRADO', 'DECEPCIONADO', 'CANSADO'], g = [.12, .3, .55];
  N.forEach((n, i) => { const p = rebote(u, .2 + i * d * .12, .3); if (p <= 0) return; const y = -120 + i * 115; ctx.save(); ctx.translate(-105, y); ctx.scale(p, p);
    rr(-145, -38, 290, 76, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    rr(-128, -20, 40, 40, 8); ctx.fillStyle = fg(g[i] * a * (.85 + .15 * Math.sin(u * 3 + i))); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
    mono_(n, 28, 2, a, 22); ctx.restore();
    palomita(56, y, 16, P_(u, d * .5 + i * .12, d * .5 + i * .12 + .3), a, 6); });
  // la bola enredada
  const b = rebote(u, d * .7, .35); if (b > 0) { const cx = 192, cy = 0, bs = .74 * b; ctx.save(); ctx.translate(cx, cy); ctx.scale(bs, bs); ctx.rotate(u * .8);
    const pts = []; for (let i = 0; i <= 90; i++) { const t = i / 90 * TAU_ * 3, r = 58 + 18 * Math.sin(t * 2.3 + 1) + 10 * Math.sin(t * 5.1); pts.push([Math.cos(t * 1.07) * r, Math.sin(t) * r]); } trazo(pts, 1, a * .75, 3); ctx.restore();
    ctx.save(); ctx.translate(cx, cy); ctx.scale(b, b); rr(-56, -26, 112, 52, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_('MAL', 0, 2, a, 28); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · Háblate por tu nombre: un monito en el atril, con un garabato de nervios encima; se dice «Ana, tú puedes» y el garabato se alisa en una ola tranquila.
G.f177_tercera = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .6, calma = eio(P_(u, rem, rem + .6)), k = 1 - calma;
  // el monito detrás del atril
  const mx = -40; monito(mx + Math.sin(u * 30) * 2 * k, 120, { s: 1.5, a, brazos: lerp(-.2, .35, calma) });
  ctx.beginPath(); ctx.moveTo(mx - 85, 70); ctx.lineTo(mx + 85, 70); ctx.lineTo(mx + 60, 210); ctx.lineTo(mx - 60, 210); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  linea(mx + 40, 70, mx + 62, 20, a, 4); disco(mx + 64, 14, 9, a);
  // el garabato de nervios → ola tranquila
  const pts = []; for (let i = 0; i <= 50; i++) { const x = mx - 90 + i * 3.6, zz = (i % 2 ? 1 : -1) * 18 * (.7 + .3 * Math.sin(u * 20 + i)), y = -110 + zz * k + 10 * Math.sin(i * .25 + u * 3) * calma; pts.push([x, y]); }
  trazo(pts, eo(P_(u, .1, .5)), a, 4);
  for (let j = 0; j < 2; j++) { const q = cic_(u, 1.4, j / 2); disco(mx + 38 + j * 10, -60 + q * 50, 5, a * k * (1 - q)); }
  // la burbuja: «Ana, tú puedes»
  const bq = rebote(u, d * .3, .35); if (bq > 0) { ctx.save(); ctx.translate(150, -40); ctx.scale(bq, bq); rr(-105, -40, 210, 80, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    T('«Ana, tú puedes»', 0, 2, { z: 30, f: 'serif', a }); ctx.restore(); disco(80, 22, 8, a * bq); disco(60, 42, 5, a * bq); }
  palomita(150, 70, 22, P_(u, rem + .5, rem + .8), a, 7);
  } finally { ctx.restore(); }
};

// 4 · El mito del desahogo: un monito le pega a un saco de box; el termómetro del enojo, en vez de bajar, sube y echa vapor.
G.f177_desahogo = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), c = cic_(u, 1.6), golpe = c < .25 ? Math.sin(c / .25 * Math.PI) : 0, ang = .16 * Math.sin((u - .1) * 1.6 * TAU_) * ap(u, .3);
  // el saco
  const px = -10, py = -130; linea(px, py, px, py + 40, a, 4);
  ctx.save(); ctx.translate(px, py + 40); ctx.rotate(-ang); rr(-46, 0, 92, 190, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-46, 40, 46, 40, a * .6, 3); linea(-46, 150, 46, 150, a * .6, 3); ctx.restore();
  // el monito y su golpe
  const mx = -185, my = 200; monito(mx, my, { s: 1.7, a, inc: .08 * golpe }); const sx = mx + 10, sy = my - 82, gx = lerp(sx + 40, px - 50, golpe), gy = sy - 10;
  linea(sx, sy, gx, gy, a, 5); disco(gx, gy, 14, a);
  if (golpe > .7) for (let k = 0; k < 4; k++) { const an = Math.PI + (k - 1.5) * .45; linea(px - 60 + Math.cos(an) * 20, gy + Math.sin(an) * 20, px - 60 + Math.cos(an) * 40, gy + Math.sin(an) * 40, a * .7, 3); }
  // el termómetro del enojo
  const tx = 185, t0 = -160, t1 = 120, sube = lerp(.25, .55, eio(P_(u, .3, m))) + .4 * back(P_(u, m, m + .5)), nivel = clamp(sube, 0, .98);
  rr(tx - 20, t0, 40, t1 - t0, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  const yl = lerp(t1, t0 + 8, nivel); rr(tx - 10, yl, 20, t1 - yl + 10, 10); ctx.fillStyle = fg(.55 * a); ctx.fill();
  disco(tx, t1 + 26, 30, 1, bg(1)); aro(tx, t1 + 26, 30, a, 4); disco(tx, t1 + 26, 20, .55 * a);
  for (let k = 0; k < 5; k++) linea(tx + 22, lerp(t1, t0, k / 5) - 10, tx + 34, lerp(t1, t0, k / 5) - 10, a * .5, 3);
  flecha(tx - 60, 60, tx - 60, -60, P_(u, m, m + .4), a, 6);
  // vapor arriba al final
  const vap = ap(u, m + .2); for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3), vx = tx + (k - 1) * 20 + Math.sin(q * 8 + k) * 8, vy = t0 - 10 - q * 70; aro(vx, vy, 6 + q * 10, a * vap * (1 - q) * .8, 3); }
  } finally { ctx.restore(); }
};

// 5 · Nervios o emoción: un micrófono de karaoke; el letrero gira de «NERVIOSO» a «EMOCIONADO» y se llenan las estrellas del puntaje.
G.f177_karaoke = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), giro = P_(u, d * .42, d * .42 + .4), rem = d * .7;
  // micrófono
  const mx = -150, my = -70, inc = -.25 + .04 * Math.sin(u * 2); ctx.save(); ctx.translate(mx, my); ctx.rotate(inc);
  rr(-24, 40, 48, 150, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  disco(0, 0, 58, 1, bg(1)); disco(0, 0, 58, .12 * a); aro(0, 0, 58, a, 5); for (let k = -2; k <= 2; k++) { linea(k * 20, -Math.sqrt(3364 - 400 * k * k) + 4, k * 20, Math.sqrt(3364 - 400 * k * k) - 4, a * .45, 2.5); linea(-Math.sqrt(3364 - 400 * k * k) + 4, k * 20, Math.sqrt(3364 - 400 * k * k) - 4, k * 20, a * .45, 2.5); }
  ctx.restore();
  // ondas del canto (más firmes después del giro)
  const firme = eio(giro); for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3), r = 80 + q * 120; aro(mx + 10, my - 10, r, a * (1 - q) * lerp(.35, .8, firme), lerp(2.5, 4.5, firme), -.9, .5); }
  // el letrero que gira
  const lx = 105, ly = -140, sy = Math.abs(Math.cos(giro * Math.PI)), txt = giro < .5 ? 'NERVIOSO' : 'EMOCIONADO';
  ctx.save(); ctx.translate(lx, ly); ctx.scale(1, Math.max(.02, sy)); rr(-125, -38, 250, 76, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((giro < .5 ? .06 : .18) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); mono_(txt, 0, 2, a, 26); ctx.restore();
  tache(lx + 150, ly, 14, giro < .5 ? P_(u, .3, .6) * (1 - P_(u, d * .42, d * .42 + .2)) : 0, a, 5);
  // estrellas del puntaje
  for (let i = 0; i < 5; i++) { const x = -50 + i * 60, y = 175, p = ap(u, .2 + i * .05), ll = ap(u, rem + i * .12, .2); const s = 1 + .25 * Math.sin(clamp((u - rem - i * .12) / .3) * Math.PI); f177_estrella(x, y + Math.sin(u * 3 + i) * 3, 24 * s, ll, a * p); }
  } finally { ctx.restore(); }
};

// 6 · Las emociones se contagian: una cuadrícula de caritas felices; una se pone triste y la tristeza se va contagiando en ondas.
G.f177_contagio = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), C = 5, F = 4, sx = 92, sy = 92, x0 = -(C - 1) * sx / 2, y0 = -(F - 1) * sy / 2 - 10, o = [2, 1], t0 = d * .3, vel = (d * .55) / 4;
  // ondas que salen de la primera carita
  const ox = x0 + o[0] * sx, oy = y0 + o[1] * sy;
  for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(ox, oy, 30 + q * 280, a * ap(u, t0) * (1 - q) * .4, 3); }
  for (let f = 0; f < F; f++) for (let c = 0; c < C; c++) { const x = x0 + c * sx, y = y0 + f * sy + Math.sin(u * 3 + c + f) * 3, dist = Math.hypot(c - o[0], f - o[1]), q = eio(P_(u, t0 + dist * vel, t0 + dist * vel + .35));
    f177_cara(x, y, 32, lerp(1, -1, q), a * ap(u, .1 + (c + f) * .03)); if (q > .02 && q < .98) aro(x, y, 40, a * .5 * Math.sin(q * Math.PI), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f177_nombre: [['zumbido', .05, .3], ['papel', .4, .3], ['apagado', .62, .3]],
  f177_granular: [['pop', .05, .3], ['pop', .17, .3], ['glitch', .7, .3]],
  f177_tercera: [['latido', .05, .3], ['pop', .3, .3], ['acierto', .62, .3]],
  f177_desahogo: [['golpe', .07, .3], ['golpe_grave', .45, .3], ['subida', 'm', .35]],
  f177_karaoke: [['vuelta', .42, .3], ['campanilla', .7, .3]],
  f177_contagio: [['pulso_grave', .3, .3], ['burbujas', .55, .25]],
});
