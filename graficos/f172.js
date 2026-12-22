// Gráficos de «6 reglas de la retórica para hablar mejor» (serie filosofía, bloque C, f172).

const f172_corazon = (x, y, s, al, relleno = 0) => { if (al <= .003 || s <= .5) return; ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, s * .55); ctx.bezierCurveTo(-s * 1.25, -s * .2, -s * .55, -s * 1.15, 0, -s * .45); ctx.bezierCurveTo(s * .55, -s * 1.15, s * 1.25, -s * .2, 0, s * .55); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
// atril con orador
const f172_atril = (x, y, s, al, br = .5) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  monito(0, -40, { s: 1, a: al, brazos: br }); ctx.beginPath(); ctx.moveTo(-45, -62); ctx.lineTo(45, -62); ctx.lineTo(30, 0); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke(); linea(-55, -62, 55, -62, al, 6 / s); ctx.restore(); };

// 1 · Enseñar, deleitar y mover: el orador en su atril; se encienden un libro, una estrella y un corazón, cada uno cuando la voz lo dice.
G.f172_tres = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), on = [d * .4, d * .62, d * .82].map(t => ap(u, t, .3)), P = [[-165, -60], [0, -150], [165, -60]], K = 1.25;
  f172_atril(0, 200, 1.35, a, .2 + .5 * Math.abs(Math.sin(u * 3)));
  // rayos del orador a cada cosa
  P.forEach(([x, y], i) => { const q = on[i]; if (q <= 0) return; for (let k = 0; k < 2; k++) { const c = cic_(u, 1.1, k / 2), x0 = 0, y0 = 40; disco(lerp(x0, x, c), lerp(y0, y + 50, c), 4, a * q * Math.sin(c * Math.PI)); } linea(0, 40, x * .85, y + 70, a * q * .25, 2, [6, 8]); });
  // libro
  { const [x, y] = P[0], q = on[0], s = 1 + .12 * Math.sin(pr(u, d * .4, d * .4 + .35) * Math.PI); ctx.save(); ctx.translate(x, y); ctx.scale(s * K, s * K);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -26); ctx.quadraticCurveTo(k * 22, -36, k * 52, -30); ctx.lineTo(k * 52, 28); ctx.quadraticCurveTo(k * 22, 22, 0, 32); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * q * a); ctx.fill(); ctx.strokeStyle = fg(a * lerp(.35, 1, q)); ctx.lineWidth = 4; ctx.stroke(); } ctx.restore();
    mono_('ENSEÑAR', x, y + 75, a * lerp(.3, 1, q), 22); }
  // estrella
  { const [x, y] = P[1], q = on[1], s = 1 + .12 * Math.sin(pr(u, d * .62, d * .62 + .35) * Math.PI), r = 40 * s * K; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -1.5708 + u * .6 * q + k * Math.PI / 5, rr_ = k % 2 ? r * .45 : r; k ? ctx.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_) : ctx.moveTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * q * a); ctx.fill(); ctx.strokeStyle = fg(a * lerp(.35, 1, q)); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    mono_('DELEITAR', x, y + 75, a * lerp(.3, 1, q), 22); }
  // corazón
  { const [x, y] = P[2], q = on[2]; f172_corazon(x, y + 6, 36 * K * (1 + .1 * q * Math.sin(u * 7)), a * lerp(.35, 1, q), .45 * q); mono_('MOVER', x, y + 75, a * lerp(.3, 1, q), 22); }
  } finally { ctx.restore(); }
};

