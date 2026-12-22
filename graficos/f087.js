// Gráficos de «7 ideas de Epicuro que NO conoces» (serie filosofía, f087, 12 dic 2026).

// helper: monito sentado mirando a la derecha (pies en y); brazo 0 abajo → 1 arriba; dir = -1 lo voltea
function f087_sentado(x, y, s, a, brazo = 0, dir = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const lw = 5;
  disco(0, -92, 15, a); linea(0, -76, -4, -30, a, lw); linea(-4, -30, 30, -30, a, lw); linea(30, -30, 34, 0, a, lw);
  const an = lerp(.9, -.9, brazo); linea(-2, -64, -2 + Math.cos(an) * 40, -64 + Math.sin(an) * 40, a, lw);
  ctx.restore();
}
function f087_camina(x, y, s, a, u, vel = 8, dir = 1) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  const p = Math.sin(u * vel) * .45, lw = 5;
  disco(0, -74, 15, a); linea(0, -58, 0, -24, a, lw);
  linea(0, -24, Math.sin(p) * 26, -24 + Math.cos(p) * 24, a, lw); linea(0, -24, Math.sin(-p) * 26, -24 + Math.cos(-p) * 24, a, lw);
  linea(0, -48, Math.sin(-p) * 20, -48 + Math.cos(-p) * 20, a, lw); linea(0, -48, Math.sin(p) * 20, -48 + Math.cos(p) * 20, a, lw);
  ctx.restore();
}
// copa
function f087_copa(x, y, s, a, giro = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-26, -50); ctx.lineTo(26, -50); ctx.quadraticCurveTo(24, -22, 0, -18); ctx.quadraticCurveTo(-24, -22, -26, -50); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  linea(0, -18, 0, -3, a, 3.5); linea(-14, 0, 14, 0, a, 3.5); ctx.restore();
}
// ojo
function f087_ojo(x, y, s, a, abre, mx, my) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const h = 18 * abre;
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -h * 2, 34, 0); ctx.quadraticCurveTo(0, h * 2, -34, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  if (abre > .2) { ctx.save(); ctx.clip(); disco(mx * 10, my * 6, 11, a); ctx.restore(); }
  ctx.restore();
}

// 1 · No era fiestero: una torre de copas crece y se tambalea; se tacha; en m se cae y queda un monito tranquilo que respira.
G.f087_fiesta = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), piso = 200, cae = ei(P_(u, m + .05, m + .6)), calma = ap(u, m + .25, .4), filas = [4, 3, 2, 1];
  linea(-230, piso, 230, piso, a * .45, 3);
  const tamb = Math.sin(u * 7) * .04 * P_(u, .2, m);
  let n = 0;
  for (let r = 0; r < 4; r++) for (let i = 0; i < filas[r]; i++) { const t0 = .1 + n * (m * .55 / 10), apr = ap(u, t0, .2); n++; if (apr <= 0) continue;
    const bx = (i - (filas[r] - 1) / 2) * 62, by = piso - r * 58, ang = tamb * (r + 1), rx = bx * Math.cos(ang) + (by - piso) * -Math.sin(ang), ry = piso + bx * Math.sin(ang) + (by - piso) * Math.cos(ang);
    const vx = (hash(r, i) - .5) * 300, fx = rx + vx * cae, fy = ry + cae * cae * 320 - Math.sin(cae * Math.PI) * 60;
    f087_copa(fx, fy, 1.1 * back(apr), a * apr * (1 - cae), ang + cae * (hash(i, r) - .5) * 6); }
  // botella que sirve de más (gotas que desbordan)
  const sirve = entre(u, m * .45, m, .2); if (sirve > 0) { ctx.save(); ctx.translate(60, piso - 300); ctx.rotate(2.1); rr(-18, -60, 36, 90, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * sirve); ctx.lineWidth = 4; ctx.stroke(); rr(-8, -88, 16, 30, 4); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 8; i++) { const q = cic_(u, 1.6, i / 8); disco(lerp(20, (i % 2 ? -1 : 1) * (40 + i * 14), q), lerp(piso - 260, piso - 10, q), 4, a * sirve * .8); } }
  tache(0, piso - 130, 90, P_(u, m * .7, m * .95), a * (1 - cae), 10);
  // la calma: monito quieto que respira, aro que late
  if (calma > 0) { const r = 1 + .03 * Math.sin(u * 2.2); ctx.save(); ctx.translate(0, piso); ctx.scale(r, r); monito(0, 0, { s: 2, a: calma }); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .45, k / 2); aro(0, piso - 80, 80 + q * 80, calma * .45 * (1 - q), 3); }
    palomita(130, piso - 170, 30, P_(u, m + .6, m + .9), calma, 8); }
  } finally { ctx.restore(); }
};

