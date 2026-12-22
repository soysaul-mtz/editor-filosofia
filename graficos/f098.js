// Gráficos de «6 ideas de Spinoza para vivir mejor» (serie filosofía, f098, 12 dic 2026).
// Fuentes: Ética III prop. 6 (conatus), Carta 58 a Schuller (la piedra), Ética IV prop. 7 (un afecto solo se vence con otro más fuerte),
// Ética III, definiciones de los afectos (alegría y tristeza: más o menos potencia de actuar), Tratado político I.4 (no reír, no llorar, no detestar: entender), Ética IV prop. 67 (meditar la vida).

// corazón (centro x, y, tamaño r)
function f098_corazon(x, y, r, a, relleno = .15) {
  if (a <= .003 || r <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(r / 100, r / 100);
  ctx.beginPath(); ctx.moveTo(0, 85); ctx.bezierCurveTo(-120, 10, -95, -95, 0, -45); ctx.bezierCurveTo(95, -95, 120, 10, 0, 85); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 * 100 / r; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}

// 1 · Conatus: una flor crece hacia el sol; en m una bota la pisa y la aplasta; la bota se va y la flor se vuelve a levantar, inclinada hacia la luz.
G.f098_conatus = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); ctx.translate(-20, -15); try {
  const a = ap(u, .1), piso = 175, crece = eio(P_(u, .15, m * .6)), Hg = 30 + 200 * crece;
  const baja = eio(P_(u, m, m + .28)), sube = eio(P_(u, m + .75, m + 1.05)), bootY = lerp(lerp(-40, piso - 46, baja), -40, sube), botaA = ap(u, m - .12, .15) * sal(u, m + .95, .15);
  let H; if (sube > 0) H = lerp(40, Hg, eo(P_(u, m + .9, m + 1.7))); else H = Math.min(Hg, Math.max(40, piso - bootY - 30));
  const aplast = 1 - (H - 40) / Math.max(1, Hg - 40), lean = .3 * eio(P_(u, m + 1.2, d)) + Math.sin(u * 1.6) * .03;
  // el piso con tierra
  linea(-230, piso, 230, piso, a * .5, 3); for (let i = 0; i < 9; i++) linea(-200 + i * 50, piso + 14, -186 + i * 50, piso + 14, a * .3, 2.5);
  // el sol
  const sx = 150, sy = -85, sa = a * ap(u, .3), brillo = .6 + .4 * eio(P_(u, m + 1.1, m + 1.6));
  aro(sx, sy, 32, sa, 4); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .35, r0 = 44, r1 = 56 + 10 * brillo + 4 * Math.sin(u * 4 + i); linea(sx + Math.cos(an) * r0, sy + Math.sin(an) * r0, sx + Math.cos(an) * r1, sy + Math.sin(an) * r1, sa * brillo, 3.5); }
  // el tallo (curva) y la flor
  const tx = Math.sin(lean) * H + aplast * 90, ty = piso - H * Math.cos(lean) * (1 - aplast * .15);
  ctx.beginPath(); ctx.moveTo(0, piso); ctx.bezierCurveTo(0, piso - H * .45, tx * .3 + aplast * 60, ty + H * .35, tx, ty); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (const s of [-1, 1]) { const ly = piso - H * (s < 0 ? .3 : .5), lx = s < 0 ? aplast * 20 : tx * .25 + aplast * 40; ctx.save(); ctx.translate(lx, ly); ctx.rotate(s * (.7 - aplast * .4) + Math.sin(u * 2 + s) * .06); ctx.beginPath(); ctx.ellipse(s * 26, 0, 26, 10, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * crece); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); }
  const fs = .45 + .55 * crece, giro = u * .4 + lean;
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(lean); ctx.scale(fs, fs * (1 - aplast * .45));
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate(i / 7 * TAU_ + giro * .2); ctx.beginPath(); ctx.ellipse(0, -30, 13, 26, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  disco(0, 0, 15, a); ctx.restore();
  // polvito al pisar
  if (baja > 0 && sube < 1) for (let i = 0; i < 8; i++) { const q = P_(u, m + .25, m + .9); if (q <= 0 || q >= 1) continue; const an = Math.PI + (i + .5) / 8 * Math.PI; disco(Math.cos(an) * (40 + q * 90) + 30, piso + Math.sin(an) * (10 + q * 50), 4, a * (1 - q)); }
  // la bota
  if (botaA > .003) { ctx.save(); ctx.translate(30, bootY); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(80, 0); ctx.lineTo(80, -30); ctx.quadraticCurveTo(70, -46, 20, -50); ctx.lineTo(20, -120); ctx.lineTo(-40, -120); ctx.lineTo(-40, -48); ctx.quadraticCurveTo(-70, -40, -70, 0); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * botaA); ctx.fill(); ctx.strokeStyle = fg(botaA); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); linea(-70, -12, 80, -12, botaA * .6, 3); ctx.restore(); }
  } finally { ctx.restore(); }
};

