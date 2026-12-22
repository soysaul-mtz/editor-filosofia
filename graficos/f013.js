// Gráficos de «6 preguntas que nadie ha podido responder» (serie filosofía f013, 12 dic 2026).

// cabeza de perfil mirando a la derecha (centro x, y; escala s). Devuelve nada; deja el trazo hecho.
function f013_cabeza(x, y, s, a, relleno = .06) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 120); ctx.lineTo(-40, 70); ctx.bezierCurveTo(-110, 40, -110, -100, -10, -110); ctx.bezierCurveTo(70, -115, 100, -60, 92, -20);
  ctx.lineTo(112, 14); ctx.lineTo(92, 22); ctx.lineTo(96, 44); ctx.bezierCurveTo(96, 66, 70, 70, 50, 66); ctx.lineTo(48, 120);
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(relleno * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5 / s; ctx.stroke(); ctx.restore();
}

// 1 · ¿Decides tú?: el trazo del cerebro empieza a subir ANTES de que aparezca el «¡ya!» de tu decisión. ¿Quién decidió?
G.f013_albedrio = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = ap(u, m, .35);
  // la tira del electroencefalograma
  const X0 = -250, X1 = 250, yb = -120, xc = lerp(X0, X1, eio(P_(u, .2, m * .92))), xr = -70, xd = 60, xp = 150;
  rr(X0 - 14, yb - 100, X1 - X0 + 28, 140, 14); ctx.strokeStyle = fg(a * .45); ctx.lineWidth = 3; ctx.stroke();
  const ev = x => { let y = Math.sin(x * .21 + u * 2) * 5 + Math.sin(x * .53) * 4; if (x > xr) y -= Math.pow(clamp((x - xr) / (xp - xr)), 1.6) * 70; if (x > xp) y += clamp((x - xp) / 30) * 70; return yb + y; };
  const pts = []; for (let x = X0; x <= xc; x += 5) pts.push([x, ev(x)]); if (pts.length > 1) trazo(pts, 1, a, 4.5);
  if (u > .2) { disco(xc, ev(xc), 7, a); aro(xc, ev(xc), 14 + 4 * Math.sin(u * 8), a * .5, 2.5); }
  // marcas: 1 · CEREBRO (cuando empieza a subir) y 2 · TÚ (cuando sientes que decides)
  const k1 = xc > xr ? ap(u, lerp(.2, m * .92, eioInv((xr - X0) / (X1 - X0))), .25) : 0, k2 = xc > xd ? ap(u, lerp(.2, m * .92, eioInv((xd - X0) / (X1 - X0))), .25) : 0;
  linea(xr, yb - 92, xr, yb + 32, k1 * .8, 3, [6, 8]); mono_('CEREBRO', xr - 6, yb + 62, k1 * pulso(u, m, .4, .15), 24);
  linea(xd, yb - 92, xd, yb + 32, k2 * .8, 3, [6, 8]); mono_('TÚ', xd + 2, yb + 62, k2, 24);
  // la cabeza que decide y la mano que oprime el botón
  f013_cabeza(-120, 150, .95, a);
  const yaK = k2; if (yaK > 0) { const bx = 40, by = 60; rr(bx - 40, by - 30, 80, 56, 20); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(yaK); ctx.lineWidth = 4; ctx.stroke(); T('¡YA!', bx, by - 1, { z: 30 * rebote(u, lerp(.2, m * .92, eioInv((xd - X0) / (X1 - X0))), .35), w: 800, a: yaK }); disco(bx - 46, by + 34, 6, yaK); disco(bx - 62, by + 50, 4, yaK); }
  const bt = 180, btY = 230, pres = xc > xp ? 1 : 0; rr(bt - 60, btY - 10, 120, 30, 8); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  rr(bt - 34, btY - 34 + pres * 14, 68, 26, 10); ctx.fillStyle = fg((.25 + .5 * pres) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.stroke();
  const fy = lerp(btY - 120, btY - 40, pres ? 1 : clamp((xc - xd) / (xp - xd))); linea(bt + 70, fy - 70, bt, fy, a, 6); disco(bt, fy, 10, a);
  // remate: ¿quién decidió?
  T('?', -120, 60 + Math.sin(u * 4) * 5, { z: 110 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};
function eioInv(y) { let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (eio(mid) < y) lo = mid; else hi = mid; } return lo; }

// iconitos que pasan por la mente
function f013_icono(t, x, y, s, a, u) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
  if (t === 0) { ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-26, -2, -16, -24, 0, -10); ctx.bezierCurveTo(16, -24, 26, -2, 0, 14); ctx.stroke(); }
  else if (t === 1) { aro(0, 0, 10, a, 3.5); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(Math.cos(an) * 15, Math.sin(an) * 15, Math.cos(an) * 22, Math.sin(an) * 22, a, 3); } }
  else if (t === 2) { ctx.beginPath(); ctx.moveTo(-22, 8); ctx.arc(-10, 2, 11, Math.PI * .7, Math.PI * 1.6); ctx.arc(4, -4, 14, Math.PI * 1.1, Math.PI * 1.95); ctx.arc(16, 4, 9, Math.PI * 1.5, Math.PI * .4); ctx.closePath(); ctx.stroke(); }
  else if (t === 3) { ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(0, -16, 20, 0); ctx.quadraticCurveTo(0, 16, -20, 0); ctx.stroke(); disco(0, 0, 5, a); }
  else { trazo([[-20, 4], [-10, -8], [0, 4], [10, -8], [20, 4]], 1, a, 3.5); }
  ctx.restore();
}

