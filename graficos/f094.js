// Gráficos de «6 ejercicios estoicos para tu día a día» (serie filosofía, f094, 12 dic 2026).

// copa de vino (centro de la copa en x, borde en y)
function f094_copa(x, y, a) {
  ctx.beginPath(); ctx.moveTo(x - 85, y); ctx.bezierCurveTo(x - 85, y + 110, x - 20, y + 140, x, y + 140); ctx.bezierCurveTo(x + 20, y + 140, x + 85, y + 110, x + 85, y);
  ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(x, y + 140, x, y + 230, a, 5); ctx.beginPath(); ctx.ellipse(x, y + 232, 60, 12, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
}
// 1 · Descríbelo tal cual: una copa que deslumbra; un escáner la recorre y adentro solo hay uvas; en m los destellos se apagan.
G.f094_talcual = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); ctx.translate(0, -40); try {
  const a = ap(u, .1), cx = 0, top = -60, esc = eio(P_(u, .5, m * .95)), apaga = 1 - eio(P_(u, m, m + .6)), sx = lerp(-110, 110, esc);
  // destellos de lujo alrededor (se apagan en m)
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u * .4, r0 = 120, r1 = 150 + 18 * Math.sin(u * 5 + i); linea(Math.cos(an) * r0, 10 + Math.sin(an) * r0, Math.cos(an) * r1, 10 + Math.sin(an) * r1, a * apaga * .8, 4); }
  for (let i = 0; i < 5; i++) { const q = cic_(u, .7, i / 5), px = [-140, 130, -100, 150, 60][i], py = [-90, -70, 130, 60, -130][i], r = 14 * Math.sin(q * Math.PI) * apaga; linea(px - r, py, px + r, py, a, 3); linea(px, py - r, px, py + r, a, 3); }
  // el vino: relleno que brilla del lado no escaneado; uvas del lado escaneado
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 82, top + 30); ctx.bezierCurveTo(cx - 80, top + 108, cx - 20, top + 136, cx, top + 136); ctx.bezierCurveTo(cx + 20, top + 136, cx + 80, top + 108, cx + 82, top + 30); ctx.closePath(); ctx.clip();
  ctx.save(); ctx.beginPath(); ctx.rect(sx, top, 300, 200); ctx.clip(); ctx.fillStyle = fg(.32 * a * lerp(.4, 1, apaga)); ctx.fillRect(-100, top, 200, 200); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-200, top, sx + 200, 200); ctx.clip();
  for (let i = 0; i < 14; i++) { const gx = -60 + (i % 5) * 30 + (Math.floor(i / 5) % 2) * 15, gy = top + 50 + Math.floor(i / 5) * 28 + Math.sin(u * 2 + i) * 2; aro(gx, gy, 13, a, 3.5); }
  ctx.restore(); ctx.restore();
  f094_copa(cx, top, a);
  // la línea del escáner
  if (esc > 0 && esc < 1) { linea(sx, top - 40, sx, top + 250, a, 4); for (let k = 1; k < 4; k++) linea(sx - k * 9, top - 30, sx - k * 9, top + 240, a * .25 / k, 3); }
  // remate: letrero tal cual
  const et = ap(u, m * .95, .3); if (et > 0) mono_('JUGO DE UVA', 0, 228, a * et, 26);
  } finally { ctx.restore(); }
};

