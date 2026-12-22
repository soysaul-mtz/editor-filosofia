// Gráficos de «6 trucos de tu mente con el dinero» (serie filosofía, bloque C, f171).

// billete de línea centrado en (x, y)
const f171_billete = (x, y, s, al, giro = 0, relleno = 0) => { if (al <= .003 || s <= .02) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(s, s);
  rr(-48, -26, 96, 52, 6); ctx.fillStyle = bg(1); ctx.fill(); if (relleno) { ctx.fillStyle = fg(relleno * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 3.5 / s; ctx.stroke();
  aro(0, 0, 14, al, 3 / s); T('$', 0, 1, { z: 20, w: 800, a: al }); rr(-42, -20, 84, 40, 4); ctx.strokeStyle = fg(al * .4); ctx.lineWidth = 1.5 / s; ctx.stroke(); ctx.restore(); };
// frasco de línea con boca arriba
const f171_frasco = (x, y, w, h, al) => { ctx.save(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 + 14, y - h / 2); ctx.lineTo(x - w / 2 + 14, y - h / 2 + 18); ctx.quadraticCurveTo(x - w / 2, y - h / 2 + 26, x - w / 2, y - h / 2 + 50); ctx.lineTo(x - w / 2, y + h / 2 - 14); ctx.quadraticCurveTo(x - w / 2, y + h / 2, x - w / 2 + 14, y + h / 2); ctx.lineTo(x + w / 2 - 14, y + h / 2); ctx.quadraticCurveTo(x + w / 2, y + h / 2, x + w / 2, y + h / 2 - 14); ctx.lineTo(x + w / 2, y - h / 2 + 50); ctx.quadraticCurveTo(x + w / 2, y - h / 2 + 26, x + w / 2 - 14, y - h / 2 + 18); ctx.lineTo(x + w / 2 - 14, y - h / 2); ctx.stroke();
  linea(x - w / 2 + 8, y - h / 2, x + w / 2 - 8, y - h / 2, al, 6); ctx.restore(); };

// taza de línea
const f171_taza = (x, y, s, al, brillo = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-55, -60); ctx.lineTo(-45, 55); ctx.quadraticCurveTo(-44, 66, -32, 66); ctx.lineTo(32, 66); ctx.quadraticCurveTo(44, 66, 45, 55); ctx.lineTo(55, -60); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); if (brillo) { ctx.fillStyle = fg(brillo * .25 * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 5 / s; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -60, 55, 10, 0, 0, TAU_); ctx.stroke(); ctx.beginPath(); ctx.arc(62, 0, 26, -1.3, 1.3); ctx.lineWidth = 6 / s; ctx.stroke(); ctx.restore(); };

// 2 · Efecto dotación: la taza se vuelve «TUYA» y brilla; en la segunda frase, dos barras: lo que pide el dueño es más del doble.
G.f171_dotacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .08), tuya = ap(u, m * .45, .35), baja = eio(P_(u, m - .2, m + .3)), ty = lerp(-30, -130, baja), ts = lerp(1.6, 1.05, baja);
  // vapor
  for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3), x = -25 + k * 25; trazo([[x, ty - 70 * ts - q * 60], [x + 10, ty - 85 * ts - q * 60], [x, ty - 100 * ts - q * 60]], 1, a * Math.sin(q * Math.PI) * .6, 3); }
  f171_taza(0, ty, ts, a, tuya * (.8 + .2 * Math.sin(u * 5)));
  for (let k = 0; k < 10; k++) { const an = k / 10 * TAU_ + u * .8, r0 = 120 * ts, r1 = 140 * ts; linea(Math.cos(an) * r0, ty + Math.sin(an) * r0, Math.cos(an) * r1, ty + Math.sin(an) * r1, a * tuya * (1 - baja * .6) * .6, 3); }
  // la etiqueta «TUYA»
  const et = rebote(u, m * .45, .35); if (et > 0) { ctx.save(); ctx.translate(lerp(150, 120, baja), ty + lerp(30, -10, baja)); ctx.scale(et, et); ctx.rotate(.15); rr(-58, -24, 116, 48, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); disco(-42, 0, 6, a); mono_('TUYA', 10, 1, a, 24); ctx.restore(); }
  // las barras
  const b1 = 70 * eo(P_(u, m + .1, m + .6)), b2 = 165 * eo(P_(u, m + .4, m + 1.1)), yb = 200;
  if (b1 > 2) { rr(-150, yb - b1, 90, b1, 8); ctx.fillStyle = fg(.3 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  if (b2 > 2) { rr(60, yb - b2, 90, b2, 8); ctx.fillStyle = fg(.6 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  linea(-200, yb, 200, yb, a * baja * .6, 3);
  mono_('COMPRADOR', -105, yb + 32, a * ap(u, m + .1), 22); mono_('DUEÑO', 105, yb + 32, a * ap(u, m + .4), 22);
  T('×2', 0, yb - 120, { z: 52, w: 800, a: a * ap(u, m + 1.1) * (.75 + .25 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

// 3 · Descuento hiperbólico: HOY 100 contra MAÑANA 110 → eliges hoy. Luego DÍA 30 contra DÍA 31 → ahí sí esperas.
G.f171_descuento = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08);
  const fila = (y, t1, t2, q, elige, t0) => { if (q <= 0) return;
    const cal = (x, s, txt, num) => { ctx.save(); ctx.translate(x, y); rr(-90, -78, 180, 156, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * q); ctx.lineWidth = 4; ctx.stroke(); linea(-90, -40, 90, -40, a * q, 4); for (const k of [-45, 45]) linea(k, -90, k, -66, a * q, 5);
      mono_(txt, 0, -58, a * q, 22); T('$' + num, 0, 20, { z: 46, w: 800, a: a * q }); ctx.restore(); };
    cal(-110, 1, t1, 100); cal(110, 1, t2, 110);
    const ex = elige ? 110 : -110, pe = P_(u, t0, t0 + .35); if (pe > 0) { aro(ex, y, 112 + 5 * Math.sin(u * 5), a * .6, 3); palomita(ex + 62, y + 52, 20, pe, a, 7); }
    for (let k = 0; k < 2; k++) { const qq = cic_(u, 1.2, k / 2); flecha(-12 + qq * 10, y, 12 + qq * 10, y, 1, a * q * .35 * (1 - qq), 3); } };
  const f1 = ap(u, .1), baja = eio(P_(u, m - .1, m + .3));
  fila(lerp(-10, -120, baja), 'HOY', 'MAÑANA', f1 * lerp(1, .5, baja), false, m * .65);
  fila(110, 'DÍA 30', 'DÍA 31', ap(u, m), true, m + .7);
  } finally { ctx.restore(); }
};

// 4 · Dolor de pagar: el billete sale de la cartera y el pulso salta; la tarjeta pasa y la línea casi no se mueve… y del lado de la tarjeta se juntan bolsas.
G.f171_dolor = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), mx = m;
  // pulso de cada lado
  const pulsoL = (x0, amp) => { const pts = []; for (let i = 0; i <= 50; i++) { const x = i / 50, ph = (x * 3 - u * 1.4) % 1, yy = ((ph % 1) + 1) % 1; const pico = yy > .45 && yy < .55 ? Math.sin((yy - .45) / .1 * Math.PI * 2) * amp : 0; pts.push([x0 - 100 + x * 200, -140 - pico]); } trazo(pts, eo(P_(u, .1, .5)), a, 4); };
  pulsoL(-120, lerp(10, 60, ap(u, .5, .5))); pulsoL(120, 6);
  mono_('¡AY!', -120, -198, a * ap(u, .7) * (.6 + .4 * Math.sin(u * 7)), 26);
  // la cartera y el billete
  const sube = eio(P_(u, .3, mx * .6));
  f171_billete(-120, lerp(40, -40, sube) + Math.sin(u * 30) * 2 * sube, 1.3, a, 0);
  rr(-200, 10, 160, 110, 14); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-200, 45, -40, 45, a * .6, 3); disco(-60, 70, 7, a);
  // la terminal y la tarjeta
  rr(55, 20, 130, 110, 12); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); rr(75, 40, 90, 34, 5); ctx.lineWidth = 3; ctx.stroke();
  const pasa = cic_(u, .55), ty = lerp(-60, 30, pasa);
  rr(70, ty - 34, 100, 64, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ap(u, .3)); ctx.lineWidth = 4; ctx.stroke(); linea(70, ty - 16, 170, ty - 16, a * ap(u, .3), 6); rr(82, ty + 2, 22, 16, 3); ctx.lineWidth = 2.5; ctx.stroke();
  // bolsas que se juntan
  for (let k = 0; k < 4; k++) { const s = rebote(u, m + .1 + k * .2, .3); if (s <= 0) continue; const bx = 50 + k * 50 + (k % 2) * 6, by = 200; ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
    rr(-22, -44, 44, 50, 4); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); aro(0, -44, 11, a, 3.5, Math.PI, TAU_); ctx.restore(); }
  T('+', 0, 165, { z: 52, w: 800, a: a * ap(u, m + .1) * (.7 + .3 * Math.sin(u * 6)) });
  } finally { ctx.restore(); }
};

