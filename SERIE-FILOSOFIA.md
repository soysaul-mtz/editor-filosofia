# Serie filosofía para Facebook — instrucciones para quien produce videos

Saúl (solo entiende español) pidió **300 videos** para una **página de Facebook de filosofía**: videos que hagan sentir intelectual a quien los ve. Es el formato de su reel «Las 9 leyes que NO conoces», que ya funcionó. Ya están hechos y aprobados como vara de calidad:

- `videos/f001-7-paradojas` → «Las 7 paradojas que NO conoces» (gráficos en `graficos/paradojas.js`)
- `videos/f002-7-navajas-filosoficas` → «7 navajas filosóficas que NO conoces» (`graficos/navajas.js`, reusa `ockham` y `hanlon` de `leyes.js`)

Antes de empezar lee **CLAUDE.md** y los cuatro `docs/` (en orden). Abre la hoja de f001 (`videos/f001-7-paradojas/salida/hoja.jpg`) con Read para ver el nivel.

## Lo que cambia respecto a CLAUDE.md (manda esto)

- **No son réplicas: son guiones nuevos.** Tú eliges el tema dentro de tu bloque, escribes la lista y la produces de punta a punta. **No esperes aprobación de Saúl para cada guion** (él solo dice cuántos videos quiere). Tú eres el revisor: si algo no está bien, lo arreglas tú.
- **Sin música** (ya lo hace el motor). **Sin usuario arriba del botón** (ya lo hace el motor).
- **Público:** Facebook, México, sobre todo de 35 a 64 años. Temas que cualquiera entienda y que le dé gusto contar después. Nada de nicho académico, nada de negocios ni de IA.
- Títulos de dos renglones cortos. El que ya funcionó es «Las N ___ / que NO conoces»; úsalo en la mayoría y varía con otros igual de directos («N ideas de Nietzsche / que te cambian la mente», «N palabras griegas / sin traducción», «Si te falta X / estudia…» con la variante de filosofías). Nada de «lo que casi nadie sabe» ni frases hechas de IA.
- **De 5 a 8 puntos**, boceto **≤ 43 s**. Cada punto: «Nombre: explicación clara.» y, si ayuda, una segunda frase corta que lo aterrice a la vida de quien lo ve.
- **Datos correctos.** Solo conceptos, autores y citas que de verdad existen y están bien atribuidos. Si una cita es de atribución dudosa, no la uses. Mejor explicar el concepto que citar.
- Español neutro de México, de «tú». Sin promesas, sin religión a favor o en contra, sin política partidista.

## Reglas para que varios trabajemos a la vez sin pisarnos

1. **Tus ids y tu bloque** salen de `PENDIENTES.md` (o te los da quien te lanza, por ejemplo `f031` a `f077`, bloque A). Carpeta: `videos/fNNN-titulo-corto`. Nombre de archivo final: `NNN - <Título completo>.mp4` (ej. `003 - Las 6 falacias que NO conoces.mp4`).
2. **Gráficos:** un archivo por video, `graficos/fNNN.js`, y **todos sus gráficos con prefijo `fNNN_`** (`G.f003_caverna`). No edites archivos de gráficos de otros, ni `_piezas.js`, ni `motor/`.
3. **Pronunciación:** NO edites `motor/pronunciacion.json`. Usa `"dice": {"Schopenhauer": "Shópenjauer"}` dentro de tu `lista.json`.
4. **No repitas conceptos:** antes de escribir un guion lee `serie/registro.md` (todo lo ya hecho por todos). Un concepto ya usado no se vuelve a usar. Al terminar cada video, **agrega una línea** al final con `>>` (nunca reescribas el archivo):
   `echo "f003 | Las 6 falacias que NO conoces | Hombre de paja, Ad hominem, ..." >> serie/registro.md`
5. **Renders:** siempre con `./lista` (hace fila con los demás, baja la prioridad y, en Mac, espera si la memoria está baja). Nunca lances node, Chrome ni ffmpeg por tu cuenta. Es normal que un comando tarde en arrancar porque hay otro en turno.
6. **Voz:** `./lista voz` gasta créditos de ElevenLabs (≈ 800 por video). Primero boceto y gráficos revisados, luego voz. Si un error dice que no hay créditos, para y repórtalo.

## El camino de cada video

1. Escoge el tema y los puntos (revisa `serie/registro.md`).
2. `./lista nuevo fNNN-...` → llena `lista.json` → `./lista boceto` (≤ 43 s).
3. Dibuja un gráfico propio por punto en `graficos/fNNN.js` (`docs/3-GRAFICOS.md`): metáfora clara, grande (que ocupe buena parte de ±280; si te queda chico, envuélvelo en `ctx.save(); ctx.scale(1.3, 1.3); … ctx.restore();`), remate amarrado a `d`/`m`, nunca quieto, letreros con `mono_` de tamaño 22 o más (los de 20 no se leen). `node --check graficos/fNNN.js`.
4. `./lista hoja fNNN-... 1` y **ábrela con Read**. Corrige lo chico, lo encimado o lo que se salga. Saca cuadros grandes de los dudosos.
5. `./lista voz` → `./lista video` (lee la revisión: duración, pausas quietas, palabras no oídas; si un nombre se oye muy mal, ajusta `dice` y rehaz la voz de ese punto).
6. Mira 3 o 4 cuadros del mp4 final. Luego `./lista entregar fNNN-...` y la línea en `serie/registro.md`.

## Al terminar tu tanda

Responde corto: qué ids hiciste (título y duración de cada uno), qué conceptos usaste, cualquier cosa que no pudiste comprobar y cualquier error del motor.

## Si sale «ALTO»

Si cualquier comando de `./lista` dice **ALTO** (disco casi lleno o el disco de la entrega desconectado), **detente por completo**: no hagas más videos, no reintentes y repórtalo en tu respuesta final.