// 2 · La entrada: se abre el telón; el público, apagado, se va encendiendo en tres olas: buena voluntad (corazón), atención (ojo) y ganas de aprender (palomita).
G.f172_entrada = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), abre = eio(P_(u, .1, .8)), ola = [d * .35, d * .55, d * .75];
  // el escenario y el telón
  linea(-230, -60, 230, -60, a * .5, 3);
  for (const k of [-1, 1]) { const w = lerp(115, 30, abre); ctx.beginPath(); ctx.moveTo(k * 230, -215); ctx.lineTo(k * (230 - w), -215); ctx.quadraticCurveTo(k * (230 - w * .6), -140, k * (230 - w * .9), -62); ctx.lineTo(k * 230, -62); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
    for (let j = 1; j < 3; j++) linea(k * (230 - w * j / 3), -212, k * (230 - w * j / 3 * .9), -66, a * .4, 2); }
  linea(-230, -215, 230, -215, a, 6);
  monito(0, -62, { s: 1.15, a: a * ap(u, .5), brazos: .3 + .4 * Math.abs(Math.sin(u * 3)) });
  // el público
  const filas = [[60, 6, 62], [150, 7, 58]];
  filas.forEach(([y, n, sep], f) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * sep, w = ap(u, ola[(i + f) % 3] - .1, .3), al = a * lerp(.3, 1, w);
    disco(x, y - 20, 17, 1, bg(1)); aro(x, y - 20, 17, al, 3.5); aro(x, y + 22, 26, al, 3.5, Math.PI + .2, TAU_ - .2);
    if (w > .05) { disco(x - 6, y - 22, 2.5, al); disco(x + 6, y - 22, 2.5, al); } } });
  // las tres olas
  const ic = ['c', 'o', 'p'];
  ola.forEach((t0, k) => { const s = rebote(u, t0, .35); if (s <= 0) return; const x = -150 + k * 150, y = 235, al = a * (.8 + .2 * Math.sin(u * 4 + k));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (ic[k] === 'c') f172_corazon(0, 4, 26, al, .45);
    else if (ic[k] === 'o') { ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -30, 34, 0); ctx.quadraticCurveTo(0, 30, -34, 0); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); disco(0, 0, 9, al); }
    else palomita(0, 0, 24, P_(u, t0, t0 + .3), al, 7);
    ctx.restore(); });
  } finally { ctx.restore(); }
};

// 3 · El decoro: un orador habla manso ante el moño de luto y alegre ante los anillos; en la segunda frase, la pieza de lo que dices encaja en quien te oye.
G.f172_decoro = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), sube = eio(P_(u, m - .1, m + .35)), y0 = lerp(-20, -130, sube), k = lerp(1, .7, sube);
  ctx.save(); ctx.translate(0, y0); ctx.scale(k, k);
  // dos escenas
  for (const s of [-1, 1]) { rr(s > 0 ? 15 : -235, -110, 220, 220, 16); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  // luto: moño
  { const x = -125, y = -40, q = ap(u, .2); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 50, y - 50, x - 40, y - 5); ctx.quadraticCurveTo(x - 30, y + 20, x, y); ctx.quadraticCurveTo(x + 30, y + 20, x + 40, y - 5); ctx.quadraticCurveTo(x + 50, y - 50, x, y); ctx.fillStyle = fg(.35 * a * q); ctx.fill(); ctx.strokeStyle = fg(a * q); ctx.lineWidth = 4; ctx.stroke(); linea(x - 6, y + 4, x - 30, y + 55, a * q, 4); linea(x + 6, y + 4, x + 30, y + 55, a * q, 4); }
  // boda: dos anillos
  { const x = 125, y = -40, q = ap(u, .35), g = Math.sin(u * 2) * .2; aro(x - 20 + g * 10, y, 34, a * q, 5); aro(x + 20 - g * 10, y, 34, a * q, 5); for (let j = 0; j < 6; j++) { const an = j / 6 * TAU_ + u; disco(x + Math.cos(an) * 70, y + Math.sin(an) * 50, 3, a * q * .7); } }
  // cómo habla en cada una: onda mansa y onda alegre
  const onda = (x0, amp, fr, q) => { const pts = []; for (let i = 0; i <= 40; i++) { const x = x0 - 80 + i * 4; pts.push([x, 65 + Math.sin(i * fr - u * 6) * amp]); } trazo(pts, 1, a * q, 4); };
  onda(-125, 5, .25, ap(u, .3)); onda(125, 22, .6, ap(u, .45));
  ctx.restore();
  // la pieza que encaja
  const ap2 = ap(u, m, .3), enc = eio(P_(u, m + .2, m + .9)), by = 165;
  if (ap2 > 0) { ctx.save(); ctx.lineJoin = 'round';
    // quien te oye: base con hueco
    ctx.beginPath(); ctx.moveTo(-170, by); ctx.lineTo(-45, by); ctx.lineTo(-45, by - 40); ctx.lineTo(45, by - 40); ctx.lineTo(45, by); ctx.lineTo(170, by); ctx.lineTo(170, by + 70); ctx.lineTo(-170, by + 70); ctx.closePath(); ctx.fillStyle = fg(.12 * a * ap2); ctx.fill(); ctx.strokeStyle = fg(a * ap2); ctx.lineWidth = 5; ctx.stroke();
    // lo que dices: pieza que baja
    const py = lerp(by - 150, by - 40, enc), gi = lerp(.5, 0, enc); ctx.translate(0, py); ctx.rotate(gi); rr(-44, -44, 88, 84, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.5 * a * ap2); ctx.fill(); ctx.strokeStyle = fg(a * ap2); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  palomita(120, by - 60, 26, P_(u, m + .9, m + 1.2), a, 8);
  for (let j = 0; j < 6; j++) { const an = j / 6 * TAU_ + u; linea(Math.cos(an) * 70, by - 40 + Math.sin(an) * 70, Math.cos(an) * 84, by - 40 + Math.sin(an) * 84, a * ap(u, m + .9) * .6, 3); }
  } finally { ctx.restore(); }
};

