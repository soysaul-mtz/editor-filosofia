// Gráficos de «6 frases en latín que te cambian la mente» (serie filosofía, bloque D, 12 dic 2026).

const f229_corazon = (cx, cy, s) => {
  ctx.beginPath();
  for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); }
  ctx.closePath();
};

// 1 · Amor fati: un corazón recorre un camino con piedras; cada piedra que toca se ilumina. En m, todo el camino brilla, hacia atrás y hacia adelante.
G.f229_amorfati = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), N = 60, cam = (k) => { const x = lerp(-250, 250, k); return [x, 170 - k * 330 + Math.sin(k * 7.5) * 55]; };
  const pts = []; for (let i = 0; i <= N; i++) pts.push(cam(i / N));
  const todo = ap(u, m, .5);
  trazo(pts, eo(P_(u, 0, .4)), a * lerp(.35, .9, todo), lerp(3, 5, todo));
  const pos = lerp(.03, .97, eio(P_(u, .3, d * .92))), PIE = [.18, .4, .62, .82];
  PIE.forEach((k, i) => {
    const [x, y] = cam(k), toca = ap(u, .3 + (k - .03) / .94 * (d * .92 - .3) - .05, .3), s = 26 + 6 * i % 3;
    ctx.save(); ctx.translate(x, y - 22); ctx.beginPath(); ctx.moveTo(-s, 18); ctx.lineTo(-s * .5, -s * .7); ctx.lineTo(s * .2, -s); ctx.lineTo(s, -s * .2); ctx.lineTo(s * .9, 18); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.05 + .25 * toca); ctx.fill(); ctx.save(); ctx.strokeStyle = fg(a * lerp(.45, 1, toca)); ctx.lineWidth = 4; if (toca < .5) ctx.setLineDash([7, 7]); ctx.stroke(); ctx.restore(); ctx.restore();
    if (toca > 0) for (let r = 0; r < 2; r++) { const q = cic_(u, .7, r / 2 + i * .2); aro(x, y - 22, 40 + q * 40, toca * .35 * (1 - q), 2.5); }
  });
  // el corazón que camina
  const [hx, hy] = cam(pos); f229_corazon(hx, hy - 38 + Math.sin(u * 8) * 4, 2.6 * (1 + .08 * Math.max(0, Math.sin(u * 7)))); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.35); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // ni hacia atrás ni hacia adelante
  const [x0, y0] = cam(0), [x1, y1] = cam(1);
  flecha(x0 + 40, y0 + 60, x0 - 20, y0 + 60, ap(u, m + .5, .35), .8, 4); flecha(x1 - 40, y1 - 50, x1 + 20, y1 - 50, ap(u, m + (d - m) * .65, .35), .8, 4);
  } finally { ctx.restore(); }
};

// 2 · Carpe diem: el sol de hoy sube y brilla; en m aparece el de mañana, punteado y con signo de pregunta.
G.f229_carpediem = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), hy = 170, sube = eio(P_(u, .1, m * .95)), an = lerp(Math.PI * 1.05, Math.PI * 1.5, sube), R = 230;
  linea(-260, hy, 260, hy, a, 4); for (let i = 0; i < 4; i++) linea(-200 + i * 120, hy + 30, -150 + i * 120 + Math.sin(u * 2 + i) * 10, hy + 30, a * .35, 3);
  aro(0, hy, R, a * .2, 2, Math.PI, TAU_, [6, 12]);
  const sx = Math.cos(an) * R * lerp(1, .55, ap(u, m, .5)) - 70 * ap(u, m, .5), sy = hy + Math.sin(an) * R, r = 52;
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, hy + 300); ctx.clip();
  for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_ + u * .6, l = 22 + 8 * Math.sin(u * 5 + i); linea(sx + Math.cos(g) * (r + 12), sy + Math.sin(g) * (r + 12), sx + Math.cos(g) * (r + 12 + l), sy + Math.sin(g) * (r + 12 + l), a, 4); }
  disco(sx, sy, r, a * .25); aro(sx, sy, r, a, 5);
  ctx.restore();
  // el de mañana: punteado, lejos y con duda
  const am = ap(u, m + .2, .4), mx = 170, my = hy - 115;
  if (am > 0) { aro(mx, my, 42, am * .55, 3, u * .4, u * .4 + TAU_, [6, 9]); T('?', mx, my + 4, { z: 52, w: 800, a: am * (.6 + .3 * Math.sin(u * 4)) }); mono_('MAÑANA', mx, hy + 75, am * .7, 24); mono_('HOY', sx, hy + 75, am, 24); }
  } finally { ctx.restore(); }
};

