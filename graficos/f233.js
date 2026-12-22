// Gráficos de «7 ideas de Aristóteles que NO conoces» (serie filosofía, bloque D, 12 dic 2026).

// 1 · El justo medio: un péndulo va de un extremo al otro; cada vez se abre menos y, en m, se queda en el centro, que se enciende.
G.f233_justomedio = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), py = -200, L = 330, amp = lerp(.75, .0, eio(P_(u, .2, m))), an = amp * Math.cos((u - .2) * 4.2) + .015 * Math.sin(u * 3), bx = Math.sin(an) * L, by = py + Math.cos(an) * L;
  // el arco con sus tres marcas
  aro(0, py, L, a * .4, 3, Math.PI / 2 - .8, Math.PI / 2 + .8, [8, 10]);
  for (const s of [-1, 1]) { const x = Math.sin(s * .78) * L, y = py + Math.cos(s * .78) * L; linea(x * .93, py + (y - py) * .93, x * 1.07, py + (y - py) * 1.07, a, 5); }
  mono_('POCO', Math.sin(-.78) * L * 1.06 - 10, py + Math.cos(.78) * L * 1.06 + 40, a * .8, 24); mono_('DEMASIADO', Math.sin(.78) * L * 1.06 + 10, py + Math.cos(.78) * L * 1.06 + 40, a * .8, 24);
  const cen = ap(u, m, .35); linea(0, py + L - 26, 0, py + L + 26, a, 5);
  for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(0, py + L, 36 + q * 70, cen * .5 * (1 - q), 2.5); }
  // el péndulo
  linea(0, py, bx, by, a, 4); disco(0, py, 8, a);
  disco(bx, by, 30, a * lerp(.3, 1, cen)); aro(bx, by, 30, a, 5);
  // estela del vaivén
  for (let k = 1; k < 5; k++) { const ak = amp * Math.cos((u - .2 - k * .05) * 4.2); disco(Math.sin(ak) * L, py + Math.cos(ak) * L, 30 - k * 4, a * .12 * (1 - cen)); }
  palomita(0, py + L + 95, 26, P_(u, m + .4, m + .75), 1, 7);
  } finally { ctx.restore(); }
};

// 2 · Te vuelves lo que haces: el monito salta la valla una y otra vez; cada salto suma una rayita y él crece. En m le sale un escudo: ya es valiente.
G.f233_habito = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .05), suelo = 190, per = Math.max(.55, (m - .2) / 4), n = clamp(Math.floor((u - .2) / per), 0, 99), f = ((u - .2) / per) % 1;
  linea(-260, suelo, 260, suelo, a * .5, 3);
  // la valla
  rr(-16, suelo - 70, 32, 70, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(-40, suelo - 70, 40, suelo - 70, a, 5);
  // el monito: brinca de un lado a otro
  const dir = n % 2 ? -1 : 1, x = u < .2 ? -150 : lerp(-150 * dir, 150 * dir, eio(f)), y = suelo - Math.sin(f * Math.PI) * 130 * (u < .2 ? 0 : 1);
  const crece = clamp(n / 5), s = lerp(1.25, 1.75, crece);
  // el escudo, en m
  const esc = ap(u, m, .35); if (esc > 0) { const ey = y - 60 * s; ctx.save(); ctx.translate(x, ey); ctx.scale(rebote(u, m), rebote(u, m)); ctx.beginPath(); ctx.moveTo(0, -95); ctx.lineTo(70, -70); ctx.quadraticCurveTo(72, 40, 0, 95); ctx.quadraticCurveTo(-72, 40, -70, -70); ctx.closePath(); ctx.fillStyle = fg(.1 * esc); ctx.fill(); ctx.strokeStyle = fg(esc); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(x, ey, 110 + q * 60, esc * .35 * (1 - q), 2.5); } }
  monito(x, y, { s, a, brazos: Math.sin(f * Math.PI) * .8 });
  // la cuenta de repeticiones (rayitas de cinco en cinco)
  const marcas = Math.min(n + (u > .2 ? 1 : 0), 10);
  for (let i = 0; i < marcas; i++) { const g = Math.floor(i / 5), j = i % 5, gx = -230 + g * 110; if (j < 4) linea(gx + j * 18, -200, gx + j * 18, -150, a, 5); else linea(gx - 8, -160, gx + 64, -190, a, 5); }
  } finally { ctx.restore(); }
};

