// Gráficos de «6 novelas que son filosofía pura» (serie filosofía, bloque D, 12 dic 2026). Dostoievski, Tolstói, Kafka, Hesse, Mary Shelley y Stevenson.

const f257_tr = (al, lw = 4) => { ctx.strokeStyle = fg(al); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };

// 1 · Crimen y castigo: un monito salta por encima de la valla (la moral). En m una piedra enorme baja sobre él y lo va doblando hasta dejarlo de rodillas.
G.f257_crimen = (u, d, m) => {
  ctx.save(); ctx.translate(0, -30); ctx.scale(1.4, 1.4); try {
  const a = ap(u, .05), GY = 170, salto = eio(P_(u, d * .25, m - .2)), culpa = eio(P_(u, m, d - .3)), baja = eo(P_(u, m, m + .5));
  linea(-200, GY, 200, GY, a * .5, 3);
  // la valla
  { const VX = -20; for (const x of [VX - 60, VX + 60]) { linea(x, GY, x, GY - 120, a, 5); disco(x, GY - 122, 6, a); }
    const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([lerp(VX - 60, VX + 60, t), GY - 110 + Math.sin(t * Math.PI) * 14 + Math.sin(u * 3) * 2]); } trazo(pts, a, a * .8, 3.5);
    mono_('MORAL', VX, GY + 30, a * .8, 24); }
  // el monito: de la izquierda a la derecha por encima de la valla
  const x = lerp(-150, 120, salto), y = GY - Math.sin(salto * Math.PI) * 150, inc = lerp(0, .5, culpa), s = lerp(1.55, 1.2, culpa);
  if (culpa < .75) monito(x, y, { s, a, inc, brazos: salto > 0 && salto < 1 ? .8 : -.2 * culpa });
  else { // de rodillas
    const k = P_(culpa, .75, 1); ctx.save(); ctx.translate(x, GY); ctx.scale(1.2, 1.2); disco(18, -66 + k * 6, 15, a); linea(10, -50, 0, -26, a, 5); linea(0, -26, -22, -26, a, 5); linea(-22, -26, -26, 0, a, 5); linea(0, -26, 4, 0, a, 5); linea(8, -44, 30, -30, a, 5); linea(8, -44, 26, -24, a, 5); ctx.restore(); }
  // la piedra de la culpa
  if (baja > 0) { const py = lerp(-250, y - 200 * s / 1.55 + culpa * 40, baja) + Math.sin(u * 3) * 3, pw = 190, ph = 110; ctx.save(); ctx.translate(x, py);
    ctx.beginPath(); ctx.moveTo(-pw / 2, 10); ctx.quadraticCurveTo(-pw / 2 - 10, -ph / 2, -30, -ph / 2 - 10); ctx.quadraticCurveTo(40, -ph / 2 - 20, pw / 2, -20); ctx.quadraticCurveTo(pw / 2 + 10, ph / 2, 0, ph / 2); ctx.quadraticCurveTo(-pw / 2 + 10, ph / 2 + 5, -pw / 2, 10); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.22 * baja); ctx.fill(); f257_tr(baja, 5);
    trazo([[-40, -40], [-20, -10], [-34, 20]], culpa, baja * .6, 3); trazo([[30, -30], [44, 0], [30, 30]], culpa, baja * .6, 3); ctx.restore();
    for (let k = 0; k < 3; k++) { const q = cic_(u, 1.1, k / 3); aro(x, py + 40, 30 + q * 120, baja * .3 * (1 - q), 2.5, .2, Math.PI - .2); } }
  } finally { ctx.restore(); }
};

