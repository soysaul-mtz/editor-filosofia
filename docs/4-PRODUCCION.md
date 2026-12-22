# 4 · Producción

## Los comandos

Todo se hace con `./lista` desde la carpeta del motor. El `<id>` es el nombre de la carpeta dentro de `videos/`.

| Comando | Qué hace | ¿Gasta? |
|---|---|---|
| `./lista todos` | Enseña los videos y en qué van (sin voz, boceto, con voz, terminado) | No |
| `./lista nuevo <id>` | Crea `videos/<id>/lista.json` con la plantilla | No |
| `./lista cuanto <id>` | Cuántas tomas nuevas y cuántos caracteres costaría la voz | No |
| `./lista boceto <id>` | Tiempos calculados por el largo del texto, sin voz. Sirve para ver duración y dibujar | No |
| `./lista voz <id>` | Genera las tomas que falten y arma la voz completa con sus tiempos | **Sí**, solo lo nuevo |
| `./lista hoja <id> [cada]` | Hoja de contacto: un cuadro cada 1.5 s (o cada lo que digas) → `salida/hoja.jpg` | No |
| `./lista cuadros <id> 3.2,10.5` | Cuadros sueltos a tamaño completo → `salida/cuadro_*.jpg` | No |
| `./lista video <id>` | Render completo + sonido + revisión → `salida/<archivo>.mp4` | No |
| `./lista revisar <id>` | Solo la revisión | No |
| `./lista entregar <id>` | Revisa y copia el video a la carpeta de entrega (`config.json`) | No |

Los que dibujan hacen fila solos: si uno tarda en arrancar, es que hay otro en turno. Un video de 40 s tarda de 2 a 6 minutos en renderizar, según la computadora.

## El orden, con sus paradas

1. `herramientas/referencia.sh <liga>` → leer transcripción y hoja.
2. `./lista nuevo <id>` → llenar `lista.json`.
3. `./lista boceto <id>` → **si pasa de 45 s, parar y resolver** (`docs/2-GUION.md`, paso 5).
4. Dibujar los gráficos sobre el boceto, mirando hojas y cuadros.
5. `./lista cuanto <id>` → `./lista voz <id>`.
6. `./lista hoja <id>` otra vez, ya con la voz real.
7. `./lista video <id>`.
8. Mirar el resultado (lista de abajo).
9. `./lista entregar <id>` y avisar.

Si Saúl pide un cambio de texto en un punto: cambia `lista.json`, corre `./lista voz` (solo se paga ese punto) y `./lista video`. Si pide cambiar un gráfico: edítalo, mira la hoja y corre `./lista video`; la voz no se toca.

## La voz

- Sale de ElevenLabs. La voz y sus ajustes están en `motor/voz.json`: es **Martin Osborne**, la que Saúl eligió oyendo muestras. No se cambia sin que él lo pida.
- Es una voz de la Biblioteca de ElevenLabs. Si la cuenta responde que no la encuentra, hay que agregarla a «Mis voces» desde la Biblioteca (búscala por nombre). Eso lo hace la persona en la página de ElevenLabs.
- Cada punto es una toma aparte y se guarda en `tomas/`. Si dos videos comparten un punto con el mismo texto, se paga una sola vez. Cambiar una coma del texto hace que esa toma se pague de nuevo.
- Costo: un crédito por letra, más o menos. Un video de 45 s son unas 850 letras.
- El motor aprieta solo las pausas largas, pone 0.12 s entre punto y punto y acelera todo 1.06.
- La llave: `./llave.sh` (la persona, en su terminal) o la variable `ELEVENLABS_API_KEY`. En Linux queda en `~/.config/videos-lista/elevenlabs`, fuera de esta carpeta.

## Lista de revisión antes de entregar

`./lista video` ya revisa esto y lo imprime:

- **Duración** ≤ 45 s.
- **Volumen** cerca de −16 LUFS.
- **Pausas quietas** de más de 0.5 s (un gráfico que se quedó sin movimiento).
- **Lo que dice la voz**, si hay Whisper: qué porcentaje del guion se entiende y qué palabras no se oyeron. Los nombres propios casi siempre salen escritos distinto; lo que importa es que no falte una frase. El texto oído queda en `salida/voz_oida.txt`.
- **Avisos** del motor: nombres que no caben en la lista, efectos que no existen.

