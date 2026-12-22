// Gráficos de «6 filósofos en una sola idea» (serie filosofía, bloque D, 12 dic 2026).

// 1 · Descartes: todo lo de alrededor se pone en duda y se borra; en m solo queda, brillando, el que piensa.
G.f231_descartes = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), sp = 165, duda = (i) => P_(u, .25 + i * (m * .8) / 8, .25 + (i + 1) * (m * .8) / 8);
  const figura = (k, x, y, al) => {
    ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    if (k === 0) { ctx.strokeRect(x - 38, y - 38, 76, 76); }
    else if (k === 1) { ctx.beginPath(); ctx.moveTo(x, y - 44); ctx.lineTo(x + 44, y + 36); ctx.lineTo(x - 44, y + 36); ctx.closePath(); ctx.stroke(); }
    else if (k === 2) { ctx.beginPath(); ctx.moveTo(x - 44, y); ctx.quadraticCurveTo(x, y - 40, x + 44, y); ctx.quadraticCurveTo(x, y + 40, x - 44, y); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU_); ctx.stroke(); }
    else if (k === 3) { ctx.beginPath(); ctx.moveTo(x - 40, y + 38); ctx.lineTo(x - 40, y - 6); ctx.lineTo(x, y - 42); ctx.lineTo(x + 40, y - 6); ctx.lineTo(x + 40, y + 38); ctx.closePath(); ctx.stroke(); }
    else if (k === 4) { ctx.beginPath(); ctx.arc(x, y - 10, 30, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x, y + 44); ctx.stroke(); }
    else if (k === 5) { ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU_); ctx.stroke(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 30, y + Math.sin(an) * 30); ctx.lineTo(x + Math.cos(an) * 42, y + Math.sin(an) * 42); ctx.stroke(); } }
    else if (k === 6) { ctx.beginPath(); ctx.moveTo(x - 44, y + 30); ctx.lineTo(x - 12, y - 30); ctx.lineTo(x + 8, y + 4); ctx.lineTo(x + 22, y - 14); ctx.lineTo(x + 44, y + 30); ctx.closePath(); ctx.stroke(); }
    else { ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i / 10 * TAU_, r = i % 2 ? 18 : 42; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); ctx.stroke(); }
    ctx.restore();
  };
  const pos = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
  pos.forEach(([i, j], k) => {
    const q = duda(k), x = i * sp, y = j * sp * .95 + 10, wob = q > 0 && q < 1 ? Math.sin(u * 30) * 5 : 0;
    figura(k, x + wob, y, a * lerp(1, .15, eio(q)) * ap(u, .05 + k * .03));
    T('?', x + 40, y - 40, { z: 40, w: 800, a: entre(u, .25 + k * (m * .8) / 8, .25 + (k + 1.6) * (m * .8) / 8, .12) });
  });
  // el centro: el que duda, que piensa y que existe
  const yo = ap(u, m, .4), lat = 1 + .08 * Math.sin(u * 6);
  disco(0, 10, 30 * lat, a); aro(0, 10, 44 * lat, a * .5, 3);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(0, 10, 50 + q * 120, yo * .6 * (1 - q), 3); }
  mono_('PIENSO', 0, -62, ap(u, m + .3, .3), 24); mono_('EXISTO', 0, 84, ap(u, m + (d - m) * .6, .3), 24);
  } finally { ctx.restore(); }
};