// 3 · Sapere aude: una cabeza con candado; en m se abre y adentro se prende la idea.
G.f229_sapereaude = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), abre = eio(P_(u, m - .1, m + .3)), cae = ei(P_(u, m + .25, m + .9));
  // perfil de cabeza mirando a la derecha
  ctx.save(); ctx.beginPath(); ctx.moveTo(-60, 210); ctx.lineTo(-60, 140); ctx.bezierCurveTo(-150, 90, -165, -60, -100, -140); ctx.bezierCurveTo(-40, -205, 90, -200, 120, -110);
  ctx.bezierCurveTo(130, -80, 128, -55, 135, -40); ctx.lineTo(160, 5); ctx.lineTo(132, 15); ctx.bezierCurveTo(138, 40, 128, 50, 125, 60); ctx.bezierCurveTo(130, 85, 120, 110, 80, 112); ctx.lineTo(50, 115); ctx.lineTo(50, 210);
  ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  // la idea que se prende
  const lz = ap(u, m + .35, .4); foco(-5, -40, 1.6 * (1 + .04 * Math.sin(u * 6)), lz, lz * (.8 + .2 * Math.sin(u * 8)));
  // el candado: se abre y se cae
  const lx = -5 + cae * 40, ly = -10 + cae * 260, ar = (1 - cae);
  if (ar > .01) {
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(cae * .9);
    ctx.save(); ctx.translate(abre * 22, -abre * 34); ctx.rotate(abre * .5); aro(0, -40, 34, a * ar, 8, Math.PI, TAU_); linea(-34, -40, -34, 0, a * ar, 8); linea(34, -40, 34, -10 + abre * 10, a * ar, 8); ctx.restore();
    rr(-56, -12, 112, 90, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a * ar); ctx.fill(); ctx.strokeStyle = fg(a * ar); ctx.lineWidth = 5; ctx.stroke();
    disco(0, 22, 10, a * ar); linea(0, 26, 0, 52, a * ar, 7);
    ctx.restore();
  }
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3); aro(-5, -40, 60 + q * 120, lz * .45 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · Festina lente: uno sube a brincos y se cae; el otro sube escalón por escalón y llega.
G.f229_festina = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), N = 6, W = 80, H = 62, x0 = -240, y0 = 220;
  const esc = []; let x = x0, y = y0; esc.push([x, y]); for (let i = 0; i < N; i++) { esc.push([x, y - H]); x += W; y -= H; esc.push([x, y]); }
  esc.push([x, y0]); esc.push([x0, y0]);
  trazo(esc, eo(P_(u, 0, .45)), a, 5);
  const top = (i) => [x0 + W * (i - 1) + W / 2, y0 - H * i];   // centro de la huella del escalón i (1 a 6)
  linea(top(N)[0] + 30, top(N)[1], top(N)[0] + 30, top(N)[1] - 90, a * .8, 4); trazo([[top(N)[0] + 30, top(N)[1] - 90], [top(N)[0] + 80, top(N)[1] - 72], [top(N)[0] + 30, top(N)[1] - 54]], ap(u, .3), a, 4, true);
  // el apurado: brinca de tres en tres, resbala en m y cae
  const b1 = P_(u, .3, .75), b2 = P_(u, .8, 1.25), caida = P_(u, m - .15, m + .6);
  let px, py;
  if (caida > 0) { const [sx, sy] = top(5), [ex, ey] = top(0.6); px = lerp(sx, ex - 40, caida); py = lerp(sy, y0 + 10, ei(caida)) - Math.sin(caida * Math.PI) * 40; }
  else if (b2 > 0) { const [sx, sy] = top(3), [ex, ey] = top(5); px = lerp(sx, ex, b2); py = lerp(sy, ey, b2) - Math.sin(b2 * Math.PI) * 90; }
  else { const [sx, sy] = top(.6), [ex, ey] = top(3); px = lerp(sx - 40, ex, b1); py = lerp(y0, ey, b1) - Math.sin(b1 * Math.PI) * 90; }
  const tiembla = u > 1.25 && caida <= 0 ? Math.sin(u * 30) * 4 : 0;
  aro(px + tiembla, py - 22, 20, a, 5); if (caida >= 1) { tache(px, py - 70, 14, P_(u, m + .6, m + .85), .9, 5); }
  // el constante: un escalón cada tanto, llega al final
  const paso = (d * .9 - .3) / N, k = clamp((u - .3) / paso, 0, N), i = Math.floor(k), f = eio(k - i);
  const [ax, ay] = i >= N ? top(N) : (i === 0 ? [lerp(x0 + 20, top(1)[0], f), lerp(y0, top(1)[1], f) - Math.sin(f * Math.PI) * 28] : (() => { const [sx, sy] = top(i), [ex, ey] = top(i + 1); return [lerp(sx, ex, f), lerp(sy, ey, f) - Math.sin(f * Math.PI) * 28]; })());
  disco(ax, ay - 22, 20, a); aro(ax, ay - 22, 30 + 3 * Math.sin(u * 6), a * .4, 2.5);
  if (k >= N) { palomita(top(N)[0], top(N)[1] - 110, 26, P_(u, d * .9, d * .9 + .3), 1, 7); }
  } finally { ctx.restore(); }
};

