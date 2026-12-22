// Gráficos de «6 errores de la ciencia que todos creyeron» (serie filosofía f022, 12 dic 2026).

// ratón de perfil, mirando a la derecha
function f022_raton(x, y, s, a, u, k) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 6); ctx.bezierCurveTo(-60, 10, -70, -10 + Math.sin(u * 6 + k) * 8, -90, -4); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, -12); ctx.quadraticCurveTo(52, -4, 50, 6); ctx.quadraticCurveTo(36, 14, 22, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  aro(16, -18, 11, a, 4); disco(36, -4, 3.5, a); for (const s2 of [-1, 1]) linea(50, 4, 66, 4 + s2 * 6, a * .6, 2); ctx.restore();
}

// 1 · Generación espontánea: frasco con trapo y trigo del que «salen» ratones; remate: tache al frasco y el matraz de cuello de cisne de Pasteur, limpio.
G.f022_espontanea = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), jx = -90, jy = 70, ve = 1 - ap(u, m, .35) * .5;
  // el frasco
  ctx.beginPath(); ctx.moveTo(jx - 95, jy - 120); ctx.lineTo(jx - 95, jy + 130); ctx.quadraticCurveTo(jx - 95, jy + 150, jx - 75, jy + 150); ctx.lineTo(jx + 75, jy + 150); ctx.quadraticCurveTo(jx + 95, jy + 150, jx + 95, jy + 130); ctx.lineTo(jx + 95, jy - 120);
  ctx.strokeStyle = fg(a * ve); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); linea(jx - 110, jy - 120, jx + 110, jy - 120, a * ve, 5);
  // el trapo arrugado y el trigo
  ctx.beginPath(); ctx.moveTo(jx - 80, jy + 140); for (let k = 0; k <= 16; k++) { const x = jx - 80 + k * 10, y = jy + 70 + Math.sin(k * 1.3) * 12 + Math.sin(u * 1.5 + k) * 2; ctx.lineTo(x, y); } ctx.lineTo(jx + 80, jy + 140); ctx.closePath();
  ctx.fillStyle = fg(.18 * a * ve); ctx.fill(); ctx.strokeStyle = fg(a * ve); ctx.lineWidth = 3.5; ctx.stroke();
  for (let k = 0; k < 9; k++) { const x = jx - 60 + hash(k, 2) * 120, y = jy + 50 + hash(k, 3) * 20; ctx.beginPath(); ctx.ellipse(x, y, 7, 4, hash(k, 4) * 3, 0, TAU_); ctx.fillStyle = fg(.8 * a * ve); ctx.fill(); }
  // los días que pasan: marcas que se van sumando
  const dias = Math.floor(eio(P_(u, .4, m * .5)) * 21); for (let k = 0; k < dias; k++) linea(jx - 95 + (k % 11) * 18, jy - 160 - Math.floor(k / 11) * 26, jx - 95 + (k % 11) * 18, jy - 142 - Math.floor(k / 11) * 26, a * .7 * ve, 3);
  // los ratones que «aparecen»
  [[jx - 20, jy + 10, 0], [jx + 40, jy - 40, 1], [jx - 40, jy - 80, 2]].forEach(([x, y, i]) => { const t0 = m * (.5 + i * .12); f022_raton(x, y, 1.05 * rebote(u, t0, .35), a * ap(u, t0) * ve, u, i); });
  tache(jx, jy, 110, P_(u, m + .1, m + .5), a, 9);
  // remate: el matraz de Pasteur, limpio
  const pa = ap(u, m, .4), px = 175, py = 140;
  if (pa > 0) { ctx.save(); ctx.translate((1 - pa) * 60, 0);
    ctx.beginPath(); ctx.arc(px, py, 62, -Math.PI * .38, Math.PI * 1.38 - Math.PI * 2 + Math.PI * 2); ctx.strokeStyle = fg(pa); ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - 22, py - 58); ctx.bezierCurveTo(px - 26, py - 140, px - 90, py - 160, px - 70, py - 220); ctx.moveTo(px + 22, py - 58); ctx.bezierCurveTo(px + 18, py - 130, px - 60, py - 165, px - 42, py - 222); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(px, py, 58, 0, TAU_); ctx.clip(); ctx.fillStyle = fg(.18 * pa); ctx.fillRect(px - 60, py - 10 + Math.sin(u * 2) * 3, 120, 80); ctx.restore();
    palomita(px, py + 115, 26, P_(u, m + .4, m + .7), pa, 7); ctx.restore(); }
  } finally { ctx.restore(); }
};