// 2 · Tres tipos de deseos: tres frascos. El pan (necesario), un banquete (de más) y una corona que se hace polvo (vacío).
G.f087_deseos = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), cy = 20, xs = [-180, 0, 180], ts = [.08, .36, .68], et = ['NECESARIO', 'DE MÁS', 'VACÍO'];
  for (let j = 0; j < 3; j++) { const x = xs[j], ap1 = ap(u, ts[j] * d, .3), bob = Math.sin(u * 2 + j) * 4, y = cy + bob, act = entre(u, ts[j] * d, (ts[j] + (j < 2 ? .3 : .4)) * d, .2);
    rr(x - 72, y - 95, 144, 190, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.05 + .06 * act) * a); ctx.fill(); ctx.strokeStyle = fg(a * (.55 + .45 * act)); ctx.lineWidth = 5; ctx.stroke();
    rr(x - 56, y - 118, 112, 24, 6); ctx.strokeStyle = fg(a * (.55 + .45 * act)); ctx.lineWidth = 4; ctx.stroke();
    mono_(et[j], x, y + 132, a * (.45 + .55 * ap1), 22);
    if (j === 0 && ap1 > 0) { const k = back(ap1); ctx.save(); ctx.translate(x, y + 30); ctx.scale(k, k); ctx.beginPath(); ctx.ellipse(0, 0, 50, 30, 0, Math.PI, 0); ctx.lineTo(50, 18); ctx.lineTo(-50, 18); ctx.closePath(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); for (let i = -1; i <= 1; i++) linea(i * 20 - 6, -20, i * 20 + 8, -6, a * .7, 3.5); ctx.restore(); }
    if (j === 1 && ap1 > 0) { for (let i = 0; i < 9; i++) { const q = ap(u, ts[1] * d + i * .07, .2); if (q <= 0) continue; const px = x + (hash(i, 7) - .5) * 90, py = y + 70 - Math.floor(i / 3) * 42 - (1 - q) * 40;
        if (i % 3 === 0) f087_copa(px, py + 16, .7, a * q); else if (i % 3 === 1) { for (let g = 0; g < 4; g++) disco(px + (g % 2) * 12 - 6, py - Math.floor(g / 2) * 11, 6, a * q * .9); } else { ctx.beginPath(); ctx.ellipse(px, py, 22, 13, -.3, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * q); ctx.lineWidth = 3.5; ctx.stroke(); linea(px + 18, py - 8, px + 32, py - 18, a * q, 4); } } }
    if (j === 2 && ap1 > 0) { const polvo = P_(u, ts[2] * d + .55, d * .95), cr = a * ap1 * (1 - polvo);
      ctx.save(); ctx.translate(x, y + 10); ctx.beginPath(); ctx.moveTo(-40, 20); ctx.lineTo(-40, -22); ctx.lineTo(-20, 0); ctx.lineTo(0, -32); ctx.lineTo(20, 0); ctx.lineTo(40, -22); ctx.lineTo(40, 20); ctx.closePath(); ctx.setLineDash([8, 6]); ctx.strokeStyle = fg(cr); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      for (let i = 0; i < 16; i++) { const q = clamp(polvo * 1.4 - hash(i, 2) * .4), px = x + (hash(i, 1) - .5) * 80 + Math.sin(u * 3 + i) * 10 * q, py = y + 10 - q * 160; if (q > 0 && q < 1) disco(px, py, 3, a * .7 * (1 - q)); } }
  }
  palomita(xs[0], cy - 170, 26, P_(u, d * .2, d * .3), a, 7);
  } finally { ctx.restore(); }
};