// 2 · Hobbes: sin reglas, los puntos chocan en desorden; en m se juntan y forman al gigante con corona que pone orden.
G.f231_hobbes = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), junta = eio(P_(u, m, m + .9)), N = 34;
  const meta = []; // la silueta del gigante: cabeza, corona, hombros y cuerpo
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU_; meta.push([Math.cos(an) * 44, -130 + Math.sin(an) * 44]); }
  meta.push([-40, -200], [-20, -228], [0, -205], [20, -228], [40, -200]);
  for (let i = 0; i < 5; i++) meta.push([lerp(-50, -150, i / 4), lerp(-75, -40, i / 4)]), meta.push([lerp(50, 150, i / 4), lerp(-75, -40, i / 4)]);
  for (let i = 0; i < 5; i++) meta.push([lerp(-95, -85, i / 4), lerp(-10, 210, i / 4)]), meta.push([lerp(95, 85, i / 4), lerp(-10, 210, i / 4)]);
  for (let i = 0; i < 6; i++) { if (meta.length >= N) break; meta.push([lerp(-50, 50, i / 5), 210]); }
  for (let i = 0; i < N; i++) {
    const sx = Math.sin(u * (1.3 + hash(i, 1) * 1.8) + hash(i, 2) * 9) * 230, sy = Math.cos(u * (1.1 + hash(i, 3) * 1.6) + hash(i, 4) * 9) * 200 + 10;
    const [tx, ty] = meta[i % meta.length], x = lerp(sx, tx, junta), y = lerp(sy, ty, junta) + Math.sin(u * 3 + i) * 3 * junta;
    disco(x, y, 9, a * ap(u, .05 + i * .01)); if (junta < .2) linea(x, y, x - Math.cos(u * 2 + i) * 18, y - Math.sin(u * 2 + i) * 18, a * .3 * (1 - junta * 5), 3);
  }
  // choques en el desorden
  for (let k = 0; k < 4; k++) { const q = cic_(u, 1.2, k / 4), x = (hash(k, Math.floor(u * 1.2 + k / 4)) - .5) * 380, y = (hash(k + 7, Math.floor(u * 1.2 + k / 4)) - .5) * 320; if (junta < .5) for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_; linea(x + Math.cos(an) * 10, y + Math.sin(an) * 10, x + Math.cos(an) * (12 + q * 26), y + Math.sin(an) * (12 + q * 26), (1 - q) * .8 * (1 - junta * 2), 3); } }
  // el contorno del orden
  const ord = ap(u, m + .8, .4); if (ord > 0) { trazo([[-40, -200], [-20, -228], [0, -205], [20, -228], [40, -200], [-40, -200]], ord, ord, 4); aro(0, -130, 62, ord * .5, 3); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, 20, 150 + q * 90, ord * .35 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 3 · Locke: la hoja en blanco; las experiencias entran volando y, en m, la hoja se va escribiendo sola.
G.f231_locke = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), W = 270, H = 340, x0 = -W / 2, y0 = -H / 2 + 10, esc = P_(u, m + .1, d * .95);
  rr(x0, y0, W, H, 14); ctx.fillStyle = fg(.07 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  trazo([[x0 + W - 50, y0], [x0 + W, y0 + 50]], ap(u, .1), a * .6, 3); linea(x0 + W - 50, y0, x0 + W - 50, y0 + 50, a * .4, 2.5); linea(x0 + W - 50, y0 + 50, x0 + W, y0 + 50, a * .4, 2.5);
  // experiencias que llegan: un ojo, una nota, una mano (puntos con estela) desde los lados
  for (let k = 0; k < 6; k++) {
    const q = cic_(u, .55, k / 6), s = k % 2 ? 1 : -1, sy = -160 + (k * 67) % 300, x = lerp(s * 290, s * 90, ei(q)), y = lerp(sy, -40 + (k % 3) * 60, q);
    disco(x, y, 9, a * Math.sin(q * Math.PI)); linea(x, y, x + s * 32, y - 6, a * .35 * Math.sin(q * Math.PI), 3);
  }
  // los renglones que se escriben
  const R = 8; let pen = null;
  for (let i = 0; i < R; i++) { const k = clamp(esc * R - i), w = (150 + hash(i, 5) * 70) * (i === R - 1 ? .5 : 1), y = y0 + 52 + i * 36, xa = x0 + 28; if (k > 0) { linea(xa, y, xa + w * k, y, a * .9, 4.5); if (k < 1) pen = [xa + w * k, y]; } }
  if (pen) { ctx.save(); ctx.translate(pen[0], pen[1]); ctx.rotate(.5); linea(0, 0, 18, -60, 1, 5); trazo([[18, -60], [40, -120], [30, -70], [18, -60]], 1, .8, 3); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Hume: el corazón va adelante y la razón lo sigue atada; en m aparecen el orden: primero siento, luego razono.
G.f231_hume = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), hx = 80 + Math.sin(u * 1.4) * 30, hy = -15 + Math.sin(u * 2.1) * 30, lag = .55;
  const rx = 80 + Math.sin((u - lag) * 1.4) * 30 - 230, ry = 105 + Math.sin((u - lag) * 2.1) * 30;
  // la cadena entre los dos
  const n = 9; for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(rx + 50, hx - 70, k), y = lerp(ry, hy, k) + Math.sin(k * Math.PI) * 30; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(hy - ry, hx - rx) + (i % 2) * Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, TAU_); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  // la razón: un círculo con pliegues (cabeza que piensa), chico
  aro(rx, ry, 52, a, 5); disco(rx, ry, 52, a * .08); for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([rx - 36 + i * 6, ry - 22 + k * 22 + Math.sin(i * 1.3 + k) * 6]); trazo(pts, 1, a * .55, 3); }
  // la pasión: corazón grande que late
  const s = 6.4 * (1 + .08 * Math.max(0, Math.sin(u * 7)));
  ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(hx + x * s, hy + y * s) : ctx.moveTo(hx + x * s, hy + y * s); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 2; k++) { const q = cic_(u, 1.1, k / 2); aro(hx, hy, 100 + q * 60, a * .3 * (1 - q), 2.5); }
  mono_('1 · SIENTO', hx, hy - 118, ap(u, m + .1, .3), 26); mono_('2 · RAZONO', rx, ry + 88, ap(u, m + (d - m) * .55, .3), 26);
  } finally { ctx.restore(); }
};