// barquito de vela (centro en x, línea de flotación en y)
function f094_barco(x, y, a, inc) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(inc);
  ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(60, -10); ctx.lineTo(40, 18); ctx.lineTo(-40, 18); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(0, -10, 0, -110, a, 4.5); trazo([[5, -105], [55, -20], [5, -20]], 1, a, 4, true); ctx.restore();
}
// 2 · Si nada lo impide: el barco sigue su ruta punteada; aparece una tormenta en medio; en m la ruta ya traía un desvío y el barco lo toma tranquilo.
G.f094_impide = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -20); try {
  const a = ap(u, .1), y0 = 80, tor = ap(u, m * .55, .35), desvio = eio(P_(u, m - .1, m + .4)), viaje = eio(P_(u, .2, d * .96));
  // olas
  for (let r = 0; r < 2; r++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -180 + i * 9; pts.push([x, y0 + 30 + r * 30 + Math.sin(x / 30 + u * 3 + r) * 6]); } trazo(pts, 1, a * (.55 - r * .2), 3); }
  // puerto de salida y de llegada
  linea(-185, y0 + 10, -150, y0 + 10, a, 5); linea(-168, y0 + 10, -168, y0 - 40, a, 4); aro(168, y0 - 10, 16, a, 4); linea(168, y0 + 6, 168, y0 + 28, a, 4);
  // la ruta: recta, con un desvío que se dibuja en m
  const ruta = s => { const x = lerp(-140, 150, s), bump = Math.exp(-Math.pow((s - .5) / .14, 2)); return [x, y0 - 10 + bump * 80 * desvio]; };
  const pts = []; for (let i = 0; i <= 40; i++) pts.push(ruta(i / 40)); ctx.save(); ctx.setLineDash([10, 10]); trazo(pts, ap(u, .15, .5), a * .7, 3); ctx.restore();
  // tormenta en medio
  if (tor > 0) { const cxn = 0, cyn = -95 + Math.sin(u * 2) * 5; ctx.save(); ctx.beginPath(); ctx.arc(cxn - 45, cyn, 34, Math.PI * .5, Math.PI * 1.5); ctx.arc(cxn - 5, cyn - 28, 42, Math.PI, 0); ctx.arc(cxn + 45, cyn, 34, Math.PI * 1.5, Math.PI * .5); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * tor); ctx.fill(); ctx.strokeStyle = fg(a * tor); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
    const ray = .5 + .5 * Math.sin(u * 9); trazo([[5, cyn + 36], [-12, cyn + 80], [10, cyn + 80], [-8, cyn + 130]], 1, a * tor * ray, 5);
    for (let i = 0; i < 6; i++) { const q = cic_(u, 1.6, i / 6), lx = -50 + i * 20; linea(lx, cyn + 40 + q * 90, lx - 6, cyn + 55 + q * 90, a * tor * .5 * (1 - q), 3); } }
  // el barco
  const [bx, by] = ruta(viaje); f094_barco(bx, by + Math.sin(u * 3) * 4, a, Math.sin(u * 2.4) * .06);
  // remate: palomita al llegar a salvo
  const ok = ap(u, m + .5, .3); if (ok > 0) { palomita(150, -40, 28, ok, a, 7); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(150, -40, 44 + q * 36, ok * .3 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// busto con corona de laurel (centro de la cara en x, y)
function f094_busto(x, y, a, ojos) {
  ctx.beginPath(); ctx.moveTo(x - 80, y + 150); ctx.quadraticCurveTo(x - 75, y + 70, x - 30, y + 60); ctx.lineTo(x + 30, y + 60); ctx.quadraticCurveTo(x + 75, y + 70, x + 80, y + 150); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, 46, 56, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + s * (.5 + i * .32), lx = x + Math.cos(an) * 54, ly = y - 8 + Math.sin(an) * 60; ctx.save(); ctx.translate(lx, ly); ctx.rotate(an + s * .9); ctx.beginPath(); ctx.ellipse(0, 0, 13, 6, 0, 0, TAU_); ctx.strokeStyle = fg(a * .9); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  for (const s of [-1, 1]) { if (ojos > .05) { ctx.beginPath(); ctx.ellipse(x + s * 17, y - 6, 9, 9 * ojos, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); disco(x + s * 17 + 3, y - 4, 3.5 * ojos, a); } else linea(x + s * 17 - 8, y - 6, x + s * 17 + 8, y - 6, a, 3); }
  linea(x - 12, y + 26, x + 12, y + 26, a, 3);
}
// 3 · Alguien que te mire: el monito estira la mano hacia el tarro; arriba, en un marco, el busto de alguien que admira abre los ojos; en m el monito retira la mano y se endereza.
G.f094_testigo = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 185, ojos = eio(P_(u, m * .55, m * .8)), retira = eio(P_(u, m, m + .45)), estira = eio(P_(u, .2, m * .6)) * (1 - retira);
  // el marco con el busto
  const fx = -95, fy = -60; rr(fx - 90, fy - 95, 180, 210, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(fx - 78, fy - 83, 156, 186, 8); ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.save(); rr(fx - 78, fy - 83, 156, 186, 8); ctx.clip(); f094_busto(fx, fy - 10, a, ojos); ctx.restore();
  // mirada: rayitas del marco al monito
  if (ojos > .3) for (let i = 0; i < 3; i++) { const q = cic_(u, .8, i / 3); const px = lerp(fx + 40, 95, q), py = lerp(fy, piso - 130, q); disco(px, py, 4, a * ojos * Math.sin(q * Math.PI) * .8); }
  linea(-190, piso, 210, piso, a * .45, 3);
  // el tarro
  const tx = 170; rr(tx - 34, piso - 80, 68, 80, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); rr(tx - 38, piso - 96, 76, 16, 5); ctx.stroke();
  for (let i = 0; i < 3; i++) aro(tx - 14 + i * 14, piso - 44 + (i % 2) * 16, 9, a * .7, 3);
  // el monito
  const mx = 95, inc = lerp(.28 * estira, -.02, retira) + Math.sin(u * 2) * .015;
  ctx.save(); ctx.translate(mx, piso); ctx.rotate(inc); ctx.scale(1.5, 1.5);
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, -13, 0, a, 5); linea(0, -24, 13, 0, a, 5);
  const hx = lerp(18, 44, estira), hy = lerp(-32, -40, estira); linea(0, -48, hx, hy, a, 5); linea(0, -48, -18 + 6 * retira, -32 + 10 * retira, a, 5);
  ctx.restore();
  // remate: brillo de calma en m
  if (retira > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .55, k / 2); aro(mx, piso - 80, 60 + q * 50, retira * .3 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 4 · Dos orejas y una boca: una cara de frente; las ondas entran por las dos orejas y apenas sale una por la boca; en m aparece 2 : 1.
G.f094_orejas = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); ctx.translate(0, -15); try {
  const a = ap(u, .1), cy = -45, oj = pulso(u, m * .35, .3), bo = pulso(u, m * .7, .3), rem = ap(u, m, .35);
  // cara
  ctx.beginPath(); ctx.ellipse(0, cy, 95, 120, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // orejas (crecen un poco cuando escuchan)
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 98, cy); ctx.scale(oj, oj); ctx.beginPath(); ctx.ellipse(0, 0, 22, 40, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); aro(s * 2, 0, 11, a * .7, 3, s > 0 ? -1.6 : 1.6, s > 0 ? 1.6 : 4.7); ctx.restore(); }
  // ojos y boca chica
  disco(-34, cy - 30, 7, a); disco(34, cy - 30, 7, a); linea(-18 * bo, cy + 52, 18 * bo, cy + 52, a, 5);
  // ondas que entran por las dos orejas
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3), r = lerp(110, 20, q); aro(s * 98 + s * (r + 20), cy, 30 + r * .25, a * .7 * Math.sin(q * Math.PI), 4, s > 0 ? -.7 : Math.PI - .7, s > 0 ? .7 : Math.PI + .7); }
  // una sola onda sale por la boca, de vez en cuando
  { const q = cic_(u, .45, 0); aro(0, cy + 52, 16 + q * 50, a * .5 * (1 - q) * (q < .5 ? 1 : 1), 3.5, .5, Math.PI - .5); }
  // remate: 2 : 1
  if (rem > 0) { const z = 80 * rebote(u, m, .4); T('2', -110, 150, { z, w: 800, a: a * rem }); T(':', 0, 146, { z: z * .9, w: 800, a: a * rem }); T('1', 110, 150, { z, w: 800, a: a * rem });
    mono_('OÍR', -110, 196, a * rem, 24); mono_('HABLAR', 110, 196, a * rem, 24); }
  } finally { ctx.restore(); }
};