// piedra con cara (centro x, y, giro)
function f098_roca(x, y, r, giro, a, ojos = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.beginPath();
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU_, rr_ = r * (.82 + .18 * hash(i, 7)); i ? ctx.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_) : ctx.moveTo(Math.cos(an) * rr_, Math.sin(an) * rr_); }
  ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
  if (ojos > 0) { disco(x - 11, y - 6, 4.5, a * ojos); disco(x + 11, y - 6, 4.5, a * ojos); aro(x, y + 4, 10, a * ojos, 3, .3, 2.84); }
}
// 2 · La piedra que se cree libre: una mano la lanza; la piedra, con carita, vuela en arco y piensa «YO DECIDO»; en m se encienden la mano y el arco (la causa) y su idea se tacha.
G.f098_piedra = (u, d, m) => {
  ctx.save(); ctx.scale(1.27, 1.27); try {
  const a = ap(u, .1), q = eio(P_(u, .35, d * .95)), causa = ap(u, m, .35);
  const px = k => lerp(-150, 215, k), py = k => 150 - 1080 * k * (1 - k);
  // la mano que lanza (abajo a la izquierda)
  const lanza = eo(P_(u, .05, .45)), hx = -200, hy = 185; ctx.save(); ctx.translate(hx, hy); ctx.rotate(lerp(.5, -.5, lanza));
  rr(-26, -28, 52, 58, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * causa * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 4; i++) linea(-19 + i * 12.5, -28, -19 + i * 12.5 + (i - 1.5) * 5, -28 - [34, 42, 40, 32][i], a, 8);
  linea(-26, 2, -50, -22, a, 8); linea(-14, 30, -14, 90, a, 5); linea(14, 30, 14, 90, a, 5); ctx.restore();
  // el arco: punteado detrás de la piedra; en m se enciende entero
  const pts = []; for (let i = 0; i <= 40; i++) { const k = i / 40; if (k > q) break; pts.push([px(k), py(k)]); }
  if (pts.length > 1) { ctx.save(); ctx.setLineDash([10, 12]); trazo(pts, 1, a * (.4 + .5 * causa), 3 + 2 * causa); ctx.restore(); }
  if (causa > 0) { const pts2 = []; for (let i = 0; i <= 40; i++) pts2.push([px(i / 40), py(i / 40)]); trazo(pts2, causa, a * .9, 5); flecha(hx + 30, hy - 60, px(.12), py(.12) + 10, causa, a, 5); mono_('CAUSA', hx + 10, hy - 115, a * causa, 26); }
  // la piedra
  const x = px(q), y = py(q); f098_roca(x, y, 36, u * 3, a);
  // su globo de pensamiento
  const piensa = ap(u, m * .45, .3); if (piensa > 0) { const bx = x + (x > 60 ? -95 : 70), by = y - 80;
    disco(x + (x > 60 ? -30 : 26), y - 42, 5, a * piensa); disco(x + (x > 60 ? -48 : 42), y - 56, 7, a * piensa);
    rr(bx - 92, by - 34, 184, 64, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * piensa); ctx.lineWidth = 4; ctx.stroke();
    mono_('YO DECIDO', bx, by - 1, a * piensa, 26); tache(bx, by - 2, 26, P_(u, m + .4, m + .75), a * piensa, 7); }
  } finally { ctx.restore(); }
};

