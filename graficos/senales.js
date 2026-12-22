// Gráficos de «10 señales de que naciste para los negocios» (ref. @facuobenauer, 4 dic 2026). u = segundos desde que empieza la señal, d = lo que dura.

// 1 · Odiabas el colegio: el pizarrón lleno, el reloj que no avanza y tú dormido en el pupitre.
G.s_colegio = (u, d) => {
  const a = ap(u, .05);
  rr(-262, -250, 330, 196, 12); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 4; i++) linea(-236, -212 + i * 40, -236 + (i % 2 ? 190 : 270) * eo(P_(u, .1 + i * .12, .5 + i * .12)), -212 + i * 40, a * .55, 5);
  reloj(184, -152, 72, .6 + u * .25, a, 5);
  rr(60, 118, 190, 16, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(84, 134, 84, 238, a, 4); linea(226, 134, 226, 238, a, 4); linea(-285, 238, 285, 238, a * .45, 3);
  monito(8, 238, { s: 1.55, a, inc: .46 + Math.sin(u * 2.2) * .03, brazos: -.5 });
  for (let i = 0; i < 3; i++) { const q = cic_(u, .55, i / 3); T('z', 96 + q * 60 + Math.sin(q * 6 + i) * 8, 84 - q * 150, { z: 34 + q * 44, w: 800, a: Math.sin(q * Math.PI) * .9 * ap(u, .3) }); }
  tache(-97, -152, 64, P_(u, d * .42, d * .42 + .3), 1, 10);
};

// 2 · Amigo de todos, sin grupo: tres grupos y tú pasando por todos sin quedarte en ninguno.
G.s_amigo = (u, d) => {
  const GR = [[-178, -128], [178, -128], [0, 168]], P = GR.map(([x, y]) => [x * .42, y * .42 + 14]), k = u * .95, i0 = Math.floor(k) % 3, f = eio(k % 1), tx = lerp(P[i0][0], P[(i0 + 1) % 3][0], f), ty = lerp(P[i0][1], P[(i0 + 1) % 3][1], f);
  GR.forEach(([x, y], g) => {
    const a = ap(u, .05 + g * .1); aro(x, y, 90, a * .7, 3, u * .3, u * .3 + 6.2832, [10, 10]);
    for (let j = 0; j < 5; j++) { const an = j / 5 * 6.2832 + u * (.5 + g * .15), r = 46 + 8 * Math.sin(u * 2 + j); disco(x + Math.cos(an) * r, y + Math.sin(an) * r, 11, a * .7); }
    linea(tx, ty, x, y, a * (.25 + .45 * (g === i0 || g === (i0 + 1) % 3 ? 1 : 0)), 3, [6, 8]);
  });
  disco(tx, ty, 17, ap(u, .15)); aro(tx, ty, 26 + cic_(u, 1.6) * 22, .6 * (1 - cic_(u, 1.6)), 3); mono_('TÚ', tx, ty - 44, ap(u, .3) * .9, 26);
};

// 3 · No soportas que te digan qué hacer: la orden llega, la tachas y sigues por tu lado.
G.s_mandan = (u, d) => {
  const a = ap(u, .05), k = rebote(u, .05, .3), tx = d * .4, no = u >= tx ? rebote(u, tx, .3) : 0, va = eio(P_(u, tx + .2, d));
  ctx.save(); ctx.translate(-120, -110); ctx.scale(k, k); rr(-150, -92, 300, 184, 34); ctx.fillStyle = bg(.9); ctx.fill(); ctx.strokeStyle = fg(a * (1 - va * .5)); ctx.lineWidth = 5; ctx.stroke(); trazo([[40, 91], [86, 150], [100, 91]], 1, a * (1 - va * .5), 5);
  T('HAZ ESTO', 0, -22, { f: 'mono', z: 40, w: 700, ls: 4, a: a * (1 - va * .5) }); flecha(-70, 38, 70, 38, ap(u, .2), a * (1 - va * .5), 6); ctx.restore();
  tache(-120, -110, 92, P_(u, tx, tx + .28), 1, 12);
  for (let i = 0; i < 2; i++) { const q = cic_(u, 1.1, i * .5); aro(-120, -110, 170 + q * 50, ap(u, .1) * (1 - ap(u, tx)) * .4 * (1 - q), 3); }
  monito(150 + va * 60, 238, { s: 1.65, a, inc: va * .12, brazos: -.2 + .3 * Math.sin(u * 9) * va }); linea(-285, 238, 285, 238, a * .45, 3);
  if (no) T('NO', 168, -98, { z: 104 * no, w: 900, a: 1, ls: 4 });
};

