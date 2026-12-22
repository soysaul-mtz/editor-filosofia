// Gráficos de «7 navajas filosóficas que NO conoces» (serie filosofía, 12 dic 2026). Ockham y Hanlon reusan los de leyes.js.

// Hitchens: una afirmación flota sin nada que la sostenga; la barren sin más.
G.n_hitchens = (u, d) => {
  const a = ap(u, .1), tb = d * .6, barre = eio(P_(u, tb, tb + .45)), fl = Math.sin(u * 2.4) * 10;
  const bx = lerp(0, 300, barre), by = -40 + fl, rot = barre * .5;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(rot); ctx.globalAlpha *= 1 - barre;
  rr(-150, -95, 300, 160, 34); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  trazo([[-40, 64], [-70, 118], [10, 64]], 1, a, 5); T('!', 0, -12, { z: 110, w: 800, a }); ctx.restore();
  // abajo: el espacio de las pruebas, vacío
  rr(-130, 150, 260, 100, 16); ctx.save(); ctx.strokeStyle = fg(a * .6 * (1 - barre * .5)); ctx.lineWidth = 3.5; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -u * 30; ctx.stroke(); ctx.restore();
  mono_('PRUEBAS: 0', 0, 205, a * (1 - barre * .5), 26);
  for (const sx of [-80, 80]) linea(sx, 150, sx, lerp(80, 150, eo(P_(u, .2, .6))) + fl * 0, a * .3 * (1 - barre), 3, [6, 8]);
  // la escoba / barrido
  const sw = P_(u, tb - .15, tb + .5); if (sw > 0 && sw < 1) { for (let k = 0; k < 5; k++) linea(-260 + sw * 500 - k * 26, -150 + k * 34, -200 + sw * 500 - k * 26, -150 + k * 34, (1 - sw) * .7, 4); }
  if (barre > .9) tache(0, -40, 70, P_(u, tb + .45, tb + .75), ap(u, tb + .4) * (1 - pr(u, d - .3, d) * .5), 9);
};

// Sagan: cuanto más grande la afirmación, más pruebas tiene que poner del otro lado de la balanza.
G.n_sagan = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), g = eio(P_(u, .25, d * .55)), apila = P_(u, d * .45, d * .9), N = 7, nB = apila * N;
  const peso = lerp(.2, 1, g) - clamp(nB / N) * lerp(.2, 1, g), inc = clamp(peso, -1, 1) * .32 + Math.sin(u * 3) * .015;
  const py = 30, L = 210; linea(0, py, 0, 230, a, 5); linea(-60, 230, 60, 230, a, 5); disco(0, py, 10, a);
  const lx = -Math.cos(inc) * L, ly = py + Math.sin(inc) * L, rx = Math.cos(inc) * L, ry = py - Math.sin(inc) * L;
  linea(lx, ly, rx, ry, a, 5);
  const plato = (x, y) => { linea(x, y, x - 60, y + 70, a * .6, 2.5); linea(x, y, x + 60, y + 70, a * .6, 2.5); ctx.beginPath(); ctx.moveTo(x - 75, y + 70); ctx.quadraticCurveTo(x, y + 105, x + 75, y + 70); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke(); };
  plato(lx, ly); plato(rx, ry);
  // izquierda: la afirmación (signo ! que crece)
  const z = lerp(60, 150, g) * (1 + .04 * Math.sin(u * 6)); T('!', lx, ly + 70 - z * .42, { z, w: 800, a });
  // derecha: bloques de pruebas que se apilan
  for (let i = 0; i < N; i++) { const k = clamp(nB - i); if (k <= 0) continue; const yy = ry + 62 - i * 26 - (1 - eo(k)) * 120; rr(rx - 42, yy - 22, 84, 22, 5); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * k); ctx.lineWidth = 3.5; ctx.stroke(); linea(rx - 30, yy - 11, rx + 30, yy - 11, a * k * .4, 2); }
  if (apila >= 1) aro(0, py, 26 + ((u * 40) % 30), .5 * (1 - ((u * 40) % 30) / 30), 3);
  } finally { ctx.restore(); }
};

