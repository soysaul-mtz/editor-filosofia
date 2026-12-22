// Gráficos de «7 consejos de Gracián que NO conoces» (serie filosofía, bloque C, f159). Aforismos del «Oráculo manual y arte de prudencia» (1647).

// cabecita redonda con cara: boca de −1 (triste) a 1 (contenta)
const f159_cara = (x, y, r, a, boca = 0) => {
  if (a <= .003) return; disco(x, y, r, 1, bg(1)); aro(x, y, r, a, 4); disco(x - r * .35, y - r * .15, r * .1, a); disco(x + r * .35, y - r * .15, r * .1, a);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - r * .4, y + r * .35); ctx.quadraticCurveTo(x, y + r * .35 + r * .4 * boca, x + r * .4, y + r * .35); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
};

// 1 · No opaques al jefe: tu disco se mete delante del sol con corona y lo apaga (✗); al final se hace a un lado y el sol vuelve a brillar.
G.f159_jefe = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), tapa = eio(P_(u, .3, d * .45)), quita = eio(P_(u, d * .62, d * .9)), cubre = tapa * (1 - quita);
  const sx = 0, sy = 10, R = 95;
  // el sol: sus rayos se apagan conforme lo tapan
  for (let k = 0; k < 16; k++) { const an = k / 16 * TAU_ + u * .3, l = (k % 2 ? 30 : 48) * (1 - cubre * .9) * (1 + .1 * Math.sin(u * 4 + k)); linea(sx + Math.cos(an) * (R + 16), sy + Math.sin(an) * (R + 16), sx + Math.cos(an) * (R + 16 + l), sy + Math.sin(an) * (R + 16 + l), a * (1 - cubre * .8), 5); }
  disco(sx, sy, R, 1, bg(1)); disco(sx, sy, R, a * lerp(.3, .1, cubre)); aro(sx, sy, R, a, 5);
  f159_corona(sx, sy - R - 80, .95, a * ap(u, .15));
  // tu disco: entra de la izquierda, tapa y luego se hace a un lado
  const tx = lerp(-250, sx, tapa) + quita * 175, ty = lerp(sy + 40, sy, tapa) + quita * 120;
  disco(tx, ty, R * .92 * lerp(1, .55, quita), 1, bg(1)); aro(tx, ty, R * .92 * lerp(1, .55, quita), a, 5); mono_('TÚ', tx, ty, a * .9, 26);
  tache(sx + 150, sy - 120, 24, P_(u, d * .42, d * .55) * (1 - quita), a, 8);
  palomita(sx - 160, sy - 120, 22, P_(u, d * .88, d * .98), a, 7);
  } finally { ctx.restore(); }
};
// corona chica (propia de este archivo)
const f159_corona = (x, y, s, a) => { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); trazo([[-40, 20], [-40, -15], [-20, 5], [0, -25], [20, 5], [40, -15], [40, 20]], 1, a, 5, true); disco(0, -25, 5, a); disco(-40, -15, 5, a); disco(40, -15, 5, a); ctx.restore(); };

