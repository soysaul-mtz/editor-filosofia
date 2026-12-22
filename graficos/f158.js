// Gráficos de «7 ideas de Maquiavelo que NO conoces» (serie filosofía, bloque C, f158). Ideas de «El príncipe».

// corona centrada en (x, y)
const f158_corona = (x, y, s, a, relleno = .2) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); [[-40, 22], [-40, -14], [-20, 6], [0, -26], [20, 6], [40, -14], [40, 22]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, -26, 5, a); disco(-40, -14, 5, a); disco(40, -14, 5, a); ctx.restore();
};
// corazón centrado en (x, y)
const f158_corazon = (x, y, s, a, relleno = .3) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-52, -6, -34, -52, 0, -24); ctx.bezierCurveTo(34, -52, 52, -6, 0, 30);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.stroke(); ctx.restore();
};
// espada vertical, punta arriba, centro en (x, y)
const f158_espada = (x, y, s, a) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-9, 20); ctx.lineTo(-9, -50); ctx.lineTo(0, -66); ctx.lineTo(9, -50); ctx.lineTo(9, 20); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4 / s; ctx.stroke();
  linea(-28, 22, 28, 22, a, 7 / s); linea(0, 24, 0, 46, a, 8 / s); disco(0, 50, 6, a); ctx.restore();
};
// cabeza de zorro de frente
const f158_zorro_ = (x, y, s, a, relleno = .12) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); [[-64, -8], [-54, -80], [-20, -40], [20, -40], [54, -80], [64, -8], [0, 60]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5 / s; ctx.lineJoin = 'round'; ctx.stroke();
  trazo([[-46, -54], [-40, -30]], 1, a * .6, 3 / s); trazo([[46, -54], [40, -30]], 1, a * .6, 3 / s);
  linea(-34, -6, -16, 0, a, 5 / s); linea(34, -6, 16, 0, a, 5 / s); disco(0, 50, 8, a); trazo([[-40, 14], [0, 36], [40, 14]], 1, a * .5, 3 / s);
  ctx.restore();
};
// cabeza de león de frente (melena de picos)
const f158_leon_ = (x, y, s, a, ruge = 0) => {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); for (let k = 0; k < 32; k++) { const an = k / 32 * TAU_, r = k % 2 ? 66 : 84 + ruge * 6; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.lineJoin = 'round'; ctx.stroke();
  disco(0, 0, 50, 1, bg(1)); aro(0, 0, 50, a, 5 / s); disco(-18, -10, 6, a); disco(18, -10, 6, a);
  trazo([[-10, 10], [10, 10], [0, 20]], 1, a, 4 / s, true);
  if (ruge > .05) { ctx.beginPath(); ctx.ellipse(0, 33, 14, 10 * ruge, 0, 0, TAU_); ctx.fillStyle = fg(.8 * a); ctx.fill(); } else trazo([[-14, 30], [0, 26], [14, 30]], 1, a * .7, 3 / s);
  ctx.restore();
};

// 1 · Temido antes que amado: la balanza entre el corazón y la espada duda y termina cargándose a la espada.
G.f158_temido = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), rem = d * .6, carga = eio(P_(u, rem, rem + .6)), duda = Math.sin(u * 3.2) * .12 * (1 - carga), ang = duda + carga * .26;
  // el poste y la base
  linea(0, -150, 0, 190, a, 6); linea(-90, 200, 90, 200, a, 6); f158_corona(0, -180, .9, a * ap(u, .2), .15 + .1 * Math.sin(u * 3));
  // el brazo que se inclina
  const L = 200, lx = -Math.cos(ang) * L, ly = -150 - Math.sin(ang) * L, rx = Math.cos(ang) * L, ry = -150 + Math.sin(ang) * L;
  linea(lx, ly, rx, ry, a, 6); disco(0, -150, 9, a);
  const plato = (x, y) => { linea(x, y, x - 60, y + 110, a * .6, 2.5); linea(x, y, x + 60, y + 110, a * .6, 2.5); ctx.beginPath(); ctx.moveTo(x - 75, y + 110); ctx.quadraticCurveTo(x, y + 150, x + 75, y + 110); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); };
  plato(lx, ly); plato(rx, ry);
  f158_corazon(lx, ly + 75, 1.05 * (1 + .05 * Math.sin(u * 6)), a * ap(u, .3), .3);
  f158_espada(rx, ry + 52, 1.0, a * ap(u, .45));
  // remate: la palomita del lado seguro
  palomita(rx + 70, ry + 10, 20, P_(u, rem + .5, rem + .85), a, 6);
  if (carga > .9) aro(rx, ry + 60, 80 + 20 * cic_(u, 1), a * .5 * (1 - cic_(u, 1)), 3);
  } finally { ctx.restore(); }
};

