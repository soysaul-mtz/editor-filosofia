// Gráficos de «6 ideas de Kant explicadas fácil» (serie filosofía, bloque D, 12 dic 2026).

const f246_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };

// 1 · Las gafas de tu mente: unos lentes enormes. Afuera, puntos que se mueven sin orden; a través de los lentes, los mismos puntos alineados en una cuadrícula. En m, afuera solo queda un «?».
G.f246_gafas = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), ord = eio(P_(u, .4, m * .8)), duda = ap(u, m, .4), LX = 108, LR = 88, LY = 10;
  const dentro = (x, y) => Math.hypot(x - LX, y - LY) < LR || Math.hypot(x + LX, y - LY) < LR;
  // los puntos del mundo
  for (let i = 0; i < 70; i++) { const bx = (hash(i, 1) - .5) * 470, by = (hash(i, 2) - .5) * 400, x = bx + Math.sin(u * 1.3 + i) * 18, y = by + Math.cos(u * 1.1 + i * 1.7) * 18;
    if (dentro(x, y)) { const gx = Math.round(x / 26) * 26, gy = Math.round((y - LY) / 26) * 26 + LY, px = lerp(x, gx, ord), py = lerp(y, gy, ord); ctx.save(); ctx.beginPath(); ctx.rect(px - 6, py - 6, 12, 12); ctx.fillStyle = fg(a * .95); ctx.fill(); ctx.restore(); }
    else disco(x, y, 4 + 2 * hash(i, 3), a * .55 * (1 - duda * .85)); }
  // la cuadrícula dentro de cada lente
  for (const s of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.arc(s * LX, LY, LR, 0, TAU_); ctx.clip(); for (let k = -4; k <= 4; k++) { linea(s * LX + k * 26 - 13, LY - LR, s * LX + k * 26 - 13, LY + LR, a * .22 * ord, 2); linea(s * LX - LR, LY + k * 26 - 13, s * LX + LR, LY + k * 26 - 13, a * .22 * ord, 2); } ctx.restore(); }
  // los lentes
  for (const s of [-1, 1]) { aro(s * LX, LY, LR, a, 7); aro(s * LX, LY, LR + 9, a * .35, 2.5); }
  ctx.beginPath(); ctx.moveTo(-LX + LR, LY - 10); ctx.quadraticCurveTo(0, LY - 46, LX - LR, LY - 10); f246_tr(a, 6);
  linea(-LX - LR, LY - 10, -LX - LR - 50, LY - 40, a, 6); linea(LX + LR, LY - 10, LX + LR + 50, LY - 40, a, 6);
  // destello que barre el lente
  const q = cic_(u, .35); ctx.save(); ctx.beginPath(); ctx.arc(-LX, LY, LR, 0, TAU_); ctx.arc(LX, LY, LR, 0, TAU_); ctx.clip(); linea(-260 + q * 520, LY - 110, -200 + q * 520, LY + 110, a * .3, 14); ctx.restore();
  // en m: lo de afuera no se puede ver
  if (duda > 0) { for (const [x, y] of [[0, -185], [-215, 170], [215, 170]]) T('?', x, y + Math.sin(u * 2.5 + x) * 6, { z: 70, w: 800, a: duda * .9 }); }
  } finally { ctx.restore(); }
};