// 2 · ¿Dónde está el yo?: por la cabeza pasan corazones, soles, nubes, ojos… La lupa busca al que los tiene: hueco vacío.
G.f013_yo = (u, d, m) => {
  ctx.save(); ctx.scale(1.18, 1.18); try {
  const a = ap(u, .1), rem = ap(u, m, .35), S = 1.75, hx = -20, hy = 20;
  f013_cabeza(hx, hy, S, a, .04);
  // lo que pasa adentro (recortado a la cabeza)
  ctx.save(); ctx.beginPath(); ctx.ellipse(hx - 10 * S, hy - 30 * S, 92 * S, 78 * S, 0, 0, TAU_); ctx.clip();
  for (let k = 0; k < 9; k++) { const q = cic_(u, .16, k / 9), x = lerp(hx - 190, hx + 180, q), y = hy - 160 + hash(k, 3) * 220 + Math.sin(u * 1.5 + k) * 10;
    f013_icono(k % 5, x, y, 1.3, a * Math.sin(q * Math.PI) * .9 * (1 - rem * .5), u + k); }
  ctx.restore();
  // la lupa que busca; en el remate se queda sobre un hueco vacío
  const bx = hx - 10, by = hy - 50, lx = rem > 0 ? lerp(bx + Math.cos(u * 1.3) * 110, bx, eio(P_(u, m, m + .5))) : bx + Math.cos(u * 1.3) * 110, ly = rem > 0 ? lerp(by + Math.sin(u * 2.1) * 70, by, eio(P_(u, m, m + .5))) : by + Math.sin(u * 2.1) * 70;
  if (rem > 0) { ctx.save(); ctx.translate(bx, by); ctx.rotate(u * .5); aro(0, 0, 52, rem, 3.5, 0, TAU_, [8, 9]); ctx.restore(); T('?', bx, by + 3, { z: 64 * rebote(u, m + .4, .4), w: 800, a: ap(u, m + .4) }); }
  disco(lx, ly, 62, 1, bg(.55)); aro(lx, ly, 62, a, 6); linea(lx + 44, ly + 44, lx + 96, ly + 96, a, 12);
  } finally { ctx.restore(); }
};

