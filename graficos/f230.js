// Gráficos de «6 ideas de Platón que NO conoces» (serie filosofía, bloque D, 12 dic 2026).

// 1 · El mundo de las ideas: círculos dibujados a mano, todos chuecos; arriba, la idea del círculo perfecto, que en m se vuelve real.
G.f230_ideas = (u, d, m) => {
  const a = ap(u, .05), real = ap(u, m, .45);
  const chueco = (cx, cy, r, k, p, al) => { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU_, rr2 = r * (1 + (hash(k, i % 40) - .5) * .22 + .08 * Math.sin(t * 3 + k)); pts.push([cx + Math.cos(t) * rr2 + (i === 40 ? 6 : 0), cy + Math.sin(t) * rr2 * (.9 + .1 * hash(k, 9))]); } trazo(pts, p, al, 4); };
  for (let k = 0; k < 4; k++) { const x = -195 + k * 130, y = 165 + Math.sin(u * 2 + k) * 4; chueco(x, y, 52, k + 3, eo(P_(u, .1 + k * .35, .55 + k * .35)), a * lerp(1, .45, real)); }
  // el lápiz que los va dibujando
  const kk = clamp(Math.floor((u - .1) / .35), 0, 3), q = P_(u, .1 + kk * .35, .55 + kk * .35), ang = q * TAU_, lx = -195 + kk * 130 + Math.cos(ang) * 52, ly = 165 + Math.sin(ang) * 52;
  const al = (1 - ap(u, 1.7, .3)); if (al > .01) { ctx.save(); ctx.translate(lx, ly); ctx.rotate(-.6); rr(-8, -70, 16, 62, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke(); trazo([[-8, -8], [0, 6], [8, -8]], 1, al, 3); ctx.restore(); }
  // la idea: punteada mientras no se nombra; en m, perfecta y brillante
  const R = 118, cy = -85, gira = u * .3;
  aro(0, cy, R, a * .4 * (1 - real), 3, gira, gira + TAU_, [8, 12]);
  aro(0, cy, R, real, 6); disco(0, cy, R, 1, fg(.07 * real));
  for (let i = 0; i < 16; i++) { const an = i / 16 * TAU_ + gira, l = 16 + 8 * Math.sin(u * 4 + i); linea(Math.cos(an) * (R + 18), cy + Math.sin(an) * (R + 18), Math.cos(an) * (R + 18 + l), cy + Math.sin(an) * (R + 18 + l), real * .7, 3); }
  for (let k = 0; k < 4; k++) linea(-195 + k * 130, 105, lerp(-195 + k * 130, 0, .55), 105 - 60, real * .35, 2.5, [5, 7]);
};

// 2 · La Atlántida: una isla con su templo, sobre el mar; en m el mar se la traga y solo quedan burbujas.
G.f230_atlantida = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), wy = 95, hunde = ei(P_(u, m, m + (d - m) * .7)), bravo = lerp(1, 2.6, ap(u, m - .3, .5)) * lerp(1, .5, pr(hunde, .9, 1)), dy = hunde * 330;
  // la isla y su templo, recortados arriba del agua
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, wy + 300 + 4 + Math.sin(u * 3) * 3); ctx.clip(); ctx.translate(0, dy);
  ctx.beginPath(); ctx.moveTo(-235, wy + 20); ctx.bezierCurveTo(-170, wy - 70, -110, wy - 60, -60, wy - 75); ctx.lineTo(60, wy - 75); ctx.bezierCurveTo(110, wy - 60, 170, wy - 70, 235, wy + 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const ty = wy - 75; rr(-110, ty - 14, 220, 14, 3); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 5; i++) { const x = -88 + i * 44; linea(x, ty - 14, x, ty - 120, a, 7); }
  rr(-112, ty - 134, 224, 14, 3); ctx.stroke(); trazo([[-120, ty - 134], [0, ty - 190], [120, ty - 134]], ap(u, .2), a, 5, true);
  ctx.restore();
  // el mar
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 56; i++) { const x = -280 + i * 10; pts.push([x, wy + k * 34 + Math.sin(x / (34 - k * 4) + u * (2.4 + k) + k) * 7 * bravo]); } trazo(pts, 1, a * (.9 - k * .25), 4 - k * .8); }
  // un día y una noche: el sol y luego la luna cruzan el cielo mientras se hunde
  const cr = P_(u, m, d * .98), dn = cr < .5 ? cr * 2 : (cr - .5) * 2, sx = lerp(-220, 220, dn), sy = -150 - Math.sin(dn * Math.PI) * 70, va = (cr > 0 && cr < 1) ? Math.sin(dn * Math.PI) * .9 + .1 : 0;
  if (va > 0) { if (cr < .5) { disco(sx, sy, 20, va); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(sx + Math.cos(an) * 28, sy + Math.sin(an) * 28, sx + Math.cos(an) * 40, sy + Math.sin(an) * 40, va, 3); } } else { disco(sx, sy, 22, va); disco(sx + 10, sy - 6, 19, 1, bg(1)); } }
  // burbujas al hundirse
  if (hunde > 0) for (let i = 0; i < 12; i++) { const q = cic_(u, .6 + hash(i, 1) * .5, hash(i, 2)), x = (hash(i, 3) - .5) * 300, y = lerp(wy + 150, wy + 8, q); aro(x + Math.sin(u * 4 + i) * 6, y, 5 + hash(i, 4) * 7, .7 * Math.sin(q * Math.PI) * pr(hunde, .05, .3), 2.5); }
  if (hunde > .2) for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); ctx.save(); ctx.strokeStyle = fg(.45 * (1 - q)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, wy, 40 + q * 200, 8 + q * 22, 0, 0, TAU_); ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 3 · El carro alado: un cochero con dos caballos; uno avanza parejo y el otro se encabrita. En m, las riendas se tensan y los dos jalan igual.