// 5 · Alea iacta est: el dado vuela sobre el río y cae del otro lado; el regreso queda tachado.
G.f229_alea = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), gy = 150;
  // el río al centro
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 30; i++) { const y = -150 + i * 11 + 30; pts.push([s * 55 + Math.sin(y / 30 + u * 1.5) * 8, y]); } trazo(pts, 1, a * .8, 3.5); }
  for (let i = 0; i < 5; i++) { const q = cic_(u, .5, i / 5); linea(-18 + (i % 2) * 22, -120 + q * 290, -18 + (i % 2) * 22, -100 + q * 290, a * .4 * Math.sin(q * Math.PI), 3); }
  linea(-260, gy, -70, gy, a * .6, 3); linea(70, gy, 260, gy, a * .6, 3);
  // el dado: vuela en arco y cae girando
  const vuela = P_(u, .35, m * .85), dx = lerp(-170, 170, vuela), dy = lerp(gy - 45, gy - 45, vuela) - Math.sin(vuela * Math.PI) * 230, rot = vuela < 1 ? vuela * 9.5 : Math.sin((u - m * .85) * 18) * .08 * (1 - P_(u, m * .85, m * .85 + .5));
  const caras = [1, 3, 5, 2, 6, 4], cara = vuela < 1 ? caras[Math.floor(vuela * 9) % 6] : 6;
  ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot); rr(-45, -45, 90, 90, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const P = { 1: [[0, 0]], 2: [[-20, -20], [20, 20]], 3: [[-20, -20], [0, 0], [20, 20]], 4: [[-20, -20], [20, -20], [-20, 20], [20, 20]], 5: [[-20, -20], [20, -20], [0, 0], [-20, 20], [20, 20]], 6: [[-20, -22], [20, -22], [-20, 0], [20, 0], [-20, 22], [20, 22]] };
  P[cara].forEach(([x, y]) => disco(x, y, 8, a)); ctx.restore();
  if (vuela >= 1) for (let k = 0; k < 2; k++) { const q = cic_(u, 1, k / 2); aro(170, gy - 45, 70 + q * 50, (1 - q) * .45 * (1 - P_(u, m * .85 + 1.2, m * .85 + 1.6)), 2.5); }
  // ya no hay vuelta atrás
  const vb = ap(u, m + .3, .3); if (vb > 0) { flecha(110, -150, -110, -150, P_(u, m + .3, m + .7), .9, 5); tache(0, -150, 34, P_(u, m + .8, m + 1.1), 1, 7); }
  } finally { ctx.restore(); }
};