// 2 · La muerte de Iván Ilich: un camino recto con casillas; el monito avanza y palomea todas (hizo lo que se esperaba). Hacia el final se apagan, aparece «?» y se ilumina el otro camino, el que no tomó.
G.f257_ilich = (u, d) => {
  ctx.save(); ctx.translate(0, -20); ctx.scale(1.38, 1.38); try {
  const a = ap(u, .05), GY = 150, ava = eio(P_(u, .2, d * .62)), duda = eio(P_(u, d * .66, d * .66 + .5)), N = 5;
  linea(-205, GY, 205, GY, a, 5);
  for (let i = 0; i < N; i++) { const x = -160 + i * 80, hecho = ava * (N - .2) > i + .2; rr(x - 24, GY - 90, 48, 48, 8); ctx.fillStyle = bg(1); ctx.fill(); f257_tr(a * lerp(1, .45, duda), 4);
    if (hecho) palomita(x, GY - 68, 15, P_(ava * N, i + .2, i + .8), a * lerp(1, .3, duda), 6); }
  // el otro camino: sube en curva, punteado, y se enciende al final
  { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([lerp(-190, 110, t), GY - 10 - Math.sin(t * Math.PI * .5) ** 2 * 260]); } trazo(pts, 1, a * lerp(.18, .9, duda), lerp(2.5, 5, duda));
    if (duda > 0) for (let k = 0; k < 3; k++) { const q = cic_(u, .6, k / 3), p = pts[Math.floor(q * 24)]; disco(p[0], p[1], 6, duda * Math.sin(q * Math.PI)); } }
  // el monito que camina
  { const x = lerp(-200, 185, ava), paso = Math.sin(u * 9) * (ava < 1 ? 1 : 0); monito(x, GY - 3, { s: 1.35, a, inc: duda * .15, brazos: paso * .3 });
    if (duda > 0) T('?', x - 40, GY - 190 + Math.sin(u * 4) * 6, { z: 90 * back(duda), w: 800, a: duda }); }
  } finally { ctx.restore(); }
};

// 3 · La metamorfosis: en la cama, un insecto patas arriba que mueve las patitas; arriba el despertador corre. En m, en la puerta aparecen tres monitos (la familia) y la puerta se va cerrando sobre él.
G.f257_metamorfosis = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), fam = ap(u, m, .4), cierra = eio(P_(u, m + .6, d - .2)), GY = 200;
  linea(-260, GY, 260, GY, a * .4, 3);
  // la cama
  { rr(-250, 70, 270, 50, 8); ctx.fillStyle = bg(1); ctx.fill(); f257_tr(a, 4.5); linea(-250, 40, -250, GY, a, 5); linea(20, 90, 20, GY, a, 5); linea(-240, 120, -240, GY, a, 4); rr(-235, 45, 60, 26, 10); f257_tr(a, 3.5); }
  // el insecto patas arriba
  { const bx = -105, by = 40, w = 90, h = 42, osc = Math.sin(u * 2) * .04; ctx.save(); ctx.translate(bx, by); ctx.rotate(osc);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lx = -40 + i * 40, mv = Math.sin(u * 14 + i * 2 + s) * 14; trazo([[lx, -h * .7 * s * 0 - 10], [lx + s * 10 + mv * .5, -h - 20], [lx + mv, -h - 50]], 1, a, 4); }
    ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a); ctx.fill(); f257_tr(a, 5);
    for (let i = 1; i < 4; i++) { const x = -w + i * w / 2; ctx.beginPath(); ctx.ellipse(x, 0, 6, h * Math.sqrt(1 - (x / w) ** 2) * .95, 0, -Math.PI / 2, Math.PI / 2); f257_tr(a * .6, 3); }
    ctx.beginPath(); ctx.arc(w + 14, 0, 22, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f257_tr(a, 4); linea(w + 28, -12, w + 60, -40 + Math.sin(u * 6) * 6, a, 3); linea(w + 30, 8, w + 66, -6 + Math.cos(u * 6) * 6, a, 3);
    ctx.restore(); }
  // el despertador: corre y salta
  { const cx = -110, cy = -150 + (1 - fam) * Math.abs(Math.sin(u * 22)) * -6, sh = (1 - fam * .7) * Math.sin(u * 30) * .06; ctx.save(); ctx.translate(cx, cy); ctx.rotate(sh); disco(0, 0, 62, 1, bg(1)); reloj(0, 0, 58, u * 12, a); aro(-42, -48, 18, a, 4, Math.PI, TAU_); aro(42, -48, 18, a, 4, Math.PI, TAU_); linea(-30, 50, -44, 70, a, 4); linea(30, 50, 44, 70, a, 4); ctx.restore();
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) linea(cx + s * (78 + k * 14), cy - 30 + k * 18, cx + s * (96 + k * 14), cy - 40 + k * 18, a * (1 - fam) * (.5 + .5 * Math.sin(u * 20)), 3); }
  // la puerta con la familia, que se cierra
  { const DX = 120, DW = 140, DT = -200; rr(DX, DT, DW, GY - DT, 4); f257_tr(a, 5);
    const ab = 1 - cierra, luz = DW * ab;
    if (fam > 0) { ctx.save(); ctx.beginPath(); ctx.rect(DX + DW - luz, DT, luz, GY - DT); ctx.clip(); ctx.fillStyle = fg(.12 * fam); ctx.fillRect(DX, DT, DW, GY - DT);
      for (let i = 0; i < 3; i++) monito(DX + 30 + i * 42, GY, { s: i === 2 ? .9 : 1.15, a: fam * ap(u, m + i * .12), inc: -.08 }); ctx.restore(); }
    // la hoja de la puerta que avanza
    const hx = DX + DW - luz; linea(hx, DT, hx, GY, a, 5); disco(hx + 14, (DT + GY) / 2, 6, a * clamp(cierra * 3)); if (luz > 4) for (let k = 0; k < 6; k++) linea(hx - 10 - k * 34, GY + 4, hx - 30 - k * 34, GY + 4, fam * .4 * ab, 3); }
  } finally { ctx.restore(); }
};

