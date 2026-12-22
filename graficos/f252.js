// Gráficos de «6 frases famosas que nunca dijeron» (serie filosofía, bloque D, 12 dic 2026).

const f252_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
// etiqueta con marco (nombre al que se le atribuye la frase)
const f252_tag = (s, x, y, al, z = 26) => { if (al <= .003) return; const w = ancho(s, { f: 'mono', z, w: 700, ls: 3 }) + 36; rr(x - w / 2, y - z * .9, w, z * 1.8, 10); ctx.fillStyle = bg(.9 * al); ctx.fill(); f252_tr(al * .9, 3); mono_(s, x, y + 1, al, z); return w; };

// 1 · Voltaire: uno habla (su globo se mueve) y otro se planta delante con un escudo; las piedras que llegan rebotan. En m la etiqueta «VOLTAIRE» se tacha y entra «E. HALL · 1906».
G.f252_voltaire = (u, d, m) => {
  ctx.save(); ctx.translate(0, -6); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), GY = 200, cambio = ap(u, m, .35), escudo = eo(P_(u, .3, .8));
  linea(-250, GY, 250, GY, a * .45, 3);
  // el que habla
  monito(-150, GY, { s: 1.6, a, brazos: .3 + .25 * Math.sin(u * 5) });
  { const bx = -130, by = -60, w = 170, h = 96; rr(bx - w / 2, by - h / 2, w, h, 26); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(a, 4);
    ctx.beginPath(); ctx.moveTo(bx - 40, by + h / 2 - 2); ctx.lineTo(bx - 55, by + h / 2 + 36); ctx.lineTo(bx - 10, by + h / 2 - 2); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(a, 4); rr(bx - 39, by + h / 2 - 6, 28, 8, 2); ctx.fillStyle = bg(1); ctx.fill();
    for (let k = 0; k < 3; k++) { const q = .55 + .45 * Math.sin(u * 7 + k * 1.9); linea(bx - 55, by - 22 + k * 22, bx - 55 + 110 * q, by - 22 + k * 22, a * .7, 4); } }
  // el que defiende, con su escudo
  const DX = 40; monito(DX, GY, { s: 1.6, a, brazos: .5 });
  { const sx = lerp(DX + 10, DX + 70, escudo), sy = GY - 85, h = 1 + .03 * Math.sin(u * 3); ctx.save(); ctx.translate(sx, sy); ctx.scale(h, h);
    ctx.beginPath(); ctx.moveTo(-45, -60); ctx.lineTo(45, -60); ctx.lineTo(45, 0); ctx.quadraticCurveTo(45, 50, 0, 75); ctx.quadraticCurveTo(-45, 50, -45, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); f252_tr(a * escudo, 5);
    linea(0, -48, 0, 60, a * escudo * .6, 3); linea(-34, -10, 34, -10, a * escudo * .6, 3); ctx.restore(); }
  // piedras que llegan y rebotan en el escudo
  for (let k = 0; k < 4; k++) { const q = cic_(u, .55, k / 4), ix = DX + 115, iy = GY - 110 + (k % 2) * 40;
    let x, y; if (q < .5) { const p = q / .5; x = lerp(290, ix, p); y = lerp(iy - 70, iy, p); } else { const p = (q - .5) / .5; x = ix + p * 120; y = iy - 60 * Math.sin(p * Math.PI) + p * 90; }
    const al = escudo * a * (q < .5 ? 1 : 1 - (q - .5) * 2); disco(x, y, 8, al * .9); if (q > .48 && q < .6) aro(ix, iy, 16 + (q - .48) * 200, al * .6, 2.5); }
  // la etiqueta que se cambia
  const ta = ap(u, .25); const w = ancho('VOLTAIRE', { f: 'mono', z: 26, w: 700, ls: 3 }) + 36;
  f252_tag('VOLTAIRE', -110, -172, ta * (1 - cambio * .55));
  if (cambio > 0) { linea(-110 - w / 2 - 6, -172, lerp(-110 - w / 2 - 6, -110 + w / 2 + 6, eo(cambio)), -172, cambio, 6);
    const c2 = ap(u, m + .25, .35); ctx.save(); ctx.translate(110, -125); ctx.scale(lerp(.6, 1, back(c2)), lerp(.6, 1, back(c2))); f252_tag('E. HALL · 1906', 0, 0, c2 * (1 + .0 * Math.sin(u))); ctx.restore();
    if (c2 > 0) for (let i = 0; i < 6; i++) { const g = i / 6 * TAU_ + u, r = 125 + 8 * Math.sin(u * 5 + i); linea(110 + Math.cos(g) * r, -125 + Math.sin(g) * r * .35, 110 + Math.cos(g) * (r + 14), -125 + Math.sin(g) * (r + 14) * .35, c2 * .4, 2.5); } }
  } finally { ctx.restore(); }
};