// 4 · Obsesión por el dinero desde niño: tu puestito y las monedas apilándose.
G.s_dinero = (u, d) => {
  const a = ap(u, .05), n = lerp(0, 8, eio(P_(u, .3, d * .95)));
  linea(-285, 238, 285, 238, a * .45, 3); monito(-196, 238, { s: 1.05, a, brazos: .4 + .4 * Math.sin(u * 7) });
  rr(-110, 140, 210, 16, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-90, 156, -90, 238, a, 4); linea(80, 156, 80, 238, a, 4); linea(-70, 140, -70, 30, a, 4); linea(60, 140, 60, 30, a, 4);
  const kk = rebote(u, .15, .3); ctx.save(); ctx.translate(-5, -22); ctx.scale(kk, kk); rr(-92, -52, 184, 104, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); T('$', 0, 4, { z: 84, w: 800, a }); ctx.restore();
  for (let i = 0; i < Math.ceil(n); i++) { const e = eo(clamp(n - i)), y = 226 - i * 24 - (1 - e) * 120; ctx.save(); ctx.beginPath(); ctx.ellipse(192, y, 52, 15, 0, 0, 6.2832); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(e); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const q = cic_(u, .7, i / 4); T('$', -70 + i * 50 + Math.sin(q * 5 + i) * 10, -100 - q * 170, { z: 40 + i * 6, w: 800, a: Math.sin(q * Math.PI) * .7 * ap(u, .4) }); }
};

// 5 · Todo a tu manera: los demás van por la línea; tú llegas por tu propio camino.
G.s_forma = (u, d) => {
  const A = [-236, 160], B = [236, 160], a = ap(u, .05), pts = [];
  for (let i = 0; i <= 70; i++) { const k = i / 70; pts.push([lerp(A[0], B[0], k) + Math.sin(k * 12.566) * 34, 160 - Math.pow(Math.sin(k * Math.PI), .8) * 250 - Math.sin(k * 15.7) * 62 * Math.sin(k * Math.PI)]); }
  linea(A[0], A[1], B[0], B[1], a * .5, 3, [10, 10]); for (let i = 0; i < 5; i++) { const q = cic_(u, .22, i / 5); disco(lerp(A[0], B[0], q), 160, 9, a * .45 * Math.sin(q * Math.PI)); }
  const p = eio(P_(u, .25, d * .82)); trazo(pts, p, 1, 7); const h = pts[Math.round(p * 70)]; disco(h[0], h[1], 14, 1); aro(h[0], h[1], 22 + cic_(u, 1.5) * 24, .55 * (1 - cic_(u, 1.5)), 3);
  disco(A[0], A[1], 18, a); disco(B[0], B[1], 18, 1, bg(1)); aro(B[0], B[1], 18, a, 5); palomita(B[0] - 4, 84, 30, P_(u, d * .82, d * .82 + .25), 1, 9);
};

