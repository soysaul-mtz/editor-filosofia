// Gráficos de «6 paradojas matemáticas que te rompen la cabeza» (serie filosofía f005, 12 dic 2026).

// estrella de cinco picos
function f005_estrella(x, y, r, a, giro = 0) {
  if (a <= .003) return; ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -1.5708 + giro + i / 10 * TAU_, rr2 = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); }
  ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
}

// 1 · Monty Hall: eliges la 1, abren la 3 vacía, cambias a la 2 y ahí estaba el premio.
G.f005_monty = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), abre3 = eio(P_(u, d * .32, d * .32 + .5)), cambia = eio(P_(u, m, m + .45)), abre2 = eio(P_(u, m + .4, m + .9));
  const X = [-170, 0, 170], y0 = -150, W = 120, H = 260;
  for (let i = 0; i < 3; i++) {
    const x = X[i], ab = i === 2 ? abre3 : i === 1 ? abre2 : 0;
    // el hueco de la puerta
    rr(x - W / 2, y0, W, H, 8); ctx.fillStyle = fg(.05 * a); ctx.fill(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke();
    if (i === 2 && ab > .3) tache(x, y0 + H / 2, 30, P_(u, d * .32 + .4, d * .32 + .7), a * .7, 6);
    if (i === 1 && ab > .2) { f005_estrella(x, y0 + H / 2 - 10, 46 * rebote(u, m + .6, .4), a, u * .8); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u, r1 = 58, r2 = 72 + 6 * Math.sin(u * 8 + k); linea(x + Math.cos(an) * r1, y0 + H / 2 - 10 + Math.sin(an) * r1, x + Math.cos(an) * r2, y0 + H / 2 - 10 + Math.sin(an) * r2, a * ab * .7, 3); } }
    // la hoja de la puerta, que gira sobre su bisagra izquierda
    const w = W * (1 - ab * .85), sk = ab * 22;
    ctx.beginPath(); ctx.moveTo(x - W / 2, y0); ctx.lineTo(x - W / 2 + w, y0 + sk); ctx.lineTo(x - W / 2 + w, y0 + H - sk); ctx.lineTo(x - W / 2, y0 + H); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    if (ab < .5) { T(String(i + 1), x - W / 2 + w / 2, y0 + 70, { z: 60, w: 800, a: a * (1 - ab * 2) }); disco(x - W / 2 + w - 18, y0 + H / 2 + 10, 6, a * (1 - ab * 2)); }
  }
  // tu elección: el marcador va de la 1 a la 2
  const mx = lerp(X[0], X[1], cambia), my = y0 + H + 50 + Math.sin(u * 5) * 5;
  trazo([[mx - 22, my + 20], [mx, my - 8], [mx + 22, my + 20]], 1, a, 6);
  if (cambia > 0 && cambia < 1) aro((X[0] + X[1]) / 2, my + 10, 85, .5, 3, Math.PI * 1.1, Math.PI * 1.9);
  mono_('1/3', X[0], y0 - 30, a * ap(u, m + .5) , 30); mono_('2/3', X[1], y0 - 30, a * ap(u, m + .6), 34);
  } finally { ctx.restore(); }
};

// 2 · La paradoja del cumpleaños: llegan personas al círculo; las parejas posibles se disparan; con 23 pasa del 50 %.
G.f005_cumple = (u, d) => {
  const a = ap(u, .1), n = Math.max(1, Math.floor(lerp(1, 23.99, eo(P_(u, .2, d * .62))))), R = 200, cy = 30;
  const pos = (i) => { const an = -1.5708 + i / 23 * TAU_; return [Math.cos(an) * R, cy + Math.sin(an) * R]; };
  // todas las parejas posibles entre los que ya llegaron
  ctx.save(); ctx.strokeStyle = fg(a * .12); ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [x0, y0] = pos(i), [x1, y1] = pos(j); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); } ctx.stroke(); ctx.restore();
  // la pareja que coincide (se ilumina al final)
  const coin = ap(u, d * .66, .3), pi = 1, pj = 6;
  if (coin > 0) { const [x0, y0] = pos(pi), [x1, y1] = pos(pj); linea(x0, y0, x1, y1, coin, 5); for (const [x, y] of [[x0, y0], [x1, y1]]) aro(x, y, 22 + 6 * Math.sin(u * 6), coin, 3.5); }
  for (let i = 0; i < n; i++) { const [x, y] = pos(i), k = clamp((u - .2 - i * (d * .62 - .2) / 23) * 4); disco(x, y, 11 * back(Math.min(1, k)), a); }
  // la probabilidad, calculada de verdad para n personas
  let q = 1; for (let k = 0; k < n; k++) q *= (365 - k) / 365; const p = Math.round((1 - q) * 100);
  disco(0, cy + 15, 120, 1, bg(.9)); aro(0, cy + 15, 120, a * .25, 2);
  T(String(n), 0, cy - 40, { z: 92, w: 800, a }); mono_('PERSONAS', 0, cy + 14, a * .8, 24);
  T(p + '%', 0, cy + 80, { z: 64, w: 800, a: a * (p >= 50 ? 1 : .55) });
  if (p >= 50) aro(0, cy + 80, 70 + ((u * 50) % 30), .4 * (1 - ((u * 50) % 30) / 30), 2.5);
};

