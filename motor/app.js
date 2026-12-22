// Video de lista: titular grande los primeros 5 s, luego sube y la lista se va llenando mientras cada punto tiene su gráfico.
// Usa motor.js y base.js (dibujo y ayudas) y los gráficos de graficos/ (G[slug], SON[slug]). Todo es función del tiempo: render(t).
// Pantalla 1080×1920. Zonas: titular arriba (y 268–400 ya encogido) · lista (y 462–1000) · gráfico (centro en y≈1245–1288, ±280) · subtítulos (y 1592) · botón Seguir al final.
(() => {
  let GD, LEY, N, FINV, CH, ZF = 0, T0 = 5;   // T0 = segundos que el titular se queda grande (pedido de Saúl: 5)
  const cabe = (s, o, max) => Math.min(o.z, o.z * max / Math.max(max, ancho(s, o)));

  window.init = async function (D) {
    await document.fonts.load('700 60px Inter'); await document.fonts.load('italic 400 60px "Instrument Serif"'); await document.fonts.load('600 26px "JetBrains Mono"'); await document.fonts.ready;
    GD = D.guion; T0 = GD.titular_s ?? 5; USUARIO = GD.usuario ?? USUARIO; LEY = GD.leyes.map((l, i) => ({ ...l, ...D.tiempos[i] })); N = LEY.length; CH = N > 6;
    LEY.forEach((l, i) => { l.fin = LEY[i + 1] ? LEY[i + 1].a : l.b + .12; l.tn = l.n != null ? l.n - .04 : GD.autor_al_final ? l.m - .04 : l.a; if (!G[l.slug]) throw new Error('No hay gráfico para ' + l.slug); });
    FINV = LEY.at(-1).b + 1.35;
    const S = [['pop', 0, .5], ['whoosh', T0 - .05, .4]];
    LEY.forEach((l, i) => { if (i) S.push(['whoosh', l.a - .08, .3]); S.push(['tic', Math.max(l.a, i < 2 ? 0 : 0) + .02, .4]); for (const [n, k, v] of SON[l.slug] || []) S.push([n, k === 'm' ? l.m : l.a + k * (l.b - l.a), v]); });
    S.push(['clic', LEY.at(-1).b + .7, .5]);
    // avisos: nombres de la lista que no caben a lo ancho
    const AV = [], xn = CH ? 150 : 176, LH = CH ? Math.min(64, 520 / (N - 1)) : 96, zt = CH ? LH * .75 : 60, x0 = xn + (CH ? 18 : 26);
    LEY.forEach((l, i) => { const w = (l.falta ? ancho(l.falta + '  →  ', { z: zt, w: 500 }) : 0) + ancho(l.nombre, { z: zt * 1.05, w: 800 }); if (!l.falta && x0 + w > W - 36) AV.push(`El nombre ${i + 1} («${l.nombre}») no cabe en la lista: acórtalo (${Math.round(x0 + w - (W - 36))} px de más).`); });
    if (N > 10) AV.push(`Son ${N} puntos: la lista está pensada para 10 como máximo.`);
    return { dur: FINV, sfx: S.filter(s => s[1] < FINV - .3).sort((x, y) => x[1] - y[1]), avisos: AV };
  };

  function titular(t, k) {
    const [a, b, c] = GD.titulo, lat = 1 + .035 * pr(t, 0, T0) + .012 * Math.sin(t * 2.2) * (1 - k);
    const zg1 = cabe(a, { z: 124, w: 800 }, 940), zg2 = b ? cabe(b, { f: 'serif', z: 164 }, 960) : 0, zc1 = cabe(a, { z: 60, w: 800 }, 900), zc2 = b ? cabe(b, { f: 'serif', z: 74 }, 900) : 0;
    const y1 = lerp(c ? 506 : b ? 560 : 640, b ? 268 : 306, k), y2 = lerp(c ? 664 : 730, 344, k), z1 = lerp(zg1 * lat, zc1, k), z2 = lerp(zg2 * lat, zc2, k);
    // velo oscuro detrás del titular grande para que mande
    if (k < 1) { const g = ctx.createLinearGradient(0, 330, 0, 960); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, `rgba(0,0,0,${.7 * (1 - k)})`); g.addColorStop(.75, `rgba(0,0,0,${.7 * (1 - k)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 330, W, 630); }
    T(a, 540, y1, { z: z1, w: 800 }); if (b) T(b, 540, y2, { f: 'serif', z: z2 });
    if (c) T(c, 540, 796 - k * 60, { z: cabe(c, { z: 60, w: 600 }, 900), w: 600, a: (1 - k * 1.6) * ap(t, .05, .3) });   // tercer renglón: solo en la portada
    // rayita que se dibuja bajo el titular grande y luego queda como división de la lista
    const yl = lerp(c ? 868 : b ? 850 : 760, b ? 400 : 368, k), wl = lerp(260 * eo(pr(t, .1, .7)), 450, k); linea(540 - wl, yl, 540 + wl, yl, lerp(.9, .3, k), lerp(5, 2, k));
  }

  function lista(t, k) {
    if (k <= 0) return; const Y0 = CH ? 462 : 500, LH = CH ? Math.min(64, 520 / (N - 1)) : 96, zn = CH ? LH * .98 : 90, zt = CH ? LH * .75 : 60, xn = CH ? 150 : 176;
    LEY.forEach((l, i) => {
      const y = Y0 + i * LH, ent = ap(t, T0 + .4 + i * .03, .3) , dicho = t >= l.a, act = dicho && t < l.fin, a0 = ent;
      T(`${i + 1}.`, xn, y - (CH ? 2 : 4) + (1 - ent) * 14, { f: 'serif', z: zn, al: 'right', a: a0 * (dicho ? 1 : .36) });
      if (act) disco(CH ? 62 : 70, y, (CH ? 7 : 10) * (1 + .25 * Math.sin(t * 6)), a0);
      let x0 = xn + (CH ? 18 : 26), z = zt;
      if (l.falta) {   // «Calma → Estoicismo»: lo que falta entra al empezar la frase; la filosofía, cuando la voz la dice
        if (!dicho) return; const pre = c => c.falta[0].toUpperCase() + c.falta.slice(1) + '  →  ';
        z = ZF || (ZF = Math.min(...LEY.map(c => zt * Math.min(1, (W - x0 - 56) / (ancho(pre(c), { z: zt, w: 500 }) + ancho(c.nombre, { z: zt, w: 800 }))))));
        const ef = ap(t, Math.max(l.a + .04, T0 + .48 + i * .03), .28); T(pre(l), x0 - (1 - ef) * 26, y, { z, w: 500, al: 'left', a: ef * (act ? .92 : .5) }); x0 += ancho(pre(l), { z, w: 500 });
      }
      if (t < l.tn) return; const e = ap(t, Math.max(l.tn + .04, T0 + .48 + i * .03), .28);
      T(l.nombre, x0 - (1 - e) * 26, y, { z: z * (act ? pulso(t, l.tn, .3, .05) : 1), w: act ? 800 : 600, al: 'left', a: e * (act ? 1 : .6) });
    });
  }

  function grafico(t, k) {
    const i = Math.max(0, LEY.findLastIndex(l => t >= l.a - .02)), l = LEY[i], ult = i === N - 1;
    const cy = lerp(1262, CH ? 1288 : 1245, k), S = lerp(.97, CH ? .88 : 1.0, k);
    // en la portada, la ley que se está diciendo va en una pastilla (todavía no hay lista)
    if (k < 1) pastilla(t < l.tn ? (l.falta ? `Si te falta ${l.falta}` : `${GD.etiqueta || 'Frase'} ${i + 1}`) : `${i + 1} · ${l.nombre}`, 540, GD.titulo[2] ? 950 : 925, { z: 46, alto: 92, px: 38, w: 700, a: (1 - k) * ap(t, Math.max(.2, l.a), .25), k: rebote(t, Math.max(.2, l.a), .3) * (l.tn > l.a ? pulso(t, l.tn, .3, .1) : 1) });
    const en = ap(t, l.a - .02, .22), fuera = ult ? sal(t, l.b + .05, .2) : sal(t, l.fin - .16, .13), a = en * fuera; if (a <= .003) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(540 + (1 - en) * 46 + Math.sin(t * .8) * 4, cy + Math.cos(t * .6) * 4); ctx.scale(S * (.94 + .06 * en), S * (.94 + .06 * en));
    G[l.slug](Math.max(0, t - l.a), l.b - l.a, (l.m ?? l.b) - l.a, t); ctx.restore();
  }

  // subtítulos sencillos: un pedazo corto a la vez, abajo del gráfico (pedido de Saúl; el reel de referencia lleva los automáticos de Instagram)
  function subs(t) {
    const l = LEY.findLast(l => t >= l.a - .02); if (!l || !l.subs || t > LEY.at(-1).b + .12) return;
    const j = l.subs.findLastIndex(x => t >= x[1] - .04); if (j < 0) return; const [txt, t0] = l.subs[j], e = ap(t, t0 - .04, .12);
    T(txt, 540, 1592 + (1 - e) * 10, { z: cabe(txt, { z: 54, w: 700 }, 940), w: 700, a: e });
  }

  window.render = function (t) {
    INV = 0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    fondo(t, 1);
    const k = eio(pr(t, T0, T0 + .6));
    grafico(t, k); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.setLineDash([]);
    titular(t, k); lista(t, k);
    subs(t); seguir(t, LEY.at(-1).b + .2, CH ? 1340 : 1300);
    resplandor(1);
    const g = ctx.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
})();