// mosquito de perfil, mirando a la izquierda
function f022_mosquito(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  const al = Math.sin(u * 40) * .5;
  for (const [ox, ang] of [[6, -1.9 + al], [14, -1.5 + al * .6]]) { ctx.save(); ctx.translate(ox, -8); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(28, 0, 30, 9, 0, 0, TAU_); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
  for (const [lx, dx] of [[-6, -24], [4, -4], [14, 22]]) trazo([[lx, 4], [lx + dx * .6, 24], [lx + dx, 46]], 1, a, 2.5);
  ctx.beginPath(); ctx.ellipse(34, 4, 30, 7, .25, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  for (let k = 0; k < 4; k++) linea(16 + k * 12, -2 + k * 3, 18 + k * 12, 10 + k * 3, a * .5, 2);
  ctx.beginPath(); ctx.ellipse(-2, -2, 13, 10, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke();
  disco(-20, -4, 7, a); linea(-26, -2, -64, 10, a, 2.5); ctx.restore();
}

// 2 · Los miasmas: un pantano suelta olor que llega a un monito; aparece «MAL AIRE»; remate: el olor se va y entra el mosquito.
G.f022_miasmas = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), olor = 1 - ap(u, m, .4), mq = ap(u, m * .8, .3);
  // el pantano
  for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let k = 0; k <= 40; k++) { const x = -250 + k * 12.5, y = 200 + r * 22 + Math.sin(k * .7 + u * 2 + r) * 5; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = fg(a * (.8 - r * .2)); ctx.lineWidth = 4; ctx.stroke(); }
  for (const [x, h] of [[-230, 90], [-205, 120], [-180, 80], [210, 100], [235, 70]]) { ctx.beginPath(); ctx.moveTo(x, 205); ctx.quadraticCurveTo(x + Math.sin(u * 1.8 + x) * 8, 205 - h * .6, x + Math.sin(u * 1.8 + x) * 14, 205 - h); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke(); }
  // el olor que sube y viaja
  for (let k = 0; k < 4; k++) { const q = cic_(u, .45, k / 4), x0 = -120 + k * 40; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const t = j / 20, y = 180 - t * 200 * (.4 + q * .8), x = x0 + Math.sin(t * 8 + u * 3 + k) * 16 + q * 60; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = fg(a * olor * Math.sin(q * Math.PI) * .8); ctx.lineWidth = 4; ctx.stroke(); }
  // el monito que se tapa la nariz
  monito(150, 190, { s: 1.6, a: a * (1 - mq * .3), brazos: .9, inc: -.08 + Math.sin(u * 3) * .03 });
  mono_('MAL AIRE', 0, -200, ap(u, m * .6, .3) * a * (1 - mq), 30);
  // remate: el mosquito
  const t = P_(u, m * .8, d), mx = lerp(260, 30, eo(t)) + Math.sin(u * 7) * 12, my = lerp(-100, -40, eo(t)) + Math.sin(u * 11) * 10;
  f022_mosquito(mx, my, 2.3 * rebote(u, m * .8, .35), mq, u);
  } finally { ctx.restore(); }
};