// 3 · El hotel de Hilbert: todos los cuartos llenos; cada huésped se recorre uno y el nuevo entra al 1.
G.f005_hilbert = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rec = eio(P_(u, m, m + .7)), entra = eio(P_(u, m + .4, m + 1.1)), N = 6, W = 74, x0 = -255, y0 = -60, H = 150;
  // el edificio: techo y cuartos
  trazo([[x0 - 10, y0 - 10], [x0 + 40, y0 - 70], [x0 + N * W + 40, y0 - 70], [x0 + N * W + 70, y0 - 10]], ap(u, .1, .4), a * .7, 4);
  for (let i = 0; i < N; i++) {
    const x = x0 + i * W; rr(x, y0, W - 8, H, 6); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    mono_(String(i + 1), x + (W - 8) / 2, y0 + H + 28, a * .8, 24);
  }
  T('…∞', x0 + N * W + 30, y0 + H / 2, { z: 54, w: 800, a: a * (.7 + .3 * Math.sin(u * 3)) });
  // los huéspedes: uno por cuarto; al remate todos se recorren uno a la derecha
  for (let i = 0; i < N + 1; i++) {
    const x = x0 + (i + rec) * W + (W - 8) / 2, sal = i === N - 1 ? 1 - pr(rec, .5, 1) * 0 : 1, al = a * (i < N ? 1 : 0) * (i === N - 1 ? 1 - .7 * rec : 1);
    if (i >= N) continue; const hop = Math.sin(Math.PI * rec) * 30;
    monito(x, y0 + H - 12 - hop, { s: .75, a: al * sal });
  }
  for (let i = 0; i < N - 1; i++) { const x = x0 + i * W + W / 2; if (rec > 0 && rec < 1) flecha(x - 4, y0 - 26, x + W - 16, y0 - 26, rec, .7, 3.5); }
  // el nuevo, que llega desde la izquierda y entra al 1
  const nx = lerp(x0 - 80, x0 + (W - 8) / 2, entra), na = ap(u, m - .2, .3);
  if (na > 0) { monito(nx, y0 + H - 12 + (entra < 1 ? -Math.abs(Math.sin(u * 10)) * 8 : 0), { s: .75, a: na }); mono_('+1', nx, y0 + H + 70, na * (1 - entra * .3), 30); }
  } finally { ctx.restore(); }
};

// 4 · La paradoja del montón: caen granos uno a uno; el contador sube; ¿en cuál ya es montón?
G.f005_monton = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), base = 190, tasa = lerp(3, 18, P_(u, 0, d)), n = Math.min(91, Math.floor(u * tasa * .9 + 1));
  linea(-260, base, 260, base, a * .6, 4);
  // el montón: granos en filas que forman un triángulo
  let k = 0, fila = 0; const r = 10;
  while (k < n && fila < 20) { const cuantos = Math.max(1, 13 - fila); for (let i = 0; i < cuantos && k < n; i++, k++) { const x = (i - (cuantos - 1) / 2) * r * 2.05 + (hash(k, 1) - .5) * 3, y = base - r - fila * r * 1.75; disco(x, y, r - .5, a * (k === n - 1 ? 1 : .8)); } fila++; }
  // el grano que cae
  const f = (u * tasa * .9) % 1; if (n < 91) disco(0, lerp(-40, base - r - fila * r * 1.75, ei(f)), r, a);
  // el contador
  mono_(String(n) + (n === 1 ? ' GRANO' : ' GRANOS'), 0, -185, a, 30);
  // la etiqueta que no se decide
  const duda = ap(u, m + .12, .3); T('¿montón?', 0, -95, { z: 62, f: 'serif', a: duda * (.6 + .4 * Math.sin(u * 5)) });
  const sn = sal(u, m - .05, .15); if (sn > 0) { const no = Math.floor(u * 2) % 2 === 0; T('no', 0, -95, { z: 62, f: 'serif', a: a * sn * (no ? 1 : .55) }); }
  } finally { ctx.restore(); }
};