// 3 · Un afecto vence a otro: una nube negra (miedo) sobre el monito; las flechas de razones rebotan en ella; en m entra un corazón grande que empuja la nube fuera y el monito levanta los brazos.
G.f098_afecto = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .1), empuja = eio(P_(u, m + .2, m + 1.1)), cor = rebote(u, m, .45), cx = -40 - empuja * 260, cy = -70, cs = 1 - empuja * .35, ca = a * (1 - empuja * .9);
  // la nube del miedo (contorno unido de varios círculos)
  const bolas = [[-90, 10, 55], [-35, -25, 70], [35, -15, 62], [90, 15, 48], [0, 25, 55]];
  ctx.save(); ctx.translate(cx + Math.sin(u * 9) * 3 * (1 - empuja), cy); ctx.scale(cs, cs);
  for (const [x, y, r] of bolas) aro(x, y, r, ca, 10); for (const [x, y, r] of bolas) disco(x, y, r, 1, bg(1)); ctx.beginPath(); for (const [x, y, r] of bolas) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU_); } ctx.fillStyle = fg(ca * .08); ctx.fill();
  mono_('MIEDO', 0, 0, ca, 30);
  for (let i = 0; i < 6; i++) { const q = cic_(u, 1.6, i / 6), x = -80 + i * 32; linea(x, 75 + q * 50, x - 6, 95 + q * 50, ca * .6 * (1 - q), 3); }
  ctx.restore();
  // el monito tiembla y luego festeja
  const tiembla = (1 - empuja) * Math.sin(u * 30) * 3; monito(-20 + tiembla, 228, { s: 1.9, a, brazos: lerp(-.2, 1, empuja) + Math.sin(u * 6) * .1 * empuja });
  // las flechas de razones: chocan y rebotan
  for (let i = 0; i < 4; i++) { const t0 = .3 + i * m * .17, k = u - t0, y0 = cy - 50 + i * 40; if (k <= 0) continue; let x, y, r = 0, fa = a;
    if (k < .45) { x = lerp(-300, -145, k / .45); y = y0; } else { const b = k - .45; x = -145 - b * 140; y = y0 + b * b * 380; r = -b * 5; fa = a * Math.max(0, 1 - b / .8); }
    if (fa <= .01) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(r); linea(-60, 0, 0, 0, fa, 4); linea(0, 0, -14, -10, fa, 4); linea(0, 0, -14, 10, fa, 4); linea(-60, 0, -70, -9, fa, 3); linea(-60, 0, -70, 9, fa, 3); ctx.restore();
    if (k > .45 && k < .75) aro(-140, y0, 10 + (k - .45) * 80, a * (1 - (k - .45) / .3), 3); }
  if (u < m) mono_('RAZONES', -195, -175, a * ap(u, .5) * .8, 24);
  // el corazón que empuja
  if (cor > 0) { const hx = lerp(260, 110, eio(P_(u, m, m + .9))), hr = 85 * cor * pulso(u, m + 1.2 + Math.floor((u - m) / .8) * 0, .4, .06) * (1 + .05 * Math.sin(u * 7)); f098_corazon(hx, -70, hr, a, .2); }
  } finally { ctx.restore(); }
};