// 5 · Primero, quién quieres ser: arriba una estrella; las flechas de cada día apuntan a todos lados; en m giran y todas apuntan a la estrella.
G.f094_quien = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .1), sx = 0, sy = -135, est = ap(u, .2, .4), alinea = eio(P_(u, m - .1, m + .6));
  // la estrella
  const sr = 46 * (1 + .06 * Math.sin(u * 4)) * est; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const an = -Math.PI / 2 + i / 10 * TAU_, r = i % 2 ? sr * .45 : sr; const px = sx + Math.cos(an) * r, py = sy + Math.sin(an) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a * est); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(sx, sy, 56 + q * 30, a * est * (.15 + .3 * alinea) * (1 - q), 3); }
  // las flechas de los días (una rejilla)
  for (let i = 0; i < 12; i++) { const col = i % 4, fil = Math.floor(i / 4), x = -150 + col * 100, y = 5 + fil * 75, k = ap(u, .15 + i * .04, .25);
    const alAzar = hash(i, 7) * TAU_ + Math.sin(u * 1.5 + i) * .4, aEst = Math.atan2(sy - y, sx - x), an = lerp(alAzar, aEst, alinea) + (alinea > .99 ? Math.sin(u * 3 + i) * .03 : 0), L = 34;
    flecha(x - Math.cos(an) * L, y - Math.sin(an) * L, x + Math.cos(an) * L, y + Math.sin(an) * L, k, a * lerp(.55, 1, alinea), 4.5); }
  } finally { ctx.restore(); }
};

