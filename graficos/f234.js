// Gráficos de «Las 6 ideas de Jung que NO conoces» (serie filosofía, bloque D, 12 dic 2026).

// 1 · La sombra: una lámpara alumbra al monito y en la pared crece su sombra, que se mueve a destiempo. En m aparece otro; el dedo lo señala y la flecha da la vuelta y regresa a él.
G.f234_sombra = (u, d, m) => {
  ctx.save(); ctx.scale(1.32, 1.32); try {
  const a = ap(u, .05), suelo = 200, mx = -40, crece = eio(P_(u, .2, m * .8));
  linea(-260, suelo, 260, suelo, a * .5, 3);
  // la lámpara
  linea(-230, suelo, -230, 40, a, 4); ctx.save(); ctx.beginPath(); ctx.moveTo(-250, 40); ctx.lineTo(-210, 40); ctx.lineTo(-218, 10); ctx.lineTo(-242, 10); ctx.closePath(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 4; i++) linea(-215, 40 + i * 10, -195 + i * 4, 60 + i * 18, a * (.4 + .2 * Math.sin(u * 5 + i)), 2.5);
  // la sombra en la pared: más grande, a destiempo
  const ss = lerp(1.1, 2.6, crece), sw = Math.sin(u * 1.7 - .8) * .08;
  ctx.save(); ctx.globalAlpha = 1; monito(lerp(mx + 60, 120, crece), suelo, { s: ss, a: a * .28, inc: sw, lw: 10, brazos: Math.sin(u * 1.5 - 1) * .5 }); ctx.restore();
  // el monito
  monito(mx, suelo, { s: 1.15, a, brazos: u > m ? -.2 : Math.sin(u * 2) * .15 });
  // en m: el otro, la flecha de ida y la vuelta hacia él
  const ot = ap(u, m, .35); if (ot > 0) {
    monito(215, suelo, { s: 1.05, a: ot });
    flecha(-10, suelo - 60, 175, suelo - 60, P_(u, m + .15, m + .5), .9, 4);
    const vu = P_(u, m + .6, m + 1.2); if (vu > 0) { aro(175, suelo - 105, 45, .9, 4, -Math.PI / 2, lerp(-Math.PI / 2, Math.PI / 2, vu) - Math.PI); }
    flecha(175, suelo - 150, -15, suelo - 150, P_(u, m + 1.1, m + 1.6), 1, 5);
    for (let k = 0; k < 2; k++) { const q = cic_(u, .7, k / 2); aro(mx, suelo - 80, 60 + q * 50, ap(u, m + 1.5, .3) * .4 * (1 - q), 2.5); }
  }
  } finally { ctx.restore(); }
};

// 2 · La persona: una cara de verdad, y una máscara sonriente que se pone enfrente. En m la cara de atrás se borra: solo queda la máscara.
G.f234_persona = (u, d, m) => {
  ctx.save(); ctx.scale(1.2, 1.2); try {
  const a = ap(u, .05), pone = eio(P_(u, .3, m * .75)), borra = eio(P_(u, m + .1, m + .9)), cy = -10;
  // la cara real
  const af = a * lerp(1, .12, borra);
  aro(0, cy, 150, af, 5, 0, TAU_, borra > .3 ? [10, 12] : undefined);
  disco(-50, cy - 30, 9, af); disco(50, cy - 30, 9, af); linea(-36, cy + 60, 36, cy + 60, af, 5);
  // la máscara: entra desde la derecha
  const mx = lerp(260, 0, pone), rot = lerp(.5, 0, pone) + Math.sin(u * 2) * .03 * (1 - borra);
  ctx.save(); ctx.translate(mx, cy + 4); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-120, -70); ctx.quadraticCurveTo(0, -130, 120, -70); ctx.quadraticCurveTo(130, 60, 0, 125); ctx.quadraticCurveTo(-130, 60, -120, -70); ctx.closePath();
  ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((.08 + .12 * borra) * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lerp(5, 7, borra); ctx.stroke();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 48, -32, 24, 13, s * -.2, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  aro(0, 20, 52, a, 5, .35, Math.PI - .35);
  // el palito con el que se sostiene (se va cuando ya es suya)
  linea(90, 90, 150, 220, a * (1 - borra), 6);
  ctx.restore();
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(mx, cy, 160 + q * 60, borra * .35 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

// 3 · Introvertido y extrovertido: dos personas; en una la energía entra en espiral hacia el centro, en la otra sale en rayos. En m se marcan ADENTRO y AFUERA.
G.f234_intro = (u, d, m) => {
  ctx.save(); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), cy = -20, L = -100, R = 100, et = ap(u, m, .35);
  for (const x of [L, R]) aro(x, cy, 85, a, 5);
  // izquierda: partículas en espiral hacia dentro
  for (let k = 0; k < 14; k++) { const q = cic_(u, .45, k / 14), an = k * 2.4 + q * 5, r = lerp(80, 8, eio(q)); disco(L + Math.cos(an) * r, cy + Math.sin(an) * r, lerp(3, 7, q), a * Math.sin(q * Math.PI) * ap(u, .2, .4)); }
  disco(L, cy, 16 + 4 * Math.sin(u * 5) + 6 * et, a);
  // derecha: rayos y partículas hacia fuera
  for (let k = 0; k < 12; k++) { const q = cic_(u, .5, k / 12), an = k / 12 * TAU_ + u * .2, r0 = 30, r = lerp(r0, 115, eo(q)); disco(R + Math.cos(an) * r, cy + Math.sin(an) * r, lerp(7, 3, q), a * (1 - q) * ap(u, .2, .4)); }
  disco(R, cy, 16 + 4 * Math.sin(u * 5 + 1), a);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .6, k / 2); aro(R, cy, 30 + q * 110, a * .35 * (1 - q), 2.5); aro(L, cy, lerp(80, 25, q), a * .3 * q, 2.5); }
  // las etiquetas en m
  mono_('ADENTRO', L, cy + 135, et, 22); mono_('AFUERA', R, cy + 135, ap(u, m + .3, .35), 22);
  } finally { ctx.restore(); }
};