// 2 · Cervantes: un libro abierto que pasa sus hojas; una lupa recorre renglón por renglón. Al 65 % la lupa se detiene, gran tache sobre el libro: no está.
G.f252_cervantes = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), r = d * .66, fin = P_(u, r, r + .45), BY = 40, W2 = 200, H2 = 240;
  // tapas y lomo
  ctx.beginPath(); ctx.moveTo(0, BY - H2 / 2 + 10); ctx.quadraticCurveTo(-W2 / 2, BY - H2 / 2 - 14, -W2 - 10, BY - H2 / 2); ctx.lineTo(-W2 - 10, BY + H2 / 2); ctx.quadraticCurveTo(-W2 / 2, BY + H2 / 2 - 14, 0, BY + H2 / 2 + 10); ctx.quadraticCurveTo(W2 / 2, BY + H2 / 2 - 14, W2 + 10, BY + H2 / 2); ctx.lineTo(W2 + 10, BY - H2 / 2); ctx.quadraticCurveTo(W2 / 2, BY - H2 / 2 - 14, 0, BY - H2 / 2 + 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(a, 5);
  linea(0, BY - H2 / 2 + 10, 0, BY + H2 / 2 + 10, a * .8, 4);
  // renglones
  for (const s of [-1, 1]) for (let k = 0; k < 8; k++) { const y = BY - 88 + k * 26, l = 120 + hash(k, s + 4) * 45; linea(s * 24, y, s * (24 + l), y, a * .45, 3); }
  // hoja que pasa (de derecha a izquierda) mientras se busca
  const busca = 1 - fin; if (busca > 0) { const q = cic_(u, 1.1), ang = q * Math.PI, wx = Math.cos(ang) * W2; ctx.beginPath(); ctx.moveTo(0, BY - H2 / 2 + 10); ctx.quadraticCurveTo(wx / 2, BY - H2 / 2 - 14 - Math.sin(ang) * 40, wx, BY - H2 / 2 - Math.sin(ang) * 30); ctx.lineTo(wx, BY + H2 / 2 - Math.sin(ang) * 30); ctx.quadraticCurveTo(wx / 2, BY + H2 / 2 - 14 - Math.sin(ang) * 40, 0, BY + H2 / 2 + 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(a * busca * .9, 3.5); }
  // la lupa
  const ren = Math.floor(clamp(u / r) * 7.99), fr = (u / r * 8) % 1, lx = fin > 0 ? 0 : lerp(-160, 160, fr), ly = fin > 0 ? lerp(BY - 88 + ren * 26, BY, eo(fin)) : BY - 88 + ren * 26;
  const lr = 52; ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU_); ctx.fillStyle = bg(.7); ctx.fill(); ctx.restore(); aro(lx, ly, lr, a, 6); linea(lx + 38, ly + 38, lx + 92, ly + 92, a, 11); disco(lx, ly, lr, a * .08);
  if (fin <= 0) T('?', lx, ly, { z: 48, w: 800, a: a * (.5 + .5 * Math.sin(u * 6)) });
  // remate: no está
  if (fin > 0) { tache(0, BY, 150, eo(fin), 1, 12); mono_('NO ESTÁ', 0, BY + 185, ap(u, r + .3), 28);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(0, BY, 160 + q * 90, ap(u, r + .3) * .35 * (1 - q), 3); } }
  } finally { ctx.restore(); }
};

