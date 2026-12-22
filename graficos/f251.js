// Gráficos de «6 filósofos con vidas más raras que sus ideas» (serie filosofía, bloque D, 12 dic 2026).

const f251_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
const f251_flama = (x, y, s, al) => { if (al <= .01 || s <= .01) return; ctx.beginPath(); ctx.moveTo(x, y - 30 * s); ctx.quadraticCurveTo(x + 12 * s, y - 8 * s, x, y); ctx.quadraticCurveTo(x - 12 * s, y - 8 * s, x, y - 30 * s); ctx.fillStyle = fg(.75 * al); ctx.fill(); };

// 1 · Tales de Mileto: camina mirando las estrellas y cae en un pozo. En m aparece la sirvienta que se ríe («JA JA»).
G.f251_tales = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), GY = 190, WX = 70, camina = P_(u, .1, m * .75), cae = ei(P_(u, m * .75, m * .95)), rie = ap(u, m, .3);
  linea(-260, GY, WX - 55, GY, a * .5, 3); linea(WX + 55, GY, 260, GY, a * .5, 3);
  // estrellas
  for (let k = 0; k < 9; k++) { const x = -230 + hash(k, 1) * 460, y = -230 + hash(k, 2) * 110, tw = .5 + .5 * Math.sin(u * 3 + k * 1.9), r = 4 + 4 * tw; linea(x - r, y, x + r, y, a * tw, 2.5); linea(x, y - r, x, y + r, a * tw, 2.5); }
  // el pozo
  ctx.save(); ctx.beginPath(); ctx.ellipse(WX, GY, 55, 14, 0, 0, TAU_); ctx.fillStyle = fg(.12); ctx.fill(); f251_tr(a, 4); ctx.restore();
  linea(WX - 55, GY, WX - 55, GY + 70, a, 4); linea(WX + 55, GY, WX + 55, GY + 70, a, 4); for (let k = 0; k < 3; k++) linea(WX - 55, GY + 20 + k * 22, WX + 55, GY + 20 + k * 22, a * .4, 2.5);
  // Tales: camina con la cabeza hacia arriba; luego cae dentro
  const tx = lerp(-200, WX, eio(camina)), ty = GY + cae * 140, paso = camina > 0 && camina < 1 ? Math.sin(u * 10) * .05 : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, GY + 300 + (cae > 0 ? 0 : 200)); if (cae > 0) { ctx.rect(WX - 300, GY - 600, 0, 0); } ctx.clip();
  monito(tx, ty, { s: 1.5, a, inc: -.12 + paso, brazos: cae > 0 ? 1 : -.1 }); ctx.restore();
  if (cae <= 0) { linea(tx - 5, GY - 125, tx - 40, GY - 200, a * .3, 2.5, [6, 8]); }
  if (cae > 0 && cae < 1) for (let k = 0; k < 4; k++) disco(WX + (hash(k, 4) - .5) * 80, GY - 20 - cae * 40 * hash(k, 5), 4, (1 - cae));
  if (cae >= 1) { for (let k = 0; k < 2; k++) { const q = cic_(u, 1, k / 2); T('!', WX + (k ? 25 : -25), GY - 30 - q * 30, { z: 40, w: 800, a: Math.sin(q * Math.PI) }); } }
  // la sirvienta que se ríe
  if (rie > 0) { const sx = 205, sb = Math.sin(u * 14) * .08; monito(sx, GY, { s: 1.4, a: rie, inc: -.1 + sb, brazos: .4 }); ctx.beginPath(); ctx.moveTo(sx - 18, GY - 160); ctx.lineTo(sx + 18, GY - 160); ctx.lineTo(sx + 10, GY - 120); f251_tr(0, 0);
    mono_('JA JA', sx - 30, GY - 175 + Math.sin(u * 12) * 4, rie, 28); }
  } finally { ctx.restore(); }
};

