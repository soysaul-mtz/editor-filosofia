// Gráficos de «7 palabras japonesas sin traducción» (serie filosofía, bloque D, 12 dic 2026).

// 1 · Ikigai: alguien acostado; una lucecita lo jala y se levanta. En m la luz se hace chiquita pero sigue latiendo: no tiene que ser grande.
G.f232_ikigai = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), by = 120, piso = by + 62, lev = eio(P_(u, .45, m * .9));
  // la cama
  rr(-215, by - 34, 250, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(-215, by - 110, -215, piso, a, 5); linea(35, by - 45, 35, piso, a, 5); linea(-190, by, -190, piso, a * .7, 4); linea(10, by, 10, piso, a * .7, 4);
  rr(-200, by - 56, 62, 22, 10); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3.5; ctx.stroke();
  linea(-250, piso, 230, piso, a * .5, 3);
  // la persona: acostada → de pie a un lado de la cama
  const x = lerp(-40, 130, lev), y = lerp(by - 40, piso, lev) - Math.sin(lev * Math.PI) * 50, inc = lerp(-1.57, 0, lev);
  monito(x, y, { s: 1.25, a, inc, brazos: lev > .95 ? .6 + .25 * Math.sin(u * 5) : 0 });
  // zzz mientras duerme
  for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); T('z', -130 + q * 40, by - 80 - q * 90, { z: 26 + q * 14, w: 800, a: (1 - lev) * a * Math.sin(q * Math.PI) }); }
  // la razón: una luz que late, arriba a la derecha
  const chica = eio(P_(u, m, m + .6)), lx = lerp(120, 130, lev), ly = lerp(-110, -40, lev), r = lerp(38, 14, chica) * (1 + .1 * Math.sin(u * 7));
  disco(lx, ly, r, a); aro(lx, ly, r + 14, a * .5, 3);
  for (let k = 0; k < 3; k++) { const q = cic_(u, lerp(.5, .9, chica), k / 3); aro(lx, ly, r + 10 + q * lerp(50, 110, chica), a * (1 - q) * lerp(.3, .6, chica), 2.5); }
  // el hilo que lo jala
  if (lev < 1) linea(lx, ly, x + Math.sin(inc) * -95, y - Math.cos(inc) * 95, a * .45 * ap(u, .25, .3), 3, [6, 9]);
  } finally { ctx.restore(); }
};

