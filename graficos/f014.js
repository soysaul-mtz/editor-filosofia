// Gráficos de «6 ideas del universo que te hacen sentir pequeño» (serie filosofía f014, 12 dic 2026).

// sol con rayos que giran
function f014_sol(x, y, r, a, giro) {
  if (a <= .003) return; disco(x, y, r, a * .3); aro(x, y, r, a, 4.5);
  for (let i = 0; i < 12; i++) { const an = giro + i / 12 * TAU_; linea(x + Math.cos(an) * (r + 12), y + Math.sin(an) * (r + 12), x + Math.cos(an) * (r + 30 + 6 * Math.sin(giro * 3 + i)), y + Math.sin(an) * (r + 30 + 6 * Math.sin(giro * 3 + i)), a * .8, 4); }
}
// galaxia espiral de puntos (x, y, radio, giro, alfa)
function f014_galaxia(x, y, R, giro, a, incl = .55) {
  if (a <= .003) return; disco(x, y, R * .12, a * .6);
  for (let br = 0; br < 2; br++) for (let i = 0; i < 46; i++) { const k = i / 45, an = giro + br * Math.PI + k * 4.2, rr_ = R * (.12 + k * .88);
    const px = x + Math.cos(an) * rr_, py = y + Math.sin(an) * rr_ * incl; disco(px + (hash(i, br) - .5) * 8, py + (hash(i, br, 2) - .5) * 6, 2.2 + (1 - k) * 2, a * (.4 + .6 * (1 - k))); }
}

// 1 · El punto azul pálido: la Tierra se aleja hasta quedar como un puntito dentro de un rayo de luz. «Ahí estás tú.»
G.f014_punto = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), z = eio(P_(u, .25, m * .95)), rem = ap(u, m, .35);
  // rayos de luz del Sol (bandas diagonales)
  for (let i = 0; i < 3; i++) { const off = -150 + i * 130 + Math.sin(u * .6 + i) * 6, w = 34 + i * 10; ctx.save(); ctx.translate(off, 0); ctx.rotate(-.35);
    const g = ctx.createLinearGradient(0, -250, 0, 250); g.addColorStop(0, fg(0)); g.addColorStop(.5, fg(.13 * a * (i === 1 ? 1.4 : 1))); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(-w / 2, -250, w, 500); ctx.restore(); }
  // estrellitas
  for (let k = 0; k < 24; k++) disco((hash(k, 1) - .5) * 540, (hash(k, 2) - .5) * 480, 1.6 + hash(k, 3) * 1.6, a * (.3 + .3 * Math.sin(u * 2 + k)));
  // la Tierra: de grande a punto
  const ex = -20, ey = 20, r = lerp(150, 5, z);
  if (r > 12) { disco(ex, ey, r, 1, bg(1)); globo(ex, ey, r, u * .7, a, lerp(5, 2.5, z)); } else { disco(ex, ey, r, a); }
  // la sonda que se aleja (Voyager): antena y brazo
  const sx = lerp(80, 200, z), sy = lerp(150, 200, z), ss = lerp(1.3, .9, z); ctx.save(); ctx.translate(sx, sy); ctx.scale(ss, ss); ctx.rotate(-.3 + Math.sin(u) * .05);
  ctx.beginPath(); ctx.arc(0, 0, 30, Math.PI * .7, Math.PI * 1.3); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); linea(-26, 0, 30, 0, a, 4); rr(4, -10, 26, 20, 4); ctx.stroke(); linea(30, 0, 90, -24, a, 3); linea(30, 0, 80, 30, a, 3);
  ctx.restore();
  ctx.save(); ctx.setLineDash([5, 9]); ctx.lineDashOffset = u * 20; ctx.strokeStyle = fg(a * .35 * z); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx - 30, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
  // remate: aquí estás tú
  if (rem > 0) { aro(ex, ey, 34 + 6 * Math.sin(u * 4), rem, 4, 0, TAU_, [6, 7]); flecha(ex - 150, ey - 140, ex - 34, ey - 30, eio(P_(u, m, m + .4)), rem, 5); mono_('TÚ', ex - 168, ey - 170, rem, 30); }
  } finally { ctx.restore(); }
};