Esto lo revisas tú, con los ojos (abre los archivos con Read):

- [ ] La hoja completa (`./lista hoja <id> 1`): ¿cada punto tiene un gráfico distinto y se entiende sin sonido?
- [ ] El cuadro 0: el titular se lee completo y entero, sin cortarse a los lados.
- [ ] Un cuadro en el segundo 5.3 (el titular subiendo): nada encimado.
- [ ] Un cuadro a media lista y otro en el último punto: los nombres caben, el gráfico no pisa la lista ni los subtítulos.
- [ ] El último segundo: el botón «Seguir» con el usuario correcto.
- [ ] Los subtítulos dicen lo mismo que `lista.json`, sin faltas de ortografía.
- [ ] El guion contra el original: mismo orden, mismas frases, y apuntado cada cambio que hiciste.

## El mensaje de entrega

Corto y en español. Debe decir:

1. Dónde quedó el video y cuánto dura.
2. Qué cambiaste respecto al original (voseo, un nombre corregido, un punto que quitaste para caber) o «va literal».
3. Qué necesitas que él revise con el oído (nombres en otro idioma) o que decida.
4. Lo que no pudiste comprobar, tal cual.

No digas que quedó publicado ni programado: eso no lo haces tú.

## Si algo falla

| Qué sale | Qué hacer |
|---|---|
| «No encontré Chrome ni Chromium» | `./instalar.sh` baja uno a `.navegador/`. O `export CHROME=/ruta/al/navegador` |
| «No pude abrir el navegador» / faltan librerías (`libnss3`, `libatk`…) | En Linux: `sudo npx --yes playwright install-deps chromium`, o la lista de `apt-get` que imprime `./instalar.sh`. Sin `sudo`, avísale a la persona |
| «Failed to launch the browser process» una sola vez | Suele ser pasajero: repite el comando |
| «No hay gráfico para X» | El `grafico` de `lista.json` no existe en `graficos/`: falta dibujarlo o está mal escrito |
| «ERROR al cargar los gráficos» | Error de escritura en un archivo de `graficos/`. Revísalo con `node --check graficos/<archivo>.js` |
| «ERROR al dibujar t=…» | Un gráfico truena en ese segundo: casi siempre una variable que no existe o una pieza mal llamada |
| «La lista cambió después de armar la voz» | Corre `./lista voz <id>` (o `boceto`) otra vez |
| «Este video solo tiene BOCETO» | Para el video final falta `./lista voz <id>` |
| «Falta la llave de ElevenLabs» | La persona corre `./llave.sh`. No la pidas en el chat |
| ElevenLabs contesta 401 | La llave está mal o vencida |
| ElevenLabs contesta que no encuentra la voz | Agregarla desde la Biblioteca de voces (ver «La voz») |
| ElevenLabs contesta que no hay créditos (`quota_exceeded`) | Avísale a la persona cuántos faltan (`./lista cuanto <id>`) |
| Las letras se ven distintas o sale un cuadrito en vez de un signo | Las letras del motor están en `motor/fonts/`. Usa solo signos que tenga Inter (`+ − × % ? ✓ →`); nada de emojis |
| «La fila lleva 30 min» | Un render anterior se quedó colgado: revisa si hay un `node motor/render.mjs` vivo y la carpeta candado que indica el mensaje |
| El video sale sin efectos | El nombre del efecto no existe en `sfx/` (el render lo avisa) |
| `referencia.sh` no baja el reel | Pide sesión o está privado. No uses la cuenta de nadie: pídele a Saúl el video o el texto |
| El video dura más de 45 s con la voz real | Regresa a `docs/2-GUION.md`, paso 5 |

## Cambios al motor

Si corriges algo del motor (`motor/`, `lista`, los instaladores), anótalo en `CAMBIOS.md` (qué archivo y por qué) para que Saúl pueda pasarlo a su copia. Después de tocar `motor/app.js` o `graficos/_piezas.js`, saca la hoja de los 8 ejemplos y confirma que siguen viéndose igual.