G.f230_carro = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); ctx.translate(62, -5); try {
  const a = ap(u, .05), riende = eio(P_(u, m, m + .7)), bob = Math.sin(u * 3) * 6;
  const caballo = (x, y, rot, rel, fase) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const g = Math.sin(u * 9 + fase);
    for (const [lx, s] of [[-38, 1], [-22, -1], [30, -1], [46, 1]]) linea(lx, 12, lx + g * 12 * s, 62, a, 5);
    ctx.beginPath(); ctx.ellipse(0, 0, 66, 28, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(rel * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    linea(50, -12, 82, -56, a, 9); ctx.beginPath(); ctx.ellipse(96, -62, 26, 13, -.5, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(rel * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
    linea(82, -72, 76, -88, a, 4); linea(-64, -6, -92, 20 + g * 6, a, 4);
    ctx.restore();
    const c = Math.cos(rot), s = Math.sin(rot); return [x + 96 * c + 62 * s, y + 96 * s - 62 * c];
  };
  // el rebelde se encabrita; en m se calma
  const rebel = (Math.sin(u * 5.5) * .35 - .15) * (1 - riende);
  const cabA = caballo(70, -50 + bob, Math.sin(u * 3) * .03, .3, 0), cabB = caballo(105 + 15 * (1 - riende) * Math.sin(u * 4), 105 + bob * .5, rebel, 0, 1.6);
  // el carro con alas
  const cx = -175, cy = 70 + bob, ala = Math.sin(u * 5) * .35;
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(cx - 10, cy - 40); ctx.rotate(-.5 + ala * s * .5 + (s > 0 ? .25 : 0)); for (let i = 0; i < 4; i++) { ctx.save(); ctx.strokeStyle = fg(a * (s > 0 ? 1 : .45)); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-60 - i * 18, -70 - i * 10, -95 - i * 22, -40 + i * 22); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(cx - 60, cy - 40); ctx.lineTo(cx + 55, cy - 40); ctx.quadraticCurveTo(cx + 55, cy + 40, cx - 20, cy + 40); ctx.lineTo(cx - 60, cy + 40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  aro(cx - 10, cy + 45, 38, a, 5); for (let i = 0; i < 4; i++) { const an = u * 6 + i * Math.PI / 4; linea(cx - 10 - Math.cos(an) * 38, cy + 45 - Math.sin(an) * 38, cx - 10 + Math.cos(an) * 38, cy + 45 + Math.sin(an) * 38, a * .6, 3); }
  disco(cx + 15, cy - 95, 18, a); linea(cx + 15, cy - 78, cx + 15, cy - 40, a, 6);   // el cochero
  const hx = cx + 40, hy = cy - 65; linea(cx + 15, cy - 68, hx, hy, a, 5);
  // las riendas: flojas y onduladas antes de m, tensas después
  for (const [tx, ty] of [cabA, cabB]) { const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push([lerp(hx, tx, k), lerp(hy, ty, k) + Math.sin(k * Math.PI) * 40 * (1 - riende) + Math.sin(k * 9 + u * 6) * 5 * (1 - riende)]); } trazo(pts, eo(P_(u, .1, .5)), a * lerp(.55, 1, riende), lerp(2.5, 4, riende)); }
  if (riende > .5) for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); aro(hx, hy, 20 + q * 40, (1 - q) * .5 * riende, 2.5); }
  } finally { ctx.restore(); }
};