// 2 · Wabi-sabi: un cuenco hecho a mano que se va gastando (grieta, despostillada, manchas); en m llega uno nuevo, perfecto y sin chiste, y el viejo brilla.
const f232_cuenco = (cx, cy, s, irr, al, rel = 0) => {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const t = i / 40, an = Math.PI * t, x = -Math.cos(an) * 120, y = Math.sin(an) * 100 + irr * Math.sin(t * 11 + 1) * 6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.lineTo(118, -2); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(rel * al); ctx.fill();
  ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const an = TAU_ * i / 40, x = Math.cos(an) * 120, y = Math.sin(an) * 22 + irr * Math.sin(an * 5) * 4; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.stroke();
  linea(-40, 100, -44, 118, al, 5); linea(40, 100, 44, 118, al, 5); linea(-44, 118, 44, 118, al, 5);
  ctx.restore();
};
G.f232_wabisabi = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), llega = P_(u, m, m + .45), corre = eio(P_(u, m, m + .5)), ox = lerp(0, -95, corre), s = lerp(1.25, 1.05, corre);
  f232_cuenco(ox, 0, s, 1, a, .1);
  // el desgaste: grieta, despostillada y escurrimientos de esmalte, que van saliendo
  ctx.save(); ctx.translate(ox, 0); ctx.scale(s, s);
  trazo([[50, 12], [40, 40], [55, 62], [38, 92]], P_(u, .3, m * .55), a, 3.5);
  const chip = ap(u, m * .5, .3); if (chip > 0) { ctx.beginPath(); ctx.moveTo(-90, -14); ctx.lineTo(-74, 6); ctx.lineTo(-58, -18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * chip); ctx.lineWidth = 4; ctx.stroke(); }
  for (let k = 0; k < 4; k++) { const e = ap(u, .4 + k * m * .15, .4), x0 = -80 + k * 38; linea(x0, 24, x0 + 3, 24 + e * (22 + 10 * (k % 2)), a * .55, 4); disco(x0 + 3, 26 + e * (22 + 10 * (k % 2)), 4, a * .55 * e); }
  ctx.restore();
  // el vapor, siempre
  for (let k = 0; k < 3; k++) { const q = cic_(u, .55, k / 3), pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([ox - 40 + k * 40 + Math.sin(t * 6 + u * 3 + k) * 12, -40 - t * 120 - q * 40]); } trazo(pts, 1, a * .45 * Math.sin(q * Math.PI), 3); }
  // el nuevo: perfecto, plano, sin historia
  if (llega > 0) { const r = back(clamp(llega)); f232_cuenco(165, 40, .72 * r, 0, a * .55, 0); }
  // el viejo brilla
  const br = ap(u, m + .4, .4); for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3); aro(ox, 30, 150 + q * 80, br * .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 3 · Kintsugi: un plato se rompe en pedazos, se vuelven a juntar y, en m, las grietas se llenan de oro (brillan gruesas).
G.f232_kintsugi = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .05), R = 185, N = 5, cx = 12, cy = -8;
  const angs = [-.4, .9, 2.1, 3.3, 4.6];
  const grieta = (i) => { const an = angs[i], pts = [[cx, cy]]; for (let k = 1; k <= 6; k++) { const r = R * k / 6, j = k < 6 ? (hash(i, k) - .5) * 34 : 0; pts.push([Math.cos(an) * r - Math.sin(an) * j + (k === 6 ? 0 : 0), Math.sin(an) * r + Math.cos(an) * j]); } pts[6] = [Math.cos(an) * R, Math.sin(an) * R]; return pts; };
  const G_ = []; for (let i = 0; i < N; i++) G_.push(grieta(i));
  const rompe = eo(P_(u, .35, .85)), junta = eio(P_(u, m - .55, m - .05)), sep = rompe * (1 - junta), oro = eio(P_(u, m, m + .5));
  for (let i = 0; i < N; i++) {
    const a0 = angs[i], a1 = i + 1 < N ? angs[i + 1] : angs[0] + TAU_, mid = (a0 + a1) / 2, dx = Math.cos(mid) * 42 * sep, dy = Math.sin(mid) * 42 * sep, rot = (hash(i, 9) - .5) * .25 * sep;
    ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot);
    ctx.beginPath(); G_[i].forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.arc(0, 0, R, a0, a1); const g2 = G_[(i + 1) % N]; for (let k = g2.length - 1; k >= 0; k--) ctx.lineTo(g2[k][0], g2[k][1]); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a * (rompe > 0 ? 1 : 0)); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  }
  aro(0, 0, R, a * (1 - rompe * (1 - junta)), 5); aro(0, 0, R * .62, a * .35, 2.5);
  // la grieta de oro
  if (oro > 0) for (let i = 0; i < N; i++) { trazo(G_[i], oro, 1, 10); trazo(G_[i], oro, .5, 18); }
  // las chispas de oro recorren las grietas
  if (oro > 0) for (let k = 0; k < 6; k++) { const q = cic_(u, .45, k / 6), g = G_[k % N], s = q * 5.99, j = Math.floor(s), f = s - j, [x0, y0] = g[j], [x1, y1] = g[j + 1]; disco(lerp(x0, x1, f), lerp(y0, y1, f), 7, oro * (.6 + .4 * Math.sin(u * 9 + k))); }
  // el golpe que lo rompe
  if (u < 1) for (let i = 0; i < 8; i++) { const q = P_(u, .35, .8), an = i / 8 * TAU_; linea(cx + Math.cos(an) * (20 + q * 60), cy + Math.sin(an) * (20 + q * 60), cx + Math.cos(an) * (30 + q * 90), cy + Math.sin(an) * (30 + q * 90), (1 - q) * entre(u, .35, .8, .05), 3); }
  } finally { ctx.restore(); }
};