// 2 · Lo bueno, si breve: el discurso se alarga renglón tras renglón, las tijeras lo cortan y lo que queda brilla ×2.
G.f159_breve = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), crece = eio(P_(u, .2, d * .5)), corta = eio(P_(u, d * .55, d * .65)), brilla = ap(u, d * .66, .3);
  const x0 = -230, y0 = -150, renglones = 8, lleno = crece * renglones;
  // la hoja larga
  const H = lerp(60, 380, crece) * lerp(1, .32, corta);
  rr(x0, y0, 300, H, 16); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < renglones; i++) { const q = clamp(lleno - i), y = y0 + 32 + i * 44; if (q <= 0 || y > y0 + H - 18) continue; linea(x0 + 28, y, x0 + 28 + (i % 3 === 2 ? 170 : 240) * q, y, a * (i < 2 ? .95 : .5), 7); }
  // lo que sobra cae
  if (corta > 0) { const cy = y0 + H, cae = eio(P_(u, d * .6, d * .95)); ctx.save(); ctx.translate(0, cae * 25); ctx.globalAlpha = 1 - cae; rr(x0, cy + 8, 300, Math.max(10, 372 - H), 16); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.stroke(); ctx.restore(); }
  // las tijeras
  const tx = lerp(-260, 110, eio(P_(u, d * .5, d * .65))), ty = y0 + 124 + 4, ab = Math.abs(Math.sin(u * 14)) * .45 * (1 - brilla);
  if (u > d * .45) { ctx.save(); ctx.translate(tx, ty); for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * ab); linea(0, 0, 70, 0, a, 6); aro(-28, s * 18, 16, a, 5); linea(-14, s * 10, 0, 0, a, 5); ctx.restore(); } ctx.restore(); }
  // el pedazo bueno, ×2
  if (brilla > 0) { const k = rebote(u, d * .66, .35); T('×2', 175, y0 + 60, { z: 90 * k, w: 800, a: a * brilla }); for (let j = 0; j < 8; j++) { const an = j / 8 * TAU_ + u, q = cic_(u, 1.2, j / 8); linea(175 + Math.cos(an) * (70 + q * 40), y0 + 60 + Math.sin(an) * (70 + q * 40), 175 + Math.cos(an) * (82 + q * 40), y0 + 60 + Math.sin(an) * (82 + q * 40), a * (1 - q) * brilla, 3); } }
  // el que escucha: bosteza mientras crece y sonríe al final
  f159_cara(180, 160, 52, a * ap(u, .3), lerp(-.6, 1, brilla));
  if (crece > .6 && brilla < .5) T('z', 240 + Math.sin(u * 3) * 6, 95 - cic_(u, .8) * 40, { z: 34, w: 800, a: a * (1 - cic_(u, .8)) });
  } finally { ctx.restore(); }
};

// 3 · Deja con hambre: el vaso se llena de más y se derrama (empalaga); en el remate baja a tres cuartos y una flecha pide más.
G.f159_hambre = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), llena = eio(P_(u, .2, m * .75)), baja = eio(P_(u, m, m + .5)), lv = lerp(0, 1.12, llena) * lerp(1, .68, baja) , top = -140, fondo = 170, ancho = 110;
  // el vaso
  ctx.save(); ctx.beginPath(); ctx.moveTo(-ancho - 20, top); ctx.lineTo(-ancho + 15, fondo); ctx.lineTo(ancho - 15, fondo); ctx.lineTo(ancho + 20, top); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke(); ctx.closePath(); ctx.clip();
  const ly = lerp(fondo, top, Math.min(1, lv)); ctx.beginPath(); ctx.moveTo(-200, fondo + 10); for (let i = 0; i <= 20; i++) { const x = -200 + i * 20; ctx.lineTo(x, ly + Math.sin(x / 18 + u * 5) * 4); } ctx.lineTo(200, fondo + 10); ctx.closePath(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.restore();
  // se derrama por los lados
  const sobra = clamp((lv - 1) / .12) * (1 - baja); if (sobra > 0) for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) { const q = cic_(u, 1.4, k / 4 + (s > 0 ? .5 : 0)); disco(s * (ancho + 22 + q * 25), top + q * 300, 7, a * sobra * (1 - q)); } trazo([[s * (ancho + 18), top], [s * (ancho + 28), top + 40], [s * (ancho + 30), top + 110]], sobra, a * .7, 5); }
  // la cara: empalagada con el derrame, con ganas al final
  f159_cara(0, -225, 42, a * ap(u, .2), lerp(lerp(0, -1, sobra), .9, baja));
  tache(150, -225, 20, P_(u, m * .75, m * .95) * (1 - baja), a, 7);
  // la marca de «un poco más»
  if (baja > 0) { const yl = lerp(fondo, top, Math.min(1, lv)), q = cic_(u, 1.1); linea(ancho + 40, top, ancho + 90, top, a * baja, 3, [6, 6]); flecha(ancho + 65, yl - 10, ancho + 65, top + 15 - q * 10, baja, a * (.6 + .4 * (1 - q)), 5); mono_('+', ancho + 100, (yl + top) / 2, a * baja, 40); }
  } finally { ctx.restore(); }
};