// 4 · La alegría es fuerza: una carita feliz y una barra de «poder» que sube con chispas; en m la carita se pone triste y la barra se vacía.
G.f098_alegria = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), sube = eio(P_(u, .25, m * .9)), triste = eio(P_(u, m, m + .6)), nivel = clamp(lerp(.15, .95, sube) - triste * .8 + Math.sin(u * 3) * .02, .05, 1);
  // la carita
  const fx = -85, fy = 0, fr = lerp(105, 85, triste) * (1 + .03 * Math.sin(u * 5));
  aro(fx, fy, fr, a, 5); disco(fx - fr * .35, fy - fr * .22, 9, a); disco(fx + fr * .35, fy - fr * .22, 9, a);
  const curva = lerp(1, -1, triste); ctx.beginPath(); ctx.moveTo(fx - fr * .45, fy + fr * .32); ctx.quadraticCurveTo(fx, fy + fr * .32 + curva * fr * .38, fx + fr * .45, fy + fr * .32); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  if (triste > .3) { const q = cic_(u, .9); ctx.beginPath(); ctx.ellipse(fx + fr * .38, fy - fr * .05 + q * 40, 6, 10, 0, 0, TAU_); ctx.strokeStyle = fg(a * (triste - .3) * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); }
  // la barra de poder
  const bx = 120, by0 = 170, bh = 320, bw = 90; rr(bx - bw / 2, by0 - bh, bw, bh, 18); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  const lv = nivel * (bh - 16), top = by0 - 8 - lv; ctx.save(); rr(bx - bw / 2 + 8, by0 - bh + 8, bw - 16, bh - 16, 12); ctx.clip();
  ctx.beginPath(); ctx.moveTo(bx - bw / 2, by0); for (let i = 0; i <= 12; i++) { const x = bx - bw / 2 + i * bw / 12; ctx.lineTo(x, top + Math.sin(i * .9 + u * 5) * 4); } ctx.lineTo(bx + bw / 2, by0); ctx.closePath(); ctx.fillStyle = fg(.55 * a); ctx.fill(); ctx.restore();
  for (let i = 1; i < 5; i++) linea(bx + bw / 2 + 8, by0 - bh * i / 5, bx + bw / 2 + 22, by0 - bh * i / 5, a * .5, 3);
  T('+', bx, by0 - bh - 30, { z: 52, w: 800, a: a * (1 - triste * .7) }); T('−', bx, by0 + 32, { z: 52, w: 800, a: a * (.3 + triste * .7) });
  // chispas que suben mientras hay alegría
  for (let i = 0; i < 7; i++) { const q = cic_(u, .7, i / 7), x = fx - 90 + hash(i, 3) * 180, y = fy - 60 - q * 150; const s = 6 + hash(i, 4) * 6, al = a * (1 - triste) * Math.sin(q * Math.PI);
    linea(x - s, y, x + s, y, al, 3); linea(x, y - s, x, y + s, al, 3); }
  // flecha de la tendencia
  flecha(bx + 80, by0 - 40, bx + 80, by0 - 230, sube * (1 - triste), a * .7, 5); flecha(bx + 80, by0 - 230, bx + 80, by0 - 40, triste, a * .7, 5);
  } finally { ctx.restore(); }
};

// 5 · Entender, no juzgar: el monito al centro y alrededor la burla (JA JA), el llanto (lágrima) y el odio (!!), que se tachan uno por uno; en m una lupa le mira la cabeza y adentro giran engranes.
G.f098_entender = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), lupa = ap(u, m - .1, .35), piso = 200;
  monito(0, piso, { s: 2.6, a, brazos: Math.sin(u * 2) * .1 });
  const hx = 0, hy = piso - 74 * 2.6;
  const globos = [[-175, -150, m * .3], [175, -130, m * .55], [-175, 70, m * .78]];
  globos.forEach(([x, y, t0], i) => { const e = rebote(u, t0, .3), al = a * ap(u, t0, .2) * (1 - lupa * .6); if (e <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(u * 2 + i) * 5); ctx.scale(e, e);
    aro(0, 0, 58, al, 4);
    if (i === 0) mono_('JA JA', 0, 2, al, 26);
    if (i === 1) { ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(24, 6, 0, 26); ctx.quadraticCurveTo(-24, 6, 0, -30); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); }
    if (i === 2) T('!!', 0, 4, { z: 56, w: 800, a: al });
    ctx.restore(); tache(x, y + Math.sin(u * 2 + i) * 5, 46, P_(u, t0 + .35, t0 + .6), al, 7); });
  // la lupa con engranes dentro
  if (lupa > 0) { const lx = hx + Math.sin(u * 1.8) * 8, ly = hy + 6, lr = 62 * lupa;
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.clip();
    engrane(lx - 16, ly - 8, 20, u * 2, a); engrane(lx + 22, ly + 16, 14, -u * 2.8, a); ctx.restore();
    aro(lx, ly, lr, a, 6); linea(lx + lr * .7, ly + lr * .7, lx + lr * 1.6, ly + lr * 1.6, a * lupa, 12);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(lx, ly, lr + 8 + q * 40, a * .4 * (1 - q) * lupa, 3); } }
  } finally { ctx.restore(); }
};

