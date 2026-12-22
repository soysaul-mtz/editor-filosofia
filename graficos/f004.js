// Gráficos de «6 dilemas morales que te ponen a prueba» (serie filosofía f004, 12 dic 2026).

// persona acostada (cabeza en x, y; cuerpo hacia la derecha)
function f004_acostado(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-30, -6, 56, 22, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke();
  const res = 1 + .05 * Math.sin(u * 2.4);
  disco(0, -14, 15, 1, bg(1)); aro(0, -14, 15, a, 4.5); linea(-6, -16, -1, -16, a * .8, 2.5);
  ctx.beginPath(); ctx.moveTo(14, 4); ctx.bezierCurveTo(40, -26 * res, 120, -24 * res, 150, -6); ctx.lineTo(150, 8); ctx.lineTo(14, 8); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(150, -4, 162, -18, a, 4.5); linea(150, 2, 164, -8, a, 4.5);
  ctx.restore();
}

// 1 · El dilema del tranvía: el tranvía llega a la bifurcación; cinco en una vía, uno en la otra; la palanca duda.
G.f004_tranvia = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), duda = ap(u, m - .2, .35), fx = -40, y0 = -40, y1 = 150;
  // vías: la principal y el desvío (curva)
  const ramal = []; for (let i = 0; i <= 24; i++) { const k = i / 24, e = eio(k); ramal.push([lerp(fx, 260, k), lerp(y0, y1, e)]); }
  for (const off of [-12, 12]) { linea(-270, y0 + off, 260, y0 + off, a * .8, 3.5); trazo(ramal.map(([x, y]) => [x, y + off]), 1, a * .8, 3.5); }
  for (let i = 0; i < 18; i++) { const x = -260 + i * 30; linea(x, y0 - 20, x, y0 + 20, a * .3, 3); }
  for (let i = 2; i < 24; i += 2) { const [x, y] = ramal[i]; linea(x, y - 20, x, y + 20, a * .3, 3); }
  // las personas: cinco en la principal, una en el desvío
  for (let i = 0; i < 5; i++) monito(130 + i * 30, y0 + 6, { s: .62, a, brazos: .6 * Math.sin(u * 6 + i) });
  monito(225, y1 + 6, { s: .62, a, brazos: .6 * Math.sin(u * 6 + 3) });
  // el tranvía se acerca a la bifurcación y frena justo antes
  const tx = lerp(-250, -150, eo(P_(u, .1, m))) + Math.sin(u * 20) * 1.5 * (1 - duda);
  ctx.save(); ctx.translate(tx, y0 - 30);
  rr(-70, -70, 140, 84, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 3; i++) { rr(-56 + i * 40, -56, 32, 30, 5); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke(); }
  linea(0, -70, -20, -100, a * .7, 3); linea(-20, -100, 20, -100, a * .7, 3);
  for (const wx of [-40, 40]) { disco(wx, 20, 13, 1, bg(1)); aro(wx, 20, 13, a, 4); linea(wx, 20, wx + Math.cos(u * 12) * 10, 20 + Math.sin(u * 12) * 10, a, 2.5); }
  disco(76, -20, 7, a * (.6 + .4 * Math.sin(u * 10)));
  ctx.restore();
  // la palanca: oscila entre una vía y la otra
  const lx = fx - 10, ly = 180, ang = -.5 + Math.sin(u * 2.4) * .45 * (.4 + .6 * duda);
  rr(lx - 34, ly, 68, 24, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  linea(lx, ly + 4, lx + Math.sin(ang) * 90, ly + 4 - Math.cos(ang) * 90, a, 6); disco(lx + Math.sin(ang) * 90, ly + 4 - Math.cos(ang) * 90, 14, a);
  T('?', lx - 110, ly - 50 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, m - .2, .4), w: 800, a: duda });
  } finally { ctx.restore(); }
};