// 3 · María Antonieta: línea del tiempo. En 1765 aparece el pastel con su vela (lo cuenta Rousseau); en m, abajo de 1765 una niña chiquita y, a la derecha, en 1770, la corona que todavía no tiene.
G.f252_antonieta = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), LY = 40, X1 = -120, X2 = 150, pastel = rebote(u, .4, .4), nina = ap(u, m, .35), viaje = eio(P_(u, m + .4, m + 1.6));
  flecha(-250, LY, 260, LY, eo(P_(u, 0, .5)), a, 4);
  for (let i = 0; i < 11; i++) { const x = -220 + i * 44; linea(x, LY - 8, x, LY + 8, a * .4, 2.5); }
  linea(X1, LY - 18, X1, LY + 18, a, 5); linea(X2, LY - 18, X2, LY + 18, a, 5);
  mono_('1765', X1, LY + 46, a * ap(u, .2), 28); mono_('1770', X2, LY + 46, a * ap(u, .3), 28);
  // el pastel
  if (pastel > 0) { ctx.save(); ctx.translate(X1, LY - 40); ctx.scale(pastel, pastel);
    rr(-70, -60, 140, 60, 8); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(1, 4.5); rr(-50, -110, 100, 50, 8); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(1, 4.5);
    ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = -70 + i * 7; ctx.lineTo(x, -42 + (i % 2) * 10); } f252_tr(.7, 3);
    linea(0, -110, 0, -145, 1, 5); const fl = 1 + .15 * Math.sin(u * 13); ctx.beginPath(); ctx.ellipse(Math.sin(u * 9) * 2, -160, 7 * fl, 14 * fl, 0, 0, TAU_); ctx.fillStyle = fg(.9); ctx.fill(); ctx.restore(); }
  // la niña y su viaje hacia la corona
  if (nina > 0) { const nx = lerp(X1, X2, viaje), ns = lerp(.85, 1.25, viaje); monito(nx, LY + 170, { s: ns, a: nina, brazos: .2 * Math.sin(u * 4) });
    mono_('NIÑA', X1, LY + 200, nina * (1 - viaje), 24);
    for (let k = 0; k < 3; k++) { const q = cic_(u, .9, k / 3); disco(lerp(X1 + 40, X2 - 40, q), LY + 110, 3.5, nina * .6 * Math.sin(q * Math.PI) * (1 - viaje)); } }
  // la corona en 1770
  { const ca = ap(u, m + .2, .4), cy = LY - 70 + Math.sin(u * 2.5) * 6; if (ca > 0) { ctx.save(); ctx.translate(X2, cy); ctx.scale(1.4, 1.4); ctx.beginPath(); ctx.moveTo(-50, 20); ctx.lineTo(-50, -20); ctx.lineTo(-25, 0); ctx.lineTo(0, -32); ctx.lineTo(25, 0); ctx.lineTo(50, -20); ctx.lineTo(50, 20); ctx.closePath(); ctx.fillStyle = fg(.12 * ca); ctx.fill(); f252_tr(ca, 4); for (const x of [-50, 0, 50]) disco(x, x ? -24 : -36, 5, ca); ctx.restore();
      for (let i = 0; i < 8; i++) { const g = i / 8 * TAU_ + u * .8; linea(X2 + Math.cos(g) * 92, cy + Math.sin(g) * 70, X2 + Math.cos(g) * 104, cy + Math.sin(g) * 80, ca * .45 * (.5 + .5 * Math.sin(u * 4 + i)), 2.5); } } }
  } finally { ctx.restore(); }
};