// 2 · El calendario cósmico: 12 meses que se llenan; zoom al 31 de diciembre; el reloj casi a las 12; el monito llega al final.
G.f014_calendario = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), t1 = m * .55, fa = sal(u, t1, .3), fb = ap(u, t1 + .15, .35), rem = ap(u, m, .3);
  // A: los 12 meses
  if (fa > 0) { const M = 'EFMAMJJASOND', avance = P_(u, .2, t1) * 12;
    for (let i = 0; i < 12; i++) { const c = i % 4, rw = Math.floor(i / 4), x = -186 + c * 124, y = -130 + rw * 108, k = clamp(avance - i), z = 1 + (i === 11 ? .25 * P_(u, t1 - .3, t1) : 0);
      ctx.save(); ctx.translate(x, y); ctx.scale(z, z); rr(-54, -42, 108, 84, 12); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * k * a * fa); ctx.fill(); ctx.strokeStyle = fg(a * fa * (.5 + .5 * k)); ctx.lineWidth = 4; ctx.stroke();
      T(M[i], 0, 2, { z: 36, w: 800, a: a * fa * (.5 + .5 * k) }); ctx.restore(); } }
  // B: el reloj del 31 de diciembre
  if (fb > 0) { const cx = 0, cy = 10, R = 160 * (.7 + .3 * eo(fb));
    aro(cx, cy, R, fb, 5); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU_; linea(cx + Math.sin(an) * R * .84, cy - Math.cos(an) * R * .84, cx + Math.sin(an) * R * .95, cy - Math.cos(an) * R * .95, fb * .8, i ? 3 : 6); }
    mono_('31 DIC', cx, cy - R - 34, fb, 28);
    // la cuña de los humanos y, adentro, la delgadita de la historia escrita
    const w0 = .045 * ap(u, m * .8, .4), w1 = .012 * rem; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * .8, -Math.PI / 2 - w0 * TAU_, -Math.PI / 2); ctx.closePath(); ctx.fillStyle = fg(.3 * fb); ctx.fill();
    if (w1 > 0) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * .8, -Math.PI / 2 - w1 * TAU_, -Math.PI / 2); ctx.closePath(); ctx.fillStyle = fg(.9 * rem * (.6 + .4 * Math.sin(u * 8))); ctx.fill(); }
    const hh = lerp(-.25, -.004, eio(P_(u, t1, m))) * TAU_; linea(cx, cy, cx + Math.sin(hh) * R * .5, cy - Math.cos(hh) * R * .5, fb, 7);
    linea(cx, cy, cx + Math.sin(hh * 12) * R * .74, cy - Math.cos(hh * 12) * R * .74, fb, 4.5); const sg = u * 6; linea(cx, cy, cx + Math.sin(sg) * R * .78, cy - Math.cos(sg) * R * .78, fb * .6, 2.5); disco(cx, cy, 8, fb);
    monito(200, 230, { s: 1.4, a: ap(u, m * .8, .3), brazos: .5 + .3 * Math.sin(u * 5) });
    if (rem > 0) { flecha(-150, -170, -22, cy - R * .7, eio(P_(u, m, m + .4)), rem, 4.5); mono_('HISTORIA', -170, -200, rem, 24); } }
  } finally { ctx.restore(); }
};