// 4 · Saber decir no: llegan peticiones y solo algunas pasan; en el remate un «NO» amable deja sonriendo y un «SÍ» seco deja serio.
G.f159_no = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .08), rem = d * .55, fin = eio(P_(u, rem, rem + .5));
  // arriba: las peticiones que llegan a la puerta
  const gx = 30, gy = -105;
  linea(gx, gy - 95, gx, gy - 36, a, 7); linea(gx, gy + 36, gx, gy + 95, a, 7);
  for (let i = 0; i < 6; i++) { const q = cic_(u, .55, i / 6), pasa = i % 3 === 0, x = pasa ? lerp(-200, 200, q) : (q < .5 ? lerp(-200, gx - 30, q * 2) : lerp(gx - 30, -120, (q - .5) * 2)), y = gy + (pasa ? 0 : (i % 2 ? -58 : 58)) + (pasa ? 0 : -Math.sin(clamp((q - .5) * 2) * Math.PI) * 50);
    const al = a * (1 - fin * .7) * Math.min(1, q * 6, (1 - q) * 6); rr(x - 34, y - 23, 68, 46, 9); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke(); linea(x - 18, y - 6, x + 18, y - 6, al * .6, 3); linea(x - 18, y + 7, x + 8, y + 7, al * .6, 3); }
  // abajo: un «no» bien dicho contra un «sí» seco
  const by = 55, k = rebote(u, rem, .35);
  if (fin > 0) {
    ctx.save(); ctx.translate(-105, by); ctx.scale(k, k); rr(-80, -50, 160, 100, 50); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); T('NO', 0, 3, { z: 56, w: 800, a }); ctx.restore();
    for (let j = 0; j < 6; j++) { const an = j / 6 * TAU_ + u * .8; disco(-105 + Math.cos(an) * 108, by + Math.sin(an) * 70, 4, a * fin * (.5 + .5 * Math.sin(u * 5 + j))); }
    ctx.save(); ctx.translate(110, by); ctx.scale(k, k); rr(-70, -45, 140, 90, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 4; ctx.stroke(); T('SÍ', 0, 3, { z: 50, w: 800, a: a * .7 }); ctx.restore();
    f159_cara(-105, by + 115, 34, a * fin, .9 + .1 * Math.sin(u * 4)); f159_cara(110, by + 115, 34, a * fin * .8, -.15);
  }
  } finally { ctx.restore(); }
};