// 3 · ¿Inventadas o descubiertas?: foco (inventas) contra lupa (descubres); luego 2+2=4 en cada planeta… y un «4» que nadie ha visto.
G.f013_numeros = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), fa = sal(u, m, .3), fb = ap(u, m, .35), m2 = lerp(m, d, .5), fc = ap(u, m2, .35);
  // A: ¿foco o lupa?
  if (fa > 0) { const bal = Math.sin(u * 3) * .5 + .5; foco(-150, -10, 2.6 * (.85 + .15 * bal), a * fa, bal);
    const lx = 150, ly = -20, s2 = .85 + .15 * (1 - bal); aro(lx, ly, 56 * s2, a * fa, 6); linea(lx + 40 * s2, ly + 40 * s2, lx + 90 * s2, ly + 90 * s2, a * fa, 11);
    mono_('INVENTO', -150, 120, a * fa, 24); mono_('DESCUBRO', 150, 120, a * fa, 24); T('?', 0, -10 + Math.sin(u * 4) * 5, { z: 100, w: 800, a: a * fa }); }
  // B: en todo el universo, 2 + 2 = 4
  if (fb > 0) { const cx = 0, cy = -10;
    globo(cx, cy, 80, u * .8, fb * (1 - fc * .85), 4);
    for (let i = 0; i < 3; i++) { const an = u * .45 + i * TAU_ / 3, px = cx + Math.cos(an) * 205, py = cy + Math.sin(an) * 150, pa = fb * (1 - fc * .85);
      disco(px, py, 54, 1, bg(1)); aro(px, py, 54, pa, 4);
      const j = eio(cic_(u, .45, i / 3) < .5 ? cic_(u, .45, i / 3) * 2 : 1);
      for (let k = 0; k < 4; k++) { const g = k < 2 ? -1 : 1, x0 = px + g * 22 + (k % 2 ? 7 : -7), x1 = px - 27 + k * 18; disco(lerp(x0, x1, j), py + lerp((k % 2) * 14 - 7, 0, j), 7, pa); } }
    mono_('2 + 2 = 4', cx, 238, fb * (1 - fc), 30); }
  // C: el «4» que nadie ha visto: solo un contorno punteado, y un ojo tachado
  if (fc > 0) { ctx.save(); ctx.font = fuente({ z: 260, w: 800 }); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30;
    ctx.strokeStyle = fg(fc * (.75 + .25 * Math.sin(u * 3))); ctx.lineWidth = 4; const s = rebote(u, m2, .45); ctx.translate(0, -20); ctx.scale(s, s); ctx.strokeText('4', 0, 0); ctx.restore();
    const ex = 0, ey = 200; ctx.beginPath(); ctx.moveTo(ex - 60, ey); ctx.quadraticCurveTo(ex, ey - 50, ex + 60, ey); ctx.quadraticCurveTo(ex, ey + 50, ex - 60, ey); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(fc); ctx.lineWidth = 4.5; ctx.stroke(); aro(ex + Math.sin(u * 2) * 8, ey, 15, fc, 4); disco(ex + Math.sin(u * 2) * 8, ey, 7, fc);
    tache(ex, ey, 46, P_(u, m2 + .4, m2 + .8), 1, 7); }
  } finally { ctx.restore(); }
};