// 3 · Polvo de estrellas: una estrella late, estalla, y su polvo viaja hasta tu cuerpo: huesos (Ca) y sangre (Fe).
G.f014_polvo = (u, d) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), tx = d * .22, bum = P_(u, tx, tx + .5), via = eio(P_(u, tx + .2, d * .68)), rem = ap(u, d * .68, .35);
  const sx = -150, sy = -110;
  // la estrella: late, se hincha y estalla
  if (bum < 1) { const r = (50 + 6 * Math.sin(u * 8)) * (1 + P_(u, tx - .6, tx) * .6) * (1 - bum); disco(sx, sy, r, a * .5); aro(sx, sy, r + 6, a, 4);
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU_ + u; linea(sx + Math.cos(an) * (r + 14), sy + Math.sin(an) * (r + 14), sx + Math.cos(an) * (r + 34), sy + Math.sin(an) * (r + 34), a * .8, 4); } }
  if (bum > 0) { aro(sx, sy, 20 + bum * 200, a * (1 - bum), 6); aro(sx, sy, 10 + bum * 120, a * (1 - bum) * .6, 3); }
  if (bum > .3) { const na = a * clamp((bum - .3) * 2) * .6; for (let k = 0; k < 18; k++) { const an = u * .5 + k / 18 * TAU_, rr2 = 40 + hash(k, 6) * 50 + 8 * Math.sin(u * 2 + k); disco(sx + Math.cos(an) * rr2, sy + Math.sin(an) * rr2 * .7, 2.5, na * (.4 + .6 * Math.abs(Math.sin(u * 3 + k)))); } }
  // el cuerpo: monito grande
  const bx = 70, by = 250, S = 3.2, ca = a * (.6 + .4 * rem), br = .15 + .25 * Math.sin(u * 2.2);
  aro(bx, by - 74 * S, 15 * S, ca, 5); disco(bx, by - 74 * S, 15 * S, ca * .08); linea(bx, by - 58 * S, bx, by - 24 * S, ca, 6); linea(bx, by - 24 * S, bx - 13 * S, by, ca, 6); linea(bx, by - 24 * S, bx + 13 * S, by, ca, 6);
  linea(bx, by - 48 * S, bx - 18 * S, by - (32 + br * 30) * S, ca, 6); linea(bx, by - 48 * S, bx + 18 * S, by - (32 + br * 30) * S, ca, 6);
  // destinos del polvo dentro del cuerpo
  const dest = k => { const t = hash(k, 9); if (k % 3 === 0) return [bx + (t - .5) * 20, by - 58 * S + t * 30]; if (k % 3 === 1) return [bx + lerp(-13, 13, t > .5 ? 1 : 0) * S * hash(k, 4), by - 24 * S + 24 * S * hash(k, 5)]; return [bx + (t - .5) * 12, by - 48 * S + 20 * t]; };
  for (let k = 0; k < 40; k++) { if (bum <= 0) break; const an = hash(k, 1) * TAU_, sp = 60 + hash(k, 2) * 120, q0 = clamp(bum * 1.4);
    const ox = sx + Math.cos(an) * sp * q0, oy = sy + Math.sin(an) * sp * q0, [dx, dy] = dest(k), q = clamp(via * 1.25 - hash(k, 3) * .25);
    const x = lerp(ox, dx, eio(q)) + Math.sin(u * 3 + k) * 4 * (1 - q), y = lerp(oy, dy, eio(q)) - Math.sin(q * Math.PI) * 60;
    disco(x, y, 3.5 + (q >= 1 ? 1.5 * Math.sin(u * 5 + k) : 0), a * (.5 + .5 * q)); }
  // remate: Ca en los huesos, Fe en la sangre
  if (rem > 0) { const hx = bx, hy = by - 48 * S + 4; disco(hx, hy, 14 * pulso(u, d * .68, .4, .3) * (1 + .15 * Math.sin(u * 7)), rem * .7);
    mono_('Fe', hx - 80, hy - 10, rem, 32); linea(hx - 56, hy - 6, hx - 18, hy, rem * .6, 3);
    mono_('Ca', bx + 80, by - 30, rem, 32); linea(bx + 60, by - 36, bx + 28, by - 40, rem * .6, 3); }
  } finally { ctx.restore(); }
};