// 3 · Animal político: un círculo de gente tomada de la mano que late; afuera, uno solo. En m, a un lado sale la bestia y al otro el que flota con rayos: los únicos que viven solos.
G.f233_politico = (u, d, m) => {
  ctx.save(); ctx.scale(1.22, 1.22); try {
  const a = ap(u, .05), N = 6, R = 115, cy = 10, lat = 1 + .03 * Math.sin(u * 4);
  const P = []; for (let i = 0; i < N; i++) { const an = -Math.PI / 2 + i / N * TAU_ + u * .25; P.push([Math.cos(an) * R * lat, cy + Math.sin(an) * R * lat]); }
  P.forEach(([x, y], i) => { const [x2, y2] = P[(i + 1) % N]; linea(x, y, x2, y2, a * .55 * ap(u, .2 + i * .06, .3), 3.5); });
  P.forEach(([x, y], i) => { disco(x, y, 20, a * ap(u, .1 + i * .05, .25)); aro(x, y, 30, a * .35, 2.5); });
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, cy, R + 40 + q * 40, a * .3 * (1 - q), 2.5); }
  // la bestia (izquierda)
  const sb = ap(u, m, .4), sd = ap(u, m + .45, .4);
  if (sb > 0) { ctx.save(); ctx.translate(-205, 200); ctx.scale(sb, sb); ctx.strokeStyle = fg(sb); ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-45, -20); ctx.quadraticCurveTo(0, -40, 40, -22); ctx.lineTo(58, -40); ctx.lineTo(62, -56); ctx.lineTo(70, -42); ctx.lineTo(84, -30); ctx.lineTo(70, -18); ctx.lineTo(48, -8); ctx.quadraticCurveTo(0, 8, -45, -2); ctx.closePath(); ctx.stroke();
    const pa = Math.sin(u * 8) * 8; linea(-35, -4, -38 + pa, 32, sb, 4.5); linea(-15, 0, -12 - pa, 32, sb, 4.5); linea(25, -2, 22 + pa, 32, sb, 4.5); linea(42, -8, 45 - pa, 32, sb, 4.5); trazo([[-45, -16], [-66, -30], [-72, -50]], 1, sb, 4); disco(70, -32, 3, sb); ctx.restore(); }
  // el que flota (derecha)
  if (sd > 0) { const fy = -165 + Math.sin(u * 2) * 10; monito(205, fy, { s: .85 * sd, a: sd, brazos: .9 }); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .4; linea(205 + Math.cos(an) * 70, fy - 40 + Math.sin(an) * 70, 205 + Math.cos(an) * (84 + 6 * Math.sin(u * 5 + i)), fy - 40 + Math.sin(an) * (84 + 6 * Math.sin(u * 5 + i)), sd * .7, 3); }
    ctx.save(); ctx.strokeStyle = fg(sd * .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(205, fy + 10, 60, 12, 0, 0, TAU_); ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 4 · Tres tipos de amistad: tres parejas unidas por un hilo (una caja, una nota musical, una estrella). En m se rompen los dos primeros hilos; el de la estrella brilla.
G.f233_amistad = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), ys = [-150, 10, 170];
  ys.forEach((y, i) => {
    const ai = a * ap(u, .15 + i * .25, .3), rompe = i < 2 ? eio(P_(u, m + i * .3, m + i * .3 + .5)) : 0, brilla = i === 2 ? ap(u, m + .7, .4) : 0, sep = rompe * 40;
    disco(-200 - sep, y, 22, ai * (1 - .5 * rompe)); disco(200 + sep, y, 22, ai * (1 - .5 * rompe));
    // el hilo: entero o roto
    if (rompe <= 0) { const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30; pts.push([lerp(-175, 175, t), y + Math.sin(t * Math.PI) * 14 * Math.sin(u * 3 + i)]); } trazo(pts, P_(u, .15 + i * .25, .5 + i * .25), ai * lerp(.7, 1, brilla), lerp(4, 7, brilla)); }
    else { linea(-175 - sep, y, -80 - sep * 1.5, y + rompe * 40, ai * (1 - rompe * .6), 4); linea(175 + sep, y, 80 + sep * 1.5, y + rompe * 40, ai * (1 - rompe * .6), 4); }
    // el motivo, al centro
    const al = ai * (1 - rompe * .75), cx = 0, cy = y + rompe * 70;
    if (i === 0) { rr(cx - 34, cy - 30, 68, 56, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); linea(cx - 34, cy - 12, cx + 34, cy - 12, al, 3); linea(cx, cy - 30, cx, cy + 26, al, 3); trazo([[cx - 16, cy - 42], [cx, cy - 30], [cx + 16, cy - 42]], 1, al, 3); }
    if (i === 1) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(u * 4) * .1); ctx.beginPath(); ctx.ellipse(-16, 22, 15, 11, -.4, 0, TAU_); ctx.fillStyle = fg(al); ctx.fill(); ctx.beginPath(); ctx.ellipse(22, 14, 15, 11, -.4, 0, TAU_); ctx.fill(); linea(-3, 20, -3, -36, al, 5); linea(35, 12, 35, -44, al, 5); linea(-3, -36, 35, -44, al, 7); ctx.restore(); }
    if (i === 2) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(u * .5); ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k / 10 * TAU_, r = k % 2 ? 15 : 36; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 + .5 * brilla); ctx.fill(); ctx.strokeStyle = fg(ai); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(cx, cy, 50 + q * 60, brilla * .45 * (1 - q), 2.5); } }
  });
  } finally { ctx.restore(); }
};