// 4 · Imposible no entenderte: del orador sale una línea enredada que llega con «?»; en el remate se endereza en una flecha gruesa y el foco del que escucha se prende.
G.f172_entender = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .55, rec = eio(P_(u, rem - .2, rem + .5)), suelo = 190;
  monito(-180, suelo, { s: 1.3, a, brazos: .3 + .4 * Math.abs(Math.sin(u * 3)) });
  monito(180, suelo, { s: 1.3, a, inc: lerp(-.1, 0, rec) + .03 * Math.sin(u * 2) });
  // la línea: enredada → recta
  const pts = [], N = 80, x0 = -140, x1 = 140, y = 60;
  for (let i = 0; i <= N; i++) { const t = i / N, x = lerp(x0, x1, t), env = Math.sin(t * Math.PI), lx = x + Math.cos(t * 28 + u * 2) * 38 * env * (1 - rec), ly = y + Math.sin(t * 28 + u * 2) * 55 * env * (1 - rec) + Math.sin(t * 9 + u * 3) * 25 * env * (1 - rec); pts.push([lx, ly]); }
  trazo(pts, eo(P_(u, .1, rem * .6)), a, lerp(3.5, 8, rec));
  if (rec > .95) flecha(x0, y, x1 + 8, y, 1, a, 9);
  // el que escucha: «?» → foco prendido
  T('?', 180, suelo - 175, { z: 64, w: 800, a: a * ap(u, rem * .4) * (1 - rec) * (.7 + .3 * Math.sin(u * 6)) });
  foco(180, suelo - 190, 1.25 * Math.max(.01, rebote(u, rem + .3, .35)), a, .6 + .4 * Math.sin(u * 6));
  // brillo del orador
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); aro(-180, suelo - 120, 30 + q * 40, a * (1 - q) * .35, 2.5, -1, 1); }
  } finally { ctx.restore(); }
};