// 4 · Ichigo ichie: dos caminos que se cruzan una sola vez; los dos puntos se encuentran en el cruce (en m) y siguen cada uno por su lado. El cruce se queda brillando: ×1.
G.f232_ichigo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05);
  const A = (k) => [lerp(-250, 250, k), Math.sin(k * Math.PI) * -150 + lerp(130, 40, k)], B = (k) => [lerp(-250, 250, k), Math.sin(k * Math.PI) * 150 + lerp(-110, -20, k)];
  // el punto de cruce: buscarlo
  let kc = .5, best = 1e9; for (let i = 0; i <= 200; i++) { const k = i / 200, dd = Math.abs(A(k)[1] - B(k)[1]); if (k > .05 && k < .95 && dd < best) { best = dd; kc = k; } }
  const pa = [], pb = []; for (let i = 0; i <= 50; i++) { pa.push(A(i / 50)); pb.push(B(i / 50)); }
  trazo(pa, eo(P_(u, 0, .4)), a * .4, 3); trazo(pb, eo(P_(u, 0, .4)), a * .4, 3);
  ctx.save(); ctx.setLineDash([2, 12]); ctx.restore();
  const k = u < m ? lerp(.02, kc, eio(P_(u, .25, m))) : lerp(kc, .98, eo(P_(u, m + .25, d * .98)));
  const [ax, ay] = A(k), [bx, by] = B(k), [x, y] = A(kc);
  // las estelas
  trazo(pa.slice(0, Math.max(2, Math.round(k * 50) + 1)), 1, a * .9, 5); trazo(pb.slice(0, Math.max(2, Math.round(k * 50) + 1)), 1, a * .9, 5);
  disco(ax, ay, 16, a); aro(ax, ay, 24, a * .5, 3); disco(bx, by, 16, a); aro(bx, by, 24, a * .5, 3);
  // el encuentro
  const hit = ap(u, m - .05, .2);
  if (hit > 0) {
    for (let i = 0; i < 10; i++) { const q = P_(u, m - .05, m + .5), an = i / 10 * TAU_; linea(x + Math.cos(an) * (22 + q * 40), y + Math.sin(an) * (22 + q * 40), x + Math.cos(an) * (30 + q * 70), y + Math.sin(an) * (30 + q * 70), (1 - q) * .9, 4); }
    disco(x, y, 10 + 3 * Math.sin(u * 6), hit); for (let r = 0; r < 2; r++) { const q = cic_(u, .7, r / 2); aro(x, y, 26 + q * 60, hit * .45 * (1 - q), 2.5); }
    T('×1', x, y - 105, { z: 64, w: 800, a: ap(u, m + .3, .3) * rebote(u, m + .3) });
  }
  } finally { ctx.restore(); }
};

