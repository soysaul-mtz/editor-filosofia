# Editor de videos de filosofía (motor de videos de lista)

> **Esta carpeta es el editor de la página de Facebook de filosofía de Saúl.** Antes de hacer cualquier video lee, en este orden:
> 1. **`SERIE-FILOSOFIA.md`** — reglas permanentes de la serie (cómo son estos videos). Mandan sobre lo que dice este archivo.
> 2. **`PENDIENTES.md`** — regla temporal: qué falta por hacer ahorita y por dónde seguir.
> 3. Este archivo y los cuatro `docs/`.
>
> Saúl te va a decir cuántos videos quiere. Si no lo dice, pregúntale cuántos antes de gastar voz.


Con esta carpeta haces, de principio a fin, los **videos de lista** de Saúl (@soysaul_mtz): verticales de 20 a 45 segundos, fondo negro con líneas blancas que brillan, un titular grande, una lista numerada que se va llenando y **un gráfico animado por cada punto**, con voz de IA, subtítulos y efectos de sonido. Ejemplos: «Las 9 leyes que NO conoces», «Las mejores frases de los 10 hombres más importantes de la historia», «5 filosofías según lo que te falta», «10 señales de que naciste para los negocios».

Todo se dibuja por código (canvas 2D en un navegador sin ventana) y se arma con ffmpeg. No hay imágenes externas ni video de IA.

Cómo se ve el resultado: abre con Read `videos/f001-7-paradojas/salida/hoja.jpg` y `videos/f002-7-navajas-filosoficas/salida/hoja.jpg` (hojas de contacto de dos videos ya publicados) antes de hacer el primero: son la vara de calidad que Saúl ya aceptó. Para ver cualquier otro, saca su hoja con `./lista hoja <id>`.

## La primera vez en una computadora