// 3 · Nunca es tarde: cuatro edades en fila (8, 18, 40, 80); en m a cada uno se le prende un foco.
G.f087_tarde = (u, d, m) => {
  ctx.save(); ctx.scale(1.45, 1.45); try {
  const a = ap(u, .1), piso = 165, xs = [-165, -55, 55, 165], ss = [.85, 1.15, 1.3, 1.2], ed = ['8', '18', '40', '80'];
  linea(-200, piso, 200, piso, a * .45, 3);
  for (let i = 0; i < 4; i++) { const ap1 = ap(u, .03 + i * m * .15, .3), x = xs[i], s = ss[i], inc = i === 3 ? .14 + Math.sin(u * 2) * .02 : Math.sin(u * 2 + i) * .02;
    monito(x, piso, { s, a: a * ap1, inc, brazos: i === 0 ? .2 + .2 * Math.sin(u * 5) : 0 });
    if (i === 3) linea(x + 34, piso - 60, x + 44, piso, a * ap1, 5);
    mono_(ed[i], x, piso + 34, a * ap1, 28);
    const fo = ap(u, m + i * .18, .3), hy = piso - (74 + 50) * s - 30; foco(x + (i === 3 ? 18 : 0), hy, 1.1 * back(fo), a * fo, .6 + .4 * Math.sin(u * 4 + i)); }
  } finally { ctx.restore(); }
};

