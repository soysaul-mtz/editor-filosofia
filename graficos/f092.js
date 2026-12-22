// Gráficos de «Las 7 virtudes del samurái que NO conoces» (serie filosofía, f092, 12 dic 2026). Bushidō según Nitobe (1900).

// una vértebra
function f092_vert(x, y, a) { rr(x - 26, y - 11, 52, 22, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(x - 26, y, x - 40, y - 6, a, 4); linea(x + 26, y, x + 40, y - 6, a, 4); }
// corazón
function f092_corazon(x, y, r, a, relleno = .3) { ctx.save(); ctx.translate(x, y); ctx.scale(r / 30, r / 30); ctx.beginPath(); ctx.moveTo(0, 26); ctx.bezierCurveTo(-40, 0, -34, -30, -14, -30); ctx.bezierCurveTo(-4, -30, 0, -22, 0, -16); ctx.bezierCurveTo(0, -22, 4, -30, 14, -30); ctx.bezierCurveTo(34, -30, 40, 0, 0, 26); ctx.closePath(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 * 30 / r; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }

// 1 · Rectitud: a la derecha se arma una columna de vértebras y se para firme; a la izquierda uno con libro y estrella pero sin hueso; en m se desploma.
G.f092_hueso = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 190, n = 8, arma = P_(u, .1, m * .8), cabeza = ap(u, m * .8, .3), cae = eio(P_(u, m, m + .7)), firme = ap(u, m + .5, .3);
  linea(-220, piso, 220, piso, a * .45, 3);
  // la columna de vértebras con su cabeza
  const sx = 95; for (let i = 0; i < n; i++) { const k = eo(clamp(arma * n - i)); if (k <= 0) continue; f092_vert(sx, lerp(-140, piso - 18 - i * 30, k), a); }
  if (cabeza > 0) { const hy = piso - 18 - n * 30 - 26; disco(sx, hy, 26 * cabeza, a); linea(sx - 30, hy + 50, sx - 64, hy + 100 + Math.sin(u * 2) * 4, a * cabeza, 5); linea(sx + 30, hy + 50, sx + 64, hy + 100 - Math.sin(u * 2) * 4, a * cabeza, 5); }
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(sx, piso - 130, 90 + q * 60, firme * .35 * (1 - q), 3); }
  // el que no tiene hueso: cuerpo blando que se dobla y se cae
  const lx = -115, alto = lerp(170, 30, cae), bam = Math.sin(u * 3) * 16 * (1 - cae);
  const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([lx + Math.sin(t * Math.PI) * (30 + bam) + cae * t * 70, piso - t * alto]); } trazo(pts, 1, a, 5);
  const top = pts[20]; disco(top[0], top[1] - 20, 20, a);
  linea(top[0], top[1] + 30, top[0] - 40, top[1] + 70 + bam, a, 5); linea(top[0], top[1] + 30, top[0] + 36, top[1] + 66 - bam, a, 5);
  // libro y estrella (talento y estudio) que se le caen
  const bxk = lerp(top[0] - 70, lx - 70, cae), byk = lerp(top[1] + 60, piso - 14, cae);
  ctx.save(); ctx.translate(bxk, byk); ctx.rotate(cae * 1.2); rr(-24, -16, 48, 32, 3); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); linea(0, -16, 0, 16, a, 3); ctx.restore();
  const stx = lerp(top[0] + 60, lx + 70, cae), sty = lerp(top[1] + 40, piso - 18, cae); ctx.save(); ctx.translate(stx, sty); ctx.rotate(u * 1.5 * (1 - cae) + cae * .6); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, an = -Math.PI / 2 + i * Math.PI / 5; i ? ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r) : ctx.moveTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore();
  } finally { ctx.restore(); }
};