// 5 · Mono no aware: una rama de cerezo en flor; los pétalos se van cayendo. En m la última flor brilla y también se suelta.
G.f232_mononoaware = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), suelo = 225;
  const rama = []; for (let i = 0; i <= 30; i++) { const t = i / 30; rama.push([lerp(-260, 200, t), -120 + Math.sin(t * 3.2) * 50 + t * 40 + Math.sin(u * 1.2) * 4 * t]); }
  trazo(rama, eo(P_(u, 0, .35)), a, 7);
  const rams = [[.3, -1], [.55, 1], [.78, -1]]; rams.forEach(([t, s]) => { const [x, y] = rama[Math.round(t * 30)]; trazo([[x, y], [x + 40, y + s * 55], [x + 70, y + s * 70]], ap(u, .2, .3), a * .9, 4); });
  const flores = [[.22, 0, 22], [.42, 0, 26], [.62, 0, 22], [.3, 1, 18], [.55, 1, 20], [.78, 1, 24]];
  const pos = (f) => { const [t, r] = f, [x, y] = rama[Math.round(t * 30)]; return r ? [x + 70, y + (t > .5 && t < .6 ? 70 : -70)] : [x, y - 6]; };
  flores.forEach((f, i) => {
    const [x, y] = pos(f), R = f[2], ultima = i === flores.length - 1, suelta = ultima ? m + .2 : .3 + i * (m - .3) / (flores.length - 1) * .95;
    const brilla = ultima ? ap(u, m - .3, .3) : 0;
    for (let p = 0; p < 5; p++) {
      const an = p / 5 * TAU_ - 1.57, cae = P_(u, suelta + p * .12, suelta + p * .12 + 1.6), dx = Math.cos(an) * R, dy = Math.sin(an) * R;
      const px = x + dx + cae * (40 + 30 * hash(i, p)) + Math.sin(cae * 7 + p) * 22 * cae, py = y + dy + ei(cae) * (suelo - y), al = a * (cae >= 1 ? .25 : 1) * ap(u, .15 + i * .04, .3);
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + cae * 5); ctx.beginPath(); ctx.ellipse(0, 0, R * .62, R * .42, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 + .5 * brilla * (1 - cae)); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore();
    }
    if (u < suelta + 1) disco(x, y, 5, a * (1 - P_(u, suelta, suelta + .6)));
    if (brilla > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(x, y, 40 + q * 50, brilla * .5 * (1 - q) * (1 - P_(u, m + 1.2, m + 1.8)), 2.5); }
  });
  linea(-260, suelo + 12, 260, suelo + 12, a * .4, 3);
  } finally { ctx.restore(); }
};

// 6 · Tsundoku: los libros caen uno sobre otro y la pila crece; nadie los abre. En m le cuelga su etiqueta con el nombre.
G.f232_tsundoku = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), base = 230, N = 8, H = 40;
  linea(-250, base, 250, base, a * .5, 3);
  let topY = base;
  for (let i = 0; i < N; i++) {
    const t0 = .15 + i * (m - .4) / N, c = P_(u, t0, t0 + .32); if (c <= 0) break;
    const w = 230 + (hash(i, 3) - .5) * 70, off = (hash(i, 4) - .5) * 40, yf = base - (i + 1) * H, y = lerp(yf - 260, yf, ei(c)), rot = (hash(i, 5) - .5) * .08 + (1 - c) * .3 * (i % 2 ? 1 : -1);
    ctx.save(); ctx.translate(off, y + H / 2); ctx.rotate(rot);
    rr(-w / 2, -H / 2 + 2, w, H - 4, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 + .08 * (i % 3)); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    linea(-w / 2 + 22, -H / 2 + 6, -w / 2 + 22, H / 2 - 6, a * .6, 3); linea(w / 2 - 50, -4, w / 2 - 18, -4, a * .5, 3); linea(w / 2 - 50, 6, w / 2 - 28, 6, a * .5, 3);
    ctx.restore();
    if (c >= 1) topY = yf; if (c > .9 && c < 1) for (let k = 0; k < 6; k++) { const an = Math.PI + k / 5 * Math.PI; linea(off + Math.cos(an) * (w / 2 + 6), yf + H, off + Math.cos(an) * (w / 2 + 30), yf + H - 10 * k % 20, .5, 2.5); }
  }
  // el polvo que flota encima
  for (let k = 0; k < 7; k++) { const q = cic_(u, .25, hash(k, 1)), x = -150 + hash(k, 2) * 300 + Math.sin(u + k) * 15; disco(x, topY - 20 - q * 120, 3, a * .5 * Math.sin(q * Math.PI)); }
  // la etiqueta con su nombre
  const et = ap(u, m, .3); if (et > 0) {
    const sw = Math.sin(u * 2.5) * .12 * (1 + 2 * (1 - P_(u, m, m + 1))), hx = 120, hy = topY + 8;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(sw); linea(0, 0, 0, 60, et, 3);
    rr(-95, 60, 190, 56, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(et); ctx.lineWidth = 4; ctx.stroke(); disco(-74, 88, 6, et); mono_('TSUNDOKU', 12, 89, et, 24);
    ctx.restore();
  }
  } finally { ctx.restore(); }
};