// 5 · La catarsis: la máscara triste llora sobre un corazón cargado de nudos; con cada lágrima se deshace un nudo. En m el corazón queda limpio y sube, ligero.
const f233_corazon = (cx, cy, s) => { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50 * TAU_, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.closePath(); };
G.f233_catarsis = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), limpio = eio(P_(u, m - .2, m + .4)), sube = eio(P_(u, m, m + .9)), hy = lerp(130, 70, sube) + Math.sin(u * 2.5) * 6 * sube;
  // la máscara triste
  const my = -150; ctx.save(); ctx.beginPath(); ctx.moveTo(-75, my - 60); ctx.quadraticCurveTo(0, my - 85, 75, my - 60); ctx.quadraticCurveTo(80, my + 40, 0, my + 70); ctx.quadraticCurveTo(-80, my + 40, -75, my - 60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  for (const s of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.ellipse(s * 30, my - 18, 16, 9, s * .35, 0, TAU_); ctx.fillStyle = fg(a); ctx.fill(); ctx.restore(); }
  aro(0, my + 50, 26, a, 4.5, Math.PI * 1.15, Math.PI * 1.85);
  // las lágrimas
  for (let k = 0; k < 4; k++) { const q = cic_(u, .75, k / 4), s = k % 2 ? 1 : -1, x = s * 32, y = lerp(my, hy - 60, ei(q)), al = a * (1 - P_(u, m + .6, m + 1)) * Math.min(1, q * 6) * (1 - q * .3);
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.quadraticCurveTo(x + 9, y, x, y + 8); ctx.quadraticCurveTo(x - 9, y, x, y - 14); ctx.fillStyle = fg(al); ctx.fill(); ctx.restore(); }
  // el corazón con nudos
  f233_corazon(0, hy, 7.2); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(lerp(.05, .14, limpio) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.save(); f233_corazon(0, hy, 7.2); ctx.clip();
  for (let k = 0; k < 7; k++) { const des = P_(u, .3 + k * (m - .5) / 7, .3 + k * (m - .5) / 7 + .5), cx = (hash(k, 1) - .5) * 140, cy = hy - 20 + (hash(k, 2) - .5) * 90, pts = [];
    for (let i = 0; i <= 26; i++) { const t = i / 26 * TAU_ * 2.2, r = 18 * (1 - des) + 2; pts.push([cx + Math.cos(t) * r + i * .6 * des * 8, cy + Math.sin(t * 1.3) * r * .8 - des * 40]); }
    trazo(pts, 1, a * .8 * (1 - des), 3); }
  ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(0, hy + 10, 120 + q * 60, sube * .4 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 6 · Ethos, pathos y logos: un triángulo con una persona (confianza), un corazón (emoción) y un engrane (razones). Juntos encienden el centro; en m se apaga uno y el centro se tacha.
G.f233_retorica = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), V = [[0, -175], [-195, 150], [195, 150]], falta = eio(P_(u, m + .1, m + .45));
  const lado = (i) => P_(u, .25 + i * .3, .55 + i * .3);
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j], k) => { const [x0, y0] = V[i], [x1, y1] = V[j], p = lado(k), mal = (i === 2 || j === 2) ? falta : 0; linea(x0, y0, lerp(x0, x1, p), lerp(y0, y1, p), a * lerp(.8, .15, mal), 4, mal > .5 ? [8, 10] : undefined); });
  const ic = (i) => ap(u, .1 + i * .3, .3) * (i === 2 ? 1 - falta * .8 : 1);
  // persona
  { const [x, y] = V[0], al = a * ic(0); disco(x, y, 62, al * 0, bg(1)); aro(x, y, 62, al, 4.5); disco(x, y - 16, 16, al); ctx.save(); ctx.beginPath(); ctx.arc(x, y + 32, 28, Math.PI, TAU_); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); }
  // corazón
  { const [x, y] = V[1], al = a * ic(1), s = 3.4 * (1 + .08 * Math.max(0, Math.sin(u * 7))); aro(x, y, 62, al, 4.5); f233_corazon(x, y + 4, s); ctx.fillStyle = fg(.3 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); }
  // engrane
  { const [x, y] = V[2], al = a * ic(2); aro(x, y, 62, al, 4.5); engrane(x, y, 30, u * 1.5 * (1 - falta), al); }
  // el centro: se enciende cuando están los tres, se tacha cuando falta uno
  const cy = 40, on = ap(u, .25 + 3 * .3, .3) * (1 - falta);
  disco(0, cy, 22 + 4 * Math.sin(u * 6), a * lerp(.15, 1, on)); aro(0, cy, 38, a * .4, 3);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, cy, 40 + q * 60, on * .45 * (1 - q), 2.5); }
  tache(0, cy, 34, P_(u, m + .5, m + .85), 1, 7);
  } finally { ctx.restore(); }
};