// Hume: de «ES» no se salta a «DEBE SER»; la guillotina corta el puente.
G.n_hume = (u, d) => {
  const a = ap(u, .1), tc = d * .55, cae = eio(P_(u, tc, tc + .22)), y = 150;
  rr(-265, y - 45, 160, 90, 16); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); mono_('ES', -185, y, a, 34);
  rr(105, y - 45, 160, 90, 16); ctx.stroke(); mono_('DEBE SER', 185, y, a, 26);
  // el puente: flecha que intenta pasar
  const tramo = eo(P_(u, .25, tc - .05));
  if (cae < 1) flecha(-100, y, lerp(-100, 100, tramo), y, 1, a, 5);
  else { linea(-100, y, -12, y + 18 * eo(P_(u, tc + .22, tc + .6)), a, 5); linea(12, y + 30 * eo(P_(u, tc + .22, tc + .6)), 100, y, a * .5, 5); }
  // la guillotina
  const top = -250, hb = lerp(-150, y - 30, cae);
  linea(-60, top, -60, y + 60, a, 5); linea(60, top, 60, y + 60, a, 5); linea(-75, top, 75, top, a, 6);
  ctx.beginPath(); ctx.moveTo(-58, hb - 40); ctx.lineTo(58, hb - 40); ctx.lineTo(58, hb + 10); ctx.lineTo(-58, hb + 30); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  linea(0, top, 0, hb - 40, a * .5, 2.5);
  if (cae >= 1) for (let k = 0; k < 6; k++) { const q = P_(u, tc + .22, tc + .8), an = -2.6 + k * .45; disco(Math.cos(an) * 90 * eo(q), y + Math.sin(an) * 70 * eo(q), 5 * (1 - q), 1); }
  aro(0, y, 34 + 6 * Math.sin(u * 5), ap(u, tc + .3) * .5, 3);
};

// Popper: a la idea científica la puedes atacar con un experimento (y podría romperse); la otra es humo: las flechas la atraviesan sin tocar nada.
G.n_popper = (u, d) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .1), t1 = d * .3, t2 = d * .6, lx = -140, rx = 140, y = 20;
  // izquierda: esfera sólida que recibe el golpe y se agrieta
  const g1 = P_(u, t1, t1 + .3), grieta = ap(u, t1 + .28, .2);
  disco(lx, y, 95, 1, bg(1)); disco(lx, y, 95, 1, fg(.1 * a)); aro(lx, y, 95, a, 5);
  flecha(lx - 260, y - 200, lerp(lx - 260, lx - 60, eo(g1)), lerp(y - 200, y - 70, eo(g1)), g1 > 0 ? 1 : 0, a * (1 - pr(u, t1 + .5, t1 + .8) * .6), 5);
  trazo([[lx - 60, y - 70], [lx - 30, y - 30], [lx - 45, y], [lx - 10, y + 30], [lx - 20, y + 70]], grieta, 1, 4);
  palomita(lx, y + 165, 32, P_(u, t1 + .5, t1 + .8), a, 8); mono_('SE PUEDE PROBAR', lx, y + 215, ap(u, t1 + .6), 22);
  // derecha: nube de humo; las flechas la atraviesan
  for (let i = 0; i < 26; i++) { const an = hash(i, 1) * TAU_, r = hash(i, 2) * 85, dx = Math.sin(u * 1.5 + i) * 8; disco(rx + Math.cos(an) * r + dx, y + Math.sin(an) * r * .8, 18 + hash(i, 3) * 16, a * .05); aro(rx + Math.cos(an) * r + dx, y + Math.sin(an) * r * .8, 18 + hash(i, 3) * 16, a * .2, 2); }
  for (let k = 0; k < 3; k++) { const q = cic_(u - t2, .9, k / 3), on = u > t2 ? 1 : 0; const x = lerp(rx - 150, rx + 150, q), yy = y - 50 + k * 50; flecha(x - 70, yy, x, yy, 1, on * .8 * Math.min(1, q * 5) * (1 - pr(q, .85, 1)), 4); }
  tache(rx, y + 165, 30, P_(u, t2 + .4, t2 + .7), a, 8); mono_('NO SE PUEDE', rx, y + 215, ap(u, t2 + .5), 22);
  } finally { ctx.restore(); }
};