// 2 · El zorro y el león: el león cae en la trampa y el zorro no puede con los lobos; en el remate se cruzan: el zorro ve la trampa y el león espanta a los lobos.
G.f158_zorro = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), cruza = eio(P_(u, m, m + .6)), ruge = cruza * (.6 + .4 * Math.abs(Math.sin(u * 8)));
  const LX = -130, LY = -100, ZX = 130, ZY = -110, TX = -130, TY = 150, WX = 120, WY = 160;
  f158_leon_(LX, LY, 1.05, a, ruge); f158_zorro_(ZX, ZY, 1.1, a * ap(u, .15));
  // la trampa abajo del león: se cierra y lo marca
  const cierra = eio(P_(u, .4, .75)) * (1 - cruza);
  ctx.save(); ctx.translate(TX, TY); linea(-80, 30, 80, 30, a, 5);
  const ab = lerp(70, 8, cierra); trazo([[-ab - 50, 30], [-ab, -30], [-ab + 10, 30]], 1, a, 4); trazo([[ab + 50, 30], [ab, -30], [ab - 10, 30]], 1, a, 4);
  for (let k = 0; k < 4; k++) { linea(-ab - 40 + k * 12, 10 - k * 8, -ab - 30 + k * 12, 0 - k * 8, a * .7, 3); linea(ab + 40 - k * 12, 10 - k * 8, ab + 30 - k * 12, 0 - k * 8, a * .7, 3); }
  mono_('TRAMPA', 0, 70, a * ap(u, .3), 22); ctx.restore();
  // los lobos abajo del zorro: se acercan y luego huyen
  const acerca = eio(P_(u, .5, m * .9)), huye = eio(P_(u, m + .3, d * .95));
  for (let i = 0; i < 2; i++) { const x = WX + (i ? 55 : -40) + lerp(60, 0, acerca) + huye * 160, y = WY - (i ? 20 : -5);
    ctx.save(); ctx.translate(x, y); ctx.scale(.62, .62); f158_zorro_(0, 0, 1, a * (1 - huye * .7), .45); ctx.restore(); }
  mono_('LOBOS', WX, WY + 70, a * ap(u, .3), 22);
  // antes del remate: cada uno pierde contra lo suyo
  tache(LX + 95, LY + 60, 20, P_(u, .75, 1.05) * (1 - cruza), a, 7); tache(ZX + 95, ZY + 60, 20, P_(u, m * .9 - .3, m * .9) * (1 - cruza), a, 7);
  // remate: las líneas se cruzan
  if (cruza > 0) {
    ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; linea(ZX - 30, ZY + 10, lerp(ZX - 30, TX + 40, cruza), lerp(ZY + 10, TY - 30, cruza), a, 3.5, [10, 10]); ctx.restore();
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1.6, k / 3), cx = lerp(LX + 40, WX - 40, q * cruza), cy = lerp(LY + 50, WY - 40, q * cruza); aro(cx, cy, 26 + q * 30, a * (1 - q) * cruza, 4, -.2 + Math.atan2(WY - LY, WX - LX) - .8, Math.atan2(WY - LY, WX - LX) + .8); }
    palomita(TX + 100, TY - 55, 18, P_(u, m + .5, m + .8), a, 6); palomita(WX - 110, WY - 70, 18, P_(u, m + .7, m + 1), a, 6);
  }
  } finally { ctx.restore(); }
};