// 2 · La buena voluntad: el monito lanza una flecha a la diana y no llega (cae antes). Pero en su pecho hay una joya; en m la joya crece, sube al centro y brilla.
const f246_joya = (x, y, s, al) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -14); ctx.lineTo(-22, -34); ctx.lineTo(22, -34); ctx.lineTo(40, -14); ctx.lineTo(0, 38); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * al); ctx.fill(); f246_tr(al, 4 / Math.max(.6, s)); linea(-40, -14, 40, -14, al, 3 / Math.max(.6, s)); linea(-14, -14, 0, 38, al * .7, 2.5 / Math.max(.6, s)); linea(14, -14, 0, 38, al * .7, 2.5 / Math.max(.6, s)); linea(-22, -34, -14, -14, al * .7, 2.5 / Math.max(.6, s)); linea(22, -34, 14, -14, al * .7, 2.5 / Math.max(.6, s)); ctx.restore(); };
G.f246_voluntad = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), suelo = 180, tiro = P_(u, .45, m * .8), sube = eio(P_(u, m, m + .7)), PX = -170;
  linea(-250, suelo, 250, suelo, a * .5, 3);
  // la diana
  const DX = 190, DY = 60; for (let k = 0; k < 3; k++) aro(DX, DY, 22 + k * 22, a * (1 - sube * .6), 4); disco(DX, DY, 8, a * (1 - sube * .6)); linea(DX, DY + 66, DX, suelo, a * (1 - sube * .6), 4);
  // el monito
  monito(PX, suelo, { s: 1.35, a, brazos: tiro > 0 && tiro < .3 ? .6 : .2 + .1 * Math.sin(u * 3) });
  // la flecha que no llega
  if (tiro > 0) { const x = lerp(PX + 40, 90, tiro), y = suelo - 70 - Math.sin(tiro * Math.PI * .9) * 110 + ei(tiro) * 60, ang = Math.atan2(-Math.cos(tiro * Math.PI * .9) * 110 * Math.PI * .9 + 180 * tiro * tiro, 250);
    ctx.save(); ctx.translate(x, Math.min(y, suelo - 6)); ctx.rotate(tiro >= 1 ? .5 : ang); linea(-50, 0, 10, 0, a, 4); linea(10, 0, -2, -8, a, 4); linea(10, 0, -2, 8, a, 4); linea(-50, 0, -60, -9, a * .7, 3); linea(-50, 0, -60, 9, a * .7, 3); ctx.restore();
    if (tiro >= 1) { const q = P_(u, m * .8, m * .8 + .5); for (let k = 0; k < 4; k++) disco(90 + (k - 1.5) * 18 * q, suelo - 8 - Math.sin(q * Math.PI) * 20, 4, a * (1 - q)); } }
  // la joya: en su pecho y, en m, al centro, grande y brillando
  const jx = lerp(PX, 0, sube), jy = lerp(suelo - 60, -40, sube), js = lerp(.32, 1.7, sube) * (1 + .05 * Math.sin(u * 5));
  if (sube > 0) { for (let i = 0; i < 14; i++) { const g = i / 14 * TAU_ + u * .4, r1 = 90 * sube, r2 = r1 + (40 + 16 * Math.sin(u * 6 + i)) * sube; linea(jx + Math.cos(g) * r1, jy + Math.sin(g) * r1, jx + Math.cos(g) * r2, jy + Math.sin(g) * r2, sube * .85, 3.5); }
    for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(jx, jy, 80 + q * 120, sube * .4 * (1 - q), 3); } }
  f246_joya(jx, jy, js, a);
  const ds = cic_(u, .8); if (ds < .4) { const s = 14 * Math.sin(ds / .4 * Math.PI) * (sube > 0 ? 1.6 : .6); linea(jx + 18 * js - s, jy - 20 * js, jx + 18 * js + s, jy - 20 * js, a, 3); linea(jx + 18 * js, jy - 20 * js - s, jx + 18 * js, jy - 20 * js + s, a, 3); }
  } finally { ctx.restore(); }
};

// 3 · Lo sublime: un monito chiquito en un acantilado frente a olas enormes y una tormenta con rayos. En m, de su cabeza sale un aro que crece hasta abarcar toda la tormenta.
G.f246_sublime = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), crece = eio(P_(u, m, m + 1.2));
  // la nube
  ctx.beginPath(); ctx.moveTo(-96, -150); for (let i = 0; i < 5; i++) { const x = -64 + i * 64, r = 32, yy = -150 - (i % 2 ? 18 : 6) + Math.sin(u * .8 + i) * 3; ctx.arc(x, yy, r, Math.PI + (i ? .5 : 0), -(i < 4 ? .5 : 0)); } ctx.lineTo(224, -150); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.12 * a); ctx.fill(); f246_tr(a, 4.5);
  // los rayos (destellan a ratos)
  for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k * .5), on = q < .14 ? 1 : 0; if (!on) continue; const x0 = 20 + k * 130; trazo([[x0, -140], [x0 - 22, -80], [x0 + 6, -78], [x0 - 18, -10], [x0 + 10, -12], [x0 - 10, 50]], 1, a, 5); }
  // las olas enormes
  for (let k = 0; k < 3; k++) { const ph = u * 1.6 + k * 1.2, x0 = -40 + k * 40, h = 150 - k * 30;
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(x0, 260, i / 40), y = 190 - Math.pow(.5 + .5 * Math.sin(i / 40 * Math.PI * 2.2 - ph), 2.2) * h; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } f246_tr(a * (.9 - k * .2), 4.5); }
  // el acantilado y el monito chiquito
  ctx.beginPath(); ctx.moveTo(-260, 260); ctx.lineTo(-260, 130); ctx.lineTo(-130, 130); ctx.lineTo(-110, 170); ctx.lineTo(-95, 260); f246_tr(a, 4.5);
  const MX = -170, MY = 130; monito(MX, MY, { s: .7, a, brazos: .1 * Math.sin(u * 2) });
  // en m: su mente, más grande que todo
  if (crece > 0) { const R = lerp(10, 250, crece), cy = MY - 52, ccx = lerp(MX, 0, crece), ccy = lerp(cy, 10, crece); aro(ccx, ccy, R, crece * .9, 5); aro(ccx, ccy, R + 12, crece * .3, 2.5); for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(MX, cy, 14 + q * 30, .7 * (1 - q), 3); } disco(MX, cy, 6, crece); }
  } finally { ctx.restore(); }
};