// 2 · Valor: uno ve a alguien tirado (línea punteada de la mirada) y no se mueve; en m camina hacia él y lo levanta.
G.f092_valor = (u, d, m) => {
  ctx.save(); ctx.scale(1.55, 1.55); ctx.translate(0, -20); try {
  const a = ap(u, .1), piso = 180, va = eio(P_(u, m, m + .6)), levanta = eio(P_(u, m + .55, m + 1.1)), mira = 1 - va;
  linea(-200, piso, 200, piso, a * .45, 3);
  const ox = lerp(-140, 20, va), fx = 110;
  // la mirada: línea punteada que va y viene, con un ojo
  if (mira > 0) { const q = cic_(u, .8); linea(ox + 10, piso - 112, fx - 20, piso - 20, a * mira * .5, 3, [8, 10]); disco(lerp(ox + 10, fx - 20, q), lerp(piso - 112, piso - 20, q), 4, a * mira * .8);
    ctx.save(); ctx.translate(ox, piso - 190); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -26, 34, 0); ctx.quadraticCurveTo(0, 26, -34, 0); ctx.strokeStyle = fg(a * mira); ctx.lineWidth = 4; ctx.stroke(); disco(0, 0, 9 + Math.sin(u * 3), a * mira); ctx.restore(); }
  // el que mira: quieto (brazos abajo) y luego camina y tiende la mano
  monito(ox, piso, { s: 1.5, a, brazos: va > .9 ? .6 : 0, inc: va > 0 && va < 1 ? Math.sin(u * 9) * .06 : 0 });
  // el que está tirado: se levanta
  ctx.save(); ctx.translate(fx, piso); ctx.rotate(lerp(1.5, 0, levanta)); monito(0, 0, { s: 1.5, a, brazos: lerp(-.6, .6, levanta) }); ctx.restore();
  if (levanta < .2) for (let i = 0; i < 3; i++) { const q = cic_(u, .7, i / 3); aro(fx + 100, piso - 20, 6 + q * 20, a * .4 * (1 - q) * (1 - levanta * 5), 2.5); }
  // remate
  const r = ap(u, m + 1.1, .3); for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro((ox + fx) / 2, piso - 90, 90 + q * 60, r * .35 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// pajarito (mira a la izquierda), aleteo 0..1
function f092_pajaro(x, y, s, a, ala) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 18, -.15, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.2 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  disco(-24, -16, 13, 1, bg(1)); aro(-24, -16, 13, a, 4); disco(-28, -19, 3, a); ctx.beginPath(); ctx.moveTo(-36, -16); ctx.lineTo(-48, -12); ctx.lineTo(-36, -10); ctx.closePath(); ctx.fillStyle = fg(a); ctx.fill();
  ctx.beginPath(); ctx.moveTo(22, -2); ctx.lineTo(42, -12); ctx.lineTo(40, 6); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  const wy = lerp(-30, 10, ala); ctx.beginPath(); ctx.moveTo(-6, -6); ctx.quadraticCurveTo(10, wy - 10, 20, wy); ctx.quadraticCurveTo(8, -2, -6, -6); ctx.stroke();
  linea(-4, 18, -6, 26, a, 3); linea(6, 18, 6, 26, a, 3); ctx.restore(); }
// 3 · Compasión: una katana grande en su base; llega un pajarito volando y se posa en ella sin miedo; en m sale un corazón que late.
G.f092_compasion = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), llega = eio(P_(u, .3, m * .85)), posado = llega >= 1, cor = ap(u, m, .3);
  // base
  for (const sx of [-120, 110]) { linea(sx, 40, sx, 170, a, 6); linea(sx - 14, 40, sx - 14, 20, a, 5); linea(sx + 14, 40, sx + 14, 20, a, 5); linea(sx - 14, 40, sx + 14, 40, a, 5); }
  rr(-200, 165, 400, 18, 6); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  // la katana: hoja curva, guarda y mango
  const ky = 20 + Math.sin(u * 1.5) * 0;
  ctx.beginPath(); ctx.moveTo(-250, ky - 4); ctx.quadraticCurveTo(-60, ky - 30, 100, ky - 10); ctx.lineTo(100, ky + 8); ctx.quadraticCurveTo(-60, ky - 10, -240, ky + 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  const br = cic_(u, .4); linea(lerp(-230, 80, br), ky - 4 - Math.sin(br * Math.PI) * 20 + 4, lerp(-230, 80, br) + 30, ky - 6 - Math.sin(br * Math.PI) * 20 + 4, a * .7 * Math.sin(br * Math.PI), 3);
  ctx.beginPath(); ctx.ellipse(108, ky, 9, 30, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(118, ky - 12, 130, 24, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 6; i++) { const x = 128 + i * 20; linea(x, ky - 12, x + 10, ky + 12, a * .55, 2.5); linea(x + 10, ky - 12, x, ky + 12, a * .55, 2.5); }
  // el pajarito llega volando y se posa en el mango
  const px = lerp(280, 180, llega), py = lerp(-200, ky - 34, llega) - Math.sin(llega * Math.PI) * 40, ala = posado ? .55 + .05 * Math.sin(u * 3) : .5 + .5 * Math.sin(u * 22);
  f092_pajaro(px, py + (posado ? Math.sin(u * 4) * 1.5 : 0), 1.3, a, ala);
  // corazón que late sobre ellos
  if (cor > 0) { const lat = 1 + .12 * Math.max(0, Math.sin(u * 7)); f092_corazon(70, -120, 46 * cor * lat, a, .25); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(70, -120, 60 + q * 50, cor * .3 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 4 · Cortesía: sol arriba; uno sin sombrilla y el samurái con la suya abierta; a media frase la cierra y los dos quedan al sol, juntos.
G.f092_sombrilla = (u, d) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 185, cierra = eio(P_(u, d * .42, d * .62)), juntos = ap(u, d * .66, .3);
  linea(-200, piso, 200, piso, a * .45, 3);
  // sol
  const sx = -125, sy = -120; disco(sx, sy, 32, a * .9); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .5, L = 50 + 8 * Math.sin(u * 5 + i); linea(sx + Math.cos(an) * 42, sy + Math.sin(an) * 42, sx + Math.cos(an) * L, sy + Math.sin(an) * L, a * .8, 4); }
  // rayos que caen sobre ellos
  for (let i = 0; i < 5; i++) { const q = cic_(u, .7, i / 5), x0 = -90 + i * 45, x1 = x0 + 30; const tapa = i >= 3 ? 1 - cierra : 0; linea(lerp(sx, x1, q * .2), lerp(sy, piso - 170, q * .2), lerp(sx, x1, .2 + q * .7), lerp(sy, tapa > .5 ? piso - 230 : piso - 140, .2 + q * .7), a * .35 * Math.sin(q * Math.PI), 3, [8, 8]); }
  // el visitante sin sombrilla (suda)
  const vx = -60; monito(vx, piso, { s: 1.45, a });
  for (let i = 0; i < 2; i++) { const q = cic_(u, 1.2, i / 2); disco(vx + 22 + i * 6, piso - 140 + q * 30, 3.5, a * (1 - q) * (1 - juntos * .6)); }
  // el samurái con su sombrilla
  const hx = 70; monito(hx, piso, { s: 1.45, a, brazos: .2 }); disco(hx - 4, piso - 74 * 1.45 - 26, 7, a);
  const mx = hx + 22, my = piso - 70; linea(mx, my, mx, my - lerp(170, 120, cierra), a, 4);
  const w = lerp(110, 12, cierra), ty = my - lerp(170, 140, cierra);
  ctx.beginPath(); ctx.moveTo(mx - w, ty + lerp(40, 70, cierra)); ctx.quadraticCurveTo(mx, ty - lerp(50, 0, cierra), mx + w, ty + lerp(40, 70, cierra)); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.16 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
  if (cierra < .8) for (let i = -2; i <= 2; i++) linea(mx, ty - lerp(10, 0, cierra), mx + i * w / 2.5, ty + 40, a * .4 * (1 - cierra), 2.5);
  // sombra bajo la sombrilla (se va al cerrarla)
  ctx.save(); ctx.beginPath(); ctx.ellipse(mx, piso + 4, w * .9, 10, 0, 0, TAU_); ctx.fillStyle = fg(.12 * (1 - cierra)); ctx.fill(); ctx.restore();
  // remate: los dos al sol, juntos
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); ctx.save(); ctx.beginPath(); ctx.ellipse(5, piso - 80, 130 + q * 50, 110 + q * 30, 0, 0, TAU_); ctx.strokeStyle = fg(juntos * .3 * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 5 · Sinceridad: un contrato y una pluma que va a firmar; en m el papel se tacha y se va, y queda el globo de su palabra con una palomita.
G.f092_palabra = (u, d, m) => {
  ctx.save(); ctx.scale(1.5, 1.5); ctx.translate(0, -15); try {
  const a = ap(u, .1), piso = 185, va = eio(P_(u, m, m + .5)), dice = ap(u, m + .3, .3), pal = P_(u, m + .5, m + .9);
  linea(-200, piso, 200, piso, a * .45, 3);
  // el samurái que habla
  const sx = -135; monito(sx, piso, { s: 1.5, a, brazos: dice > 0 ? .3 + .2 * Math.sin(u * 8) : .1 }); disco(sx - 4, piso - 74 * 1.5 - 26, 7, a);
  // el contrato (se va en m)
  const cx = lerp(70, 260, va), ca = a * (1 - va), cr = va * .5;
  if (ca > .01) { ctx.save(); ctx.translate(cx, 10); ctx.rotate(cr);
    rr(-90, -120, 180, 240, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * ca); ctx.fill(); ctx.strokeStyle = fg(ca); ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 6; i++) linea(-64, -90 + i * 26, 64 - (i === 5 ? 50 : 0), -90 + i * 26, ca * .5, 3);
    linea(-60, 85, 60, 85, ca, 3, [6, 6]);
    const pq = cic_(u, 1.1); const pxp = -40 + Math.sin(pq * TAU_) * 30, pyp = 70 - Math.abs(Math.sin(u * 4)) * 10;
    ctx.save(); ctx.translate(pxp, pyp); ctx.rotate(-.7); rr(-8, -100, 16, 100, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ca); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(0, 18); ctx.lineTo(8, 0); ctx.closePath(); ctx.fillStyle = fg(ca); ctx.fill(); ctx.restore();
    tache(0, 0, 70, P_(u, m - .05, m + .3), ca, 9); ctx.restore(); }
  // su palabra: globo con palomita
  if (dice > 0) { const k = back(clamp(dice)); ctx.save(); ctx.translate(40, -60); ctx.scale(k, k); rr(-90, -70, 180, 130, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-60, 56); ctx.lineTo(-100, 110); ctx.lineTo(-20, 58); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke(); palomita(0, -6, 42, pal, a, 10); ctx.restore();
    for (let q2 = 0; q2 < 2; q2++) { const q = cic_(u, .5, q2 / 2); aro(40, -66, 100 + q * 50, dice * .3 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 6 · Honor: un árbol con una herida en el tronco; los días pasan (sol y luna que giran); en m el árbol crece y la herida crece todavía más.
G.f092_arbol = (u, d, m) => {
  ctx.save(); ctx.scale(1.38, 1.38); ctx.translate(0, 10); try {
  const a = ap(u, .1), piso = 190, crece = eio(P_(u, m * .7, m + .5)), k = lerp(.8, 1.1, crece), hk = lerp(1, 2.3, crece);
  linea(-220, piso, 220, piso, a * .45, 3);
  // días que pasan: un disco que da vueltas arriba
  const an = u * 3.2, ox = Math.cos(an - Math.PI / 2) * 210, oy = -60 + Math.sin(an - Math.PI / 2) * 150;
  if (oy < 40) { if (Math.sin(an * .5) > 0) disco(ox, oy, 16, a * .8); else { aro(ox, oy, 16, a * .8, 4); } }
  aro(0, -60, 210, a * .15, 2, Math.PI, TAU_, [4, 10]);
  ctx.save(); ctx.translate(0, piso); ctx.scale(k, k);
  // tronco
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-30, -90, -34, -170); ctx.lineTo(34, -170); ctx.quadraticCurveTo(30, -90, 40, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 3; i++) linea(-14 + i * 14, -20, -10 + i * 12, -60, a * .3, 2.5);
  // copa
  const sw = Math.sin(u * 1.6) * 4; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU_, r = 120 + 14 * Math.sin(t * 7); const x = Math.cos(t) * r * 1.15 + sw, y = -260 + Math.sin(t) * r * .8; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // la herida
  ctx.save(); ctx.translate(0, -100); ctx.scale(hk / k * .9, hk / k); ctx.beginPath(); for (let i = 0; i <= 16; i++) { const t = i / 16 * TAU_, r = (i % 2 ? 8 : 15); const x = Math.cos(t) * r * .7, y = Math.sin(t) * r * 1.6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fillStyle = fg(.3 + .15 * crece); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5 * k / hk; ctx.stroke(); ctx.restore();
  ctx.restore();
  // remate: la herida late
  const r = ap(u, m + .3, .3); for (let q2 = 0; q2 < 2; q2++) { const q = cic_(u, .7, q2 / 2); aro(0, piso - 100 * k, 34 + q * 50, r * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

// 7 · Dominio de sí: una cara serena; rayos de enojo y estrellas de alegría chocan contra un escudo y rebotan; en m el corazón en el pecho late fuerte y la cara sigue igual.
G.f092_calma = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); ctx.translate(0, 15); try {
  const a = ap(u, .1), cx = 0, cy = -70, R = 92, late = ap(u, m, .3);
  // escudo punteado
  aro(cx, cy, R + 60, a * .35, 3, 0, TAU_, [6, 10]);
  // cuerpo
  linea(cx, cy + R, cx, 200, a, 6); linea(cx, cy + R + 40, cx - 80, cy + R + 120, a, 6); linea(cx, cy + R + 40, cx + 80, cy + R + 120, a, 6);
  // cara
  aro(cx, cy, R, a, 6); linea(cx - 44, cy - 10, cx - 18, cy - 10, a, 5); linea(cx + 18, cy - 10, cx + 44, cy - 10, a, 5); linea(cx - 28, cy + 40, cx + 28, cy + 40, a, 5);
  disco(cx, cy - R - 12, 14, a);
  // rayos y estrellas que llegan y rebotan en el escudo
  for (let i = 0; i < 6; i++) { const q = cic_(u, .55, i / 6), an = -Math.PI + i * .62 + .2, dist = q < .5 ? lerp(300, R + 62, q * 2) : lerp(R + 62, 300, (q - .5) * 2), x = cx + Math.cos(an) * dist * 1.1, y = cy + Math.sin(an) * dist * .9, al = a * .85 * Math.sin(q * Math.PI);
    if (y > 160 || y < -270) continue;
    if (i % 2) { ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(4, -2); ctx.lineTo(-6, 2); ctx.lineTo(18, 14); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
    else { ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3); ctx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 7 : 17, b = j * Math.PI / 5; j ? ctx.lineTo(Math.cos(b) * r, Math.sin(b) * r) : ctx.moveTo(Math.cos(b) * r, Math.sin(b) * r); } ctx.closePath(); ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore(); }
    if (Math.abs(q - .5) < .06) aro(cx + Math.cos(an) * (R + 60), cy + Math.sin(an) * (R + 60), 14, a * .5, 3); }
  // el corazón en el pecho
  const lat = 1 + (.08 + .2 * late) * Math.max(0, Math.sin(u * 8)); f092_corazon(cx, cy + R + 70, 28 * lat * (1 + .3 * late), a, .2 + .5 * late);
  if (late > 0) for (let k = 0; k < 2; k++) { const q = cic_(u, 1.2, k / 2); aro(cx, cy + R + 70, 34 + q * 50, late * .4 * (1 - q), 3); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f092_hueso: [['metal', .1, .25], ['ascenso', .35, .3], ['caida', 'm', .35]],
  f092_valor: [['ojo', .1, .3], ['pasos', 'm', .3], ['acierto', .8, .3]],
  f092_compasion: [['viento', .1, .25], ['pop', .55, .3], ['latido', 'm', .35]],
  f092_sombrilla: [['viento', .1, .25], ['cremallera', .45, .3], ['campanilla', .68, .3]],
  f092_palabra: [['tachar', .05, .25], ['rasgar', 'm', .35], ['acierto', .75, .35]],
  f092_arbol: [['vuelta', .1, .25], ['subida', .45, .3], ['golpe_grave', 'm', .35]],
  f092_calma: [['zumbido', .1, .25], ['chispa', .3, .25], ['latido', 'm', .4]],
});