// 6 · Meditar la vida: el monito sentado piensa en un reloj de arena; en m la idea cambia: un paisaje con pájaros, y el monito se levanta y camina feliz.
G.f098_vida = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), cambia = eio(P_(u, m - .1, m + .35)), piso = 210, mx = -110;
  linea(-230, piso, 230, piso, a * .45, 3);
  // el monito: sentado en una piedra y luego de pie, balanceándose
  rr(mx - 40, piso - 34, 80, 34, 12); ctx.strokeStyle = fg(a * (1 - cambia * .6)); ctx.lineWidth = 4; ctx.stroke();
  if (cambia < .5) { const s = 1.9; ctx.save(); ctx.translate(mx, piso - 34); ctx.scale(s, s); disco(0, -62, 15, a); linea(0, -46, 0, -10, a, 5); linea(0, -10, 24, -10, a, 5); linea(24, -10, 24, 22, a, 5); linea(0, -36, 14, -50, a, 5); ctx.restore(); }
  else monito(mx + 10, piso, { s: 2, a, brazos: .6 + Math.sin(u * 5) * .3, inc: Math.sin(u * 4) * .08 });
  // el globo de la idea
  const bx = 75, by = -45, bw = 290, bh = 200, hb = 1 + .02 * Math.sin(u * 3);
  disco(mx + 45, piso - 175, 7, a); disco(mx + 72, piso - 200, 10, a);
  ctx.save(); ctx.translate(bx, by); ctx.scale(hb, hb); rr(-bw / 2, -bh / 2, bw, bh, 50); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.rect(-bw / 2 + 6, -bh / 2 + 6, bw - 12, bh - 12); ctx.clip();
  // antes: reloj de arena que corre
  const ra = a * (1 - cambia); if (ra > .01) { const g = Math.sin(u * 1.2) * .08; ctx.save(); ctx.rotate(g);
    trazo([[-50, -80], [50, -80], [8, 0], [50, 80], [-50, 80], [-8, 0]], 1, ra, 5, true); linea(-62, -80, 62, -80, ra, 6); linea(-62, 80, 62, 80, ra, 6);
    const q = P_(u, 0, m); ctx.beginPath(); ctx.moveTo(-40 * (1 - q), -70 + 60 * q); ctx.lineTo(40 * (1 - q), -70 + 60 * q); ctx.lineTo(0, -6); ctx.closePath(); ctx.fillStyle = fg(ra * .6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-42, 76); ctx.lineTo(42, 76); ctx.lineTo(0, 76 - 60 * q); ctx.closePath(); ctx.fillStyle = fg(ra * .6); ctx.fill();
    for (let i = 0; i < 4; i++) disco(0, -4 + cic_(u, 2, i / 4) * 70, 2.5, ra); ctx.restore(); }
  // después: cerros, un árbol y pájaros
  const pa = a * cambia; if (pa > .01) { const pts = []; for (let i = 0; i <= 30; i++) { const x = -150 + i * 10; pts.push([x, 60 - Math.sin(i / 30 * Math.PI) * 50 - Math.sin(i * .5) * 8]); } trazo(pts, cambia, pa, 4);
    const tr = eo(P_(u, m + .2, m + .8)); linea(-70, 40, -70, 40 - 70 * tr, pa, 5); for (let k = 0; k < 3; k++) aro(-70 + (k - 1) * 24, 40 - 80 * tr - (k === 1 ? 14 : 0), 26 * tr, pa, 4);
    for (let i = 0; i < 4; i++) { const q = cic_(u, .25, i / 4), x = lerp(-160, 160, q), y = -60 + i * 18 + Math.sin(u * 3 + i) * 8, w = 16 + i * 2, f = Math.sin(u * 10 + i) * 7;
      trazo([[x - w, y - f], [x, y + 4], [x + w, y - f]], 1, pa * Math.sin(q * Math.PI), 4); } }
  ctx.restore();
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f098_conatus: [['ascenso', .1, .3], ['golpe', 'm', .35], ['resorte', .8, .3]],
  f098_piedra: [['whoosh', .05, .35], ['tachar', 'm', .3]],
  f098_afecto: [['tic', .2, .3], ['latido', 'm', .4]],
  f098_alegria: [['subida', .1, .3], ['descenso', 'm', .35]],
  f098_entender: [['tachar', .3, .3], ['ojo', 'm', .35]],
  f098_vida: [['tictac', .1, .25], ['campanilla', 'm', .35]],
});