// 4 · Siddhartha: arriba un maestro y una pila de monedas; el monito pasa del uno al otro. En m todo eso se apaga, abajo corre un río y el monito se sienta a escucharlo: las ondas del agua llegan a su oído.
G.f257_siddhartha = (u, d, m) => {
  ctx.save(); ctx.scale(1.35, 1.35); try {
  const a = ap(u, .05), busca = P_(u, .2, m - .1), rio = ap(u, m, .5), apaga = 1 - .75 * rio, RY = 150;
  // el maestro (monito con libro) y la pila de monedas
  { const MX = -140, MY = 40; monito(MX, MY, { s: 1.5, a: a * apaga, brazos: .6 + .2 * Math.sin(u * 3) }); rr(MX + 14, MY - 90, 40, 30, 4); f257_tr(a * apaga, 3.5); linea(MX + 34, MY - 90, MX + 34, MY - 60, a * apaga, 2.5);
    const CX = 140; for (let i = 0; i < 6; i++) { const y = MY - i * 18, at = ap(u, m * .4 + i * .08, .2); ctx.beginPath(); ctx.ellipse(CX, y, 52, 14, 0, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.15 * a * at * apaga); ctx.fill(); f257_tr(a * at * apaga, 4); }
    if (busca < 1 || rio <= 0) { const t = busca, x = t < .5 ? lerp(-80, 60, eio(t * 2)) : 70, y = MY; monito(x, y, { s: 1.5, a: a * (1 - rio), brazos: t > .5 ? .7 : .2, inc: Math.sin(u * 8) * .05 }); }
    linea(-200, MY, 200, MY, a * apaga * .4, 3); }
  // el río
  if (rio > 0) { for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const x = -200 + i * 10; pts.push([x, RY + k * 22 + Math.sin(x / 30 - u * 3.2 + k) * 8]); } trazo(pts, rio, rio * (1 - k * .25), 4 - k * .5); }
    // el monito sentado a la orilla, escuchando
    const SX = -40, SY = RY - 30; ctx.save(); ctx.translate(SX, SY); ctx.scale(1.3, 1.3); disco(0, -70, 15, rio); linea(0, -54, 0, -20, rio, 5); linea(0, -20, 26, -18, rio, 5); linea(26, -18, 30, 0, rio, 5); linea(0, -44, 18, -30, rio, 5); ctx.restore();
    for (let k = 0; k < 3; k++) { const q = cic_(u, .7, k / 3); aro(SX + 18, SY - 92, 20 + q * 70, rio * .7 * (1 - q), 3, -.5 + Math.PI * .5, 1.1 + Math.PI * .5); }
    linea(-200, RY - 30, 200, RY - 30, rio * .5, 3); }
  } finally { ctx.restore(); }
};