// 4 · La luz del pasado: la luz sale del Sol y tarda 8 minutos en llegar a tu ojo; luego el cielo se llena de estrellas y el reloj va hacia atrás.
G.f014_luz = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .1), rem = ap(u, m, .35), via = P_(u, .3, m * .95), sx = -175, sy = -20, ex = 205, ey = -20;
  f014_sol(sx, sy, 62, a * (1 - rem * .5), u * .4);
  // el ojo
  ctx.save(); ctx.translate(ex, ey); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -56, 60, 0); ctx.quadraticCurveTo(0, 56, -60, 0); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.clip(); aro(-8, 0, 22, a, 4); disco(-8, 0, 11 * (1 + .3 * (via >= 1 ? 1 : 0)), a); ctx.restore();
  // el camino y el pulso de luz que viaja
  linea(sx + 100, sy, ex - 72, sy, a * .35, 3, [8, 10]);
  const px = lerp(sx + 100, ex - 72, via); if (via > 0 && via < 1) { disco(px, sy, 10, a); for (let k = 1; k < 6; k++) disco(px - k * 14, sy, 8 - k, a * (1 - k / 6)); }
  if (via >= 1) aro(ex, ey, 70 + 30 * cic_(u, 1), a * (1 - cic_(u, 1)), 3);
  const mins = Math.min(8, Math.floor(via * 8 + .001)); T(String(mins), 0, sy + 82, { z: 64, w: 800, a }); mono_('MIN', 0, sy + 130, a * .85, 24);
  // remate: el cielo de noche (estrellas que titilan) y un reloj que corre hacia atrás
  if (rem > 0) { for (let k = 0; k < 22; k++) { const x = (hash(k, 1) - .5) * 520, y = -215 + hash(k, 2) * 120, tw = .5 + .5 * Math.sin(u * 3 + k * 1.7), r = 2 + hash(k, 3) * 4;
      if (r > 4.5) { linea(x - r * 2.2, y, x + r * 2.2, y, rem * tw, 2.5); linea(x, y - r * 2.2, x, y + r * 2.2, rem * tw, 2.5); } disco(x, y, r * .7, rem * (.4 + .6 * tw)); }
    reloj(0, 205, 56 * rebote(u, m, .4), -u * 6, rem, 4.5); flecha(70, 160, 40, 140, 1, rem * .8, 4); }
  } finally { ctx.restore(); }
};

// 5 · El principio copernicano: Tierra al centro → Sol al centro → el Sol, un punto en un brazo de la galaxia → una galaxia entre muchas.
G.f014_copernico = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), t1 = m * .3, t2 = m * .62, e1 = entre(u, -1, t1, .3), e2 = ap(u, t1, .35) * sal(u, t2, .3), e3 = ap(u, t2, .35) * sal(u, m, .3), e4 = ap(u, m, .4);
  // 1: la Tierra al centro, el Sol le da vueltas
  if (e1 > 0) { globo(0, 0, 60, u * .8, a * e1, 4); aro(0, 0, 190, a * e1 * .3, 2.5, 0, TAU_, [6, 10]); const an = u * 1.1; f014_sol(Math.cos(an) * 190, Math.sin(an) * 140, 30, a * e1, u); ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = fg(a * e1 * .3); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, 190, 140, 0, 0, TAU_); ctx.stroke(); ctx.restore(); }
  // 2: el Sol al centro, la Tierra le da vueltas
  if (e2 > 0) { f014_sol(0, 0, 54, a * e2, u * .5); ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = fg(a * e2 * .35); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, 210, 150, 0, 0, TAU_); ctx.stroke(); ctx.restore(); const an = u * 1.2; globo(Math.cos(an) * 210, Math.sin(an) * 150, 26, u, a * e2, 3.5); }
  // 3: la galaxia; el Sol es un puntito en un brazo
  if (e3 > 0) { const s = .8 + .2 * eo(e3), g = u * .25; f014_galaxia(0, 0, 250 * s, g, a * e3); const an = g + 2.4, rr_ = 250 * s * .58, px = Math.cos(an) * rr_, py = Math.sin(an) * rr_ * .55;
    aro(px, py, 20 + 3 * Math.sin(u * 5), a * e3, 3.5); linea(px + 16, py - 16, px + 60, py - 60, a * e3, 3); mono_('SOL', px + 80, py - 76, a * e3, 24); }
  // 4: una galaxia entre muchas
  if (e4 > 0) { for (let k = 0; k < 14; k++) { const x = (hash(k, 1) - .5) * 520, y = -170 + hash(k, 2) * 410, R = 24 + hash(k, 3) * 18; if (Math.hypot(x, y) < 70) continue; f014_galaxia(x, y, R * eo(e4), u * .3 + k, a * e4 * .8, .4 + hash(k, 4) * .4); }
    f014_galaxia(0, 0, 44 * eo(e4), u * .3, a * e4, .55); aro(0, 0, 64 + 5 * Math.sin(u * 4), e4, 3.5, 0, TAU_, [6, 7]); mono_('AQUÍ', 0, 96, e4, 26); }
  } finally { ctx.restore(); }
};