// 6 · La rutina te aburre: el mismo día una y otra vez y la pila que se acaba.
G.s_rutina = (u, d) => {
  const a = ap(u, .05), hoy = Math.floor(u * 3.4) % 7, v = 1 - .9 * eio(P_(u, .3, d * .95));
  for (let i = 0; i < 7; i++) { const x = -240 + i * 80, y = -150, on = i === hoy; rr(x - 32, y - 32, 64, 64, 12); if (on) { ctx.fillStyle = fg(.92); ctx.fill(); } ctx.strokeStyle = fg(a * (on ? 1 : .6)); ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.strokeStyle = on ? bg(1) : fg(a * .6); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - 4, 10, 0, 6.2832); ctx.moveTo(x - 14, y + 16); ctx.lineTo(x + 14, y + 16); ctx.stroke(); ctx.restore(); }
  aro(0, -390, 340, a * .5, 3, .98, 2.16, [10, 10]); flecha(-170, -98, -196, -112, 1, a * .6, 4);
  linea(-285, 238, 285, 238, a * .45, 3); monito(-120, 238, { s: 1.6, a, inc: -.08 + Math.sin(u * 1.6) * .05, brazos: -.6 });
  for (let i = 0; i < 2; i++) { const q = cic_(u, .6, i / 2); T('z', -70 + q * 50, 60 - q * 120, { z: 34 + q * 36, w: 800, a: Math.sin(q * Math.PI) * .85 * ap(u, .4) }); }
  rr(70, 130, 170, 78, 14); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(240, 152, 14, 34, 4); ctx.fillStyle = fg(a); ctx.fill(); rr(80, 140, 150 * v, 58, 8); ctx.fillStyle = fg(a * (v < .25 ? .5 + .4 * Math.sin(u * 12) : .92)); ctx.fill();
};

// 7 · Riesgo antes que vida normal: la línea plana contra el camino que cae y sube más alto.
G.s_riesgo = (u, d) => {
  const a = ap(u, .05), J = [[-262, 130], [-180, 30], [-118, 86], [-44, -70], [22, 214], [96, 60], [150, 112], [252, -236]], p = eio(P_(u, .22, d * .9));
  linea(-262, 130, 262, 130, a * .5, 3, [12, 10]); mono_('VIDA NORMAL', 150, 164, a * .6, 22);
  for (let i = 0; i < 4; i++) { const q = cic_(u, .25, i / 4); disco(lerp(-262, 262, q), 130, 8, a * .4 * Math.sin(q * Math.PI)); }
  trazo(J, p, 1, 7);
  let L = 0; const S = []; for (let i = 1; i < J.length; i++) { const l = Math.hypot(J[i][0] - J[i - 1][0], J[i][1] - J[i - 1][1]); S.push(l); L += l; }
  let r = L * p, hx = J[0][0], hy = J[0][1]; for (let i = 0; i < S.length; i++) { const k = Math.min(1, r / S[i]); hx = lerp(J[i][0], J[i + 1][0], k); hy = lerp(J[i][1], J[i + 1][1], k); r -= S[i]; if (r <= 0) break; }
  disco(hx, hy, 15, 1); aro(hx, hy, 24 + cic_(u, 1.5) * 26, .55 * (1 - cic_(u, 1.5)), 3);
  const cae = hy > 180 || p > .6 ? ap(u, .22 + (d * .9 - .22) * .56, .2) : 0; tache(22, 252, 16, cae, cae * .9, 6);
  const fin = ap(u, d * .9, .25); for (let i = 0; i < 9; i++) { const an = i / 9 * 6.2832 + u; linea(252 + Math.cos(an) * 30, -236 + Math.sin(an) * 30, 252 + Math.cos(an) * (48 + 8 * Math.sin(u * 8 + i)), -236 + Math.sin(an) * (48 + 8 * Math.sin(u * 8 + i)), fin * .85, 4); }
};

