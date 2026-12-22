// Gráficos de «6 lecciones griegas para ser feliz» (serie filosofía, f101, 12 dic 2026).
// Fuentes: Diógenes Laercio II.75 (Aristipo: «tengo, pero no soy tenido»), II.68 (Diógenes y Aristipo, las verduras y los reyes), IX.68 (Pirrón y el cerdito en la tormenta),
// Sexto Empírico, Esbozos pirrónicos I.28 (la esponja de Apeles), Séneca, De la ira II.10 (Heráclito lloraba, Demócrito reía), Diógenes Laercio IX.45 (el buen ánimo, euthymía) y II.25 (Sócrates en el mercado).

// copa con uvas (el placer), centro x, y
function f101_copa(x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-40, 20, 0, 24); ctx.quadraticCurveTo(40, 20, 40, -40); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  linea(0, 24, 0, 60, a, 5); linea(-26, 62, 26, 62, a, 5);
  for (let i = 0; i < 6; i++) { const gx = -14 + (i % 3) * 14 + (i > 2 ? 7 : 0), gy = -52 - (i > 2 ? 12 : 0); aro(gx, gy, 8, a, 3.5); }
  for (let i = 0; i < 3; i++) { const an = u * 2 + i * 2.1; disco(Math.cos(an) * 56, -20 + Math.sin(an) * 24, 3.5, a * .7); }
  ctx.restore();
}
// 1 · Lo tengo, no me tiene: el monito sostiene de un hilo la copa del placer que flota; la copa le lanza una cadena; en m la cadena se rompe en eslabones sueltos y él sigue sosteniendo el hilo, tranquilo.
G.f101_tengo = (u, d, m) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), piso = 190, mx = -110, lanza = eio(P_(u, m * .45, m * .9)), rompe = eio(P_(u, m, m + .5));
  linea(-220, piso, 220, piso, a * .45, 3);
  monito(mx, piso, { s: 1.8, a, brazos: .55 });
  const hx = mx + 30, hy = piso - 120, cx = 90 + Math.sin(u * 1.5) * 14, cy = -80 + Math.sin(u * 2) * 10;
  // el hilo: él lo tiene
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + cx) / 2, hy - 40, cx, cy + 62); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.stroke();
  f101_copa(cx, cy, 1.3, a, u);
  // la cadena que sale de la copa hacia su pie
  const pie = [mx + 10, piso - 8], ini = [cx - 20, cy + 80], n = 9;
  for (let i = 0; i < n; i++) { const k = (i + .5) / n; if (k > lanza) break; let x = lerp(ini[0], pie[0], k), y = lerp(ini[1], pie[1], k) + Math.sin(k * Math.PI) * 30, r = Math.atan2(pie[1] - ini[1], pie[0] - ini[0]);
    if (rompe > 0) { x += (hash(i, 1) - .5) * 160 * rompe; y += rompe * (60 + hash(i, 2) * 80) - Math.sin(rompe * Math.PI) * 40; r += rompe * (hash(i, 3) - .5) * 6; }
    const la = a * (1 - rompe * .5); if (y > piso - 6) y = piso - 6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r + (i % 2) * .3); ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, 0, 0, TAU_); ctx.strokeStyle = fg(la); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  if (rompe > 0 && rompe < 1) for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_; linea(pie[0] + 40 + Math.cos(an) * 20 * rompe, pie[1] - 60 + Math.sin(an) * 20 * rompe, pie[0] + 40 + Math.cos(an) * 50 * rompe, pie[1] - 60 + Math.sin(an) * 50 * rompe, a * (1 - rompe), 3); }
  if (rompe >= 1) palomita(mx, piso - 200, 22, P_(u, m + .5, m + .8), a, 6);
  } finally { ctx.restore(); }
};