// 2 · El velo de la ignorancia: tras el velo no sabes qué te toca (la moneda gira); la balanza se empareja.
G.f004_velo = (u, d, m) => {
  const a = ap(u, .1), justo = eio(P_(u, m, m + .6));
  // la persona tras el velo
  const vx = -150, vy = 90;
  monito(vx, vy + 70, { s: 1.6, a });
  ctx.beginPath(); ctx.moveTo(vx - 80, vy - 120); ctx.bezierCurveTo(vx - 30, vy - 150, vx + 30, vy - 150, vx + 80, vy - 120);
  for (let i = 0; i <= 10; i++) { const x = lerp(vx + 80, vx - 80, i / 10); ctx.lineTo(x, vy + 10 + Math.sin(i * 1.3 + u * 3) * 10); }
  ctx.closePath(); ctx.fillStyle = bg(.55); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 1; i < 5; i++) { const x = vx - 80 + i * 32; linea(x, vy - 130, x + Math.sin(u * 3 + i) * 6, vy + 5, a * .35, 2.5); }
  // la moneda que gira: RICO / POBRE
  const cx = 130, cy = -120, g = u * 2.6, w = Math.abs(Math.cos(g)), cara = Math.cos(g) > 0;
  ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(4, 95 * w), 95, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(2, 78 * w), 78, 0, 0, TAU_); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 2.5; ctx.stroke();
  if (w > .35) { ctx.save(); ctx.translate(cx, cy); ctx.scale(w, 1); mono_(cara ? 'RICO' : 'POBRE', 0, 2, a, 30); ctx.restore(); }
  T('?', vx + 120, -150 + Math.sin(u * 4) * 6, { z: 80, w: 800, a: a * (1 - justo) });
  // la balanza: empieza chueca, se empareja en el remate
  const bx = 130, by = 90, inc = lerp(.32, 0, justo) + Math.sin(u * 3) * .02 * (1 - justo), L = 120;
  linea(bx, by, bx, by + 150, a, 5); linea(bx - 50, by + 150, bx + 50, by + 150, a, 5); disco(bx, by, 9, a);
  const lx = bx - Math.cos(inc) * L, ly = by - Math.sin(inc) * L, rx = bx + Math.cos(inc) * L, ry = by + Math.sin(inc) * L;
  linea(lx, ly, rx, ry, a, 5);
  for (const [x, y, big] of [[lx, ly, false], [rx, ry, true]]) { linea(x, y, x - 40, y + 55, a * .6, 2.5); linea(x, y, x + 40, y + 55, a * .6, 2.5); ctx.beginPath(); ctx.moveTo(x - 50, y + 55); ctx.quadraticCurveTo(x, y + 80, x + 50, y + 55); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); monito(x, y + 55, { s: lerp(big ? .62 : .38, .5, justo), a }); }
  palomita(bx, by - 52, 26, P_(u, m + .5, m + .85), ap(u, m + .5), 7);
};

// 3 · El anillo de Giges: te pones el anillo y desapareces; el ojo que vigila se cierra.
G.f004_giges = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), inv = eio(P_(u, d * .14, m - .1)), cierra = eio(P_(u, m, m + .5));
  // el anillo girando
  const rx0 = -140, ry0 = -60, g = u * 1.8, w = .25 + .75 * Math.abs(Math.cos(g));
  ctx.save(); ctx.translate(rx0, ry0);
  ctx.beginPath(); ctx.ellipse(0, 0, 80 * w, 80, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 14; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 80 * w, 80, 0, 0, TAU_); ctx.strokeStyle = bg(1); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -126); ctx.lineTo(26, -100); ctx.lineTo(0, -80); ctx.lineTo(-26, -100); ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + u * 2, r = 46 + 10 * Math.sin(u * 6 + i); linea(Math.cos(an) * 34, -103 + Math.sin(an) * 34, Math.cos(an) * r, -103 + Math.sin(an) * r, a * .6, 2.5); }
  ctx.restore();
  // la persona: sólida → punteada (invisible)
  const mx = 40, my = 210, s = 1.75;
  monito(mx, my, { s, a: a * (1 - inv) });
  if (inv > 0) { ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.setLineDash([5, 6]); ctx.strokeStyle = fg(a * inv * .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -74, 15, 0, TAU_); ctx.moveTo(0, -58); ctx.lineTo(0, -24); ctx.lineTo(-13, 0); ctx.moveTo(0, -24); ctx.lineTo(13, 0); ctx.moveTo(-18, -32); ctx.lineTo(0, -48); ctx.lineTo(18, -32); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 8; k++) { const q = cic_(u, .6, hash(k, 2)); disco(mx + (hash(k, 3) - .5) * 70, my - 20 - q * 150, 3, a * inv * .6 * Math.sin(q * Math.PI)); } }
  // el ojo que vigila, y se cierra
  const ex = 150, ey = -70, ab = 1 - cierra, ea = ap(u, .3);
  ctx.save(); ctx.translate(ex, ey);
  ctx.beginPath(); ctx.moveTo(-95, 0); ctx.quadraticCurveTo(0, -80 * ab - 4, 95, 0); ctx.quadraticCurveTo(0, 80 * ab + 4, -95, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ea); ctx.lineWidth = 5; ctx.stroke();
  if (ab > .08) { ctx.save(); ctx.clip(); const px = Math.sin(u * 1.5) * 18 + lerp(0, -30, inv); aro(px, 0, 34, ea, 4.5); disco(px, 0, 16, ea); ctx.restore(); }
  if (cierra > .5) for (let i = 0; i < 5; i++) { const x = -60 + i * 30; linea(x, 4, x - (2 - i) * 6, 26, ea * cierra, 3.5); }
  ctx.restore();
  T('?', 150, 80 + Math.sin(u * 4) * 6, { z: 110 * rebote(u, m + .3, .4), w: 800, a: ap(u, m + .3, .3) });
  } finally { ctx.restore(); }
};