// 4 · Maquiavelo: una flecha vuela hacia una diana dejando su camino punteado; en m clava en el centro y arriba se abre un ojo que mira el resultado.
G.f252_maquiavelo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), DX = 140, DY = 40, vuela = P_(u, .4, m), ojo = ap(u, m, .45);
  for (let k = 4; k >= 1; k--) { aro(DX, DY, k * 30 * (1 + (k === 1 ? .06 * Math.sin(u * 5) : 0)), a, k === 1 ? 6 : 4); } disco(DX, DY, 10, a);
  if (ojo > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3); aro(DX, DY, 125 + q * 60, ojo * .45 * (1 - q), 3); }
  // trayectoria
  const pt = q => [lerp(-250, DX - 18, q), DY + 90 - Math.sin(q * Math.PI) * 170 - q * 90 + 90 * q];
  const pts = []; for (let i = 0; i <= 30; i++) pts.push(pt(i / 30 * eo(vuela)));
  ctx.save(); ctx.setLineDash([10, 12]); trazo(pts, 1, a * .55, 3); ctx.restore();
  { const q = eo(vuela), [x, y] = pt(q), [x2, y2] = pt(Math.min(1, q + .01)), an = q >= 1 ? 0 : Math.atan2(y2 - y, x2 - x), tb = q >= 1 ? Math.sin(Math.max(0, u - m) * 30) * Math.exp(-Math.max(0, u - m) * 4) * .12 : 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(an + tb); linea(-90, 0, 0, 0, a, 5); trazo([[-2, 0], [-20, -12], [-20, 12]], 1, a, 4, true); for (const s of [-1, 1]) { linea(-90, 0, -105, s * 14, a, 3.5); linea(-78, 0, -93, s * 14, a, 3.5); } ctx.restore(); }
  mono_('MEDIOS', -175, 175, a * ap(u, .3), 24); mono_('FIN', DX, DY + 150, a * ap(u, .5), 24);
  // el ojo que mira el resultado
  if (ojo > 0) { const ox = DX - 10, oy = -170, s = lerp(.5, 1, back(ojo)), pis = Math.abs(Math.sin(u * 1.3)) > .96 ? .2 : 1; ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s * pis);
    ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(0, -60, 80, 0); ctx.quadraticCurveTo(0, 60, -80, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); f252_tr(ojo, 5); aro(0, 6, 24, ojo, 4); disco(0, 8, 11, ojo); ctx.restore();
    linea(ox, oy + 40, DX, DY - 135, ojo * .35, 3, [8, 10]); }
  } finally { ctx.restore(); }
};