// Alder: lo que un experimento resuelve, se resuelve; lo que no, se queda en discusión sin fin.
G.n_alder = (u, d) => {
  ctx.save(); ctx.scale(1.3, 1.3); try {
  const a = ap(u, .1), tr = d * .55, gana = eio(P_(u, tr, tr + .5));
  // dos monitos discutiendo con rayitas que van y vienen
  const lx = -150, rx = 150, base = 175, ad = a * (1 - gana * .6);
  monito(lx, base, { s: 1.4, a: ad, inc: .06 * Math.sin(u * 6), brazos: .5 + .5 * Math.sin(u * 8) }); monito(rx, base, { s: 1.4, a: ad, inc: -.06 * Math.sin(u * 6 + 1), brazos: .5 + .5 * Math.sin(u * 8 + 2) });
  for (let k = 0; k < 3; k++) { const q = cic_(u, .8, k / 3), dir = k % 2 ? 1 : -1, x = dir > 0 ? lerp(lx + 50, rx - 50, q) : lerp(rx - 50, lx + 50, q), y = base - 150 - k * 22; trazo([[x - 18, y], [x - 6, y - 12], [x + 6, y + 12], [x + 18, y]], 1, ad * .8 * (1 - gana) * Math.sin(q * Math.PI), 3); }
  // al centro: el matraz que resuelve
  const fx = 0, fy = -40, s = lerp(.85, 1.15, gana), am = ap(u, .3);
  ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-22, -110); ctx.lineTo(-22, -40); ctx.lineTo(-85, 70); ctx.quadraticCurveTo(-90, 85, -72, 85); ctx.lineTo(72, 85); ctx.quadraticCurveTo(90, 85, 85, 70); ctx.lineTo(22, -40); ctx.lineTo(22, -110); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(am); ctx.lineWidth = 5; ctx.stroke(); ctx.save(); ctx.clip();
  const nivel = 30 - 6 * Math.sin(u * 3); ctx.fillStyle = fg(.22 * am); ctx.fillRect(-100, nivel, 200, 80); ctx.restore();
  for (let i = 0; i < 6; i++) { const q = cic_(u, .7 + hash(i, 1) * .5, hash(i, 2)); disco(-40 + hash(i, 3) * 80, lerp(75, -100, q), 5 + 3 * hash(i, 4), am * (1 - q)); }
  linea(-32, -110, 32, -110, am, 5); ctx.restore();
  palomita(0, -40 + 160 * s * 0 + 150, 34, P_(u, tr + .3, tr + .6), 1, 9);
  if (gana > .5) for (let k = 0; k < 2; k++) tache(k ? rx : lx, base - 175, 22, P_(u, tr + .4, tr + .7), .9, 6);
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  n_hitchens: [['pop', .1, .3], ['whoosh', .6, .4], ['tachar', .7, .3]],
  n_sagan: [['metal', .3, .3], ['caja', .55, .3], ['caja', .75, .3]],
  n_hume: [['cuerda', .4, .3], ['golpe_grave', .58, .4]],
  n_popper: [['golpe', .32, .35], ['cristal', .36, .3], ['viento', .62, .3]],
  n_alder: [['multitud', .1, .25], ['burbujas', .3, .3], ['acierto', .6, .35]],
});