// 4 · El niño que se ahoga: lo salvas aunque se mojen tus zapatos… ¿y el que está lejos?
G.f004_nino = (u, d, m) => {
  const a = ap(u, .1), lejos = eio(P_(u, m, m + .6)), sx = lerp(0, -95, lejos), sc = lerp(1.18, .9, lejos);
  ctx.save(); ctx.translate(sx, 0); ctx.scale(sc, sc);
  // el estanque
  const px = -30, py = 130;
  ctx.beginPath(); ctx.ellipse(px, py, 200, 70, 0, 0, TAU_); ctx.fillStyle = fg(.06 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 20; i++) { const x = px - 150 + i * 15; pts.push([x, py - 20 + k * 22 + Math.sin(x / 20 + u * 3 + k) * 5]); } trazo(pts, 1, a * .35, 2.5); }
  // el niño, con la mano arriba
  const salva = eio(P_(u, d * .3, m)), nx = px + 60, ny = py - 10 - salva * 40 + Math.sin(u * 5) * 6 * (1 - salva);
  disco(nx, ny - 20, 16, 1, bg(1)); aro(nx, ny - 20, 16, a, 4); linea(nx + 10, ny - 30, nx + 28 + Math.sin(u * 9) * 8 * (1 - salva), ny - 72, a, 4.5);
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); aro(nx, ny, 20 + q * 50, a * .5 * (1 - q) * (1 - salva), 2.5); }
  // quien ayuda: entra al agua y lo saca; los zapatos se mojan
  const hx = lerp(-230, nx - 50, eio(P_(u, .1, d * .3))), hy = lerp(40, py + 10, eio(P_(u, d * .15, d * .3)));
  monito(hx, hy, { s: 1.3, a, brazos: lerp(.2, .8, salva) });
  for (const o of [-1, 1]) { rr(hx + o * 17 - 12, hy - 6, 24, 12, 4); ctx.fillStyle = fg(a); ctx.fill(); }
  for (let k = 0; k < 6; k++) { const q = cic_(u, 1.4, k / 6), an = -1.57 + (hash(k, 1) - .5) * 2; disco(hx + Math.cos(an) * q * 60, hy - 8 + Math.sin(an) * q * 60 + q * q * 40, 4, a * .7 * (1 - q) * entre(u, d * .2, d * .6)); }
  ctx.restore();
  // el otro niño, lejos: cada vez más chiquito, con su línea punteada
  if (lejos > 0) {
    const fx = 235, fy = -40, la = lejos;
    linea(-40, -40, fx - 40, fy, la * .55, 3, [8, 10]);
    disco(fx, fy - 24, 14, la); aro(fx, fy - 24, 14, la, 3); linea(fx, fy - 10, fx, fy + 30, la, 4); linea(fx, fy - 2, fx + 22, fy - 30 + Math.sin(u * 9) * 8, la, 4); linea(fx, fy, fx - 18, fy + 14, la, 4);
    for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); aro(fx, fy + 30, 16 + q * 40, la * .5 * (1 - q), 2.5); }
    mono_('LEJOS', fx, fy + 80, la, 26);
    T('?', 80, -150 + Math.sin(u * 4) * 6, { z: 110 * rebote(u, m + .4, .4), w: 800, a: ap(u, m + .4, .3) });
  }
};