// 2 · Montaigne: una torre de castillo; en la ventana, él escribe. Las hojas salen volando por la ventana y en m se apilan en un libro: ESSAIS.
G.f251_montaigne = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), GY = 210, TX = -90, libro = ap(u, m, .4);
  // la torre
  rr(TX - 85, -150, 170, GY + 150, 4); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(a, 5);
  for (let i = 0; i < 4; i++) { rr(TX - 85 + i * 48, -185, 26, 35, 2); f251_tr(a, 4); }
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const y = -110 + r * 55, x = TX - 70 + c * 55 + (r % 2) * 26; linea(x, y, x + 30, y, a * .25, 2); }
  rr(TX - 25, GY - 70, 50, 70, 25); f251_tr(a, 4);
  mono_('38 AÑOS', TX, -225, a * ap(u, .3), 24);
  // la ventana y él escribiendo
  const WX = TX, WY = -40; rr(WX - 50, WY - 50, 100, 100, 46); ctx.fillStyle = fg(.1 + .06 * Math.sin(u * 4)); ctx.fill(); f251_tr(a, 4);
  disco(WX - 10, WY - 18, 11, a); linea(WX - 10, WY - 6, WX - 4, WY + 30, a, 4); linea(WX - 6, WY + 6, WX + 22 + Math.sin(u * 14) * 4, WY + 18, a, 4); linea(WX - 40, WY + 32, WX + 40, WY + 32, a, 4);
  // hojas que salen volando
  for (let k = 0; k < 5; k++) { const q = cic_(u, .55, k / 5), x = WX + 50 + q * 220 + Math.sin(q * 8 + k) * 10, y = WY - q * 80 + Math.sin(q * 10 + k) * 20, al = a * Math.sin(q * Math.PI) * (1 - libro * .6);
    ctx.save(); ctx.translate(x, y); ctx.rotate(q * 3 + k); rr(-14, -18, 28, 36, 3); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(al, 3); ctx.restore(); }
  // el libro: ESSAIS
  if (libro > 0) { const bx = 165, by = 140 + (1 - libro) * 20; ctx.save(); ctx.translate(bx, by); ctx.scale(libro, libro); rr(-60, -90, 120, 150, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12); ctx.fill(); f251_tr(1, 4.5); linea(-48, -90, -48, 60, .8, 3);
    for (let k = 0; k < 4; k++) linea(-40, 70 + k * 0, 60, 70, 0, 0); ctx.restore(); mono_('ESSAIS', bx + 6, by - 20, libro, 24);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(bx, by - 15, 90 + q * 50, libro * .3 * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

// 3 · Pascal: la pascalina, una caja con ruedas dentadas que giran y ventanitas con números que corren. Una pila de cuentas se va haciendo chica. En m aparece su nombre.
G.f251_pascal = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), cuenta_ = P_(u, .3, m), nombre = ap(u, m, .35), BY = 20;
  // la caja
  rr(-230, BY - 80, 460, 190, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.06); ctx.fill(); f251_tr(a, 5);
  const N = 5, total = Math.floor(lerp(0, 47613, eoe(cuenta_)));
  for (let i = 0; i < N; i++) { const x = -180 + i * 90, dig = Math.floor(total / Math.pow(10, N - 1 - i)) % 10, giro = u * (1.5 + i * .6) * (cuenta_ < 1 ? 1 : .3);
    // ventanita del número
    rr(x - 26, BY - 62, 52, 48, 6); f251_tr(a, 3.5); T(String(dig), x, BY - 37, { z: 36, w: 800, a });
    // la rueda
    aro(x, BY + 48, 34, a, 4); for (let k = 0; k < 10; k++) { const g = giro + k / 10 * TAU_; linea(x + Math.cos(g) * 22, BY + 48 + Math.sin(g) * 22, x + Math.cos(g) * 34, BY + 48 + Math.sin(g) * 34, a * .7, 3); } disco(x, BY + 48, 5, a);
    // la aguja
    linea(x + Math.cos(giro) * 36, BY + 48 + Math.sin(giro) * 36, x + Math.cos(giro) * 50, BY + 48 + Math.sin(giro) * 50, a, 4); }
  // la pila de cuentas del padre, que baja
  const pila = Math.round(lerp(7, 1, eio(cuenta_))); for (let k = 0; k < pila; k++) { rr(-70 + (hash(k, 3) - .5) * 14, 190 - k * 12, 140, 14, 3); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(a * .7, 3); }
  if (nombre > 0) mono_('PASCALINA', 0, -150 - (1 - nombre) * 14, nombre, 34);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, -150, 60 + q * 120, nombre * .3 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 4 · Descartes: un reloj que marca las 5, nieve que cae y él tiritando ante el pizarrón. En m la vela se apaga y queda un hilo de humo.
G.f251_descartes = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), GY = 205, apaga = eio(P_(u, m, m + .5));
  // el reloj: las 5
  const gm = lerp(-1.2, 0, eo(P_(u, .1, .9))) ; aro(-150, -120, 80, a, 5); for (let i = 0; i < 12; i++) { const g = i / 12 * TAU_; linea(-150 + Math.cos(g) * 66, -120 + Math.sin(g) * 66, -150 + Math.cos(g) * 76, -120 + Math.sin(g) * 76, a * .7, 2.5); }
  linea(-150, -120, -150 + Math.sin(gm) * 60, -120 - Math.cos(gm) * 60, a, 4); const gh = 5 / 12 * TAU_; linea(-150, -120, -150 + Math.sin(gh) * 40, -120 - Math.cos(gh) * 40, a, 6); disco(-150, -120, 6, a);
  mono_('5:00', -150, -10, a * ap(u, .5), 28);
  // la ventana con nieve
  rr(40, -220, 210, 170, 8); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(a, 4); linea(145, -220, 145, -50, a * .6, 3); linea(40, -135, 250, -135, a * .6, 3);
  ctx.save(); rr(40, -220, 210, 170, 8); ctx.clip(); for (let k = 0; k < 14; k++) { const q = cic_(u, .3 + hash(k, 2) * .2, hash(k, 3)), x = 50 + hash(k, 1) * 190 + Math.sin(q * 6 + k) * 10, y = -230 + q * 190; disco(x, y, 3 + hash(k, 4) * 3, .85); } ctx.restore();
  // él tiritando junto al pizarrón
  const tir = Math.sin(u * 40) * 3; linea(-260, GY, 260, GY, a * .4, 3);
  monito(-70 + tir, GY, { s: 1.5, a, brazos: -.7 });
  // la mesa y la vela
  linea(70, 110, 230, 110, a, 5); linea(90, 110, 90, GY, a, 4); linea(210, 110, 210, GY, a, 4);
  rr(140, 60, 20, 50, 3); f251_tr(a, 3.5);
  const fl = (1 - apaga) * (1 + .12 * Math.sin(u * 11)); f251_flama(150, 56, 1.4 * fl, a * (1 - apaga)); if (apaga < 1) for (let k = 0; k < 2; k++) { const q = cic_(u, .8, k / 2); aro(150, 40, 16 + q * 30, a * .3 * (1 - q) * (1 - apaga), 2); }
  // el humo
  if (apaga > 0) { for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2), pts = []; for (let i = 0; i <= 14; i++) { const s = i / 14; pts.push([150 + Math.sin(s * 6 + u * 3 + k * 2) * 12 * s, 56 - s * 140 - q * 20]); } trazo(pts, 1, apaga * .6 * (1 - q * .5), 3); } }
  } finally { ctx.restore(); }
};