// 5 · Usa a tus enemigos: la piedra de afilar (el enemigo) saca chispas y deja la hoja del sabio brillante; la del necio duerme sobre un cojín.
G.f159_enemigos = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), afila = eio(P_(u, .3, d * .75)), giro = u * 7;
  // izquierda: la piedra que gira
  const px = -140, py = 20, R = 95;
  aro(px, py, R, a, 6); aro(px, py, 20, a, 4); for (let k = 0; k < 6; k++) { const an = giro + k / 6 * TAU_; linea(px + Math.cos(an) * 28, py + Math.sin(an) * 28, px + Math.cos(an) * (R - 10), py + Math.sin(an) * (R - 10), a * .35, 3); }
  linea(px - 40, py + 140, px, py, a * .7, 5); linea(px + 40, py + 140, px, py, a * .7, 5); linea(px - 70, py + 140, px + 70, py + 140, a, 5);
  mono_('ENEMIGO', px, py + 175, a * ap(u, .25), 22);
  // la hoja apoyada en la piedra: cada vez más brillante
  const bx = px + 10, by = py - R - 8, roce = Math.sin(u * 9) * 14;
  ctx.save(); ctx.translate(bx + roce, by); ctx.rotate(-.18); ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(170, -10); ctx.lineTo(200, 4); ctx.lineTo(-60, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(lerp(.1, .75, afila) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(-120, -9, 60, 18, 5); ctx.stroke(); linea(-60, -24, -60, 24, a, 6);
  const gl = (u * .7) % 1; if (afila > .5) linea(lerp(-50, 190, gl), -9, lerp(-40, 200, gl), 8, a * afila, 5); ctx.restore();
  for (let k = 0; k < 9; k++) { const q = cic_(u, 2.2, hash(k, 4)), an = -2.4 + hash(k, 5) * 1.2, r0 = R; disco(bx + Math.cos(an) * (q * 140) + 10, by + 6 + Math.sin(an) * q * 80 + q * q * 90, 3.5, a * (1 - q) * ap(u, .3)); }
  mono_('SABIO', bx + 70, by - 60, a * ap(u, .4), 22);
  // derecha: el necio con su hoja sin filo sobre un cojín de amigos
  const nx = 165, ny = 170; ctx.beginPath(); ctx.ellipse(nx, ny, 95, 34, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 4; ctx.stroke();
  rr(nx - 85, ny - 52, 160, 16, 8); ctx.fillStyle = fg(.08 * a); ctx.fill(); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3.5; ctx.stroke();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); T('z', nx + 70 + q * 30, ny - 90 - q * 70, { z: 30 + q * 10, w: 800, a: a * .7 * (1 - q) }); }
  mono_('NECIO', nx, ny + 60, a * ap(u, .4) * .7, 22);
  } finally { ctx.restore(); }
};

// cabeza de perfil mirando a la derecha (propia de este archivo)
const f159_perfil = (x, y, s, a) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath();
  ctx.moveTo(-40, 150); ctx.lineTo(-40, 95); ctx.bezierCurveTo(-120, 60, -125, -60, -60, -110); ctx.bezierCurveTo(0, -150, 110, -120, 115, -20);
  ctx.lineTo(140, 30); ctx.lineTo(115, 38); ctx.lineTo(118, 70); ctx.bezierCurveTo(118, 95, 90, 100, 60, 96); ctx.lineTo(60, 150);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
};

// 6 · Saber olvidar: los recuerdos buenos salen volando y la piedra con picos rebota y rebota dentro de la cabeza; al final la goma empieza a borrarla.
G.f159_olvidar = (u, d) => {
  const a = ap(u, .08), rem = d * .62, borra = eio(P_(u, rem, d * .97));
  f159_perfil(-20, 40, 1.65, a);
  // recuerdos buenos: burbujas que se escapan
  for (let k = 0; k < 5; k++) { const q = cic_(u, .45, k / 5), x = lerp(-30, 260, q) + Math.sin(q * 9 + k) * 12, y = lerp(-60, -240, q) + k * 8; aro(x, y, 16 + k * 2, a * (1 - q) * ap(u, .2), 3); }
  // la piedra con picos que rebota en la cabeza
  const cx = -50, cy = -30, rb = Math.abs(Math.sin(u * 3.4)), px = cx + Math.sin(u * 1.7) * 55, py = cy + 50 - rb * 80;
  ctx.save(); ctx.translate(px, py); ctx.rotate(u * 1.5); ctx.beginPath(); for (let k = 0; k < 18; k++) { const an = k / 18 * TAU_, r = k % 2 ? 30 : 48; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.4 * a * (1 - borra)); ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = bg(1); ctx.restore();
  ctx.save(); if (borra > 0) ctx.setLineDash([lerp(30, 3, borra), lerp(0, 14, borra)]); ctx.strokeStyle = fg(a * lerp(1, .3, borra)); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); ctx.restore();
  if (rb < .15) for (let k = 0; k < 4; k++) { const an = Math.PI * .2 + k * .8; linea(px + Math.cos(an) * 60, py + 40 + Math.sin(an) * 10, px + Math.cos(an) * 78, py + 44 + Math.sin(an) * 14, a * .6, 3); }
  // la goma que borra
  if (borra > 0) { const gx = px + Math.sin(u * 16) * 40, gy = py - 70; ctx.save(); ctx.translate(gx, gy); ctx.rotate(-.5); rr(-36, -20, 72, 40, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a * borra); ctx.fill(); ctx.strokeStyle = fg(a * borra); ctx.lineWidth = 4; ctx.stroke(); linea(-6, -20, -6, 20, a * borra, 3); ctx.restore(); }
};

