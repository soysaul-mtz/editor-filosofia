# 3 · Los gráficos

Cada punto de la lista lleva **su propio gráfico**: un dibujo de líneas blancas que se mueve mientras la voz dice ese punto y que explica la idea sin palabras. Es lo que más trabajo lleva y lo que hace que el video valga.

Antes de dibujar, lee `motor/motor.js`, `motor/base.js` y `graficos/_piezas.js` (son cortos: ahí están todas las piezas) y mira dos o tres gráficos de `graficos/leyes.js` y `graficos/senales.js`.

## Dónde van

- Un archivo por tema en `graficos/`: `graficos/habitos.js` para un video de hábitos. El motor carga solos todos los `.js` de esa carpeta.
- Cada archivo se carga envuelto en su propia función: las funciones y `const` de ayuda que escribas ahí no chocan con las de otros archivos, y tampoco se ven desde ellos. Lo que quieras compartir entre archivos va en `graficos/_piezas.js`.
- Ponle a cada gráfico un prefijo del tema (`h_madrugar`, `h_leer`): si dos archivos definen el mismo nombre, uno tapa al otro sin avisar.
- Antes de dibujar uno nuevo, busca si ya existe: hay 44 (`grep -n "^G\." graficos/*.js`). Reusar el de «Pareto» para otro video que habla de Pareto está bien; reusar un dibujo para una idea distinta, no.

## La forma de un gráfico

```js
// Ley de Parkinson: el trabajo se estira hasta llenar el tiempo.
G.parkinson = (u, d, m, t) => {
  reloj(0, -150, 96, u * 5.5, ap(u, .1));                               // el reloj gira todo el tiempo
  const e = eio(P_(u, .5, d * .92)), w = lerp(150, 520, e), y = 90, h = 110;   // la barra se ensancha de 0.5 s a casi el final
  rr(-w / 2, y, w, h, 16); ctx.strokeStyle = fg(ap(u, .25)); ctx.lineWidth = 4; ctx.stroke();
  …
};
```

| Dato | Qué es |
|---|---|
| `u` | Segundos desde que la voz empieza este punto. Empieza en 0. |
| `d` | Lo que dura el punto, en segundos (normalmente de 2.5 a 6). |
| `m` | Segundo (contado igual que `u`) en que empieza la **segunda frase**. Si el punto tiene una sola frase, vale `d`. En las citas es cuando se dice el autor; en «si te falta…», cuando empieza la idea. |
| `t` | Tiempo global del video. Casi nunca hace falta. |

**Coordenadas:** el centro del gráfico es (0, 0); x crece a la derecha, y hacia abajo. Todo debe caber en **±280**. El motor lo coloca, lo escala y lo hace aparecer y desaparecer (entra en 0.22 s, sale en 0.15 s): tú no te ocupas de eso.

## Reglas

1. **Una metáfora clara por punto.** Que alguien sin sonido entienda de qué va: una escalera donde el monito sube hasta el escalón en que ya no puede (Peter), un abanico de opciones que se recorta (Hick), una batería que se vacía con la rutina. Piensa primero el objeto y lo que le pasa; después lo dibujas.
2. **Tres tiempos.** Entrada rápida (0 a 0.3 s) → desarrollo → **remate** que cae con la idea (en `m` si hay segunda frase; si no, hacia el 60–70 % de `d`). Después del remate algo sigue vivo hasta el final.
3. **Nunca quieto.** Siempre se mueve algo: un giro lento, un latido, partículas, un péndulo. `./lista video` mide las pausas de más de medio segundo y te las marca.
4. **Amarrado a `d` y a `m`, no a segundos fijos.** La voz cambia de duración si se rehace. Escribe `d * .6` o `m + .2`, no `3.4`. Los segundos fijos solo para entradas cortas del principio (`ap(u, .1)`).
5. **Función pura del tiempo.** Nada de `Math.random()`, ni variables que guarden algo entre un cuadro y otro: el motor dibuja cuadros sueltos y en cualquier orden. Para azar usa `hash(a, b, k)` o `rng(semilla)`.
6. **Blanco y negro.** Solo `fg(alfa)` (blanco) y `bg(alfa)` (negro). Los grises salen del alfa. Sin colores, imágenes ni emojis.
7. **Casi sin letras.** Los subtítulos ya dicen la frase: no la repitas. Se valen signos grandes (`?`, `×10`, `+`, `−`, `%`) y letreritos de una o dos palabras con `mono_()`. Nada más.
8. **Grande y con cuerpo.** El objeto principal ocupa de la mitad a todo el cuadro de ±280. Líneas de 4 a 5 de grosor; 2 a 3 para detalles.
9. **Arriba, cuidado en la portada.** Los primeros 5 segundos hay una pastilla justo encima del gráfico («1 · Nombre»). En los gráficos de los dos primeros puntos no pongas nada por arriba de y = −250.
10. **Lo de adelante tapa a lo de atrás.** Rellena con `bg(1)` antes de trazar el borde de un objeto que pasa por encima de otro (así está hecho el `pez` y el `foco`).
11. **El brillo quema.** Todo lo blanco resplandece. Un relleno blanco grande se ve como mancha: úsalo en cosas chicas (una barra, una casilla) y deja los cuerpos grandes solo en línea, o rellenos con `fg(.08)` a `fg(.25)`.
12. **Distinto de los demás.** Dentro de un video, ningún gráfico se parece a otro: si en un punto hay monito subiendo, en el siguiente no.

