// Ayudas de animación (encima de motor.js). Todo es función del tiempo: nada guarda estado entre un cuadro y otro.
let USUARIO = '@tu_usuario';   // lo pone app.js desde config.json

const ap = (t, t0, d = .28) => eo(pr(t, t0, t0 + d));            // aparece: 0→1 a partir de t0
const sal = (t, t0, d = .22) => 1 - eio(pr(t, t0, t0 + d));       // se va: 1→0 a partir de t0
const entre = (t, a, b, d = .25) => ap(t, a, d) * sal(t, b, d);  // visible entre a y b
const rebote = (t, t0, d = .3) => back(pr(t, t0, t0 + d));        // escala con rebote al entrar
const pulso = (t, t0, d = .3, k = .08) => 1 + k * Math.sin(pr(t, t0, t0 + d) * Math.PI); // golpecito de escala
const cuenta = (t, a, b, hasta, desde = 0) => desde + (hasta - desde) * eoe(pr(t, a, b));   // número que corre
function palabra(s, x, y, t, t0, o = {}) { const k = ap(t, t0, .22); T(s, x, y + (1 - k) * 16, { ...o, a: (o.a ?? 1) * k }); }
// línea quebrada que se va trazando (p de 0 a 1)
function trazo(pts, p, a = 1, lw = 3, cerrar = false) {
  if (a <= 0.003 || p <= 0) return; const P = cerrar ? [...pts, pts[0]] : pts; let total = 0; const L = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); total += d; }
  let resta = total * clamp(p); ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length && resta > 0; i++) { const k = Math.min(1, resta / L[i - 1]); ctx.lineTo(lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)); resta -= L[i - 1]; } ctx.stroke(); ctx.restore();
}
// cierre estándar: usuario y botón «Seguir» que se oprime. tSig = segundo en que aparece.
function seguir(t, tSig, y = 1490) {
  const ab = ap(t, tSig - .1, .25); if (ab <= 0) return; const pres = pr(t, tSig + .5, tSig + .75), k = back(ab) * (1 - .07 * Math.sin(pres * Math.PI)), ya = pres > .5, golpe = Math.sin(pres * Math.PI);
  if (USUARIO) T(USUARIO, 540, y - 145, { f: 'mono', z: 40, w: 500, ls: 3, a: ab * .85 });
  ctx.save(); ctx.translate(540, y); ctx.scale(k * 1.25, k * 1.25);
  rr(-230, -66, 460, 132, 66); ctx.fillStyle = bg(ab * .92); ctx.fill();                          // fondo sólido para que se lea sobre cualquier cosa
  if (golpe > 0.02) { rr(-230, -66, 460, 132, 66); ctx.fillStyle = fg(ab * golpe * .2); ctx.fill(); }   // destello suave al oprimirlo (el texto se sigue leyendo)
  rr(-230, -66, 460, 132, 66); ctx.strokeStyle = fg(ab); ctx.lineWidth = 4; ctx.stroke();
  T(ya ? 'Siguiendo ✓' : 'Seguir', 0, 3, { z: 56, w: 700, col: fg(ab) }); ctx.restore();
}