// 5 · Frankenstein: la cabeza cuadrada de la criatura, con costuras, sonríe y le late un corazón al lado. En m llegan dedos que la señalan desde todos lados: las cejas se fruncen, la boca baja y el corazón se agrieta.
G.f257_frankenstein = (u, d, m) => {
  ctx.save(); ctx.scale(1.1, 1.1); try {
  const a = ap(u, .05), rech = eio(P_(u, m, m + .9)), HX = -30, HY = -10, W = 200, H = 240;
  // dedos que señalan desde fuera
  for (let i = 0; i < 6; i++) { const g = -2.6 + i * (2.6 * 2 / 5) + (i > 2 ? .9 : 0), r0 = 1, r1 = .62 + .025 * Math.sin(u * 4 + i), p = P_(u, m + i * .1, m + i * .1 + .4); if (p <= 0) continue;
    const RX_ = 300, RY_ = 235, k = lerp(r0, r1, eo(p)), ex = HX + Math.cos(g) * RX_ * k, ey = HY + Math.sin(g) * RY_ * k; flecha(HX + Math.cos(g) * RX_, HY + Math.sin(g) * RY_, ex, ey, 1, p * .9, 5); }
  // la cabeza
  rr(HX - W / 2, HY - H / 2, W, H, 26); ctx.fillStyle = bg(1); ctx.fill(); f257_tr(a, 5.5);
  rr(HX - W / 2, HY - H / 2, W, 50, 14); ctx.fillStyle = fg(.25 * a); ctx.fill();
  for (let i = 0; i < 6; i++) linea(HX - 70 + i * 28, HY - H / 2 + 50, HX - 70 + i * 28, HY - H / 2 + 62, a, 3);
  linea(HX - 80, HY - H / 2 + 56, HX + 80, HY - H / 2 + 56, a, 3);
  for (const s of [-1, 1]) { rr(HX + s * (W / 2 + 4) - (s < 0 ? 22 : 0), HY + 50, 22, 26, 4); ctx.fillStyle = fg(.5 * a); ctx.fill(); }
  // ojos y cejas
  for (const s of [-1, 1]) { const ex = HX + s * 45, ey = HY - 5; disco(ex, ey, 10, a); const t = rech * 22; linea(ex - 24, ey - 30 + (s < 0 ? -t * .2 : t * .7), ex + 24, ey - 30 + (s < 0 ? t * .7 : -t * .2), a, 5); }
  // la boca: sonrisa → mueca
  { const c = lerp(22, -20, rech); ctx.beginPath(); ctx.moveTo(HX - 45, HY + 70); ctx.quadraticCurveTo(HX, HY + 70 + c, HX + 45, HY + 70); f257_tr(a, 5); }
  // costura en la mejilla
  linea(HX - 90, HY + 30, HX - 50, HY + 30, a * .7, 3); for (let k = 0; k < 4; k++) linea(HX - 86 + k * 11, HY + 22, HX - 86 + k * 11, HY + 38, a * .7, 2.5);
  // el corazón a su lado
  { const cx = 200, cy = 170, lat = 1 + .1 * Math.max(0, Math.sin(u * (rech > 0 ? 3 : 7))) * (1 - rech * .6); ctx.save(); ctx.translate(cx, cy); ctx.scale(.9 * lat, .9 * lat); ctx.beginPath(); ctx.moveTo(0, 50); ctx.bezierCurveTo(-75, 0, -50, -62, 0, -25); ctx.bezierCurveTo(50, -62, 75, 0, 0, 50); ctx.closePath(); ctx.fillStyle = bg(1); ctx.fill(); ctx.fillStyle = fg(.25 * (1 - rech)); ctx.fill(); f257_tr(a, 4.5);
    trazo([[0, -25], [-10, -5], [8, 10], [-4, 30], [0, 50]], rech, a, 4); ctx.restore(); }
  } finally { ctx.restore(); }
};