// 7 · Vete a tiempo: el sol baja hacia el horizonte; en el remate se queda arriba, brillando, y el monito se va por su propio pie.
G.f159_sol = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .08), baja = eio(P_(u, .2, m - .1)), sube = eio(P_(u, m, m + .5)), h = lerp(lerp(-90, 60, baja), -85, sube), hz = 110;
  // el sol con sus rayos (más tenues cuanto más baja)
  const sx = 40, br = lerp(1, .35, baja * (1 - sube));
  ctx.save(); ctx.beginPath(); ctx.rect(-215, -300, 430, hz + 300); ctx.clip();
  for (let k = 0; k < 14; k++) { const an = k / 14 * TAU_ + u * .4, l = (k % 2 ? 26 : 42) * br; linea(sx + Math.cos(an) * 92, h + Math.sin(an) * 92, sx + Math.cos(an) * (92 + l), h + Math.sin(an) * (92 + l), a * br, 5); }
  disco(sx, h, 75, 1, bg(1)); disco(sx, h, 75, a * .35 * br); aro(sx, h, 75, a, 5); ctx.restore();
  // el horizonte y su reflejo
  linea(-210, hz, 210, hz, a, 5); for (let k = 0; k < 4; k++) linea(sx - 70 + k * 10, hz + 22 + k * 20, sx + 70 - k * 10, hz + 22 + k * 20, a * .4 * br, 3);
  // el monito: se va caminando mientras el sol sigue arriba
  const va = eio(P_(u, m + .3, d * .97)), mx = lerp(-140, -250, va); if (va > 0) f159_camina(mx, hz, 1.4, a * (1 - va), u * 9); else monito(mx, hz, { s: 1.4, a, brazos: .1 + .1 * Math.sin(u * 3) });
  palomita(sx + 135, -150, 20, P_(u, m + .4, m + .7), a, 6);
  } finally { ctx.restore(); }
};
// monito que camina (propio de este archivo)
const f159_camina = (x, y, s, a, fase) => { if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const sw = Math.sin(fase) * .55; disco(0, -74, 15, a); linea(0, -58, 0, -24, a, 5); linea(0, -24, Math.sin(sw) * 26, -24 + Math.cos(sw) * 26, a, 5); linea(0, -24, -Math.sin(sw) * 26, -24 + Math.cos(sw) * 26, a, 5); linea(0, -48, -Math.sin(sw) * 22, -48 + Math.cos(sw) * 22, a, 5); linea(0, -48, Math.sin(sw) * 22, -48 + Math.cos(sw) * 22, a, 5); ctx.restore(); };

Object.assign(SON, {
  f159_jefe: [['whoosh', .1, .3], ['apagado', .42, .3], ['ascenso', .85, .3]],
  f159_breve: [['teclear', .1, .25], ['tijeras', .55, .4], ['campanilla', .66, .3]],
  f159_hambre: [['burbujas', .15, .3], ['error', .5, .25], ['ascenso', 'm', .3]],
  f159_no: [['papel', .1, .25], ['sello', .55, .35]],
  f159_enemigos: [['engranes', .05, .3], ['chispa', .35, .3], ['chispa', .65, .3]],
  f159_olvidar: [['golpe', .2, .3], ['golpe', .45, .3], ['tachar', .62, .3]],
  f159_sol: [['descenso', .1, .3], ['pasos', 'm', .3]],
});