// 3 · La fortuna es un río: la crecida pasa por encima de todo; en la calma se levanta el dique ladrillo por ladrillo y la siguiente crecida se queda del otro lado.
G.f158_rio = (u, d) => {
  ctx.save(); ctx.scale(1.35, 1.35); ctx.translate(0, -40); try {
  const a = ap(u, .08), crece = eio(P_(u, d * .08, d * .38)), baja = eio(P_(u, d * .4, d * .5)), dique = P_(u, d * .5, d * .82), sube2 = eio(P_(u, d * .8, d * .96));
  const base = 180, wx = -10, W = 200;
  linea(-W, base, W, base, a * .6, 4);
  // nivel del agua: crece y se desborda, baja en la calma y vuelve a subir contra el dique
  const lvl = lerp(25, 200, crece) * (1 - baja * .85) + sube2 * 170, waveA = 5 + 9 * crece * (1 - baja) + 7 * sube2;
  const limite = dique > .02 ? wx + W : 2 * W;
  ctx.save(); ctx.beginPath(); ctx.rect(-W, -200, limite, base + 200); ctx.clip();
  const pts = []; for (let i = 0; i <= 40; i++) { const x = -W + i * 10; pts.push([x, base - lvl + Math.sin(x / 22 + u * 4) * waveA]); }
  ctx.beginPath(); ctx.moveTo(-W, base); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W, base); ctx.closePath(); ctx.fillStyle = fg(.16 * a); ctx.fill(); trazo(pts, 1, a, 4);
  ctx.restore();
  // flechas de la corriente
  for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3), y = base - 30 - k * 40; if (base - lvl < y - 10) flecha(lerp(-W + 10, limite - W - 40, q), y, lerp(-W + 50, limite - W, q), y, 1, a * .45 * (1 - q), 3); }
  // el dique: ladrillos que caen y se apilan
  const N = 9, puestos = dique * N; for (let i = 0; i < N; i++) { const q = clamp(puestos - i); if (q <= 0) continue; const y = base - 22 - i * 22 - (1 - eo(q)) * 50;
    rr(wx, y, 46, 20, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a * q); ctx.fill(); ctx.strokeStyle = fg(a * q); ctx.lineWidth = 3.5; ctx.stroke(); }
  // la casa del otro lado
  const hx = 130, hy = base, bajo = crece * (1 - baja) > .6 ? Math.sin(u * 6) * 3 : 0;
  ctx.save(); ctx.translate(0, bajo); trazo([[hx - 45, hy], [hx - 45, hy - 65], [hx, hy - 105], [hx + 45, hy - 65], [hx + 45, hy], [hx - 45, hy]], 1, a, 4.5); rr(hx - 13, hy - 40, 26, 40, 4); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke(); ctx.restore();
  tache(hx, hy - 150, 20, P_(u, d * .3, d * .38) * (1 - baja), a, 7);
  // salpicaduras contra el dique y la palomita
  if (sube2 > .3) for (let k = 0; k < 6; k++) { const q = cic_(u, 1.8, k / 6); disco(wx - 8 - q * 45, base - lvl - 8 - Math.sin(q * Math.PI) * 45, 4.5, a * (1 - q)); }
  palomita(hx, hy - 150, 20, P_(u, d * .9, d * .98), a, 6);
  } finally { ctx.restore(); }
};

// 4 · El daño, de una vez: arriba, un solo golpe y se acabó; abajo, gota a gota, el vaso se va llenando.
G.f158_dano = (u, d) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .08), y1 = -130, y2 = 90, cae = ei(P_(u, .3, .55)), golpe = cae >= 1;
  mono_('LO MALO', -130, y1 - 40, a * ap(u, .15), 24); mono_('LO BUENO', -130, y2 - 40, a * ap(u, .3), 24);
  // arriba: el bloque cae una sola vez
  linea(-20, y1 + 50, 200, y1 + 50, a * .5, 3);
  const by = lerp(y1 - 70, y1 - 15, cae), aplasta = golpe ? 1 - .12 * Math.exp(-(u - .55) * 8) : 1;
  ctx.save(); ctx.translate(90, y1 + 50); ctx.scale(1 / aplasta, aplasta); rr(-60, by - y1 - 50 - 15, 120, 65, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .1)); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  mono_('×1', 90, by + 18, a * ap(u, .5), 26);
  if (golpe) for (let k = 0; k < 6; k++) { const q = P_(u, .55, 1.1), an = Math.PI + k / 5 * Math.PI; linea(90 + Math.cos(an) * (75 + q * 40), y1 + 45 + Math.sin(an) * 20 * q, 90 + Math.cos(an) * (95 + q * 55), y1 + 45 + Math.sin(an) * 30 * q, a * (1 - q), 4); }
  linea(-200, -20, 200, -20, a * .25, 2, [8, 10]);
  // abajo: las gotas, una por una, y el vaso que se llena
  const vx = 90, vb = y2 + 115, top = y2 + 15, n = Math.floor(Math.max(0, u - .6) / .38), f = (Math.max(0, u - .6) % .38) / .38, lv = eio(P_(u, .6, d * .98));
  rr(vx - 22, y2 - 45, 44, 20, 6); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  if (u > .6) disco(vx, lerp(y2 - 18, lerp(vb, top + 10, lv), ei(f)), 8, a);
  ctx.save(); ctx.beginPath(); ctx.moveTo(vx - 55, top); ctx.lineTo(vx - 44, vb); ctx.lineTo(vx + 44, vb); ctx.lineTo(vx + 55, top); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); ctx.closePath(); ctx.clip();
  const ly = lerp(vb, top + 10, lv); ctx.fillStyle = fg(.35 * a); ctx.fillRect(vx - 70, ly + Math.sin(u * 5) * 2, 140, vb - ly + 10); ctx.restore();
  mono_('×' + (n + 1), vx + 105, y2 + 75, a * ap(u, .8), 26);
  } finally { ctx.restore(); }
};