// 3 · El flogisto: balanza con un metal que arde en un platillo; se espera que suba (más ligero) y en el remate baja: pesa más.
G.f022_flogisto = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), rem = eio(P_(u, m, m + .7)), esp = eio(P_(u, m * .4, m * .8)) * (1 - rem);
  const ang = lerp(-.1 * esp, .16, rem) + Math.sin(u * 2.5) * .01;
  // poste y brazo
  linea(0, -150, 0, 200, a, 6); linea(-90, 200, 90, 200, a, 6); disco(0, -150, 9, a);
  const L = 190, lx = -Math.cos(ang) * L, ly = -150 - Math.sin(ang) * L, rx = Math.cos(ang) * L, ry = -150 + Math.sin(ang) * L;
  linea(lx, ly, rx, ry, a, 6);
  const plato = (x, y, quemado) => { linea(x, y, x - 60, y + 110, a * .7, 3); linea(x, y, x + 60, y + 110, a * .7, 3); ctx.beginPath(); ctx.moveTo(x - 75, y + 110); ctx.quadraticCurveTo(x, y + 140, x + 75, y + 110); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    rr(x - 38, y + 82, 76, 34, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((quemado ? .15 + .35 * rem : .3) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); };
  plato(lx, ly, false); plato(rx, ry, true);
  // la llama bajo el platillo derecho
  const fx = rx, fy = ry + 175, fl = 1 + .15 * Math.sin(u * 12);
  ctx.beginPath(); ctx.moveTo(fx, fy - 46 * fl); ctx.bezierCurveTo(fx + 30, fy - 10, fx + 24, fy + 20, fx, fy + 22); ctx.bezierCurveTo(fx - 24, fy + 20, fx - 30, fy - 10, fx, fy - 46 * fl); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // lo que «se escapa»: puntitos punteados hacia arriba (la idea vieja)
  for (let k = 0; k < 6; k++) { const q = cic_(u, .8, k / 6); disco(rx - 30 + hash(k, 1) * 60, ry + 60 - q * 150, 4, a * (1 - q) * .8 * (1 - rem)); }
  flecha(rx + 105, ry + 120, rx + 105, ry + 40, esp > 0 ? 1 : 0, a * esp * .7, 4);
  // remate: baja, pesa más
  flecha(rx + 105, ry + 30, rx + 105, ry + 130, P_(u, m + .3, m + .6), a, 6); T('+', rx + 105, ry - 10, { z: 60 * rebote(u, m + .5, .35), w: 800, a: ap(u, m + .5) });
  } finally { ctx.restore(); }
};

// 4 · La frenología: cabeza calva con el cráneo dividido en zonas que se encienden; una lupa recorre los bultos; remate: tache y las zonas se caen.
G.f022_frenologia = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), caen = P_(u, m + .2, d);
  // cabeza mirando a la izquierda
  ctx.save(); ctx.scale(-1, 1); ctx.beginPath(); ctx.moveTo(-60, 240); ctx.bezierCurveTo(-60, 190, -170, 150, -165, 20); ctx.bezierCurveTo(-160, -150, -40, -215, 60, -185);
  ctx.bezierCurveTo(140, -160, 160, -90, 150, -40); ctx.lineTo(185, 15); ctx.lineTo(152, 30); ctx.bezierCurveTo(160, 60, 150, 90, 145, 95); ctx.bezierCurveTo(150, 130, 120, 150, 70, 150); ctx.lineTo(65, 240);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  disco(-95, -55, 6, a); aro(-10, 10, 26, a * .6, 4, -1.2, 1.2);
  // las zonas del cráneo
  const Z = [[[-140, -90], [-60, -150], [-30, -60]], [[-60, -150], [30, -185], [40, -90]], [[30, -185], [110, -150], [120, -60]], [[-30, -60], [40, -90], [30, 10]], [[40, -90], [120, -60], [140, 30]], [[-150, -10], [-30, -60], [-40, 20]]];
  Z.forEach((z, i) => { const t0 = .3 + i * (m - .4) / 6, on = ap(u, t0, .25), cy = caen * caen * 500 * (.6 + hash(i, 3) * .6), rot = caen * (hash(i, 5) - .5) * 2;
    const cx = (z[0][0] + z[1][0] + z[2][0]) / 3, cyy = (z[0][1] + z[1][1] + z[2][1]) / 3;
    ctx.save(); ctx.translate(cx, cyy + cy); ctx.rotate(rot); ctx.beginPath(); z.forEach(([x, y], j) => j ? ctx.lineTo(x - cx, y - cyy) : ctx.moveTo(x - cx, y - cyy)); ctx.closePath();
    ctx.fillStyle = fg(.18 * on * a * (.7 + .3 * Math.sin(u * 4 + i))); ctx.fill(); ctx.setLineDash([8, 7]); ctx.strokeStyle = fg(on * a * .8); ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
    mono_(String(i + 1), 0, 0, on * a, 24); ctx.restore(); });
  // la lupa recorre
  const lp = P_(u, .3, m), lxp = lerp(-120, 110, lp), lyp = -110 + Math.sin(lp * 9) * 50, la = a * (1 - ap(u, m, .3));
  aro(lxp, lyp, 40, la, 5); linea(lxp + 28, lyp + 28, lxp + 70, lyp + 70, la, 8);
  tache(0, -40, 130, P_(u, m, m + .35), a, 10);
  } finally { ctx.restore(); }
};