// 5 · La paradoja del barbero: afeita a los que no se afeitan solos; ¿y a él? la flecha a sí mismo nunca se decide.
G.f005_barbero = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), duda = ap(u, m, .35);
  // el poste de barbería (franjas que giran)
  const px = -245, py = -40; rr(px - 28, py - 120, 56, 240, 26); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.save(); rr(px - 28, py - 120, 56, 240, 26); ctx.clip(); for (let i = -4; i < 10; i++) { const y = py - 140 + i * 40 + ((u * 50) % 40); ctx.beginPath(); ctx.moveTo(px - 30, y); ctx.lineTo(px + 30, y - 36); ctx.lineTo(px + 30, y - 18); ctx.lineTo(px - 30, y + 18); ctx.closePath(); ctx.fillStyle = fg(.45 * a); ctx.fill(); } ctx.restore();
  disco(px, py - 132, 14, a); rr(px - 34, py + 118, 68, 16, 6); ctx.fillStyle = fg(a); ctx.fill();
  // el barbero con su navaja
  const bx = -80, by = 210; monito(bx, by, { s: 1.6, a, brazos: .3 + .2 * Math.sin(u * 5) });
  const nx = bx + 34, ny = by - 96 - 8 * Math.sin(u * 5); linea(nx, ny, nx + 40, ny - 22, a, 6); rr(nx + 32, ny - 36, 40, 14, 4); ctx.fillStyle = fg(a); ctx.fill();
  // los del pueblo: los que no se afeitan solos reciben su flecha
  const P = [[120, -110], [230, -60], [150, 60]];
  for (let i = 0; i < 3; i++) { const [x, y] = P[i]; disco(x, y - 30, 24, 1, bg(1)); aro(x, y - 30, 24, a, 4); ctx.beginPath(); ctx.moveTo(x - 30, y + 26); ctx.quadraticCurveTo(x, y - 4, x + 30, y + 26); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    flecha(bx + 40, by - 150, x - 40, y - 20, ap(u, .3 + i * .25, .35), a * .6, 3.5); palomita(x + 30, y - 60, 14, P_(u, .55 + i * .25, .8 + i * .25), a, 5); }
  // remate: la flecha hacia él mismo, que no se decide (✓ / ✗)
  const lx = bx - 40, ly = by - 235;
  if (duda > 0) {
    ctx.save(); ctx.strokeStyle = fg(duda); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(lx, ly, 50, .3, .3 + TAU_ * .82 * eo(P_(u, m, m + .5))); ctx.stroke(); ctx.restore();
    const si = Math.floor(u * 3) % 2 === 0, cx = lx, cy = ly - 90;
    if (si) palomita(cx, cy, 22, 1, duda, 7); else tache(cx, cy, 18, 1, duda, 7);
    T('?', lx, ly + 4, { z: 64, w: 800, a: duda });
  }
  } finally { ctx.restore(); }
};

// 6 · La paradoja de la amistad: tú tienes 2 amigos; uno de ellos tiene 6. En promedio, tus amigos tienen más que tú.
G.f005_amistad = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .1), rem = ap(u, m, .4);
  const N = { tu: [-170, 120], A: [40, -30], B: [-150, -120], C: [200, -170], D: [230, 30], E: [170, 170], F: [-20, 160] };
  const L = [['tu', 'A'], ['tu', 'B'], ['A', 'B'], ['A', 'C'], ['A', 'D'], ['A', 'E'], ['A', 'F']];
  const grado = (k) => L.filter(([p, q]) => p === k || q === k).length;
  L.forEach(([p, q], i) => { const [x0, y0] = N[p], [x1, y1] = N[q], k = eo(P_(u, .15 + i * .12, .45 + i * .12)), hi = p === 'A' || q === 'A'; linea(x0, y0, lerp(x0, x1, k), lerp(y0, y1, k), a * (hi ? lerp(.55, 1, rem) : .55), hi ? lerp(3, 5, rem) : 3); });
  for (const k of Object.keys(N)) {
    const [x, y] = N[k], g = grado(k), r = (16 + g * 7) * (k === 'A' ? 1 + .06 * Math.sin(u * 6) * rem : 1), ak = ap(u, .1 + Object.keys(N).indexOf(k) * .06);
    disco(x, y, r, 1, bg(1)); aro(x, y, r, a * ak, k === 'tu' ? 6 : 4.5);
    if (k === 'tu' || k === 'A' || k === 'B') T(String(g), x, y + 2, { z: Math.round(r * .95), w: 800, a: a * ak });
  }
  mono_('TÚ', N.tu[0], N.tu[1] + 62, a, 28);
  if (rem > 0) { aro(N.A[0], N.A[1], 80 + ((u * 50) % 40), rem * .5 * (1 - ((u * 50) % 40) / 40), 3); mono_('2  <  (6+2)/2 = 4', 0, 255, rem, 26); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f005_monty: [['puerta', .32, .3], ['vuelta', 'm', .3], ['acierto', .85, .35]],
  f005_cumple: [['pasos', .1, .3], ['contador', .3, .25], ['campanilla', .66, .35]],
  f005_hilbert: [['campana', .1, .3], ['pasos', 'm', .3], ['pop', .88, .3]],
  f005_monton: [['caida', .1, .3], ['caida', .5, .3], ['ojo', 'm', .3]],
  f005_barbero: [['tijeras', .15, .3], ['glitch', 'm', .35]],
  f005_amistad: [['pop', .2, .25], ['notificacion', 'm', .3]],
});