// 5 · Rousseau: un libro grande abierto con un niño dibujado. En m cinco niños caminan en fila hacia un edificio y la puerta se cierra.
G.f251_rousseau = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), GY = 210, fila = eio(P_(u, m + .1, d * .85)), cierra = eio(P_(u, d * .85, d * .95)), BX = -120, BY = -80;
  // el libro
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(BX, BY - 60); ctx.quadraticCurveTo(BX + s * 60, BY - 80, BX + s * 120, BY - 70); ctx.lineTo(BX + s * 120, BY + 80); ctx.quadraticCurveTo(BX + s * 60, BY + 70, BX, BY + 90); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(a, 4.5); }
  for (let k = 0; k < 5; k++) linea(BX + 20, BY - 40 + k * 22, BX + 100, BY - 44 + k * 22, a * .4, 2.5);
  monito(BX - 60, BY + 50, { s: .9, a: a * (1 - fila * .5), brazos: .5 + .2 * Math.sin(u * 4) }); aro(BX - 60, BY - 10, 52, a * .4 * (1 - fila * .5), 2.5);
  mono_('ÉMILE', BX, BY - 110, a * ap(u, .3), 26);
  // el edificio
  const EX = 175; rr(EX - 85, GY - 190, 170, 190, 4); f251_tr(a, 4.5); ctx.beginPath(); ctx.moveTo(EX - 95, GY - 190); ctx.lineTo(EX, GY - 240); ctx.lineTo(EX + 95, GY - 190); f251_tr(a, 4.5);
  for (let k = 0; k < 2; k++) rr(EX - 60 + k * 90, GY - 160, 30, 34, 3), f251_tr(a * .6, 3);
  rr(EX - 28, GY - 80, 56, 80, 4); f251_tr(a, 4); ctx.save(); ctx.beginPath(); ctx.rect(EX - 28, GY - 80, 56 * cierra, 80); ctx.fillStyle = fg(.35); ctx.fill(); ctx.restore();
  linea(-260, GY, 260, GY, a * .4, 3);
  // los cinco niños
  const vn = ap(u, m, .3); for (let i = 0; i < 5; i++) { const x0 = -230 + i * 50, x = lerp(x0, EX, clamp(fila * 1.35 - i * .08)), al = vn * a * (1 - clamp((x - (EX - 20)) / 20)); monito(x, GY, { s: .85, a: al, inc: Math.sin(u * 10 + i) * .05, brazos: -.2 }); }
  } finally { ctx.restore(); }
};