// 6 · Jekyll y Hyde: una cara partida a la mitad; la pócima burbujea abajo. El lado oscuro va y viene; en m ya no regresa: avanza hasta cubrir la cara entera.
G.f257_jekyll = (u, d, m) => {
  ctx.save(); ctx.scale(1.25, 1.25); try {
  const a = ap(u, .05), FX = 0, FY = -40, R = 150, gana = eio(P_(u, m + .2, d - .2)),
        va = Math.sin(u * 2.6) * 45 * ap(u, .4, .4) + lerp(40, 0, P_(u, 0, m)),   // antes de m la raya va y viene, cada vez más a la izquierda
        sx = lerp(FX + va, FX - R - 10, gana);
  // la cara
  ctx.beginPath(); ctx.arc(FX, FY, R, 0, TAU_); ctx.fillStyle = bg(1); ctx.fill(); f257_tr(a, 5.5);
  // el lado oscuro (a la derecha de sx)
  ctx.save(); ctx.beginPath(); ctx.arc(FX, FY, R - 3, 0, TAU_); ctx.clip(); ctx.beginPath(); ctx.rect(sx, FY - R, 400, R * 2); ctx.fillStyle = fg(.28 * a); ctx.fill();
  const pts = []; for (let i = 0; i <= 16; i++) pts.push([sx + (i % 2 ? 10 : -6), FY - R + i * R * 2 / 16]); trazo(pts, 1, a, 4); ctx.restore();
  // rasgos: del lado claro tranquilos, del lado oscuro duros (se dibujan según de qué lado de la raya quedan)
  const ojo = (x) => { if (x < sx) { aro(x, FY - 30, 16, a, 4, Math.PI * 1.1, Math.PI * 1.9); disco(x, FY - 24, 5, a); } else { linea(x - 22, FY - 54, x + 18, FY - 40, a, 6); disco(x, FY - 28, 9, a); aro(x, FY - 28, 18, a * .5, 2.5); } };
  ojo(FX - 55); ojo(FX + 55);
  { ctx.save(); ctx.beginPath(); ctx.rect(FX - R, FY, sx - FX + R, R); ctx.clip(); ctx.beginPath(); ctx.moveTo(FX - 50, FY + 60); ctx.quadraticCurveTo(FX, FY + 80, FX + 50, FY + 60); f257_tr(a, 5); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(sx, FY, 400, R); ctx.clip(); trazo([[FX - 50, FY + 66], [FX - 30, FY + 56], [FX - 10, FY + 68], [FX + 10, FY + 56], [FX + 30, FY + 68], [FX + 50, FY + 58]], 1, a, 5); ctx.restore(); }
  // la pócima
  { const PX = -190, PY = 200; ctx.beginPath(); ctx.moveTo(PX - 12, PY - 80); ctx.lineTo(PX - 12, PY - 40); ctx.lineTo(PX - 42, PY + 10); ctx.quadraticCurveTo(PX - 46, PY + 24, PX - 30, PY + 24); ctx.lineTo(PX + 30, PY + 24); ctx.quadraticCurveTo(PX + 46, PY + 24, PX + 42, PY + 10); ctx.lineTo(PX + 12, PY - 40); ctx.lineTo(PX + 12, PY - 80); f257_tr(a, 4.5);
    ctx.save(); ctx.beginPath(); ctx.moveTo(PX - 30, PY - 10); ctx.lineTo(PX + 30, PY - 10); ctx.lineTo(PX + 42, PY + 10); ctx.lineTo(PX + 30, PY + 22); ctx.lineTo(PX - 30, PY + 22); ctx.lineTo(PX - 42, PY + 10); ctx.closePath(); ctx.fillStyle = fg(.35 * a); ctx.fill(); ctx.restore();
    for (let k = 0; k < 4; k++) { const q = cic_(u, .9, k / 4); aro(PX + Math.sin(q * 9 + k) * 8, lerp(PY + 5, PY - 130, q), 4 + q * 5, a * (1 - q), 2.5); } }
  } finally { ctx.restore(); }
};

Object.assign(SON, {
  f257_crimen: [['whoosh', .3, .25], ['golpe_grave', 'm', .35]],
  f257_ilich: [['pasos', .1, .25], ['tic', .3, .25], ['pulso_grave', .68, .35]],
  f257_metamorfosis: [['campana', .05, .3], ['puerta', .85, .35]],
  f257_siddhartha: [['pasos', .2, .25], ['gota', 'm', .3], ['viento', .8, .2]],
  f257_frankenstein: [['latido', .1, .3], ['multitud', 'm', .25], ['rasgar', .75, .3]],
  f257_jekyll: [['burbujas', .05, .3], ['glitch', 'm', .3], ['pulso_grave', .85, .3]],
});