// 4 · Inconsciente colectivo: tres islas separadas sobre el mar; un barrido descubre que abajo son una sola tierra. En m, el mismo símbolo sale a la vez sobre las tres.
G.f234_colectivo = (u, d, m) => {
  ctx.save(); ctx.scale(1.12, 1.12); try {
  const a = ap(u, .05), mar = -10, baja = eio(P_(u, .3, m * .85));
  const isla = (x) => [[x - 70, mar], [x - 40, mar - 50], [x - 10, mar - 70], [x + 25, mar - 55], [x + 70, mar]];
  // lo de abajo: una sola tierra, que se descubre de arriba hacia abajo
  ctx.save(); ctx.beginPath(); ctx.rect(-300, mar, 600, lerp(0, 260, baja)); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-240, mar); ctx.lineTo(-100, mar); ctx.quadraticCurveTo(-85, mar + 70, -70, mar); ctx.lineTo(70, mar); ctx.quadraticCurveTo(85, mar + 70, 100, mar); ctx.lineTo(240, mar);
  ctx.quadraticCurveTo(255, mar + 150, 150, mar + 210); ctx.quadraticCurveTo(0, mar + 260, -150, mar + 210); ctx.quadraticCurveTo(-255, mar + 150, -240, mar); ctx.closePath();
  ctx.fillStyle = fg(.1 * a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.restore();
  // la línea del barrido
  if (baja > 0 && baja < 1) linea(-260, mar + baja * 260, 260, mar + baja * 260, .5, 2.5, [6, 8]);
  // las islas
  [-170, 0, 170].forEach((x, i) => { const pts = isla(x); trazo(pts, eo(P_(u, .05 + i * .08, .45 + i * .08)), a, 5); ctx.save(); ctx.beginPath(); pts.forEach(([px, py], k) => k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.fillStyle = fg(.12 * a); ctx.fill(); ctx.restore(); });
  // el mar
  const ola = []; for (let i = 0; i <= 60; i++) { const x = -270 + i * 9; ola.push([x, mar + Math.sin(x / 22 + u * 3) * 4]); } trazo(ola, 1, a * .8, 3);
  // el mismo símbolo sobre las tres islas
  const sim = ap(u, m, .3); if (sim > 0) [-170, 0, 170].forEach((x) => { const y = mar - 150 + Math.sin(u * 2.5) * 6, s = rebote(u, m);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); aro(0, 0, 36, sim, 4); const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU_ * 2.2, r = 4 + i * .7; pts.push([Math.cos(t + u) * r, Math.sin(t + u) * r]); } trazo(pts, 1, sim, 3.5); ctx.restore();
    linea(x, y + 44, x, mar - 80, sim * .4, 2.5, [4, 7]); });
  if (sim > 0) { aro(0, mar - 150, 0, 0); linea(-125, mar - 150, -45, mar - 150, ap(u, m + .4, .3) * .5, 3, [6, 8]); linea(45, mar - 150, 125, mar - 150, ap(u, m + .4, .3) * .5, 3, [6, 8]); }
  } finally { ctx.restore(); }
};