// 4 · El dolor pasa: gráfica dolor/tiempo. Se dibuja un pico alto y angosto (fuerte, corto) y una loma baja y larga (leve, largo); en m la zona «alto y largo» queda vacía y se tacha.
G.f087_dolor = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), x0 = -220, y0 = 190, X1 = 240, Y1 = -210, pico = P_(u, .15, m * .5), loma = P_(u, m * .45, m), zona = ap(u, m + .1, .3), tch = P_(u, m + .4, m + .8);
  // ejes
  flecha(x0, y0, x0, Y1, ap(u, 0, .3), a, 5); flecha(x0, y0, X1, y0, ap(u, 0, .3), a, 5);
  mono_('DOLOR', x0 + 70, Y1 + 5, a * .8, 24); mono_('TIEMPO', X1 - 20, y0 + 32, a * .8, 22);
  // la curva: pico alto y angosto, luego loma baja y larga
  const f = (x) => { const p1 = Math.exp(-((x + 140) ** 2) / (2 * 14 ** 2)) * 330, p2 = Math.exp(-((x - 70) ** 2) / (2 * 75 ** 2)) * 70; return y0 - p1 - p2; };
  const pts = []; for (let i = 0; i <= 120; i++) { const x = x0 + 10 + i * (X1 - x0 - 30) / 120; pts.push([x, f(x)]); }
  const n1 = 45, av = (pico * n1 + loma * (120 - n1)) / 120;
  ctx.save(); ctx.beginPath(); const nv = Math.floor(av * 120); pts.slice(0, nv + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineTo(pts[nv][0], y0); ctx.lineTo(pts[0][0], y0); ctx.closePath(); ctx.fillStyle = fg(.12 * a * ap(u, m + .05, .3)); ctx.fill(); ctx.restore();
  trazo(pts, av, a, 6);
  // punto que recorre la curva
  if (av > 0 && av < 1) { const q = pts[Math.floor(av * 120)]; disco(q[0], q[1], 9, a); }
  // letreros de cada parte
  mono_('FUERTE', -62, -150, a * ap(u, m * .35, .3), 24); linea(-165, 206, -115, 206, a * ap(u, m * .35, .3), 4); mono_('CORTO', -140, 232, a * ap(u, m * .35, .3), 22);
  mono_('LEVE', 70, 70, a * ap(u, m * .85, .3), 24); linea(-10, 206, 150, 206, a * ap(u, m * .85, .3), 4); mono_('LARGO', 70, 232, a * ap(u, m * .85, .3), 22);
  // la zona imposible: alto y largo, vacía
  if (zona > 0) { rr(-20, -190, 200, 150, 12); ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 20; ctx.strokeStyle = fg(a * zona * .8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); tache(80, -115, 52, tch, a, 9); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(80, -115, 80 + q * 60, ap(u, m + .8, .3) * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 5 · Con quién comer: él en la mesa con una silla vacía («?»); llega el amigo, brindan; en m aparece un lobo solo, tachado.
G.f087_mesa = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), piso = 200, mesa = 95, llega = eio(P_(u, m * .25, m * .7)), sienta = ap(u, m * .7, .2), brinda = P_(u, m * .78, m), lobo = ap(u, m, .3);
  linea(-240, piso, 240, piso, a * .45, 3);
  linea(-110, mesa, 110, mesa, a, 6); linea(-90, mesa, -90, piso, a, 5); linea(90, mesa, 90, piso, a, 5);
  // platos
  for (const x of [-55, 55]) { ctx.beginPath(); ctx.ellipse(x, mesa - 6, 30, 7, 0, 0, TAU_); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); }
  for (let i = 0; i < 3; i++) { const q = cic_(u, .8, i / 3); linea(-55 + (i - 1) * 10, mesa - 18 - q * 40, -55 + (i - 1) * 10 + Math.sin(q * 6) * 5, mesa - 28 - q * 40, a * .5 * Math.sin(q * Math.PI), 2.5); }
  // sillas
  for (const sx of [-1, 1]) { linea(sx * 150, piso, sx * 150, piso - 58, a * .7, 4); linea(sx * 150, piso - 58, sx * 120, piso - 58, a * .7, 4); linea(sx * 165, piso - 58, sx * 165, piso - 130, a * .7, 4); linea(sx * 120, piso - 58, sx * 120, piso, a * .7, 4); }
  // él
  const br = brinda > 0 ? Math.sin(clamp(brinda * 1.2) * Math.PI / 2) : .3;
  f087_sentado(-150, piso - 2, 1.35, a, br);
  // el amigo: camina y se sienta
  if (sienta < 1) f087_camina(lerp(290, 150, llega), piso, 1.35, a * (1 - sienta), u, 8, -1);
  if (sienta > 0) f087_sentado(150, piso - 2, 1.35, a * sienta, br, -1);
  T('?', 150, piso - 170 + Math.sin(u * 4) * 6, { z: 70, w: 800, a: a * ap(u, .15) * (1 - sienta) });
  // copas que chocan
  if (brinda > 0) { const k = eio(brinda); f087_copa(lerp(-110, -18, k), lerp(-10, -40, k), .9, a * ap(u, m * .78, .15), .3 - .3 * k); f087_copa(lerp(110, 18, k), lerp(-10, -40, k), .9, a * ap(u, m * .78, .15), -.3 + .3 * k);
    if (brinda >= 1) for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_, q = cic_(u, .9, i / 16); linea(Math.cos(an) * (24 + q * 20), -90 + Math.sin(an) * (24 + q * 20), Math.cos(an) * (34 + q * 26), -90 + Math.sin(an) * (34 + q * 26), a * .6 * (1 - q), 3); } }
  // el lobo solo, tachado, arriba
  if (lobo > 0) { const lx = 0, ly = -190, s = 1.1 * back(lobo); ctx.save(); ctx.translate(lx, ly + Math.sin(u * 2) * 3); ctx.scale(s, s);
    const pts = [[-40, -6], [-50, -58], [-20, -34], [0, -38], [20, -34], [50, -58], [40, -6], [30, 22], [10, 46], [0, 52], [-10, 46], [-30, 22]];
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * lobo); ctx.fill(); ctx.strokeStyle = fg(lobo); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    disco(-16, -4, 4.5, lobo); disco(16, -4, 4.5, lobo); disco(0, 36, 7, lobo); ctx.restore();
    tache(lx, ly, 70, P_(u, m + .5, m + .9), a, 8); }
  } finally { ctx.restore(); }
};