// 5 · El dilema de Heinz: ella se apaga en la cama; la medicina está tras el vidrio; la mano se detiene.
G.f004_heinz = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), duda = ap(u, m, .35);
  // la cama con la esposa y el monitor del corazón
  linea(-270, 200, -50, 200, a * .6, 4); rr(-265, 150, 210, 50, 10); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3.5; ctx.stroke();
  f004_acostado(-235, 148, 1.2, a, u);
  const mx = -160, my = -60; rr(mx - 100, my - 60, 200, 120, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(mx, my + 60, mx, 150, a * .4, 3);
  const amp = lerp(1, .25, P_(u, .2, d)), pts = [];
  for (let i = 0; i <= 60; i++) { const x = mx - 85 + i * 170 / 60, ph = ((i / 60) * 2 - u * 1.2) % 1, q = ((ph % 1) + 1) % 1; const pico = q > .45 && q < .55 ? Math.sin((q - .45) / .1 * Math.PI) * 42 : 0; pts.push([x, my + 10 - pico * amp]); }
  trazo(pts, 1, a, 3.5);
  // la medicina tras el vidrio, con su precio
  const vx = 165, vy = 20;
  rr(vx - 90, vy - 150, 180, 250, 14); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 3; i++) linea(vx - 70 + i * 30, vy - 130, vx - 90 + i * 30, vy - 60, a * .3, 3);
  const bb = 1 + .04 * Math.sin(u * 4);
  ctx.save(); ctx.translate(vx, vy); ctx.scale(bb, bb); rr(-36, -50, 72, 110, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(-22, -74, 44, 24, 6); ctx.strokeStyle = fg(a); ctx.stroke(); linea(-16, 5, 16, 5, a, 7); linea(0, -11, 0, 21, a, 7); ctx.restore();
  rr(vx - 60, vy + 70, 120, 40, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  mono_('$' + '$'.repeat(Math.min(4, Math.floor(P_(u, .3, d * .5) * 4))), vx, vy + 91, a, 26);
  // Heinz, con la mano que va hacia el vidrio y se detiene
  const hx = 0, hy = 200, va = eio(P_(u, m - .3, m + .2)), tiembla = Math.sin(u * 18) * 3 * duda;
  monito(hx, hy, { s: 1.5, a });
  linea(hx + 4, hy - 72, lerp(hx + 40, vx - 100, va) + tiembla, hy - lerp(60, 110, va), a, 7.5);
  T('?', 0, -10 + Math.sin(u * 4) * 6, { z: 110 * rebote(u, m, .4), w: 800, a: duda });
  } finally { ctx.restore(); }
};

// 6 · El dilema del prisionero: dos celdas; cada uno puede callar o señalar al otro. Si los dos señalan, los dos pagan más.
G.f004_prisionero = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), delata = eio(P_(u, m, m + .4));
  for (const s of [-1, 1]) {
    const cx = s * 140, cy = 60;
    // la celda
    rr(cx - 110, cy - 150, 220, 300, 10); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    // el preso
    const px = cx + s * -10;
    monito(px, cy + 140, { s: 1.35, a, brazos: s * 0 });
    // antes: duda (dedo en la boca o señalar); en el remate: señala al otro
    const alterna = Math.sin(u * 3.2 + (s > 0 ? 1.5 : 0)) > 0, pa = 1 - delata;
    if (pa > .02) { if (alterna) linea(px, cy + 6, px, cy + 52, a * pa, 5); else linea(px, cy + 58, px - s * 50, cy + 40, a * pa, 5); }
    if (delata > 0) flecha(px, cy + 50, px - s * 120 * delata, cy + 20, 1, a, 6);
    // los barrotes adelante
    for (let i = 0; i < 6; i++) linea(cx - 90 + i * 36, cy - 150, cx - 90 + i * 36, cy + 150, a * .7, 4);
    // las marcas de los años, que crecen en el remate
    const n = Math.floor(lerp(2, 9, eio(P_(u, m + .3, d * .95))));
    for (let i = 0; i < n; i++) { const g = i % 5 === 4, x = cx - 70 + (i % 5) * 22 + Math.floor(i / 5) * 0, y = cy - 230 + Math.floor(i / 5) * 46; if (g) linea(x - 92, y + 10, x + 4, y - 10, a, 4); else linea(x, y - 18, x, y + 18, a * ap(u, .2 + i * .02), 4); }
  }
  // en medio: el muro
  linea(0, -110, 0, 220, a * .5, 3, [8, 8]);
  for (const s of [-1, 1]) tache(s * 140, -30, 34, P_(u, m + .5, m + .8), ap(u, m + .5) * (.8 + .2 * Math.sin(u * 6)), 7);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f004_tranvia: [['engranes', .1, .3], ['interruptor', 'm', .35]],
  f004_velo: [['vuelta', .15, .3], ['acierto', 'm', .3]],
  f004_giges: [['campanilla', .14, .35], ['ojo', 'm', .3]],
  f004_nino: [['burbujas', .2, .3], ['radar', 'm', .3]],
  f004_heinz: [['latido', .1, .35], ['subida', 'm', .3]],
  f004_prisionero: [['cierre_metal', .1, .3], ['mazo', 'm', .35]],
});