// 5 · Kant: la persona es el centro, la meta; en m la vuelven engrane (una cosa) y eso se tacha.
G.f231_kant = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); ctx.translate(0, -10); try {
  const a = ap(u, .05), cosa = eio(P_(u, m + .1, m + .5)), cy = 40;
  // la diana: la persona como fin
  for (let k = 0; k < 3; k++) aro(0, cy - 60, 110 + k * 55, a * (.6 - k * .15) * (1 - cosa * .6), 4, u * (k % 2 ? .3 : -.3), u * (k % 2 ? .3 : -.3) + TAU_, k ? [14, 10] : null);
  for (let i = 0; i < 4; i++) { const an = i / 4 * TAU_ + .78, r0 = 290, r1 = 200, p = ap(u, .2 + i * .1, .4) * (1 - cosa); if (p > 0) flecha(Math.cos(an) * r0 * .85, cy - 60 + Math.sin(an) * r0 * .8, Math.cos(an) * r1 * .85, cy - 60 + Math.sin(an) * r1 * .8, p, .8, 4); }
  monito(0, cy + 40, { s: 2, a: a * (1 - cosa), brazos: .4 + .15 * Math.sin(u * 3) });
  mono_('FIN', 0, cy + 95, a * (1 - cosa), 26);
  // la persona usada como cosa
  if (cosa > 0) { engrane(0, cy - 60, 70 * cosa, u * 2, cosa); mono_('MEDIO', 0, cy + 95, cosa, 26); tache(0, cy - 60, 120, P_(u, m + .7, m + 1), 1, 10); }
  } finally { ctx.restore(); }
};

// 6 · Wittgenstein: tu mundo es un círculo hasta donde llegan tus palabras; cada palabra nueva lo agranda y prende lo que había afuera.
G.f231_wittgenstein = (u, d, m) => {
  const a = ap(u, .05), N = 5, llega = (k) => P_(u, m + k * ((d - m) * .8) / N, m + (k + .8) * ((d - m) * .8) / N);
  let cuantas = 0; for (let k = 0; k < N; k++) cuantas += eio(llega(k));
  const R = 110 + cuantas * 30 + 3 * Math.sin(u * 3);
  // lo de afuera: estrellas que solo se ven si caen dentro
  for (let i = 0; i < 46; i++) { const an = hash(i, 1) * TAU_, r = 60 + hash(i, 2) * 220, x = Math.cos(an) * r, y = Math.sin(an) * r * .9 + 10, dentro = r < R - 6; disco(x, y, dentro ? 5 : 3, a * (dentro ? .9 : .14) * (.7 + .3 * Math.sin(u * 3 + i))); }
  disco(0, 10, R, 1, fg(.06 * a)); aro(0, 10, R, a, 5); aro(0, 10, R + 14, a * .35, 2.5, u * .4, u * .4 + TAU_, [8, 10]);
  // las palabras: pastillas que vuelan hacia el borde
  for (let k = 0; k < N; k++) {
    const q = llega(k), an = -2.2 + k * 1.05, x0 = Math.cos(an) * 330, y0 = Math.sin(an) * 330, x1 = Math.cos(an) * R, y1 = 10 + Math.sin(an) * R * .97;
    if (q <= 0 || q >= 1) continue; const x = lerp(x0, x1, eo(q)), y = lerp(y0, y1, eo(q));
    rr(x - 44, y - 18, 88, 36, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1 - pr(q, .8, 1)); ctx.lineWidth = 4; ctx.stroke(); linea(x - 24, y, x + 24, y, 1 - pr(q, .8, 1), 4);
  }
  // antes de m: el límite marcado
  mono_('LÍMITE', 0, 10 - R - 40, entre(u, .3, m, .25), 24);
  disco(0, 10, 12, a); aro(0, 10, 24 + 3 * Math.sin(u * 5), a * .5, 2.5);
};

Object.assign(SON, {
  f231_descartes: [['tachar', .15, .3], ['tachar', .3, .3], ['campanilla', 'm', .35]],
  f231_hobbes: [['multitud', .05, .3], ['golpe_grave', 'm', .4]],
  f231_locke: [['papel', .05, .3], ['teclear', 'm', .3]],
  f231_hume: [['latido', .05, .35], ['cuerda', 'm', .3]],
  f231_kant: [['engranes', 'm', .35], ['tachar', .75, .35]],
  f231_wittgenstein: [['burbujas', 'm', .3], ['subida', .8, .3]],
});