// 5 · Lo nuevo tiene enemigos: a la idea nueva la empujan fuerte los del orden viejo; quienes ganan con ella la cuidan a medias.
G.f158_nuevo = (u, d) => {
  ctx.save(); ctx.scale(1.22, 1.22); ctx.translate(0, -20); try {
  const a = ap(u, .08), ataca = eio(P_(u, .4, d * .55)), medias = ap(u, d * .55, .4), base = 210;
  foco(0, -40 + Math.sin(u * 2) * 4 - ataca * Math.sin(u * 14) * 4, 2.3, a, .6 + .4 * Math.abs(Math.sin(u * 3)));
  mono_('NUEVO', 0, 70, a * ap(u, .2), 24);
  // los del orden viejo empujan con flechas gruesas
  for (let i = 0; i < 3; i++) { const x = -215 + i * 40, y = base; monito(x, y, { s: .95, a, inc: .25 * ataca, brazos: -.2 });
    const k = (u * 1.6 + i * .33) % 1; flecha(-170, -110 + i * 60, lerp(-170, -80, eo(k)), -110 + i * 60 + lerp(0, 25 - i * 25, eo(k)) , 1, a * ataca * (1 - k * .5), 6); }
  mono_('VIEJO', -175, base + 36, a * ap(u, .3), 22);
  // los de lo nuevo: punteados y con el escudo a la mitad
  for (let i = 0; i < 3; i++) { const x = 135 + i * 40; ctx.save(); ctx.setLineDash([6, 7]); monito(x, base, { s: .95, a: a * .7 }); ctx.restore(); }
  if (medias > 0) { const sx = 140, sy = -50; ctx.save(); ctx.translate(sx, sy); ctx.scale(medias, medias); ctx.beginPath(); ctx.moveTo(-45, -55); ctx.lineTo(45, -55); ctx.lineTo(45, 5); ctx.quadraticCurveTo(45, 50, 0, 70); ctx.quadraticCurveTo(-45, 50, -45, 5); ctx.closePath(); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.stroke(); ctx.setLineDash([]); ctx.clip(); const h = 125 * (.5 + .04 * Math.sin(u * 4)); ctx.fillStyle = fg(.35 * a); ctx.fillRect(-50, 70 - h, 100, h); ctx.restore(); mono_('50%', sx, sy + 105, a * medias, 26); }
  mono_('NUEVO', 175, base + 36, a * ap(u, .3) * .7, 22);
  } finally { ctx.restore(); }
};

// 6 · Huye de los aduladores: máscaras sonrientes dan vueltas alrededor del que manda; llega quien dice la verdad y se dispersan.
G.f158_aduladores = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .55, verdad = eio(P_(u, rem, rem + .6));
  // el que manda: cabeza con corona; frunce el ceño y luego se calma
  disco(0, 10, 62, 1, bg(1)); aro(0, 10, 62, a, 5); f158_corona(0, -70, 1.05, a, .25);
  disco(-22, 0, 6, a); disco(22, 0, 6, a); const boca = lerp(-1, 1, verdad); ctx.save(); ctx.beginPath(); ctx.moveTo(-22, 36); ctx.quadraticCurveTo(0, 36 + 14 * boca, 22, 36); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // las máscaras que giran y le dicen cosas bonitas
  const N = 5; for (let i = 0; i < N; i++) { const an = i / N * TAU_ + u * .9, R = lerp(185, 330, verdad), x = Math.cos(an) * R, y = 10 + Math.sin(an) * R * .82, al = a * ap(u, .15 + i * .08) * (1 - verdad);
    if (al <= .003) continue; ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.ellipse(0, 0, 34, 40, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
    aro(-12, -6, 7, al, 3, Math.PI + .3, -.3); aro(12, -6, 7, al, 3, Math.PI + .3, -.3); aro(0, 8, 16, al, 4, .3, Math.PI - .3); ctx.restore();
    const q = cic_(u, 1.3, i / N); T('+', lerp(x, x * .55, q), lerp(y, 10 + (y - 10) * .55, q), { z: 34, w: 800, a: al * (1 - q) }); }
  // quien dice la verdad: entra de abajo con un «!»
  const vx = lerp(-330, -150, verdad); if (verdad > 0) { monito(vx, 200, { s: 1.1, a: a * verdad, brazos: .2 }); rr(vx + 25, 40, 70, 56, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * verdad); ctx.lineWidth = 4; ctx.stroke(); T('!', vx + 60, 68, { z: 40, w: 800, a: a * verdad });
    palomita(110, -10, 18, P_(u, rem + .5, rem + .8), a, 6); }
  } finally { ctx.restore(); }
};