// cubeta de palomitas
const f171_cubeta = (x, base, s, al, ilum = 0) => { if (al <= .003) return; const w = 70 * s, h = 120 * s, wb = 52 * s; ctx.save(); ctx.lineJoin = 'round';
  for (let k = 0; k < 7; k++) { const px = x - w + 6 * s + k * (2 * w - 12 * s) / 6, py = base - h - 8 * s - (k % 2) * 10 * s; disco(px, py, 16 * s, 1, bg(1)); aro(px, py, 16 * s, al, 3.5); }
  ctx.beginPath(); ctx.moveTo(x - w, base - h); ctx.lineTo(x + w, base - h); ctx.lineTo(x + wb, base); ctx.lineTo(x - wb, base); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); if (ilum) { ctx.fillStyle = fg(ilum * .25 * al); ctx.fill(); } ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.stroke();
  for (let k = -1; k <= 1; k++) linea(x + k * w * .45, base - h + 6, x + k * wb * .45, base - 6, al * .45, 3); ctx.restore(); };

// 5 · Efecto señuelo: chica, mediana y grande; la mediana cuesta casi lo que la grande… te llevas la grande, y la mediana queda marcada como SEÑUELO.
G.f171_senuelo = (u, d, m) => {
  ctx.save(); ctx.scale(1.08, 1.08); try {
  const a = ap(u, .08), base = 130, elige = ap(u, m * .75), marca = ap(u, m, .35);
  const C = [[-175, .7, 50], [-5, .95, 85], [180, 1.2, 90]];
  C.forEach(([x, s, p], i) => { const r = rebote(u, .1 + i * .12, .35); if (r <= 0) return; const big = i === 2 ? 1 + .08 * elige * Math.sin(u * 6) : 1, al = a * (i === 1 ? lerp(1, .45, marca) : 1);
    ctx.save(); ctx.translate(x, base); ctx.scale(r * big, r * big); f171_cubeta(0, 0, s, al, i === 2 ? elige : 0); ctx.restore();
    T('$' + p, x, base + 48, { z: 40, w: 800, a: al * ap(u, .4 + i * .12) }); });
  // la grande elegida
  palomita(180, -165, 30, P_(u, m * .75, m * .75 + .35), a, 9);
  for (let k = 0; k < 8; k++) { const an = k / 8 * TAU_ + u; linea(180 + Math.cos(an) * 128, base - 80 + Math.sin(an) * 128, 180 + Math.cos(an) * 142, base - 80 + Math.sin(an) * 142, a * elige * .5, 3); }
  // el señuelo
  if (marca > 0) { rr(-90, base - 210, 170, 290, 18); ctx.strokeStyle = fg(a * marca); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; ctx.stroke(); ctx.setLineDash([]); }
  mono_('SEÑUELO', -5, base + 105, a * marca, 26);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f171_dotacion: [['chispa', .3, .3], ['subida', 'm', .3], ['pop', .85, .3]],
  f171_descuento: [['pagina', .1, .3], ['clic', .4, .3], ['acierto', 'm', .3]],
  f171_dolor: [['latido', .15, .35], ['escaner', .3, .25], ['pop', 'm', .3]],
  f171_senuelo: [['pop', .05, .3], ['acierto', .45, .3], ['sello', 'm', .35]],
});