// 5 · Darwin: una pared con un hueco redondo. El cuadro grande y duro choca y se queda; la forma blanda se vuelve redonda y pasa. En m cae el sello «1963».
G.f252_darwin = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), WX = 40, HY = 20, HR = 46, sello = ap(u, m, .3), tc = m * .4;
  // la pared con su hueco
  ctx.beginPath(); ctx.rect(WX - 18, -210, 36, 430); ctx.moveTo(WX + HR, HY); ctx.arc(WX, HY, HR, 0, TAU_, true); ctx.fillStyle = fg(.1 * a); ctx.fill('evenodd');
  linea(WX - 18, -210, WX - 18, HY - HR + 6, a, 4); linea(WX - 18, HY + HR - 6, WX - 18, 220, a, 4); linea(WX + 18, -210, WX + 18, HY - HR + 6, a, 4); linea(WX + 18, HY + HR - 6, WX + 18, 220, a, 4); aro(WX, HY, HR, a * .8, 3);
  mono_('FUERTE', -175, -150, a * ap(u, .3) * sal(u, tc + .5), 24);
  // el fuerte: cuadro grande que choca, tiembla y se cae
  { const q = P_(u, .2, tc), cae = ei(P_(u, tc + .35, tc + 1)), x = lerp(-250, WX - 18 - 68, ei(q)) - (q >= 1 ? 18 * Math.exp(-(u - tc) * 5) * Math.abs(Math.sin((u - tc) * 10)) : 0), y = HY + cae * 260, al = a * (1 - cae);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-cae * .8); rr(-66, -66, 132, 132, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.18 * al); ctx.fill(); f252_tr(al, 6); ctx.restore();
    if (q >= 1) { const p = clamp((u - tc) * 2.5); for (let k = 0; k < 5; k++) { const g = Math.PI - 1 + k * .5; linea(WX - 18 + Math.cos(g) * (14 + p * 40), HY - 70 + Math.sin(g) * (14 + p * 40), WX - 18 + Math.cos(g) * (26 + p * 50), HY - 70 + Math.sin(g) * (26 + p * 50), a * (1 - p), 3); } } }
  // el que se adapta: forma blanda que se vuelve redonda y cruza
  { const q = P_(u, tc + .45, m), x = lerp(-230, 200, eio(q)) + (q >= 1 ? Math.sin((u - m) * 2) * 12 : 0), dentro = clamp(1 - Math.abs(x - WX) / 130), r = lerp(62, HR - 8, dentro), ba = ap(u, tc + .3);
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const g = i / 40 * TAU_, w = 1 + (1 - dentro) * .2 * Math.sin(g * 3 + u * 6); ctx.lineTo(x + Math.cos(g) * r * w, HY + Math.sin(g) * r * w); } ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.14 * ba); ctx.fill(); f252_tr(ba, 5); disco(x + r * .3, HY - r * .2, 5, ba); }
  // sello 1963
  if (sello > 0) { const s = lerp(1.6, 1, eo(sello)); ctx.save(); ctx.translate(-120, 175); ctx.rotate(-.12); ctx.scale(s, s); rr(-95, -38, 190, 76, 10); ctx.fillStyle = bg(.9); ctx.fill(); f252_tr(sello, 5); T('1963', 0, 2, { z: 52, w: 800, a: sello }); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Einstein: un monito corre en círculo, siempre la misma vuelta (marca ×1, ×2, ×3…). En m, al centro, los años corren de 1955 a 1980.
G.f252_einstein = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), R = 190, CY = 20, ano = ap(u, m, .3);
  aro(0, CY, R, a * .5, 4); aro(0, CY, R - 46, a * .25, 2.5, 0, TAU_, [8, 12]);
  // huellas de las vueltas
  const w_ = 5.2, ang = -Math.PI / 2 + u * w_, vueltas = Math.floor((u * w_) / TAU_) + 1;
  for (let i = 0; i < 14; i++) { const g = ang - .25 - i * .22; disco(Math.cos(g) * (R - 22), CY + Math.sin(g) * (R - 22), 4, a * .5 * (1 - i / 14)); }
  { const x = Math.cos(ang) * (R - 22), y = CY + Math.sin(ang) * (R - 22); ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2 + Math.PI); ctx.translate(0, 0); monito(0, 0, { s: 1.15, a, inc: .25, brazos: .3 * Math.sin(u * 14) }); ctx.restore(); }
  // flecha de "otra vez"
  for (let k = 0; k < 3; k++) { const g0 = ang + .6 + k * 2.1; aro(0, CY, R + 28, a * .5, 3, g0, g0 + .9); const ge = g0 + .9; flecha(Math.cos(ge - .1) * (R + 28), CY + Math.sin(ge - .1) * (R + 28), Math.cos(ge) * (R + 28), CY + Math.sin(ge) * (R + 28), 1, a * .5, 3); }
  // contador de vueltas (antes de m) → años (en m)
  if (ano < 1) { T('×' + vueltas, 0, CY, { z: 96, w: 800, a: a * (1 - ano) }); mono_('MISMO RESULTADO', 0, CY + 70, a * (1 - ano) * ap(u, 1), 22); }
  if (ano > 0) { const n = Math.round(cuenta(u, m + .1, m + 1.2, 1980, 1955)); T(String(n), 0, CY - 6, { z: 96, w: 800, a: ano * pulso(u, m + 1.2, .3, .1) }); mono_(n >= 1980 ? 'AÑOS 80' : 'MURIÓ: 1955', 0, CY + 66, ano, 24); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f252_voltaire: [['golpe', .2, .25], ['tachar', 'm', .35], ['sello', .75, .3]],
  f252_cervantes: [['pagina', .1, .3], ['escaner', .3, .25], ['error', .66, .3]],
  f252_antonieta: [['pop', .07, .3], ['pasos', 'm', .25], ['campanilla', .8, .3]],
  f252_maquiavelo: [['whoosh', .1, .3], ['golpe', 'm', .35], ['ojo', .6, .3]],
  f252_darwin: [['golpe_grave', .24, .3], ['caida', .32, .25], ['sello', 'm', .35]],
  f252_einstein: [['pasos', .05, .25], ['contador', 'm', .3], ['golpe', .8, .3]],
});