// 5 · Sincronicidad: alguien piensa en una persona (la burbuja), y en m su teléfono suena con esa misma persona en la pantalla. Un arco une las dos.
G.f234_sincronicidad = (u, d, m) => {
  ctx.save(); ctx.scale(1.15, 1.15); try {
  const a = ap(u, .05), suena = ap(u, m, .2), vib = suena * Math.sin(u * 50) * 5 * (1 - P_(u, m + 1.6, m + 2));
  // quien piensa
  monito(-150, 210, { s: 1.3, a });
  const bu = ap(u, .3, .35); [[-118, 85, 9], [-95, 50, 14]].forEach(([x, y, r]) => aro(x, y, r, a * bu, 3.5));
  ctx.save(); ctx.beginPath(); ctx.ellipse(-110, -40 + Math.sin(u * 2) * 4, 105, 72, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a * bu); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
  const per = (x, y, s, al) => { disco(x, y - 18 * s, 18 * s, al); ctx.save(); ctx.beginPath(); ctx.arc(x, y + 26 * s, 30 * s, Math.PI, TAU_); ctx.strokeStyle = fg(al); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore(); };
  per(-110, -40 + Math.sin(u * 2) * 4, 1, a * ap(u, .55, .35));
  // el teléfono
  const tx = 150 + vib, ty = 60; ctx.save(); ctx.translate(tx, ty); ctx.rotate(vib * .01);
  rr(-62, -115, 124, 230, 18); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.05 + .2 * suena); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke(); linea(-14, -100, 14, -100, a * .6, 3);
  per(0, -10, .9, suena); disco(-26, 70, 11, suena * .9); disco(26, 70, 11, suena * .4);
  ctx.restore();
  for (let k = 0; k < 3; k++) { const q = cic_(u, 1.2, k / 3); for (const s of [-1, 1]) aro(tx, ty, 140 + q * 40, suena * .5 * (1 - q), 3, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); }
  // el arco que los une
  const ar = P_(u, m + .4, m + .9); if (ar > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([lerp(-10, 150, t), lerp(-60, -70, t) - Math.sin(t * Math.PI) * 120]); } trazo(pts, ar, .9, 4); disco(pts[30][0], pts[30][1], 7, ar); }
  } finally { ctx.restore(); }
};

// 6 · Individuación: piezas sueltas, unas brillantes (lo que muestras) y otras punteadas (lo que escondes), se juntan en m en un mandala completo que gira despacio.
G.f234_individuacion = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); ctx.translate(0, 12); try {
  const a = ap(u, .05), junta = eio(P_(u, m - .4, m + .3)), R = 140, N = 8, gira = u * .25;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU_ + gira, a1 = (i + 1) / N * TAU_ + gira, mid = (a0 + a1) / 2, oscura = i % 2 === 1;
    const lejos = lerp(40 + 25 * hash(i, 1), 0, junta), ox = Math.cos(mid) * lejos + Math.sin(u * 1.5 + i) * 10 * (1 - junta), oy = Math.sin(mid) * lejos + Math.cos(u * 1.3 + i) * 10 * (1 - junta), rot = (hash(i, 2) - .5) * 1.2 * (1 - junta);
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(rot);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0, a1); ctx.closePath();
    ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg((oscura ? .03 : .14) * a * ap(u, .1 + i * .04, .3)); ctx.fill();
    ctx.strokeStyle = fg(a * (oscura ? lerp(.5, 1, junta) : 1) * ap(u, .1 + i * .04, .3)); ctx.lineWidth = 4; if (oscura && junta < .9) ctx.setLineDash([8, 8]); ctx.stroke(); ctx.setLineDash([]);
    // dibujo de cada gajo: un arco y un punto
    ctx.beginPath(); ctx.arc(0, 0, R * .66, a0 + .08, a1 - .08); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 3; ctx.stroke();
    disco(Math.cos(mid) * R * .82, Math.sin(mid) * R * .82, 8, a * (oscura ? .5 : 1));
    ctx.restore();
  }
  // el centro y el brillo del todo
  const fin = ap(u, m + .2, .4);
  aro(0, 0, R + 18, fin, 4); ctx.save(); ctx.rotate(-gira * 2); ctx.strokeStyle = fg(fin); ctx.lineWidth = 4; ctx.strokeRect(-62, -62, 124, 124); ctx.restore(); disco(0, 0, 22 + 3 * Math.sin(u * 5), fin);
  for (let k = 0; k < 2; k++) { const q = cic_(u, .5, k / 2); aro(0, 0, R + 26 + q * 40, fin * .4 * (1 - q), 2.5); }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f234_sombra: [['subida', .1, .3], ['vuelta', 'm', .35]],
  f234_persona: [['papel', .15, .3], ['ojo', 'm', .35]],
  f234_intro: [['pulso_grave', .1, .3], ['pop', 'm', .3]],
  f234_colectivo: [['radar', .15, .3], ['campanilla', 'm', .35]],
  f234_sincronicidad: [['notificacion', 'm', .4], ['campanilla', .85, .3]],
  f234_individuacion: [['engranes', .2, .3], ['acierto', 'm', .35]],
});
