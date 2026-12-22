# 1 · El formato

## De dónde sale

Saúl mandó reels de listas que ya eran virales («11 leyes que no conoces», «las mejores frases de…», «10 señales de que…») y pidió hacerlos con su look de gráficos negros y voz de IA. La idea no es inventar el tema: es tomar una lista que ya probó que funciona y **hacerla ver mejor**. Él cree que puede volverse un formato fuerte de su cuenta, y los sube a mano para medirlos.

## Qué se ve, segundo a segundo

La pantalla mide 1080 × 1920. Todo es fondo negro con puntitos que flotan, líneas blancas con brillo y una viñeta suave.

| Momento | Qué pasa |
|---|---|
| 0 a 5 s | **Titular grande** al centro (renglón 1 grueso, renglón 2 en cursiva). La voz ya va explicando el primer punto: abajo del titular hay una pastilla con «1 · Nombre» y el gráfico de ese punto ya se mueve. |
| 5 a 5.6 s | El titular se encoge y sube. Aparece la lista numerada, con los números en gris. |
| Cada punto | Su número se enciende, el nombre entra a la lista en negrita con un puntito que late, y abajo vive su gráfico. Los puntos ya dichos se quedan en gris claro. |
| Todo el tiempo | Subtítulos de un pedazo corto, abajo del gráfico. |
| Al final | El último gráfico se va y entra el usuario con el botón «Seguir», que se oprime y cambia a «Siguiendo ✓». El video acaba 1.35 s después de la última palabra. |

Zonas de la pantalla (ya con la lista arriba):

| Zona | Alto (y) |
|---|---|
| Titular encogido | 268 a 400 |
| Lista | 462 a 1000 |
| Gráfico | centro en 1245 (listas de hasta 6) o 1288 (de 7 a 10); ocupa ±280 alrededor |
| Subtítulos | 1592 |
| Botón «Seguir» | 1300 o 1340, solo al final |

Con 7 puntos o más la lista se aprieta sola (letra más chica) y el gráfico se dibuja al 88 %.

## Las cuatro variantes que ya existen

Todas usan el mismo motor; cambia lo que va en `lista.json`.

| Variante | Ejemplo | Qué dice la voz en cada punto | Qué tiene de especial |
|---|---|---|---|
| **Nombre y explicación** | `01` a `05` (leyes) | «Ley de Parkinson: el trabajo se expande…» y, si hay, una segunda frase | El nombre entra a la lista en cuanto empieza el punto |
| **Frase y autor** | `06` (frases) | La cita y después «Marco Aurelio.» | `autor_al_final`: el nombre entra a la lista cuando la voz lo dice. En la portada la pastilla dice «Frase 1» hasta que se revela |
| **Lo que te falta → qué estudiar** | `07` (filosofías) | «Si te falta calma, estudia estoicismo.» y la idea | La lista se lee «Calma → Estoicismo» (`falta` y `revela`) |
| **Lista numerada hablada** | `08` (señales) | El título primero (`intro`), y en cada punto «Uno.» y la señal | El número no sale en subtítulos (`sub_desde`) |

Si un reel nuevo no cabe en ninguna, primero intenta resolverlo con estas opciones. Cambiar `motor/app.js` es el último recurso, y si lo haces vuelve a sacar la hoja de los 8 ejemplos para confirmar que no se movieron.

## Medidas que hay que respetar

- **Duración:** 45 s como máximo. El video dura lo que la voz más 1.35 s.
- **Cuánto texto cabe:** la voz va a unas 3.5 palabras por segundo ya acelerada. En 45 s caben **unas 150 palabras** (840 letras) contando todo lo que se dice. `./lista boceto` te da el número antes de gastar.
- **Puntos:** de 5 a 10. Con 11 no cabe la lista: se quitan los más flojos o los que se repiten en otro video, y se avisa.
- **Nombre en la lista:** corto. Hasta unas 24 letras si son 6 puntos o menos; hasta unas 30 si son de 7 a 10. El motor avisa si uno no cabe.
- **Titular:** dos renglones cortos (se ajustan solos al ancho). Admite un tercer renglón que solo se ve en la portada.
- **Voz:** la de `motor/voz.json`, a velocidad 1.2 y luego acelerada 1.06. Las pausas largas que hace después de cada nombre se aprietan solas a 0.11 s.
- **Sonido:** voz a −16 LUFS, un `tic` y un `whoosh` automáticos por punto, más los efectos propios de cada gráfico. Sin música.

## Por qué está hecho así

- El titular de 5 segundos es el gancho: se lee de un vistazo y promete la lista completa.
- La lista a la vista hace que la gente se quede a ver cuántos faltan.
- El gráfico es lo que lo separa del original: cada punto se entiende con los ojos, sin leer.
- Sin música y sin publicar: Saúl le pone el audio de moda al subirlo y decide dónde va.