// etiqueta de precio colgando de un hilo; resalta el primer número
const f171_etiqueta = (x, y, txt, al, resalta, giro = 0) => { if (al <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro);
  linea(0, -95, 0, -55, al * .6, 2.5); ctx.beginPath(); ctx.moveTo(-95, -55); ctx.lineTo(95, -55); ctx.lineTo(95, 55); ctx.lineTo(-95, 55); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); aro(0, -38, 7, al, 3);
  const z = 58; ctx.save(); ctx.font = fuente({ z, w: 800 }); const mide = c => ctx.measureText(c).width, w0 = mide('$' + txt); ctx.restore(); let xx = -w0 / 2;
  ['$', ...txt].forEach((c, i) => { ctx.save(); ctx.font = fuente({ z, w: 800 }); const wc = ctx.measureText(c).width; ctx.restore(); const on = i === 1; T(c, xx + wc / 2, 10, { z, w: 800, a: al * (on ? 1 : lerp(1, .3, resalta)) }); if (on && resalta > 0) { linea(xx + 2, 46, xx + 2 + (wc - 4) * eo(resalta), 46, al, 6); } xx += wc; });
  ctx.restore(); };

// 1 · Precios con 99: dos etiquetas, $199 y $200; la mente se queda con el primer número (1 contra 2) y abajo lo que se siente: una barra mucho más corta.
G.f171_precio99 = (u, d) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .08), rem = d * .55, res = ap(u, d * .3, .4), cmp = eio(P_(u, rem, rem + .5));
  f171_etiqueta(-115, -95, '199', a * ap(u, .1), res, .05 * Math.sin(u * 2));
  f171_etiqueta(115, -95, '200', a * ap(u, .25), res, .05 * Math.sin(u * 2 + 1.5));
  // el ojo que lee de izquierda a derecha y se queda en el primer número
  const lee = P_(u, .4, d * .3); if (lee > 0 && lee < 1) for (const x0 of [-115, 115]) { const x = x0 - 70 + lee * 140; linea(x, -145, x, -35, a * .7 * Math.sin(lee * Math.PI), 3); }
  // lo que se siente
  const yb = 90, L1 = 150 * cmp, L2 = 300 * cmp;
  mono_('SE SIENTE', 0, yb - 42, a * ap(u, rem), 22);
  if (L1 > 2) { rr(-215, yb - 14, L1, 28, 14); ctx.fillStyle = fg(.55 * a); ctx.fill(); } mono_('199', -215 + L1 + 34, yb, a * cmp, 22);
  if (L2 > 2) { rr(-215, yb + 36, L2, 28, 14); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke(); } mono_('200', -215 + L2 + 34, yb + 50, a * cmp, 22);
  mono_('DIFERENCIA REAL: $1', 0, yb + 112, a * ap(u, rem + .5) * (.7 + .3 * Math.sin(u * 4)), 22);
  } finally { ctx.restore(); }
};