// libro abierto chiquito (centro x, y)
function f094_libro(x, y, s, a, hoja = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(k * 22, -32, k * 44, -26); ctx.lineTo(k * 44, 26); ctx.quadraticCurveTo(k * 22, 20, 0, 28); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); }
  for (let i = 0; i < 4; i++) { const ll = clamp(hoja * 4 - i); if (ll > 0) { linea(-36, -12 + i * 10, -36 + 28 * ll, -12 + i * 10, a * .7, 2.5); linea(8, -12 + i * 10, 8 + 28 * ll, -12 + i * 10, a * .7, 2.5); } }
  ctx.restore();
}
// 6 · En todas partes, en ninguna: un puntito salta de libro en libro sin leer ninguno; en m quedan pocos y uno crece y se llena de renglones.
G.f094_ninguna = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), foco = eio(P_(u, m, m + .55)), N = 9;
  const pos = i => [-170 + (i % 3) * 170, -105 + Math.floor(i / 3) * 110];
  for (let i = 0; i < N; i++) { if (i === 4) continue; const [x, y] = pos(i), vis = ap(u, .1 + i * .04, .25) * (1 - foco); f094_libro(x, y, 1.35, a * vis, 0); }
  // el libro elegido: crece al centro y se llena
  const [x4, y4] = pos(4); f094_libro(lerp(x4, 0, foco), lerp(y4, -20, foco), lerp(1.35, 3, foco), a, eio(P_(u, m + .3, d * .95)));
  // el puntito que salta sin parar (se queda en el libro grande en m)
  if (foco < 1) { const vel = 3.2, f = u * vel, i0 = Math.floor(f) % N, i1 = (Math.floor(f) + 1) % N, k = eio(f % 1), [ax, ay] = pos((i0 * 4) % N), [bx, by] = pos((i1 * 4) % N);
    const px = lerp(ax, bx, k), py = lerp(ay, by, k) - Math.sin(k * Math.PI) * 50; disco(px, py - 50, 13, a * (1 - foco));
    for (let t = 1; t < 5; t++) { const kk = eio(clamp(k - t * .08)); disco(lerp(ax, bx, kk), lerp(ay, by, kk) - Math.sin(kk * Math.PI) * 50 - 50, 13 - t * 2.2, a * (1 - foco) * .4 / t); } }
  // remate: raíces hacia abajo (a fondo)
  const raiz = eio(P_(u, m + .4, d)); if (raiz > 0) for (let i = -2; i <= 2; i++) { const pts = []; for (let j = 0; j <= 16; j++) { const q = j / 16; pts.push([i * 30 + Math.sin(q * 6 + i) * 10 * q, 70 + q * 150]); } trazo(pts, raiz, a * .6, 3); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, -20, 150 + q * 40, foco * .2 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f094_talcual: [['escaner', .12, .3], ['apagado', 'm', .35]],
  f094_impide: [['viento', .3, .3], ['acierto', .9, .3]],
  f094_testigo: [['ojo', .4, .35], ['latido', 'm', .3]],
  f094_orejas: [['zumbido', .1, .25], ['pop', 'm', .35]],
  f094_quien: [['chispa', .05, .3], ['vuelta', 'm', .35]],
  f094_ninguna: [['pasos', .1, .25], ['pagina', 'm', .35]],
});