Sigue `INSTALAR.md` (Windows 10/11 o Mac; todo queda dentro de esta carpeta, sin administrador, sin Ubuntu ni WSL):
1. Instalar: `powershell -ExecutionPolicy Bypass -File instalar.ps1` (Windows) o `sh instalar.sh` (Mac). Baja ffmpeg, Node, Python y el oído (Whisper) a `herramientas/` y `.venv/`.
2. Llave: el mismo comando con `llave` al final. Sale una ventanita donde la persona pega SU llave de ElevenLabs. Nunca la pidas ni la escribas en el chat ni en un archivo.
3. Prueba: el mismo comando con `verificar`. Arma f001 completo sin gastar créditos (todos los videos hechos ya traen su voz en `tomas/`). Debe terminar con «Todo funciona».
4. Después, siempre `./lista …` (Mac o Git Bash) o `.\lista …` (PowerShell de Windows). En estas guías se escribe `./lista`; en PowerShell es igual con `.\`.

## Qué leer según lo que te pidan

| Te piden | Lee |
|---|---|
| Un video nuevo a partir de un reel («replica este», «hazlo como los de leyes») | Los cuatro documentos de `docs/`, en orden |
| Cambiar el texto o el orden de un video que ya existe | `docs/2-GUION.md` y `docs/4-PRODUCCION.md` |
| Arreglar o mejorar un gráfico | `docs/3-GRAFICOS.md` |
| Algo falla | La tabla del final de `docs/4-PRODUCCION.md` |

No trabajes de memoria: lee el documento que toca antes de empezar.

## El camino completo de un video

1. **Referencia.** En la serie de filosofía no hay reel de referencia: son guiones nuevos (`SERIE-FILOSOFIA.md`). Lee la transcripción **y** el texto que sale en pantalla.
2. **Guion.** `./lista nuevo <id>` y llena `videos/<id>/lista.json` (`docs/2-GUION.md`). En una réplica la voz dice lo mismo que el original.
3. **Cuánto dura.** `./lista boceto <id>` calcula la duración sin gastar. Si pasa de 45 s, se recorta **antes** de pagar la voz.
4. **Gráficos.** Un gráfico propio por punto en `graficos/<tema>.js` (`docs/3-GRAFICOS.md`). Se dibujan y se revisan sobre el boceto: `./lista hoja <id>` y `./lista cuadros <id> 7.5,12`.
5. **Voz.** `./lista voz <id>` (gasta créditos de ElevenLabs solo en lo nuevo). Vuelve a sacar la hoja: los tiempos reales cambian un poco.
6. **Video.** `./lista video <id>` → render, sonido y revisión automática.
7. **Tus ojos.** Abre la hoja y varios cuadros grandes con Read. Un video que no miraste no está terminado.
8. **Entrega.** `./lista entregar <id>` lo copia a la carpeta de `config.json`. Di la ruta, la duración y qué cambiaste respecto al original.

## Reglas que no se rompen

Vienen de correcciones de Saúl. Mandan sobre cualquier valor por defecto.

- **Réplica = guion literal.** La voz dice lo mismo que el reel original, con su título y sus números si los dice. Solo cambia cómo se ve. Los únicos cambios permitidos están en `docs/2-GUION.md`, y todos se le avisan.
- **Máximo 45 segundos.** Si lo literal no cabe, no lo recortes por tu cuenta: dile cuánto dura y qué quitarías.
- **El titular se queda grande los primeros 5 segundos**, mientras la voz ya va explicando. Después sube y aparece la lista.
- **Sin música.** Van a Facebook: se entregan solo con voz y efectos. Sin sonido de moneda y sin barra de avance.
- **Con subtítulos** (los pone el motor solo, abajo del gráfico).
- **La voz es la que él eligió** (`motor/voz.json`). No la cambies ni cambies su velocidad sin que lo pida.
- **Blanco y negro, por código.** Sin color, sin fotos, sin logotipos, sin caras reales.
- **Un gráfico propio por punto**, que se entienda sin leer y que nunca se quede quieto.
- **Prohibido «lo que casi nadie sabe»** y frases hechas de ese tipo, en cualquier texto.
- **Nunca contra los empleados** ni contra nadie que trabaja. Sin promesas de dinero ni milagros.
- **Nunca uses la sesión ni las cookies de Instagram de nadie** para leer o bajar algo. Si un reel pide iniciar sesión, avisa y no lo fuerces.
- **No publiques ni programes nada.** El motor entrega archivos; Saúl los sube a mano.
- **Llaves fuera del chat y de los archivos.**
- **Un render a la vez**, siempre con `./lista` (hace fila y baja la prioridad sola). No lances node, Chrome ni ffmpeg por tu cuenta en paralelo.
- **No gastes voz de más:** primero boceto, luego voz. Cada toma se guarda en `tomas/` y no se vuelve a cobrar mientras no cambie su texto.

## Cómo hablarle a Saúl

Solo entiende español. Mensajes cortos, un paso a la vez: qué hiciste, qué salió y qué le toca decidir. Si algo falló o no lo pudiste comprobar, dilo tal cual. No oyes el audio: cuando una palabra rara pueda sonar mal (nombres en otro idioma), pídele que la escuche.

## Qué hay en la carpeta

| Carpeta o archivo | Para qué |
|---|---|
| `docs/` | El formato, el guion, cómo dibujar gráficos y la producción |
| `lista` | Todos los comandos (`./lista` sin nada los enseña) |
| `videos/<id>/lista.json` | Un video = un archivo: titular, puntos y lo que dice la voz. Trae los 8 ejemplos originales (01–08) y los ~120 de filosofía (fNNN) |
| `graficos/` | Los gráficos, por tema. `_piezas.js` son las piezas comunes; `fNNN.js` es uno por video de filosofía |
| `motor/` | Dibujo (`motor.js`, `base.js`, `app.js`), voz, render, mezcla y revisión. `voz.json` y `pronunciacion.json` se editan; lo demás casi nunca |
| `tomas/` | Las voces ya pagadas (una por punto). No las borres |
| `sfx/` | 58 efectos de sonido (`sfx/LISTA.md`) |
| `serie/registro.md` | Todos los videos de filosofía hechos y sus conceptos (para no repetir) |
| `serie/para-saul.md` | Nombres y frases que Saúl debe escuchar |
| `herramientas/` | Lo que baja el instalador (ffmpeg, Node, Python): no se sube a GitHub |
| `config.json` | Usuario del botón «Seguir», duración máxima y carpeta de entrega |