// 7 · Komorebi: la copa redonda de un árbol; la luz se cuela entre las hojas en rayos y deja manchitas que bailan en el suelo. En m todo se enciende.
G.f232_komorebi = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), suelo = 215, prende = eio(P_(u, m, m + .6)), cy = -150;
  // los rayos (detrás de la copa)
  const huecos = [-195, -125, -60, 62, 128, 196];
  huecos.forEach((x, i) => { const sw = Math.sin(u * 1.3 + i) * 10, y0 = cy + 60 - Math.abs(x) * .12, al = a * ap(u, .3 + i * .08, .4) * (.3 + .4 * prende) * (.7 + .3 * Math.sin(u * 3 + i * 2)), dx = x * .25;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - 9 + sw, y0); ctx.lineTo(x + 9 + sw, y0); ctx.lineTo(x + dx + 34 + sw * 2, suelo); ctx.lineTo(x + dx - 24 + sw * 2, suelo); ctx.closePath(); ctx.fillStyle = fg(al * .5); ctx.fill(); ctx.restore();
    linea(x + sw, y0, x + dx + 5 + sw * 2, suelo, al * 1.2, 2);
    const r = 28 + 6 * Math.sin(u * 2.5 + i * 1.7); ctx.save(); ctx.beginPath(); ctx.ellipse(x + dx + 5 + sw * 2, suelo, r * (1 + .35 * prende), 9, 0, 0, TAU_); ctx.fillStyle = fg(al * 1.3 + .12 * prende); ctx.fill(); ctx.restore(); });
  linea(-260, suelo, 260, suelo, a * .5, 3);
  // el tronco
  ctx.save(); ctx.beginPath(); ctx.moveTo(-16, cy + 40); ctx.quadraticCurveTo(-14, 120, -30, suelo); ctx.lineTo(30, suelo); ctx.quadraticCurveTo(14, 120, 16, cy + 40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
  // la copa: muchas hojas dentro de un óvalo, que se mecen
  for (let i = 0; i < 46; i++) {
    const t = hash(i, 1) * TAU_, r = Math.sqrt(hash(i, 2)), x = Math.cos(t) * r * 235, y = cy + Math.sin(t) * r * 88, sw = Math.sin(u * 1.6 + i * .7) * 5;
    ctx.save(); ctx.translate(x + sw, y); ctx.rotate(hash(i, 3) * 3 + Math.sin(u * 1.6 + i) * .18); ctx.beginPath(); ctx.ellipse(0, 0, 30, 16, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .05 + i * .006, .3)); ctx.lineWidth = 3.5; ctx.stroke(); linea(-22, 0, 22, 0, a * .4, 2); ctx.restore();
  }
  // destellos que caen
  for (let k = 0; k < 6; k++) { const q = cic_(u, .4, hash(k, 7)), x = huecos[k] + q * huecos[k] * .25; disco(x, cy + 70 + q * 290, 3.5, a * (.3 + .6 * prende) * Math.sin(q * Math.PI)); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f232_ikigai: [['subida', .15, .3], ['campanilla', 'm', .35]],
  f232_wabisabi: [['rasgar', .2, .3], ['pop', 'm', .35]],
  f232_kintsugi: [['cristal', .1, .35], ['campanilla', 'm', .4]],
  f232_ichigo: [['pasos', .1, .3], ['golpe', 'm', .35], ['acierto', .8, .3]],
  f232_mononoaware: [['viento', .1, .3], ['caida', 'm', .3]],
  f232_tsundoku: [['golpe', .15, .3], ['golpe', .35, .3], ['sello', 'm', .35]],
  f232_komorebi: [['viento', .05, .3], ['campanilla', 'm', .35]],
});