// 7 · Padre y patrimonio: pasan las hojas del calendario; la lápida se borra del recuerdo, la casa sigue encendida.
G.f158_patrimonio = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), olvida = eio(P_(u, d * .35, d * .78));
  // el calendario que pasa hojas
  const cx = 0, cy = -150, n = Math.floor(u * 3), f = (u * 3) % 1;
  rr(cx - 70, cy - 60, 140, 120, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(cx - 70, cy - 25, cx + 70, cy - 25, a, 4);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) disco(cx - 48 + c * 24, cy + r * 22 - 4, 4, a * .5);
  const hoja = eio(clamp(f / .5)); if (hoja < 1) { ctx.save(); ctx.translate(cx, cy - 25); ctx.scale(1, 1 - hoja); rr(-70, 0, 140, 85, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  linea(cx - 40, cy - 72, cx - 40, cy - 48, a, 5); linea(cx + 40, cy - 72, cx + 40, cy - 48, a, 5);
  // izquierda: la lápida que se desvanece en partículas
  const lx = -150, ly = 160; ctx.save(); ctx.setLineDash(olvida > .02 ? [lerp(40, 4, olvida), lerp(0, 14, olvida)] : []);
  ctx.beginPath(); ctx.moveTo(lx - 55, ly); ctx.lineTo(lx - 55, ly - 110); ctx.arc(lx, ly - 110, 55, Math.PI, 0); ctx.lineTo(lx + 55, ly); ctx.strokeStyle = fg(a * lerp(1, .25, olvida)); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  linea(lx - 25, ly - 110, lx + 25, ly - 110, a * (1 - olvida) * .8, 4); linea(lx - 25, ly - 80, lx + 25, ly - 80, a * (1 - olvida) * .8, 4); linea(lx - 85, ly, lx + 85, ly, a * .5, 3);
  for (let k = 0; k < 10; k++) { const q = cic_(u, .7, hash(k, 2)), x = lx + (hash(k, 1) - .5) * 110 + q * 30, y = ly - 30 - hash(k, 3) * 120 - q * 90; disco(x, y, 3.5, a * olvida * (1 - q)); }
  // derecha: la casa que no se olvida
  const hx = 150, hy = 160, br = .2 + .15 * Math.sin(u * 3) + .2 * olvida;
  ctx.beginPath(); ctx.moveTo(hx - 70, hy); ctx.lineTo(hx - 70, hy - 95); ctx.lineTo(hx, hy - 160); ctx.lineTo(hx + 70, hy - 95); ctx.lineTo(hx + 70, hy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(br * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  rr(hx - 18, hy - 60, 36, 60, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); rr(hx + 28, hy - 82, 26, 26, 4); ctx.stroke();
  linea(hx - 95, hy, hx + 95, hy, a * .5, 3);
  if (olvida > .6) aro(hx, hy - 75, 115 + 25 * cic_(u, 1), a * .45 * (1 - cic_(u, 1)), 3);
  mono_('PADRE', lx, hy + 38, a * ap(u, .3) * lerp(1, .35, olvida), 24); mono_('PATRIMONIO', hx, hy + 38, a * ap(u, .4), 24);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f158_temido: [['latido', .2, .3], ['metal', .6, .35], ['acierto', .72, .3]],
  f158_zorro: [['cierre_metal', .2, .35], ['pasos', .35, .25], ['golpe_grave', 'm', .35]],
  f158_rio: [['viento', .1, .3], ['golpe', .5, .3], ['burbujas', .82, .35]],
  f158_dano: [['golpe_grave', .12, .4], ['burbujas', .4, .25]],
  f158_nuevo: [['encendido', .05, .3], ['viento', .2, .3], ['subida', .55, .3]],
  f158_aduladores: [['campanilla', .1, .3], ['ojo', .55, .35]],
  f158_patrimonio: [['pagina', .1, .3], ['pagina', .4, .25], ['descenso', .6, .3]],
});