// 7 · Una golondrina no hace verano: una golondrina cruza sola; en m aparece la vida como un calendario de días, y el que brilla es uno solo entre muchos que se van llenando.
G.f233_golondrina = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), vu = P_(u, .05, m + .3), gx = lerp(-300, 300, vu), gy = -40 - Math.sin(vu * Math.PI) * 80, ala = Math.sin(u * 11);
  const cal = ap(u, m, .4);
  // la golondrina
  if (vu < 1) { ctx.save(); ctx.translate(gx, gy); ctx.scale(2.4, 2.4); ctx.strokeStyle = fg(a * (1 - cal * .7)); ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-60, -28 * ala); ctx.quadraticCurveTo(-25, -12 - 10 * ala, 0, 0); ctx.quadraticCurveTo(25, -12 - 10 * ala, 60, -28 * ala); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 4, 22, 9, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.stroke(); trazo([[-20, 4], [-44, -6], [-34, 6], [-46, 16], [-20, 8]], 1, a * (1 - cal * .7), 3); disco(16, 1, 2.5, a); ctx.restore(); }
  // la vida: muchos días
  if (cal > 0) { const C = 12, F = 6, w = 40, x0 = -C * w / 2, y0 = -10;
    for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) { const i = r * C + c, ent = ap(u, m + i * .006, .2), x = x0 + c * w + 4, y = y0 + r * w;
      const uno = i === 15, llena = P_(u, m + .7 + hash(i, 1) * (d - m - .9), m + .9 + hash(i, 1) * (d - m - .9));
      rr(x, y, w - 8, w - 8, 5); ctx.fillStyle = fg((uno ? .85 * ap(u, m + .15, .2) : .22 * llena) * ent); ctx.fill(); ctx.strokeStyle = fg(.55 * ent); ctx.lineWidth = 2.5; ctx.stroke(); }
    const [ux, uy] = [x0 + 3 * w + 4 + (w - 8) / 2, y0 + w + (w - 8) / 2]; for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(ux, uy, 22 + q * 30, cal * .5 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f233_justomedio: [['vuelta', .1, .3], ['acierto', 'm', .35]],
  f233_habito: [['resorte', .1, .3], ['resorte', .3, .3], ['sello', 'm', .35]],
  f233_politico: [['latido', .1, .3], ['ojo', 'm', .35]],
  f233_amistad: [['cuerda', 'm', .35], ['campanilla', .85, .3]],
  f233_catarsis: [['burbujas', .2, .3], ['ascenso', 'm', .35]],
  f233_retorica: [['engranes', .2, .3], ['error', 'm', .3]],
  f233_golondrina: [['viento', .05, .3], ['pop', 'm', .3], ['ascenso', .8, .3]],
});