// 6 · Jeremy Bentham: un testamento que él firma. En m aparece la vitrina: él, sentado con su sombrero y su bastón, y la gente que pasa a verlo.
G.f251_bentham = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), GY = 205, vit = eio(P_(u, m, m + .5)), doc = 1 - vit;
  // el testamento
  if (doc > 0) { ctx.save(); ctx.translate(-vit * 200, 20); rr(-110, -190, 220, 280, 8); ctx.fillStyle = bg(1); ctx.fill(); f251_tr(a * doc, 4.5); mono_('TESTAMENTO', 0, -165, a * doc, 22);
    for (let k = 0; k < 5; k++) linea(-80, -120 + k * 30, 80 - (k % 2) * 30, -120 + k * 30, a * doc * .45, 3);
    const firma = P_(u, .5, m * .9), pts = []; for (let i = 0; i <= 30; i++) { const s = i / 30; pts.push([-70 + s * 140, 50 + Math.sin(s * 14) * 12 - s * 6]); } trazo(pts, firma, a * doc, 3.5); linea(-80, 66, 80, 66, a * doc * .5, 2.5); ctx.restore(); }
  // la vitrina
  if (vit > 0) { ctx.save(); ctx.translate(0, (1 - vit) * 30); const VX = -30;
    rr(VX - 110, -170, 220, GY + 170, 6); ctx.fillStyle = fg(.04 * vit); ctx.fill(); f251_tr(vit, 5); linea(VX - 120, GY, VX + 120, GY, vit, 6);
    for (let k = 0; k < 2; k++) { const s = cic_(u, .25, k / 2) * 300; ctx.save(); rr(VX - 110, -170, 220, GY + 170, 6); ctx.clip(); linea(VX - 110 + s - 80, -170, VX - 110 + s - 200, GY, vit * .25, 10); ctx.restore(); }
    // la silla y él sentado
    const sx = VX, sy = GY - 10; linea(sx - 50, sy - 70, sx - 50, sy, vit, 4); linea(sx - 50, sy - 70, sx + 30, sy - 70, vit, 4); linea(sx + 30, sy - 70, sx + 30, sy, vit, 4); linea(sx - 50, sy - 70, sx - 60, sy - 170, vit, 4);
    disco(sx - 30, sy - 190, 18, 1, bg(1)); aro(sx - 30, sy - 190, 18, vit, 4); rr(sx - 52, sy - 222, 44, 16, 3); f251_tr(vit, 3.5); linea(sx - 60, sy - 208, sx, sy - 208, vit, 4);
    linea(sx - 30, sy - 172, sx - 30, sy - 75, vit, 5); linea(sx - 30, sy - 75, sx + 30, sy - 75, vit, 5); linea(sx + 30, sy - 75, sx + 34, sy - 10, vit, 5);
    linea(sx - 30, sy - 140, sx + 20, sy - 100, vit, 4.5); linea(sx + 20, sy - 100, sx + 55, sy - 10, vit * .9, 3.5);
    ctx.restore();
    // la gente que pasa
    for (let i = 0; i < 2; i++) { const q = cic_(u, .16, i / 2), x = lerp(260, 120, eio(clamp(q * 2))) + (q > .5 ? (q - .5) * 260 : 0), al = vit * Math.min(1, Math.sin(q * Math.PI) * 3) * .9; if (x > 270) continue; monito(x, GY, { s: 1.2, a: al, inc: -.05, brazos: .2 }); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f251_tales: [['pasos', .1, .3], ['caida', .45, .35], ['aplausos', 'm', .2]],
  f251_montaigne: [['puerta', .05, .3], ['papel', .3, .3], ['sello', 'm', .3]],
  f251_pascal: [['engranes', .1, .3], ['contador', .3, .25], ['acierto', 'm', .3]],
  f251_descartes: [['tictac', .05, .3], ['viento', .3, .25], ['apagado', 'm', .3]],
  f251_rousseau: [['pagina', .1, .3], ['pasos', 'm', .3], ['puerta', .88, .3]],
  f251_bentham: [['tachar', .2, .3], ['cristal', 'm', .2], ['pasos', .75, .25]],
});