// 4 · ¿Temerle a la muerte?: una rueda con «TÚ» (luz) y «MUERTE» (sombra) en lados opuestos: nunca están arriba a la vez.
G.f013_muerte = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), hz = 150, cx = 0, cy = 170, R = 250;
  const giro = eio(P_(u, m + .2, lerp(m, d, .55))) * Math.PI + Math.sin(u * 1.3) * .06, rem = ap(u, lerp(m, d, .55), .3);
  linea(-275, hz, 275, hz, a, 4.5);
  for (let i = 0; i < 6; i++) { const x = -250 + i * 100 + (u * 15) % 100; linea(x, hz + 30, x + 40, hz + 30, a * .3, 3); }
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 600, hz - 2 + 300); ctx.clip();
  aro(cx, cy, R, a * .25, 2.5, 0, TAU_, [6, 12]);
  // TÚ: un monito con su luz
  const at = -Math.PI / 2 + giro, tx = cx + Math.cos(at) * R, ty = cy + Math.sin(at) * R;
  disco(tx, ty, 82, a * .12); aro(tx, ty, 82, a, 4.5); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_ + u * .4; linea(tx + Math.cos(an) * 94, ty + Math.sin(an) * 94, tx + Math.cos(an) * 112, ty + Math.sin(an) * 112, a * .7, 3.5); }
  monito(tx, ty + 48, { s: 1.05, a, brazos: .3 + .2 * Math.sin(u * 3) });
  // MUERTE: un hueco oscuro de borde punteado
  const am = Math.PI / 2 + giro, mx = cx + Math.cos(am) * R, my = cy + Math.sin(am) * R;
  disco(mx, my, 82, 1, bg(1)); ctx.save(); ctx.translate(mx, my); ctx.rotate(u * .5); aro(0, 0, 82, a, 4.5, 0, TAU_, [10, 10]); ctx.restore(); aro(mx, my, 60, a * .35, 3, 0, TAU_, [4, 10]);
  ctx.restore();
  mono_('TÚ', tx, ty - 132, a * (ty < hz - 100 ? 1 : 0), 26); mono_('MUERTE', mx, my - 132, a * (my < hz - 100 ? 1 : 0), 26);
  // remate: nunca juntos
  T('≠', 210, -140 + Math.sin(u * 3) * 4, { z: 90 * rebote(u, lerp(m, d, .55), .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

// 5 · ¿Mentir para salvar?: tocan la puerta, tu amigo escondido detrás de ti; MENTIR tachado (Kant)… y la balanza que no se decide.
G.f013_mentira = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), gy = 230, kant = lerp(.3, m, .6), tk = ap(u, kant, .3), rem = ap(u, m, .35);
  linea(-275, gy, 275, gy, a * .6, 4);
  // la pared con la puerta
  const px = -60; linea(px, gy, px, -60, a, 5); linea(px - 4, -60, px + 120, -60, a, 5);
  const ab = .35 + .05 * Math.sin(u * 2); ctx.beginPath(); ctx.moveTo(px, -50); ctx.lineTo(px + 90 * ab, -36); ctx.lineTo(px + 90 * ab, gy - 8); ctx.lineTo(px, gy); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  // toc toc
  for (let k = 0; k < 2; k++) { const t0 = .2 + k * .35, q = P_(u, t0, t0 + .5); if (q > 0 && q < 1) aro(px - 8, 70, 18 + q * 40, (1 - q) * a, 3.5, Math.PI * .6, Math.PI * 1.4); }
  // afuera: el que pregunta (sombrero)
  const vx = -200; monito(vx, gy, { s: 2, a }); rr(vx - 30, gy - 196, 60, 30, 4); ctx.fillStyle = fg(a); ctx.fill(); linea(vx - 46, gy - 166, vx + 46, gy - 166, a, 6);
  if (u > .5) { rr(vx - 50, gy - 300, 100, 64, 22); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(ap(u, .5)); ctx.lineWidth = 4; ctx.stroke(); T('¿DÓNDE?', vx, gy - 268, { f: 'mono', z: 22, w: 700, a: ap(u, .5) }); }
  // adentro: tú en la puerta y tu amigo escondido tras la cortina
  const yx = 80; monito(yx, gy, { s: 2, a, brazos: rem * .5 * Math.sin(u * 5) });
  const cx = 215; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(cx - 50 + i * 24, -40); ctx.quadraticCurveTo(cx - 40 + i * 24 + Math.sin(u * 1.4 + i) * 6, 90, cx - 50 + i * 24, gy); ctx.strokeStyle = fg(a * .7); ctx.lineWidth = 3.5; ctx.stroke(); }
  linea(cx - 64, -40, cx + 70, -40, a, 5); const pe = Math.max(0, Math.sin(u * 1.2)) * 14; disco(cx + 60 + pe, 60, 16, a); disco(cx + 64 + pe, 56, 3, 1, bg(1));
  // Kant: MENTIR, tachado
  if (tk > 0) { mono_('MENTIR', yx, -110, tk * (1 - rem), 30); tache(yx, -110, 50, P_(u, kant + .2, kant + .5) * (1 - rem), 1 - rem, 6); }
  // remate: la balanza VERDAD / AMIGO
  if (rem > 0) { const bx = yx, by = -170, inc = Math.sin(u * 2.2) * .28 * rem; linea(bx, by, bx, by + 90, rem, 5);
    const L = 110, lx = bx - Math.cos(inc) * L, ly = by - Math.sin(inc) * L, rx = bx + Math.cos(inc) * L, ry = by + Math.sin(inc) * L; linea(lx, ly, rx, ry, rem, 5); disco(bx, by, 7, rem);
    for (const [x, y, s] of [[lx, ly, 'VERDAD'], [rx, ry, 'AMIGO']]) { linea(x, y, x - 30, y + 40, rem * .7, 3); linea(x, y, x + 30, y + 40, rem * .7, 3); aro(x, y + 40, 34, rem, 4.5, 0, Math.PI); mono_(s, x, y + 82, rem, 22); } }
  } finally { ctx.restore(); }
};