// 4 · La madera torcida: un tronco ondulado; un cepillo de carpintero lo recorre sacando virutas. Una regla recta encima muestra que sigue torcido; en m aparecen las marcas de la diferencia.
G.f246_madera = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), pasa = P_(u, .3, m * .95), dif = ap(u, m, .35), amp = 34 - 8 * eio(pasa), y0 = 50;
  const yw = x => y0 + Math.sin(x * .018 + .6) * amp + Math.sin(x * .041) * amp * .35;
  // el tronco: dos bordes ondulados
  for (const off of [-34, 34]) { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const x = lerp(-240, 240, i / 50); i ? ctx.lineTo(x, yw(x) + off) : ctx.moveTo(x, yw(x) + off); } f246_tr(a, 5); }
  ctx.save(); ctx.beginPath(); ctx.ellipse(-240, yw(-240), 12, 34, 0, 0, TAU_); f246_tr(a, 4); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.ellipse(240, yw(240), 12, 34, 0, 0, TAU_); f246_tr(a, 4); aro(240, yw(240), 14, a * .5, 2.5); ctx.restore();
  for (let i = 0; i < 6; i++) { const x = -190 + i * 75; ctx.beginPath(); for (let j = 0; j <= 8; j++) { const xx = x + j * 6; j ? ctx.lineTo(xx, yw(xx) + Math.sin(j) * 6) : ctx.moveTo(xx, yw(xx)); } f246_tr(a * .35, 2.5); }
  // la regla recta
  const RY = -110; rr(-250, RY - 14, 500, 28, 4); ctx.fillStyle = bg(1); ctx.fill(); f246_tr(a * .9, 3.5); for (let i = 0; i <= 20; i++) linea(-240 + i * 24, RY - 14, -240 + i * 24, RY - (i % 5 ? 4 : 0), a * .6, 2);
  // el cepillo que recorre
  if (pasa > 0 && pasa < 1) { const x = lerp(-230, 230, eio(pasa)), y = yw(x) - 34, g = Math.atan(Math.cos(x * .018 + .6) * amp * .018 + Math.cos(x * .041) * amp * .35 * .041);
    ctx.save(); ctx.translate(x, y); ctx.rotate(g); rr(-46, -38, 92, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); f246_tr(a, 4.5); ctx.beginPath(); ctx.moveTo(-20, -38); ctx.quadraticCurveTo(0, -70, 24, -38); f246_tr(a, 4); ctx.restore();
    for (let k = 0; k < 4; k++) { const q = cic_(u, 1.6, k / 4); aro(x - 50 - q * 40, y - 20 - Math.sin(q * Math.PI) * 50, 8, a * (1 - q), 2.5, 0, 4.5); } }
  // en m: lo que falta para ser recto
  if (dif > 0) { for (let i = 0; i < 7; i++) { const x = -200 + i * 66, yt = yw(x) - 34, h = yt - (RY + 14); if (h < 10) continue; const p = .5 + .5 * Math.sin(u * 5 + i); linea(x, RY + 18, x, yt - 6, dif * (.5 + .5 * p), 3, [6, 6]); linea(x - 8, yt - 6, x + 8, yt - 6, dif, 3); } }
  } finally { ctx.restore(); }
};