// 4 · Tu otra mitad: un ser redondo y doble se parte en dos; las mitades se alejan y luego se buscan.
G.f230_mitad = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), tc = m * .62, rayo = entre(u, tc - .25, tc + .15, .08), sep = eio(P_(u, tc, tc + .7)), busca = eio(P_(u, m + .2, d * .95)), R = 120;
  const dist = lerp(0, 175, sep) * (1 - busca * .78), gir = sep * (1 - busca) * .5;
  for (const s of [-1, 1]) {
    const x = s * dist + Math.sin(u * 2 + s) * 8 * sep * (1 - busca), y = Math.sin(u * 2.4 + s * 1.3) * 18 * sep * (1 - busca) + 10;
    ctx.save(); ctx.translate(x, y); ctx.rotate(s * gir);
    ctx.beginPath(); ctx.arc(0, 0, R, s < 0 ? Math.PI / 2 : -Math.PI / 2, s < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    disco(s * 52, -28, 9, a); trazo([[s * 30, 22], [s * 52, 34], [s * 74, 22]], 1, a, 4);   // cara de cada lado
    for (const k of [-1, 1]) { const an = s > 0 ? k * .9 : Math.PI - k * .9, mv = Math.sin(u * 6 + k) * .12; linea(Math.cos(an) * R, Math.sin(an) * R, Math.cos(an + mv) * (R + 50), Math.sin(an + mv) * (R + 50), a, 5); }
    ctx.restore();
  }
  if (rayo > 0) trazo([[0, -200], [-24, -110], [18, -60], [-18, 10], [20, 70], [-10, 140], [0, 200]], 1, rayo, 6);
  if (busca > .85) for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(0, 10, 40 + q * 150, (1 - q) * .5 * pr(busca, .85, 1), 3); }
  if (busca > 0) for (let k = 0; k < 2; k++) flecha(k ? dist + 20 : -dist - 20, -175, k ? 40 : -40, -175, 1, ap(u, m + .3, .3) * (1 - pr(busca, .8, .95)) * .8, 4);
  } finally { ctx.restore(); }
};

// 5 · El amor platónico: no es un corazón roto; es una escalera que sube del corazón a una luz.
G.f230_platonico = (u, d, m) => {
  const a = ap(u, .05), hx = -175, hy = 175, sx = 160, sy = -165, N = 5;
  // corazón abajo
  const corazon = (cx, cy, s, al) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); };
  corazon(hx, hy + Math.sin(u * 2.5) * 6, 4.6 * (1 + .07 * Math.sin(u * 7)), a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .9, k / 2); aro(hx, hy - 5, 70 + q * 60, a * .3 * (1 - q) * (1 - ap(u, m, .3)), 2.5); }
  aro(0, 0, 1, 0); for (let i = 0; i < 9; i++) { const q = cic_(u, .35, i / 9), k = q; disco(lerp(hx + 40, 160 - 50, k), lerp(175 - 40, -165 + 50, k) + Math.sin(q * 12 + i) * 18, 3.5, .35 * Math.sin(q * Math.PI) * (1 - ap(u, m, .3))); }
  // «no era imposible»: la grieta del corazón aparece y se tacha
  const gr = entre(u, .2, m * .95, .2); trazo([[hx - 4, hy - 48], [hx + 10, hy - 22], [hx - 8, hy], [hx + 6, hy + 30]], P_(u, .2, .5), gr, 4);
  tache(hx, hy - 5, 50, P_(u, m * .45, m * .7), gr, 6);
  // la escalera: se arma en m
  const arma = eio(P_(u, m, m + .5)), dx = sx - hx, dy = sy - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * 38, ny = ux * 38;
  const x0 = hx + ux * 80, y0 = hy + uy * 80, x1 = sx - ux * 80, y1 = sy - uy * 80;
  for (const s of [-1, 1]) linea(x0 + nx * s, y0 + ny * s, lerp(x0, x1, arma) + nx * s, lerp(y0, y1, arma) + ny * s, a, 5);
  const sube = eio(P_(u, m + .5, d * .9));
  for (let i = 0; i < N; i++) { const k = (i + .5) / N, x = lerp(x0, x1, k), y = lerp(y0, y1, k), on = sube >= k; if (arma > k) linea(x - nx, y - ny, x + nx, y + ny, on ? 1 : .45, on ? 5 : 3); }
  if (arma >= 1) { const x = lerp(x0, x1, sube), y = lerp(y0, y1, sube); disco(x, y - 4, 14, 1); aro(x, y - 4, 24 + 4 * Math.sin(u * 8), .5, 2.5); }
  // la luz de arriba: la belleza misma
  const lz = lerp(.35, 1, sube), rs = 40;
  for (let i = 0; i < 14; i++) { const an = i / 14 * TAU_ + u * .4, l = (20 + 10 * Math.sin(u * 4 + i)) * lz; linea(sx + Math.cos(an) * (rs + 12), sy + Math.sin(an) * (rs + 12), sx + Math.cos(an) * (rs + 12 + l), sy + Math.sin(an) * (rs + 12 + l), a * lz, 3.5); }
  disco(sx, sy, rs, a * .3 * lz); aro(sx, sy, rs, a * lz, 5);
  if (sube >= 1) for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(sx, sy, rs + 30 + q * 70, (1 - q) * .5, 3); }
};