## Las piezas

**Tiempo y curvas** (`motor.js`, `base.js`)

| Pieza | Qué hace |
|---|---|
| `pr(t, a, b)` · `P_(u, a, b)` | Avance de 0 a 1 entre `a` y `b` |
| `eio(x)` `eo(x)` `ei(x)` `eoe(x)` `back(x)` | Curvas: suave, frena, arranca, frena fuerte, con rebote |
| `ap(u, t0, d=.28)` | Aparece: de 0 a 1 a partir de `t0` |
| `sal(u, t0, d=.22)` | Se va: de 1 a 0 a partir de `t0` |
| `entre(u, a, b, d=.25)` | Visible solo entre `a` y `b` |
| `rebote(u, t0, d=.3)` · `pulso(u, t0, d=.3, k=.08)` | Escala con rebote al entrar · golpecito de escala |
| `cuenta(u, a, b, hasta, desde=0)` | Número que corre |
| `cic_(u, vueltas, desfase)` | Ciclo de 0 a 1 que se repite |
| `lerp(a, b, k)` `clamp(x, a=0, b=1)` | Mezcla y tope |
| `hash(a, b, k)` · `rng(semilla)` | Azar fijo (mismo resultado siempre) |

**Dibujo**

| Pieza | Qué hace |
|---|---|
| `linea(x0, y0, x1, y1, a=1, grosor=2, [rayas])` | Línea (con `[10, 12]` sale punteada) |
| `disco(x, y, r, a=1)` · `aro(x, y, r, a=1, grosor=2, ang0, ang1, [rayas])` | Círculo relleno · círculo o arco |
| `rr(x, y, ancho, alto, radio)` | Traza un rectángulo redondeado; después tú haces `ctx.fillStyle = fg(a); ctx.fill()` o `ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke()` |
| `trazo([[x, y], …], avance, a=1, grosor=3, cerrar=false)` | Línea quebrada que se va dibujando |
| `flecha(x0, y0, x1, y1, avance, a=1, grosor=5)` | Flecha que crece |
| `tache(x, y, r, avance, a, grosor)` · `palomita(x, y, r, avance, a, grosor)` | ✗ y ✓ que se trazan |
| `T(texto, x, y, {z, w, a, f, al, ls})` | Texto. `z` tamaño, `w` grosor (800 = grueso), `f: 'serif'` cursiva o `'mono'` máquina, `al: 'left'` |
| `mono_(texto, x, y, a, z=24)` | Letrerito en letra de máquina |
| `monito(x, y, {s, a, inc, brazos})` | Monito de palo con los pies en (x, y). `inc` lo inclina, `brazos` de −1 a 1 |
| `reloj(x, y, r, giro, a)` · `engrane(x, y, r, giro, a)` · `foco(x, y, escala, a, brillo)` · `globo(x, y, r, giro, a)` · `pez(x, y, ángulo, escala, a)` | Objetos ya hechos |
| `camara({yaw, pitch, dist})` → `P(x, y, z)` · `caja` · `linea3` · `poli3` · `aro3` | 3D sencillo, por si un punto lo pide (pon `cx: 0, cy: 0` en la cámara para que quede centrado) |

Y todo el `ctx` de canvas para lo que no esté: curvas (`ctx.bezierCurveTo`), elipses, recortes, `ctx.save()` / `ctx.restore()`. Si usas `ctx.save()`, cierra siempre con `ctx.restore()`.

Si una pieza nueva te va a servir en más videos (una casa, una moneda, una gráfica de barras), ponla en `_piezas.js`.

## Un ejemplo con remate en `m`