// 6 · Vive oculto: reflectores y ojos sobre él; camina fuera de la luz a su casita; en m los ojos se cierran, la luz se apaga y sale humo de la chimenea.
G.f087_oculto = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), piso = 220, va = eio(P_(u, m * .55, m + .2)), apaga = ap(u, m, .4), cierra = eio(P_(u, m, m + .5));
  linea(-250, piso, 250, piso, a * .45, 3);
  const mx = lerp(70, -150, va);
  // reflectores
  const L = a * (1 - apaga); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 250, -230); ctx.lineTo(70 - 60, piso); ctx.lineTo(70 + 60, piso); ctx.closePath(); ctx.fillStyle = fg(.08 * L); ctx.fill(); disco(sx * 250, -230, 14, L); }
  ctx.beginPath(); ctx.ellipse(70, piso, 70, 12, 0, 0, TAU_); ctx.fillStyle = fg(.18 * L); ctx.fill();
  // ojos y flashes
  const ojos = [[-170, -150], [-40, -215], [100, -205], [200, -120], [-220, -40], [230, 10]];
  ojos.forEach(([x, y], i) => { const ab = (1 - cierra) * (.85 + .15 * Math.sin(u * 3 + i)) * ap(u, .15 + i * .08, .2); f087_ojo(x, y, 1, a * (.4 + .6 * (1 - cierra)), Math.max(.05, ab), clamp((mx - x) / 200, -1, 1), clamp((piso - 100 - y) / 200, -1, 1));
    const fl = cic_(u, .7, hash(i, 5)); if (cierra < .5 && fl < .15) for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + .78; linea(x + Math.cos(an) * 10, y + 40 + Math.sin(an) * 10, x + Math.cos(an) * 24, y + 40 + Math.sin(an) * 24, a * (1 - fl / .15) * .8, 3); } });
  // casita con árbol
  const hx = -185, hy = piso; ctx.beginPath(); ctx.moveTo(hx - 50, hy); ctx.lineTo(hx - 50, hy - 70); ctx.lineTo(hx, hy - 115); ctx.lineTo(hx + 50, hy - 70); ctx.lineTo(hx + 50, hy); ctx.strokeStyle = fg(a * .9); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(hx + 20, hy - 120, 16, 30, 2); ctx.stroke(); rr(hx - 14, hy - 44, 28, 44, 4); ctx.stroke();
  rr(hx + 18, hy - 60, 20, 20, 3); ctx.fillStyle = fg(.6 * a * apaga); ctx.fill();
  for (let i = 0; i < 4; i++) { const q = cic_(u, .45, i / 4); disco(hx + 28 + Math.sin(q * 5 + i) * 10, hy - 130 - q * 90, 6 + q * 10, a * apaga * .35 * (1 - q)); }
  linea(hx + 95, piso, hx + 95, piso - 70, a * .8, 5); ctx.beginPath(); ctx.arc(hx + 95, piso - 100, 36 + Math.sin(u * 2) * 2, 0, TAU_); ctx.fillStyle = fg(.12 * a); ctx.fill(); aro(hx + 95, piso - 100, 36 + Math.sin(u * 2) * 2, a * .8, 4);
  // él
  if (va < 1) f087_camina(mx, piso, 1.3, a, u, va > 0 ? 8 : 0, -1); else monito(mx + 10, piso, { s: 1.3, a, brazos: .1 });
  if (va <= 0) for (let i = 0; i < 3; i++) { const q = cic_(u, 1.5, i / 3); disco(mx + 22 + i * 6, piso - 120 + q * 30, 3, a * .7 * (1 - q)); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(hx, piso - 60, 90 + q * 60, apaga * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 7 · Su último día: acostado con rayos de dolor; de su cabeza salen burbujas con el recuerdo de sus amigos en la mesa; en m el recuerdo crece y brilla.
G.f087_ultimo = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), cama = 170, crece = eio(P_(u, m, m + .6)), rec = ap(u, m * .5, .4);
  // cama
  rr(-200, cama, 400, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-200, cama - 40, -200, cama + 80, a, 6); linea(200, cama - 10, 200, cama + 80, a, 6);
  rr(-188, cama - 26, 70, 26, 10); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3.5; ctx.stroke();
  // él acostado (respira)
  const r = Math.sin(u * 2) * 3; disco(-150, cama - 34, 18, a); linea(-130, cama - 22, 80, cama - 22 - r, a, 6); linea(80, cama - 22 - r, 150, cama - 18, a, 5);
  ctx.beginPath(); ctx.moveTo(-120, cama - 10); ctx.quadraticCurveTo(0, cama - 52 - r, 170, cama - 10); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 3; ctx.stroke();
  // dolor: zigzags que tiemblan (se calman en m)
  const dol = a * (1 - crece * .7); for (let k = 0; k < 3; k++) { const x0 = -20 + k * 60, j = Math.sin(u * 18 + k) * 3; trazo([[x0, cama - 62 + j], [x0 + 10, cama - 80 - j], [x0 + 20, cama - 62 + j], [x0 + 30, cama - 80 - j]], 1, dol * (.5 + .4 * Math.sin(u * 9 + k)), 3.5); }
  // burbujas de pensamiento
  for (let i = 0; i < 3; i++) disco(-130 + i * 26, cama - 70 - i * 34, 7 + i * 4, a * ap(u, m * .3 + i * .1, .2) * .9);
  // el recuerdo: nube con amigos alrededor de una mesa
  if (rec > 0) { const s = lerp(.8, 1.15, crece) * back(rec), cx = 40, cy = -110; ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU_, x = Math.cos(an) * 160, y = Math.sin(an) * 95; ctx.moveTo(x + 44, y); ctx.arc(x, y, 44, 0, TAU_); } ctx.fillStyle = bg(1); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 178, 112, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill();
    for (let i = 0; i < 18; i++) { const an = i / 18 * TAU_; aro(Math.cos(an) * 160, Math.sin(an) * 98, 24, rec * (.7 + .3 * crece), 4, an - 1.1, an + 1.1); }
    linea(-70, 40, 70, 40, rec, 5); linea(-55, 40, -55, 80, rec * .8, 4); linea(55, 40, 55, 80, rec * .8, 4);
    f087_sentado(-110, 80, .85, rec, .3 + .3 * Math.sin(u * 3)); f087_sentado(110, 80, .85, rec, .3 + .3 * Math.sin(u * 3 + 2), -1); monito(0, 36, { s: .7, a: rec, brazos: .5 + .4 * Math.sin(u * 4) });
    ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .55, k / 2); aro(cx, cy, 200 + q * 60, crece * .35 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f087_fiesta: [['cristal', .3, .25], ['tachar', .45, .3], ['caida', 'm', .35]],
  f087_deseos: [['pop', .08, .3], ['pop', .36, .3], ['viento', .75, .3]],
  f087_tarde: [['tic', .1, .25], ['encendido', 'm', .35]],
  f087_dolor: [['subida', .1, .3], ['descenso', .35, .3], ['tachar', .75, .35]],
  f087_mesa: [['pasos', .2, .3], ['cristal', .55, .35], ['tachar', .8, .3]],
  f087_oculto: [['obturador', .1, .3], ['pasos', .4, .3], ['apagado', 'm', .35]],
  f087_ultimo: [['latido', .05, .3], ['burbujas', .3, .25], ['ascenso', 'm', .35]],
});