// corona (centro x, y)
function f101_corona(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); trazo([[-40, 20], [-44, -22], [-20, 0], [0, -32], [20, 0], [44, -22], [40, 20]], 1, a, 5, true); for (const px of [-44, 0, 44]) disco(px, px ? -26 : -36, 5, a); linea(-40, 20, 40, 20, a, 5); ctx.restore(); }
// lechuga (centro x, y)
function f101_lechuga(x, y, s, a, u) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate((i - 2) * .45 + Math.sin(u * 3 + i) * .05); ctx.beginPath(); ctx.ellipse(0, -18, 12, 22, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); linea(0, 0, 0, -32, a * .5, 2); ctx.restore(); } ctx.restore(); }
// 2 · Verduras o reyes: Diógenes a la izquierda lava verduras en su tina; Aristipo a la derecha se inclina ante una corona; primero habla Diógenes (globo que señala); en m Aristipo se endereza y le contesta (el globo apunta al revés).
G.f101_verduras = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), piso = 200, turno = eio(P_(u, m - .1, m + .3)), dx = -130, ax = 120;
  linea(-230, piso, 230, piso, a * .45, 3);
  // Diógenes y la tina
  monito(dx, piso, { s: 1.6, a, inc: .25, brazos: -.6 + Math.sin(u * 8) * .15 });
  ctx.beginPath(); ctx.moveTo(dx + 20, piso - 50); ctx.lineTo(dx + 110, piso - 50); ctx.lineTo(dx + 96, piso); ctx.lineTo(dx + 34, piso); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 2; i++) f101_lechuga(dx + 50 + i * 32, piso - 52 + Math.sin(u * 4 + i) * 4, .9, a, u);
  for (let i = 0; i < 3; i++) { const q = cic_(u, 1.3, i / 3); disco(dx + 40 + i * 25, piso - 60 - q * 30, 3, a * (1 - q) * .7); }
  // la corona del rey y Aristipo que se inclina
  const incl = lerp(-.45, 0, turno) + Math.sin(u * 2) * .04 * (1 - turno); f101_corona(ax + 70, -100 + Math.sin(u * 2) * 6, 1.2, a);
  monito(ax, piso, { s: 1.6, a, inc: -incl, brazos: lerp(.2, .4, turno) });
  // quién habla: el globo de diálogo cambia de lado
  const gx = lerp(dx + 10, ax - 10, turno), gy = -70, gs = 1 + .04 * Math.sin(u * 5); ctx.save(); ctx.translate(gx, gy); ctx.scale(gs, gs);
  rr(-70, -45, 140, 80, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  const tail = lerp(1, -1, turno); trazo([[tail * 20, 34], [tail * 50, 70], [tail * 46, 34]], 1, a, 4.5);
  if (turno < .5) f101_lechuga(0, 14, .8, a * (1 - turno * 2), u); else f101_corona(0, 0, .7, a * (turno * 2 - 1));
  ctx.restore();
  } finally { ctx.restore(); }
};