// 5 · Los canales de Marte: el telescopio mira; en Marte se trazan líneas; aparece un marciano dudoso; remate: la foto de cerca borra las líneas y deja cráteres.
G.f022_marte = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), mx = 70, my = -40, R = 170, foto = eio(P_(u, m, m + .6));
  // telescopio en tripié
  ctx.save(); ctx.translate(-190, 170); linea(0, 0, -40, 80, a, 4); linea(0, 0, 40, 80, a, 4); linea(0, 0, 0, 80, a, 4); ctx.rotate(-.75); rr(-20, -22, 120, 44, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); rr(-50, -14, 34, 28, 5); ctx.stroke(); ctx.restore();
  // Marte
  disco(mx, my, R, 1, bg(1)); disco(mx, my, R, .1 * a); aro(mx, my, R, a, 5);
  ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R - 3, 0, TAU_); ctx.clip();
  // los canales que «se ven»
  const C = [[[-120, -80], [-20, -30], [90, -90]], [[-20, -30], [10, 70], [120, 40]], [[-140, 40], [10, 70], [40, 150]], [[-60, -150], [-20, -30]], [[90, -90], [140, -10], [120, 40]]];
  C.forEach((c, i) => trazo(c.map(([x, y]) => [mx + x, my + y]), eio(P_(u, .3 + i * .35, .9 + i * .35)), a * (1 - foto) * .9, 4));
  C.flat().forEach(([x, y], i) => disco(mx + x, my + y, 7, a * ap(u, .5 + i * .1) * (1 - foto) * .9));
  // la foto: cráteres
  for (let k = 0; k < 9; k++) { const x = mx + (hash(k, 1) - .5) * 280, y = my + (hash(k, 2) - .5) * 280, r = 10 + hash(k, 3) * 26; if (Math.hypot(x - mx, y - my) > R - r) continue; aro(x, y, r * foto, a * foto * .7, 3); }
  ctx.restore();
  // el marciano
  const ma = ap(u, m * .65, .3) * (1 - foto), ax = mx + 150, ay = my + 150 + Math.sin(u * 3) * 4;
  if (ma > 0) { ctx.beginPath(); ctx.ellipse(ax, ay, 26, 32, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ma); ctx.lineWidth = 4; ctx.stroke(); disco(ax - 9, ay - 6, 5, ma); disco(ax + 9, ay - 6, 5, ma);
    linea(ax - 10, ay - 30, ax - 22, ay - 56, ma, 3); linea(ax + 10, ay - 30, ax + 22, ay - 56, ma, 3); disco(ax - 22, ay - 58, 5, ma); disco(ax + 22, ay - 58, 5, ma); }
  // marco de la foto
  if (foto > 0) { const s = lerp(1.3, 1, foto); ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = sx * (R + 24), y = sy * (R + 24); linea(x, y, x - sx * 46, y, foto, 5); linea(x, y, x, y - sy * 46, foto, 5); } ctx.restore();
    tache(mx + 150, my + 150, 26, P_(u, m + .5, m + .8), a, 6); }
  } finally { ctx.restore(); }
};