// 8 · Preguntas el porqué: la máquina sigue girando y tú con la lupa encima.
G.s_porque = (u, d) => {
  const a = ap(u, .05), lx = Math.sin(u * 1.7) * 190, ly = 70 + Math.cos(u * 2.3) * 60;
  engrane(-130, 90, 84, u * 1.2, a); engrane(34, 0, 56, -u * 1.8 + .3, a); engrane(158, 104, 72, u * 1.4 + .2, a);
  disco(lx, ly, 70, 1, bg(.55)); aro(lx, ly, 70, a, 7); linea(lx + 50, ly + 50, lx + 112, ly + 112, a, 11); aro(lx, ly, 52, a * .4, 3, 3.6, 4.6);
  for (let i = 0; i < 3; i++) { const t0 = .25 + i * Math.min(.5, d * .22), k = u >= t0 ? rebote(u, t0, .3) : 0; if (k) T('?', -170 + i * 170, -222 + (i % 2) * 30 - Math.sin(u * 4 + i * 2) * 8, { z: 104 * k, w: 800, a: 1 }); }
};

// 9 · Ideas todo el tiempo: los focos se prenden uno tras otro.
G.s_ideas = (u, d) => {
  const a = ap(u, .05), hy = 150, N = 7;
  aro(0, hy, 72, a, 5); aro(0, hy + 226, 150, a, 5, 3.72, 5.7);
  for (let i = 0; i < N; i++) { const an = 3.1416 + (i + .5) / N * 3.1416, t0 = .12 + (i * 3 % N) * (d * .78 / N), x = Math.cos(an) * 215, y = hy - 30 + Math.sin(an) * 250; if (u < t0) continue; const k = rebote(u, t0, .28); linea(Math.cos(an) * 84, hy + Math.sin(an) * 84, Math.cos(an) * 150, hy - 20 + Math.sin(an) * 175, .35, 3, [6, 8]); foco(x, y + Math.sin(u * 3 + i) * 5, k * (i % 2 ? 1 : 1.18), 1, .6 + .4 * Math.sin(u * 9 + i * 2)); }
  for (let i = 0; i < 3; i++) aro(0, hy, 22 + i * 14 + Math.sin(u * 8 + i) * 3, a * .5, 3, u * 4 + i * 2, u * 4 + i * 2 + 3.4);
};

// 10 · Hecho para algo grande: tú chiquito y enfrente algo enorme que va saliendo.
G.s_grande = (u, d) => {
  const a = ap(u, .05), g = eio(P_(u, .15, d * .85)), R = lerp(30, 178, g), cx = 96, cy = 238 - lerp(20, 290, g);
  for (let i = 0; i < 18; i++) { const an = i / 18 * 6.2832 + u * .25; linea(cx + Math.cos(an) * (R + 16), cy + Math.sin(an) * (R + 16), cx + Math.cos(an) * (R + 34 + 12 * Math.sin(u * 5 + i * 1.7)), cy + Math.sin(an) * (R + 34 + 12 * Math.sin(u * 5 + i * 1.7)), a * .7, 3.5); }
  aro(cx, cy, R, a, 6); const st = []; for (let i = 0; i < 10; i++) { const an = -1.5708 + i * .62832 + u * .2, r = (i % 2 ? .26 : .6) * R; st.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r]); } trazo(st, eo(P_(u, .3, d * .7)), a, 5, true);
  ctx.save(); ctx.fillStyle = bg(1); ctx.fillRect(-300, 240, 600, 120); ctx.restore(); linea(-285, 238, 285, 238, a * .6, 3);
  linea(-196, 150, lerp(-196, cx - R * .7, g), lerp(150, cy + R * .5, g), a * .4, 3, [7, 9]);
  monito(-212, 238, { s: 1.0, a, brazos: g });
};

// efectos de sonido de cada gráfico
Object.assign(SON, {
  s_colegio: [['campana', .08, .3], ['tachar', .42, .35]], s_amigo: [['pop', .3, .3]], s_mandan: [['tachar', .4, .4]], s_dinero: [['caja', .3, .3]], s_forma: [['acierto', .82, .3]],
  s_rutina: [['tictac', .08, .3]], s_riesgo: [['caida', .5, .3], ['ascenso', .78, .3]], s_porque: [['engranes', .08, .3]], s_ideas: [['encendido', .12, .3], ['pop', .5, .3]], s_grande: [['campanilla', .3, .3]],
});