// cerdito (pies en x, y), mira a la izquierda; come = 0..1 cabeza abajo
function f101_cerdo(x, y, s, a, u, come) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const px of [-26, -10, 16, 30]) linea(px, -20, px, 0, a, 5);
  ctx.beginPath(); ctx.ellipse(0, -38, 48, 28, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(48, -42); ctx.bezierCurveTo(66, -60, 70, -30, 58, -40); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  ctx.save(); ctx.translate(-44, -44); ctx.rotate(come * .5); ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(-34, -4, 16, 16, 5); ctx.stroke(); disco(-28, 4, 2, a); disco(-23, 4, 2, a); disco(-8, -6, 3, a); trazo([[2, -18], [8, -32], [14, -16]], 1, a, 4); ctx.restore();
  ctx.restore();
}
// 3 · El cerdito de Pirrón: el barco se mece fuerte en la tormenta, caen rayos y lluvia, dos monitos gritan con los brazos arriba; el cerdito come de su artesa sin moverse; en m un aro de calma lo rodea.
G.f101_cerdito = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), calma = ap(u, m, .4), mece = Math.sin(u * 2.6) * .16;
  // lluvia y rayo
  for (let i = 0; i < 14; i++) { const q = cic_(u, 1.8, hash(i, 1)), x = -230 + i * 34, y = -220 + q * 300; linea(x, y, x - 10, y + 26, a * .45, 2.5); }
  const ray = Math.max(0, 1 - ((u * 1.3) % 1.6) / .18); if (ray > 0) trazo([[150, -230], [120, -160], [150, -150], [110, -70]], 1, a * ray, 5);
  // el mar
  for (let r = 0; r < 2; r++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -240 + i * 12; pts.push([x, 160 + r * 30 + Math.sin(x / 24 + u * 4 + r * 2) * 16]); } trazo(pts, 1, a * (.65 - r * .25), 3.5); }
  ctx.save(); ctx.translate(0, 140); ctx.rotate(mece);
  ctx.beginPath(); ctx.moveTo(-220, -40); ctx.lineTo(220, -40); ctx.lineTo(170, 20); ctx.lineTo(-170, 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  // monitos que gritan
  for (const [x, k] of [[-160, 0], [-80, 1]]) { monito(x, -40, { s: 1.3, a: a * (1 - calma * .4), brazos: 1 + Math.sin(u * 14 + k) * .3, inc: Math.sin(u * 9 + k) * .15 }); T('!', x + 24, -175 + Math.sin(u * 10 + k) * 5, { z: 44, w: 800, a: a * (1 - calma * .4) }); }
  // la artesa y el cerdito, sin moverse (contra el bamboleo)
  ctx.save(); ctx.translate(100, -40); ctx.rotate(-mece);
  ctx.beginPath(); ctx.moveTo(-100, -30); ctx.lineTo(-40, -30); ctx.lineTo(-48, 0); ctx.lineTo(-92, 0); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  f101_cerdo(20, 0, 1.25, a, u, .5 + .5 * Math.sin(u * 6));
  if (calma > 0) { ctx.beginPath(); ctx.ellipse(-10, -45, 130 * calma, 82 * calma, 0, 0, TAU_); ctx.strokeStyle = fg(a * calma * (.7 + .3 * Math.sin(u * 3))); ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore();
  ctx.restore();
  } finally { ctx.restore(); }
};