// 6 · Aprender es recordar: el cuadrado del Menón. Los trazos que faltan ya estaban ahí, punteados; en m, el cuadrado doble se enciende.
G.f230_recordar = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); ctx.translate(0, 8); try {
  const a = ap(u, .05), S = 120, rec = P_(u, .3, m * .95), dob = eio(P_(u, m, m + .6));
  // lo que ya estaba: todo punteado y tenue
  const cuad = (x, y, al, lw, dash) => { ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = lw; if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = -u * 18; } ctx.strokeRect(x, y, S, S); ctx.restore(); };
  for (const [x, y] of [[0, -S], [-S, 0], [0, 0]]) cuad(x, y, a * .28, 2, [5, 8]);
  ctx.save(); ctx.strokeStyle = fg(a * .28); ctx.lineWidth = 2; ctx.setLineDash([5, 8]); ctx.lineDashOffset = u * 18; ctx.beginPath(); ctx.moveTo(0, -S); ctx.lineTo(S, 0); ctx.lineTo(0, S); ctx.lineTo(-S, 0); ctx.closePath(); ctx.stroke(); ctx.restore();
  // el cuadrado de partida
  rr(-S, -S, S, S, 2); ctx.fillStyle = fg((.12 + .06 * Math.sin(u * 5)) * a); ctx.fill(); cuad(-S, -S, a, 5);
  // recordar: los otros tres se van trazando encima de su punteado
  const sq = (x, y) => [[x, y], [x + S, y], [x + S, y + S], [x, y + S], [x, y]];
  [[0, -S], [-S, 0], [0, 0]].forEach(([x, y], i) => trazo(sq(x, y), clamp(rec * 3 - i), a * .75, 3.5));
  if (rec > 0 && rec < 1) { const i = Math.min(2, Math.floor(rec * 3)), f = rec * 3 - i, [x, y] = [[0, -S], [-S, 0], [0, 0]][i], P4 = sq(x, y), sg = Math.min(3, Math.floor(f * 4)), g = f * 4 - sg; disco(lerp(P4[sg][0], P4[sg + 1][0], g), lerp(P4[sg][1], P4[sg + 1][1], g), 7, 1); }
  // en m: el cuadrado de las diagonales, el doble de grande
  trazo([[0, -S], [S, 0], [0, S], [-S, 0], [0, -S]], dob, 1, 6);
  if (dob > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(0, -S); ctx.lineTo(S, 0); ctx.lineTo(0, S); ctx.lineTo(-S, 0); ctx.closePath(); ctx.fillStyle = fg(.16 * dob * (.8 + .2 * Math.sin(u * 4))); ctx.fill(); ctx.restore(); }
  mono_('×2', S + 40, -S - 8, ap(u, m + .5, .3), 30);
  // la chispa que recorre lo recordado
  const q = cic_(u, .45), per = [[0, -S], [S, 0], [0, S], [-S, 0], [0, -S]], seg = Math.floor(q * 4), f = q * 4 - seg, [ax, ay] = per[seg], [bx, by] = per[seg + 1];
  disco(lerp(ax, bx, f), lerp(ay, by, f), 7, dob);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f230_ideas: [['papel', .05, .3], ['campanilla', 'm', .35]],
  f230_atlantida: [['viento', .4, .3], ['burbujas', 'm', .35], ['golpe_grave', .75, .3]],
  f230_carro: [['pasos', .05, .3], ['cuerda', 'm', .35]],
  f230_mitad: [['rasgar', .38, .4], ['latido', .9, .3]],
  f230_platonico: [['tachar', .2, .3], ['ascenso', 'm', .35]],
  f230_recordar: [['papel', .1, .3], ['acierto', 'm', .35]],
});