// 6 · Los rayos N: lámpara → prisma → pantalla donde el físico «ve» los rayos; remate: alguien se lleva el prisma y él los sigue viendo.
G.f022_rayosn = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), qu = eio(P_(u, m + .1, m + .9)), py0 = -10;
  // lámpara
  const lx = -195; rr(lx - 34, py0 - 40, 68, 80, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(lx, py0 + 40, lx, py0 + 130, a, 4);
  for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + k * .25 - .6; linea(lx + Math.cos(an) * 50, py0 - 40 + Math.sin(an) * 30, lx + Math.cos(an) * 64, py0 - 40 + Math.sin(an) * 40, a * .5 * (.6 + .4 * Math.sin(u * 6 + k)), 2.5); }
  // haz hasta el prisma
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.2, k / 4); disco(lerp(lx + 40, -45, q), py0, 4, a * Math.sin(q * Math.PI)); }
  // el prisma (se lo llevan hacia arriba)
  const px = -10, pyy = py0 - qu * 110, pa = a * (1 - pr(qu, .8, 1));
  ctx.save(); if (qu > 0) { ctx.setLineDash([7, 8]); } ctx.beginPath(); ctx.moveTo(px, py0 - 50); ctx.lineTo(px + 46, py0 + 34); ctx.lineTo(px - 46, py0 + 34); ctx.closePath(); ctx.strokeStyle = fg(a * (qu > 0 ? .35 : 0)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(px, pyy - 50); ctx.lineTo(px + 46, pyy + 34); ctx.lineTo(px - 46, pyy + 34); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * pa); ctx.fill(); ctx.strokeStyle = fg(pa); ctx.lineWidth = 5; ctx.stroke();
  // la mano que lo toma
  if (qu > 0) { const hy = pyy - 50; linea(px - 16, hy - 26, px - 6, hy + 8, pa, 6); linea(px + 16, hy - 26, px + 6, hy + 8, pa, 6); linea(px - 16, hy - 26, px + 16, hy - 26, pa, 6); }
  // la pantalla y los «rayos N» que él sigue viendo
  const sx = 120; rr(sx - 10, py0 - 120, 20, 240, 6); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let k = 0; k < 3; k++) { const y = py0 - 60 + k * 60, q = cic_(u, 1.1, k / 3); linea(px + 50, py0, sx - 14, y, a * .55, 3, [8, 9]); disco(lerp(px + 50, sx - 14, q), lerp(py0, y, q), 4, a * Math.sin(q * Math.PI)); }
  const br = .6 + .4 * Math.sin(u * 7); aro(sx, py0, 70 + 10 * br, a * .35 * br, 3, -1.2, 1.2);
  mono_('N', sx + 40, py0 - 135, a * ap(u, .6) * (.7 + .3 * br), 34);
  // el físico que mira
  monito(205, 150, { s: 1.5, a, brazos: .2, inc: -.12 });
  ctx.beginPath(); ctx.moveTo(185, 28); ctx.quadraticCurveTo(175, 10, sx + 20, py0 + 10); ctx.strokeStyle = fg(a * .4); ctx.setLineDash([4, 8]); ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
  // remate: aun así los ve
  T('?', 200, -110 + Math.sin(u * 4) * 5, { z: 90 * rebote(u, m + 1, .4), w: 800, a: ap(u, m + 1) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f022_espontanea: [['papel', .08, .3], ['pop', .55, .3], ['tachar', 'm', .35]],
  f022_miasmas: [['burbujas', .05, .3], ['viento', .3, .25], ['zumbido', 'm', .4]],
  f022_flogisto: [['horno', .05, .3], ['metal', .45, .25], ['golpe', 'm', .35]],
  f022_frenologia: [['escaner', .1, .3], ['clic', .35, .25], ['tachar', 'm', .35]],
  f022_marte: [['radar', .05, .3], ['ojo', .45, .25], ['obturador', 'm', .35]],
  f022_rayosn: [['encendido', .05, .3], ['zumbido', .3, .25], ['whoosh', 'm', .3]],
});