// 4 · La esponja de Apeles: el lienzo con un caballo; el pincel lo intenta y se tacha; la esponja vuela contra el lienzo; en m queda la mancha: espuma perfecta en la boca del caballo.
G.f101_esponja = (u, d, m) => {
  ctx.save(); ctx.scale(1.28, 1.28); try {
  const a = ap(u, .1), intenta = P_(u, .3, m * .65), avienta = eio(P_(u, m * .68, m * .95)), mancha = ap(u, m - .05, .25), brilla = ap(u, m + .3, .35);
  // el caballete y el lienzo
  linea(-150, 200, -90, -170, a, 5); linea(150, 200, 90, -170, a, 5); linea(0, -180, 0, 200, a * .6, 4);
  rr(-170, -180, 300, 280, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.04 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  // la cabeza del caballo (perfil, mira a la izquierda)
  trazo([[60, 80], [40, -10], [10, -80], [-30, -110], [-80, -80], [-110, -40], [-100, -20], [-60, -30], [-30, -10], [0, 40], [10, 80]], 1, a, 5);
  trazo([[-30, -110], [-20, -140], [-10, -105]], 1, a, 4); disco(-55, -75, 5, a); for (let i = 0; i < 5; i++) linea(10 + i * 9, -85 + i * 22, 30 + i * 9, -95 + i * 22, a * .6, 3);
  // los intentos con pincel: garabatos tachados
  if (intenta > 0 && mancha < 1) { const ga = a * (1 - mancha); const pts = []; for (let i = 0; i <= 18; i++) { const k = i / 18; pts.push([-110 - 10 + k * 30 + Math.sin(k * 20) * 10, -18 + Math.cos(k * 17) * 12]); } trazo(pts, intenta, ga, 3); tache(-110, -15, 28, P_(u, m * .5, m * .65), ga, 5);
    const bx = -95 + Math.sin(u * 12) * 14, by = -5; linea(bx, by, bx + 70, by + 80, ga, 5); disco(bx, by, 6, ga); }
  // la esponja que vuela
  if (avienta > 0 && avienta < 1) { const sx = lerp(240, -105, avienta), sy = lerp(220, -15, avienta) - Math.sin(avienta * Math.PI) * 60; ctx.save(); ctx.translate(sx, sy); ctx.rotate(avienta * 6);
    rr(-30, -22, 60, 44, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); for (let i = 0; i < 5; i++) aro(-16 + (i % 3) * 16, -8 + Math.floor(i / 3) * 16, 4, a, 2.5); ctx.restore(); }
  // la mancha que es espuma
  if (mancha > 0) { for (let i = 0; i < 16; i++) { const an = hash(i, 4) * TAU_, rd = hash(i, 5) * 44 * mancha, r = (5 + hash(i, 6) * 11) * mancha * (1 + .1 * Math.sin(u * 3 + i)); aro(-108 + Math.cos(an) * rd, -15 + Math.sin(an) * rd * .7, r, a, 3); }
    for (let i = 0; i < 5; i++) { const q = cic_(u, .6, i / 5); disco(-120 + i * 8 - q * 30, -10 + q * 60, 3, a * (1 - q) * brilla); } }
  if (brilla > 0) palomita(110, -230 + 100, 24, P_(u, m + .4, m + .7), a, 6);
  } finally { ctx.restore(); }
};

// 5 · El filósofo que reía: un mismo mundo en medio; a la izquierda la cara que llora (Heráclito), a la derecha la que ríe (Demócrito); en m la que ríe crece y brilla y la otra se apaga.
G.f101_reia = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), rem = eio(P_(u, m, m + .5)), lA = a * lerp(1, .35, rem), rA = a, rs = lerp(1, 1.25, rem) * (1 + .03 * Math.sin(u * 9) * (.5 + rem));
  globo(0, 40, 70, u * .8, a);
  // la que llora
  const lx = -160, ly = -40, lr = 68; aro(lx, ly, lr, lA, 5); trazo([[lx - 34, ly - 22], [lx - 14, ly - 16]], 1, lA, 4); trazo([[lx + 34, ly - 22], [lx + 14, ly - 16]], 1, lA, 4);
  aro(lx, ly + 44, 22, lA, 5, 3.6, 5.8); for (let i = 0; i < 2; i++) { const q = cic_(u, .8, i / 2); ctx.beginPath(); ctx.ellipse(lx - 24 + i * 48, ly - 2 + q * 80, 6, 10, 0, 0, TAU_); ctx.strokeStyle = fg(lA * (1 - q)); ctx.lineWidth = 3; ctx.stroke(); }
  // la que ríe
  const rx = 160, ry = -40, rr_ = 68 * rs; aro(rx, ry, rr_, rA, 5); trazo([[rx - 34, ry - 14], [rx - 22, ry - 26], [rx - 10, ry - 14]], 1, rA, 4); trazo([[rx + 10, ry - 14], [rx + 22, ry - 26], [rx + 34, ry - 14]], 1, rA, 4);
  const boca = 16 + 10 * Math.abs(Math.sin(u * 10)); ctx.beginPath(); ctx.moveTo(rx - 32, ry + 12); ctx.quadraticCurveTo(rx, ry + 12 + boca * 2.2, rx + 32, ry + 12); ctx.closePath(); ctx.fillStyle = fg(rA * .35); ctx.fill(); ctx.strokeStyle = fg(rA); ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 2; i++) mono_('JA', rx + 70 + i * 30, ry - 80 - i * 34 + Math.sin(u * 8 + i) * 6, rA * ap(u, .4 + i * .3), 26);
  if (rem > 0) for (let i = 0; i < 10; i++) { const an = i / 10 * TAU_ + u * .4; linea(rx + Math.cos(an) * (rr_ + 14), ry + Math.sin(an) * (rr_ + 14), rx + Math.cos(an) * (rr_ + 30), ry + Math.sin(an) * (rr_ + 30), a * rem * .7, 3); }
  // líneas de mirada: los dos ven el mismo mundo
  linea(lx + 40, ly + 50, -60, 30, lA * .4, 3, [6, 8]); linea(rx - 40, ry + 50, 60, 30, rA * .4, 3, [6, 8]);
  } finally { ctx.restore(); }
};