// billete con su número
const f171_billeteN = (x, y, s, al, n, giro = 0) => { if (al <= .003 || s <= .02) return; ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(s, s);
  rr(-60, -32, 120, 64, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.08 * al); ctx.fill(); ctx.strokeStyle = fg(al); ctx.lineWidth = 4 / s; ctx.stroke(); rr(-53, -25, 106, 50, 4); ctx.strokeStyle = fg(al * .4); ctx.lineWidth = 1.5 / s; ctx.stroke();
  T(String(n), 0, 2, { z: 30, w: 800, a: al }); ctx.restore(); };

// 6 · El billete grande: un billete de 500 se queda quieto (con su candado); los cinco de 100 se van volando uno tras otro.
G.f171_billete = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .08), rem = d * .5;
  // el de 500
  const bs = rebote(u, .1, .35); f171_billeteN(-120, 20, 1.55 * Math.max(.01, bs) * (1 + .03 * Math.sin(u * 3)), a, 500, -.05);
  const ca = ap(u, d * .3, .3); if (ca > 0) { const cx = -120, cy = 110; rr(cx - 26, cy - 10, 52, 42, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * ca); ctx.lineWidth = 5; ctx.stroke(); aro(cx, cy - 10, 17, a * ca, 5, Math.PI, TAU_); linea(cx - 17, cy - 10, cx - 17, cy - 2, a * ca, 5); linea(cx + 17, cy - 10, cx + 17, cy - 2, a * ca, 5); disco(cx, cy + 10, 5, a * ca); }
  mono_('= 500', -120, 175, a * ap(u, .4), 24);
  // los cinco de 100
  for (let i = 0; i < 5; i++) { const t0 = rem + i * (d * .42) / 5, q = P_(u, t0, t0 + .9), s = rebote(u, .2 + i * .07, .3); if (s <= 0 || q >= 1) continue;
    const x = 120 + (i - 2) * 8 + q * (40 + 60 * hash(i, 1, 1)) + Math.sin(q * 7 + i) * 30 * q, y = 80 - i * 34 - q * 200, gi = (i % 2 ? .08 : -.06) + q * Math.sin(i + u * 3) * .8;
    f171_billeteN(x, y, 1.05 * s, a * (1 - q), 100, gi); }
  mono_('5 × 100', 120, 175, a * ap(u, .5), 24);
  T('?', 120, -40, { z: 60, w: 800, a: a * ap(u, d * .9) * (.7 + .3 * Math.sin(u * 5)) });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f171_precio99: [['escaner', .15, .25], ['clic', .3, .3], ['descenso', .55, .3]],
  f171_billete: [['papel', .1, .3], ['cierre_metal', .3, .3], ['viento', .5, .3]],
});