// 5 · El paseo de Kant: Kant, con sombrero y bastón, pasa frente a tres casas; al pasar, el reloj de cada ventana salta a su hora. En m, una muralla rodea la ciudad y él da la vuelta dentro.
G.f246_paseo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .05), suelo = 170, camina = P_(u, .15, m), muro = ap(u, m, .5), XS = [-160, 0, 160];
  linea(-260, suelo, 260, suelo, a * .5, 3);
  // las casas con su reloj
  XS.forEach((x, i) => { ctx.beginPath(); ctx.moveTo(x - 62, suelo); ctx.lineTo(x - 62, -10); ctx.lineTo(x, -70); ctx.lineTo(x + 62, -10); ctx.lineTo(x + 62, suelo); f246_tr(a * .8, 4); rr(x - 16, suelo - 56, 32, 56, 4); f246_tr(a * .6, 3);
    const t0 = .15 + (m - .15) * ((x + 240) / 460), hecho = ap(u, t0, .25);
    reloj(x, 40, 30, lerp(u * 6 + i * 2, 3.5 * TAU_, hecho), a); if (hecho > 0 && hecho < 1) aro(x, 40, 30 + hecho * 30, (1 - hecho) * .8, 3); });
  // Kant con sombrero y bastón
  const KX = muro > 0 ? 220 - (u - m) * 70 : lerp(-240, 220, camina), bob = Math.abs(Math.sin(u * 7)) * 4;
  ctx.save(); ctx.translate(KX, suelo + 30 - bob); if (muro > 0) ctx.scale(-1, 1);
  monito(0, 0, { s: 1.05, a, brazos: .2 });
  ctx.beginPath(); ctx.moveTo(-24, -86); ctx.lineTo(0, -104); ctx.lineTo(24, -86); ctx.closePath(); ctx.fillStyle = fg(.8 * a); ctx.fill(); f246_tr(a, 2.5);
  const bs = Math.sin(u * 7) * .25; ctx.save(); ctx.translate(18, -40); ctx.rotate(bs); linea(0, 0, 8, 42, a, 3.5); ctx.restore();
  ctx.restore();
  // la muralla de la ciudad
  if (muro > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 60, 275, 190, 0, -1.57, -1.57 + TAU_ * eo(muro)); f246_tr(muro * .85, 5); ctx.restore(); for (let i = 0; i < 12; i++) { const g = -1.57 + i / 12 * TAU_; if (i / 12 > eo(muro)) break; rr(Math.cos(g) * 275 - 9, 60 + Math.sin(g) * 190 - 9, 18, 18, 3); ctx.fillStyle = bg(1); ctx.fill(); f246_tr(muro, 3); } }
  } finally { ctx.restore(); }
};

// 6 · A los 57 años: un contador corre de 0 a 57; luego un libro grueso cae y se abre. En m el libro suelta luz y hojas que vuelan.
G.f246_57 = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), n = Math.round(cuenta(u, .1, m * .55, 57)), cae = back(P_(u, m * .66, m * .66 + .4)), abre = eio(P_(u, m * .82, m + .2)), luz = ap(u, m, .4);
  const ny = lerp(-20, -125, eio(P_(u, m * .5, m * .7)));
  T(String(n), 0, ny, { z: lerp(190, 80, eio(P_(u, m * .5, m * .7))), w: 800, a: a * (1 + .1 * Math.sin(u * 4)) * pulso(u, m * .52, .3) });
  mono_('AÑOS', 0, ny + lerp(105, 50, eio(P_(u, m * .5, m * .7))), a * .8, 26);
  // el libro
  if (cae > 0) { const by = lerp(20, 120, Math.min(1.05, cae)); ctx.globalAlpha = clamp(cae * 3);
    if (luz > 0) { for (let i = 0; i < 12; i++) { const g = -Math.PI + .2 + i / 11 * (Math.PI - .4), r1 = 110, r2 = 150 + 18 * Math.sin(u * 6 + i); linea(Math.cos(g) * r1, by - 20 + Math.sin(g) * r1, Math.cos(g) * r2, by - 20 + Math.sin(g) * r2, luz * .8, 3.5); }
      for (let k = 0; k < 4; k++) { const q = cic_(u, .45, k / 4), x = (hash(k, 6) - .5) * 300 * q, y = by - 40 - q * 220; ctx.save(); ctx.translate(x, y); ctx.rotate(q * 4 + k); rr(-14, -18, 28, 36, 3); ctx.fillStyle = bg(1); ctx.fill(); f246_tr(luz * (1 - q), 3); ctx.restore(); } }
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(0, by); ctx.scale(s * lerp(.12, 1, abre), 1); ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(70, -80, 140, -62); ctx.lineTo(140, 50); ctx.quadraticCurveTo(70, 34, 0, 56); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * a); ctx.fill(); f246_tr(a, 5);
      for (let k = 0; k < 4; k++) { const yy = -40 + k * 22; linea(22, yy, 22 + 96 * abre, yy - 4, a * .5 * abre, 2.5); } ctx.restore(); }
    linea(0, by - 60, 0, by + 56, a, 4); ctx.globalAlpha = 1; }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f246_gafas: [['escaner', .15, .3], ['ojo', 'm', .3]],
  f246_voluntad: [['viento', .2, .3], ['golpe', .55, .25], ['campanilla', 'm', .35]],
  f246_sublime: [['zumbido', .1, .3], ['viento', .3, .3], ['ascenso', 'm', .35]],
  f246_madera: [['papel', .15, .3], ['rasgar', .4, .25], ['tachar', 'm', .3]],
  f246_paseo: [['pasos', .1, .3], ['tictac', .4, .25], ['puerta', 'm', .3]],
  f246_57: [['contador', .05, .3], ['golpe', .48, .35], ['pagina', .55, .3], ['ascenso', 'm', .3]],
});