// 6 · Lo que no necesito: los puestos del mercado con cosas; Sócrates pasea de izquierda a derecha y cada cosa se tacha a su paso; al final sigue caminando con las manos vacías y una palomita.
G.f101_mercado = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .1), piso = 200, camina = P_(u, .1, d * .95), sx = lerp(-200, 200, camina);
  linea(-230, piso, 230, piso, a * .45, 3);
  // los puestos: toldo con picos, mesa y cosas
  for (let p = 0; p < 2; p++) { const px = -110 + p * 220; trazo([[px - 95, -60], [px + 95, -60]], 1, a, 5); for (let i = 0; i < 5; i++) ctx.beginPath(), ctx.arc(px - 76 + i * 38, -60, 19, 0, Math.PI), ctx.strokeStyle = fg(a), ctx.lineWidth = 4, ctx.stroke();
    linea(px - 90, -60, px - 90, piso, a * .7, 4); linea(px + 90, -60, px + 90, piso, a * .7, 4); linea(px - 95, 60, px + 95, 60, a, 5); }
  // las cosas (cajas, botellas, sombrero, jarrón, collar, zapato)
  const cosas = [[-170, 'caja'], [-110, 'botella'], [-50, 'sombrero'], [50, 'jarra'], [110, 'collar'], [170, 'caja2']];
  cosas.forEach(([x, tipo], i) => { const y = 60, ca = a, b = Math.sin(u * 3 + i) * 2;
    ctx.save(); ctx.translate(x, y + b); ctx.strokeStyle = fg(ca); ctx.lineWidth = 4; ctx.lineJoin = 'round';
    if (tipo === 'caja' || tipo === 'caja2') { rr(-22, -40, 44, 40, 4); ctx.stroke(); linea(-22, -26, 22, -26, ca * .6, 3); }
    if (tipo === 'botella') { rr(-12, -48, 24, 48, 6); ctx.stroke(); rr(-5, -62, 10, 14, 3); ctx.stroke(); }
    if (tipo === 'sombrero') { linea(-30, 0, 30, 0, ca, 4); rr(-16, -30, 32, 30, 6); ctx.stroke(); }
    if (tipo === 'jarra') { ctx.beginPath(); ctx.moveTo(-10, -50); ctx.quadraticCurveTo(-30, -20, -14, 0); ctx.lineTo(14, 0); ctx.quadraticCurveTo(30, -20, 10, -50); ctx.closePath(); ctx.stroke(); }
    if (tipo === 'collar') { aro(0, -24, 18, ca, 3); for (let k = 0; k < 6; k++) disco(Math.cos(k * 1.05) * 18, -24 + Math.sin(k * 1.05) * 18, 4, ca); }
    ctx.restore();
    tache(x, y - 26, 24, P_(u, d * (.12 + i * .1), d * (.12 + i * .1) + .3), a, 6); });
  // Sócrates (con barba) camina
  ctx.save(); ctx.translate(sx, piso); ctx.scale(1.55, 1.55); const f = Math.sin(u * 7), by = -Math.abs(f) * 2;
  disco(0, -74 + by, 15, a); trazo([[-10, -66 + by], [0, -48 + by], [10, -66 + by]], 1, a, 4, true); linea(0, -58 + by, 0, -24 + by, a, 5); linea(0, -24 + by, f * 14, 0, a, 5); linea(0, -24 + by, -f * 14, 0, a, 5);
  linea(0, -48 + by, -f * 16, -28 + by, a, 5); linea(0, -48 + by, f * 16, -28 + by, a, 5); ctx.restore();
  palomita(sx, piso - 175, 22, P_(u, d * .78, d * .92), a, 6);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f101_tengo: [['cuerda', .3, .3], ['metal', 'm', .35]],
  f101_verduras: [['burbujas', .05, .3], ['vuelta', 'm', .3]],
  f101_cerdito: [['viento', .05, .3], ['zumbido', .3, .25], ['campanilla', 'm', .35]],
  f101_esponja: [['tachar', .3, .3], ['whoosh', .5, .3], ['golpe', 'm', .35]],
  f101_reia: [['gota', .1, .25], ['campanilla', 'm', .35]],
  f101_mercado: [['pasos', .05, .3], ['tachar', .35, .3], ['acierto', .85, .35]],
});