```js
// Ley de Hick: más opciones, más lento decides. «Recorta el menú y decidirás más rápido.»
G.hick = (u, d, m) => {
  const corta = eio(P_(u, m, m + .45)),                                  // 0 → 1 cuando empieza la segunda frase
        n = Math.round(lerp(lerp(2, 9, eio(P_(u, .2, m * .8))), 2, corta));   // las opciones crecen de 2 a 9 y luego se recortan a 2
  disco(0, 170, 16, 1);                                                  // quien decide
  for (let i = 0; i < 9; i++) { if (i >= n) continue;                    // cada opción: una línea y su tarjeta
    const an = lerp(-2.7, -.44, i / 8), ex = Math.cos(an) * 250, ey = 170 + Math.sin(an) * 330, a = ap(u, .2 + i * .02);
    linea(0, 170, ex, ey, a * .6, 3); rr(ex - 34, ey - 22, 68, 44, 10); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke(); }
  const vel = 9 / Math.max(2, n); aro(0, 170, 54, .35, 4); aro(0, 170, 54, 1, 6, -1.57, -1.57 + ((u * vel) % 6.2832));   // el reloj gira más lento con más opciones
  palomita(0, 20, 34, P_(u, m + .5, m + .8), 1, 9);                      // decide
};
```

Lo que hace bien: se entiende sin leer, tiene desarrollo (las opciones crecen), remate justo en `m` (se recortan y sale la palomita) y el reloj nunca se detiene.

## Los efectos de sonido

Al final de tu archivo, junto a los gráficos:

```js
Object.assign(SON, {
  h_madrugar: [['campana', .08, .3], ['ascenso', 'm', .3]],
  h_leer: [['pagina', .3, .3]],
});
```

Cada efecto es `[nombre, cuándo, volumen]`.

- **nombre:** uno de `sfx/LISTA.md`. Si no existe el que quieres, usa el más parecido.
- **cuándo:** fracción de la duración del punto (0 al empezar, 1 al terminar) o `'m'` (al empezar la segunda frase). Debe caer en el instante en que **se ve** el movimiento: si la tijera corta en `d * .47`, el efecto va en `.47`.
- **volumen:** de 0.3 a 0.4. Quedan por debajo de la voz.
- De 1 a 3 por gráfico. El `tic` y el `whoosh` de cada cambio de punto ya los pone el motor.
- Sin sonido de moneda (regla de Saúl).

## Cómo trabajar

1. Haz una tabla, punto por punto: **qué objeto es, qué le pasa y cuál es el remate**. Revisa que no haya dos parecidos.
2. `./lista boceto <id>` para tener tiempos sin gastar voz. Los segundos de cada punto están en `videos/<id>/voz/tiempos.json` (`a` empieza, `m` segunda frase, `b` termina).
3. Dibuja de dos en dos o de tres en tres, no los diez de golpe.
4. `./lista hoja <id> 0.75` y **abre la hoja con Read**. Pregúntate: ¿se entiende sin sonido?, ¿está grande?, ¿hay algo encimado, cortado o vacío?, ¿se sale de su zona y pisa la lista o los subtítulos?
5. De cada gráfico mira tres cuadros a tamaño completo: al entrar, a la mitad y en el remate. `./lista cuadros <id> 6.2,7.5,8.9`.
6. Corrige y repite. Con la voz real (`./lista voz`), saca la hoja otra vez.

Si el render dice «ERROR al cargar los gráficos» o «ERROR al dibujar t=…», trae el archivo y la línea: es un error de escritura en tu gráfico.

## Errores que ya pasaron (no los repitas)

| Qué se vio | Cómo se arregló |
|---|---|
| El monito quedaba metido dentro de la piedra que empujaba | Se recorrió su posición respecto al objeto. Revisa en cuadro grande todo lo que se toca |
| Letreros del gráfico encimados con la pastilla de la portada | Se bajaron a y = −252. Nada por arriba de −250 en los primeros puntos |
| Un camino curvo se veía cuadrado | Se rehízo con una curva de más puntos. Las curvas, con `bezierCurveTo` o con 20 puntos o más |
| Un tramo de un segundo sin movimiento (la frase era larga) | Se le agregaron chispas y un latido. Lo que dura `d` debe moverse todo `d` |
| El nombre de la lista aparecía antes de que la voz lo dijera, en una cita | `autor_al_final` y `revela`: el nombre entra cuando se dice |
| El nombre en la lista quedaba tapado por el titular mientras subía | La lista entra 0.4 s después del titular (ya está en el motor) |