// 6 · Mens sana in corpore sano: un cerebro arriba y un latido abajo, unidos; en m el latido se debilita y el cerebro se apaga con él.
G.f229_menssana = (u, d, m) => {
  const a = ap(u, .05), baja = eio(P_(u, m + .2, m + .9)), apaga = eio(P_(u, m + .6, m + 1.3)), by = -72, ey = 200;
  // el cerebro: dos hemisferios con pliegues
  const ab = a * lerp(1, .3, apaga);
  for (const s of [-1, 1]) {
    ctx.save(); ctx.beginPath(); for (let i = 0; i <= 72; i++) { const t = i / 72 * TAU_, r = 1 + .06 * Math.sin(t * 9 + s), x = s * 82 + Math.cos(t) * 78 * r, y = by + Math.sin(t) * 108 * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fillStyle = fg(.08 * ab); ctx.fill(); ctx.strokeStyle = fg(ab); ctx.lineWidth = 5; ctx.stroke(); ctx.clip();
    for (let k = 0; k < 5; k++) { const pts = []; for (let i = 0; i <= 24; i++) { const x = s * 82 - 80 + i * 6.7; pts.push([x, by - 80 + k * 38 + Math.sin(x / 14 + k * 1.7 + u * .8) * 10]); } trazo(pts, 1, ab * .55, 3); }
    ctx.restore();
  }
  // el hilo que los une, con pulsos que suben
  linea(0, by + 112, 0, ey - 40, a * .45, 3, [6, 8]);
  for (let k = 0; k < 2; k++) { const q = cic_(u, lerp(1.1, .45, baja), k / 2); disco(0, lerp(ey - 40, by + 112, q), 7, a * lerp(1, .4, baja) * Math.sin(q * Math.PI)); }
  // el latido del cuerpo
  const amp = lerp(1, .25, baja), pts = [];
  for (let i = 0; i <= 120; i++) { const x = -270 + i * 4.5, f = ((x / 180 - u * 1.4) % 1 + 1) % 1; let y = 0; if (f > .40 && f < .44) y = -18; else if (f >= .44 && f < .48) y = 70; else if (f >= .48 && f < .53) y = -110; else if (f >= .53 && f < .57) y = 40; pts.push([x, ey + y * amp]); }
  trazo(pts, eo(P_(u, 0, .5)), a, 4);
  const cab = ((u * 1.4 * 180) % 540); disco(-270 + cab, ey, 8, a * .6);

};

Object.assign(SON, {
  f229_amorfati: [['pasos', .1, .3], ['latido', .5, .3], ['ascenso', 'm', .3]],
  f229_carpediem: [['subida', .1, .3], ['viento', 'm', .3]],
  f229_sapereaude: [['cierre_metal', 'm', .35], ['encendido', .62, .35]],
  f229_festina: [['resorte', .08, .3], ['caida', .3, .35], ['acierto', .92, .35]],
  f229_alea: [['vuelta', .1, .3], ['golpe', .25, .4], ['tachar', .75, .3]],
  f229_menssana: [['latido', .05, .35], ['apagado', .6, .3]],
});