// 6 · El principio antrópico: perillas que se ajustan justo; en la burbuja nace una estrella, un planeta y alguien que pregunta. Alrededor, universos vacíos.
G.f014_antropico = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .1), rem = ap(u, m, .4), enc = eio(P_(u, m, m + .6)), R = lerp(130, 78, enc), cx = 0, cy = lerp(40, 0, enc);
  // perillas: se mueven y se detienen en la marca
  const ajusta = eio(P_(u, .2, m * .75));
  for (let i = 0; i < 3; i++) { const x = -150 + i * 150, y = -140, ang = lerp(-2.2 + i, -1.5708, ajusta) + Math.sin(u * 3 + i) * .08 * (1 - ajusta) + Math.sin(u * 2 + i) * .03, al = a * (1 - enc);
    aro(x, y, 30, al, 4.5); linea(x, y, x + Math.cos(ang) * 25, y + Math.sin(ang) * 25, al, 5); linea(x, y - 36, x, y - 46, al * (ajusta > .98 ? 1 : .4), 4); }
  // nuestra burbuja
  disco(cx, cy, R, 1, bg(1)); aro(cx, cy, R, a, 5);
  const s = R / 130, st = ap(u, m * .2, .3), pl = ap(u, m * .45, .3), yo = ap(u, m * .7, .3);
  f014_sol(cx - 50 * s, cy - 40 * s, 22 * s * st, a * st, u * .5);
  const pan = u * 1.2, px = cx - 50 * s + Math.cos(pan) * 70 * s, py = cy - 40 * s + Math.sin(pan) * 40 * s; disco(px, py, 14 * s, 1, bg(1)); aro(px, py, 14 * s, a * pl, 3.5);
  monito(cx + 50 * s, cy + 100 * s, { s: 1.3 * s, a: a * yo, brazos: .4 });
  T('?', cx + 58 * s, cy - 52 * s + Math.sin(u * 4) * 4, { z: 64 * s * rebote(u, m * .7, .4), w: 800, a: a * yo });
  // remate: los otros universos, sin nadie
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU_ + .52 + u * .05, ox = cx + Math.cos(an) * 205, oy = cy + 20 + Math.sin(an) * 155, k = ap(u, m + .15 + i * .08, .3), r = 54 * eo(k);
    if (k <= 0) continue; ctx.save(); ctx.translate(ox, oy); ctx.rotate(u * .3 * (i % 2 ? 1 : -1)); aro(0, 0, r, k * .8, 3.5, 0, TAU_, [8, 8]); ctx.restore();
    if (i % 2) for (let j = 0; j < 6; j++) disco(ox + (hash(i, j) - .5) * r * 1.2, oy + (hash(j, i) - .5) * r * 1.2, 3, k * .5 * (.5 + .5 * Math.sin(u * 4 + j)));
    tache(ox, oy, 20, P_(u, m + .5 + i * .08, m + .8 + i * .08), k * .6, 5); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f014_punto: [['viento', .05, .3], ['descenso', .3, .3], ['campanilla', 'm', .35]],
  f014_calendario: [['pagina', .1, .3], ['tictac', .5, .3], ['campana', 'm', .35]],
  f014_polvo: [['pulso_grave', .1, .3], ['golpe_grave', .22, .4], ['chispa', .68, .35]],
  f014_luz: [['encendido', .05, .3], ['zumbido', .3, .25], ['tictac', 'm', .3]],
  f014_copernico: [['vuelta', .1, .3], ['whoosh', .3, .3], ['subida', 'm', .3]],
  f014_antropico: [['clic', .2, .3], ['encendido', .5, .3], ['pop', 'm', .3]],
});