// 6 · ¿El mundo tiene 5 minutos?: el mundo se arma de golpe de puntitos, con sus recuerdos (fotos) ya «viejos»; el reloj marca 5 min.
G.f013_cinco = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), arma = eoe(P_(u, .1, 1.2)), rem = ap(u, m, .35), cx = -20, cy = 10;
  // el mundo que se arma
  for (let k = 0; k < 40; k++) { const an = hash(k, 1) * TAU_, r0 = 260 + hash(k, 2) * 80, x = cx + Math.cos(an) * lerp(r0, 110, arma), y = cy + Math.sin(an) * lerp(r0, 110, arma); disco(x, y, 4, a * (1 - arma)); }
  globo(cx, cy, 110 * (.4 + .6 * arma), u * .6, a * arma, 4.5);
  // los recuerdos que orbitan (fotos con montañitas)
  for (let i = 0; i < 4; i++) { const an = u * .5 + i * TAU_ / 4, x = cx + Math.cos(an) * 175, y = cy + 20 + Math.sin(an) * 120, k = ap(u, .6 + i * .15, .3) * a;
    if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(u + i) * .15); rr(-38, -30, 76, 60, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(k); ctx.lineWidth = 4; ctx.stroke();
    trazo([[-28, 20], [-10, -2], [2, 10], [14, -8], [28, 20]], 1, k * .8, 3); disco(18, -16, 5, k * .7); ctx.restore(); }
  // el reloj: 5 minutos
  const rx = 215, ry = -135, R = 46, f = eio(P_(u, .3, m * .8)) * 5 / 60; aro(rx, ry, R, a, 4.5);
  ctx.beginPath(); ctx.moveTo(rx, ry); ctx.arc(rx, ry, R - 8, -Math.PI / 2, -Math.PI / 2 + f * TAU_); ctx.closePath(); ctx.fillStyle = fg(.35 * a); ctx.fill();
  const g = u * 4; linea(rx, ry, rx + Math.sin(g) * (R - 10), ry - Math.cos(g) * (R - 10), a, 3.5); disco(rx, ry, 5, a); mono_('5 MIN', rx, ry + 74, a * .9, 26);
  // remate
  T('?', cx, cy + 4 + Math.sin(u * 4) * 5, { z: 120 * rebote(u, m, .4), w: 800, a: rem });
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f013_albedrio: [['pulso_grave', .1, .3], ['clic', .6, .35], ['pop', 'm', .35]],
  f013_yo: [['burbujas', .1, .3], ['ojo', .4, .3], ['pop', 'm', .35]],
  f013_numeros: [['encendido', .1, .3], ['vuelta', 'm', .3], ['tachar', .8, .3]],
  f013_muerte: [['viento', .1, .25], ['vuelta', 'm', .3], ['campana', .75, .3]],
  f013_mentira: [['puerta', .05, .35], ['tachar', .45, .3], ['cuerda', 'm', .3]],
  f013_cinco: [['flash', .05, .35], ['tictac', .3, .3], ['pop', 'm', .35]],
});