// 5 · El palacio de la memoria: la mesa del banquete con sus lugares; el techo cae y los lugares se quedan encendidos. Luego, una casa: una idea por cuarto y un puntito que la recorre.
G.f172_palacio = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), fase = ap(u, m - .15, .35), f1 = 1 - fase;
  // banquete
  if (f1 > .01) { const cae = ei(P_(u, m * .45, m * .62)), al = a * f1;
    ctx.beginPath(); ctx.ellipse(0, 70, 150, 70, 0, 0, TAU_); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + .2, x = Math.cos(an) * 200, y = 70 + Math.sin(an) * 115, ilum = ap(u, m * .62 + i * .06, .25);
      aro(x, y, 22, al * lerp(.5, 1, ilum), 4); disco(x, y, 10 * ilum, al * ilum); if (ilum > 0) aro(x, y, 30 + 4 * Math.sin(u * 5 + i), al * ilum * .4, 2); }
    // el techo que cae
    const ty = lerp(-170, 40, cae), gi = cae * .25, ta = al * (1 - ap(u, m * .62 + .15));
    ctx.save(); ctx.translate(0, ty); ctx.rotate(gi); trazo([[-210, 0], [0, -70], [210, 0]], 1, ta, 6); linea(-210, 0, 210, 0, ta, 5); ctx.restore();
    for (let i = 0; i < 10; i++) { const q = P_(u, m * .62, m * .62 + .6); disco(-180 + i * 40, 40 - q * 40 * hash(i, 1, 2) - 10, 4, al * entre(u, m * .6, m * .62 + .6, .1)); } }
  // la casa: cuatro cuartos
  if (fase > .01) { const al = a * fase, Rm = [[-110, -60], [110, -60], [110, 120], [-110, 120]];
    trazo([[-230, -150], [0, -235], [230, -150]], eo(fase), al, 5);
    rr(-220, -150, 440, 360, 8); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke(); linea(0, -150, 0, 210, al * .8, 4); linea(-220, 30, 220, 30, al * .8, 4);
    Rm.forEach(([x, y], i) => { const s = rebote(u, m + .2 + i * .25, .3); if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); aro(0, 0, 34, al, 4); T(String(i + 1), 0, 2, { z: 40, w: 800, a: al }); ctx.restore(); });
    // el recorrido
    const rq = clamp((u - m - .4) / Math.max(.5, d - m - .5)) * 4, i = Math.min(3, Math.floor(rq)), f = eio(clamp(rq - i)), A = Rm[i], B = Rm[(i + 1) % 4];
    const px = lerp(A[0], B[0], f), py = lerp(A[1], B[1], f) + 52; if (u > m + .4) { disco(px, py, 10, al); aro(px, py, 18 + 3 * Math.sin(u * 8), al * .5, 2); }
    trazo(Rm.map(([x, y]) => [x, y + 52]), clamp(rq / 4), al * .4, 2.5); }
  } finally { ctx.restore(); }
};

// 6 · La acción: un podio de tres lugares; en el primero aparece «ACCIÓN» con un orador que gesticula, y en la segunda frase el segundo y el tercero dicen lo mismo.
G.f172_accion = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .08), suelo = 170, L = [[0, 150, '1', m * .7], [-130, 112, '2', m + .15], [130, 88, '3', m + .65]];
  T('?', 0, -165, { z: 60, w: 800, a: a * entre(u, .2, m * .65, .2) * (.7 + .3 * Math.sin(u * 5)) });
  L.forEach(([x, h, n, t0], i) => { const s = ap(u, .1 + i * .08, .3); rr(x - 62, suelo - h * s, 124, h * s, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    T(n + 'º', x, suelo - h * s + 26, { z: 30, w: 800, a: a * s });
    const on = ap(u, t0, .3); if (on <= 0) return; const top = suelo - h;
    mono_('ACCIÓN', x, suelo - 18, a * on, 22);
    // orador que gesticula
    const br = Math.sin(u * 5 + i * 2);
    monito(x, top - 6, { s: 1.05 * rebote(u, t0, .3), a: a * on, brazos: .5 + .5 * br, inc: .06 * br });
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1, k / 3 + i * .2); aro(x + 30, top - 75, 14 + q * 34, a * on * (1 - q) * .6, 3, -.8, .8); } });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f172_tres: [['pagina', .4, .3], ['chispa', .62, .3], ['latido', .82, .35]],
  f172_entrada: [['cremallera', .05, .25], ['pop', .35, .3], ['acierto', .75, .3]],
  f172_decoro: [['campanilla', .3, .25], ['clic', 'm', .3], ['acierto', .85, .3]],
  f172_entender: [['glitch', .2, .25], ['encendido', .6, .35]],
  f172_palacio: [['golpe_grave', .3, .35], ['pop', 'm', .3], ['pasos', .8, .25]],
  f172_accion: [['aplausos', .45, .25], ['pop', 'm', .3], ['pop', .85, .3]],
});
