# Pendientes ahorita (regla temporal, 21 dic 2026)

Esto cambia con el tiempo. Las reglas permanentes de cómo son los videos están en `SERIE-FILOSOFIA.md`. Cuando termines lo de aquí, o Saúl te pida otra cosa, manda lo que diga Saúl.

## Dónde va la serie

- La meta es de **300 videos**. Van **104 terminados**, que Saúl ya tiene, y faltan **196**.
- Todo lo hecho está en `serie/registro.md`, con una línea por video. Léelo antes de cada guion: **un concepto que ya está ahí no se repite.**
- Saúl dice cuántos videos quiere en cada tanda. Si no lo dice, pregúntale antes de gastar voz.

## Los 4 bloques y sus números

Cada bloque tiene un rango de ids y un tema. Sigue la numeración en orden dentro de cada bloque.

| Bloque | Ids | Tema | Terminados | Faltan | Sigue con |
|---|---|---|---|---|---|
| A | f001–f077 | Ciencia, paradojas, misterios, lógica y curiosidades del universo y la mente | 28 | 49 | f028 y f030 (a medias), luego f031 |
| B | f078–f152 | Filósofos y escuelas: estoicos, Nietzsche, oriente, griegos, lecciones de vida | 24 | 51 | f102–f105 (a medias), luego f106 |
| C | f153–f227 | Psicología: sesgos, emociones, hábitos, persuasión, relaciones, memoria | 24 | 51 | f177–f180 (a medias), luego f181 |
| D | f228–f300 | Palabras sin traducción, mitos, literatura, culturas, frases e historia de las ideas | 28 | 45 | f256–f259 (a medias), luego f260 |

**Primero termina los 14 que están a medias.** Ya tienen su guion escrito y su lugar en la numeración.

| Video | En qué quedó | Qué falta |
|---|---|---|
| f028-6-misterios-del-tiempo, f030-6-peleas-de-cientificos | Guion, gráficos y voz pagada (en `tomas/`) | `./lista voz` (no cobra, toma la voz guardada), `./lista video`, revisar, entregar y su línea en el registro |
| f177–f180, f256–f259 | Guion, boceto y gráficos (`graficos/fNNN.js`) | Revisar la hoja, `./lista voz`, video, revisar, entregar y registro |
| f102–f105 | Solo guion y boceto, sin gráficos | Dibujar `graficos/fNNN.js`, hoja, voz, video, entregar y registro |

Antes de pagar la voz de cada uno, vuelve a leer `serie/registro.md` por si algún concepto ya se usó, y cámbialo si choca.

Ojo: f027 y f029 ya están **terminados y entregados**. Aunque no tengan video en esta carpeta, no se vuelven a hacer.

## Temas libres que se sugirieron (comprueba en el registro que sigan libres)

- **A:** naturaleza, tiempo, azar, debates de la ciencia, inventos, cuerpo humano, animales con conductas raras, matemáticas de todos los días.
- **B:** amistad, amor, familia y padres, hábitos diarios de filósofos, Sócrates, Heráclito, Pascal, Montaigne, Rousseau, el tao.
- **C:** inteligencia emocional, motivación, presión de grupo, ego, miedo, sueño, decisiones, felicidad según la ciencia.
- **D:** escritores, mayas y Popol Vuh, Edad Media, grandes debates, refranes con historia, palabras de otros idiomas.

## Nombres que Saúl debe escuchar

`serie/para-saul.md` trae los nombres y frases que la voz pudo decir mal. Cuando entregues un video con nombres raros, agrégalos ahí y díselos a Saúl.

Hay 4 videos terminados que no se publicaron porque algo suena mal:

- 085 «Schopenhauer» (se oyó «Chopin Jaguar»)
- 153 «Post hoc»
- 236 palabras alemanas
- 243 «Hume» (se oyó «Guillaume»)

Si Saúl lo pide, corrige el `dice` de cada uno y rehaz solo la voz de esos puntos.

## Para ir más rápido: 4 ayudantes a la vez

Si Saúl quiere muchos videos, puedes lanzar 4 subagentes en segundo plano, uno por bloque, con 4 videos cada uno. Así trabajamos en la Mac de Saúl: unos 11 videos por hora en total. Dale a cada uno estas instrucciones:

> Eres el bloque X de la serie de filosofía. Trabajas en esta carpeta. Lee completos SERIE-FILOSOFIA.md, PENDIENTES.md y serie/registro.md. Tu tanda: los ids fNNN a fNNN. Escribe los guiones sin pedir aprobación. Boceto de 35 a 38 s, porque la voz real sale más larga y el video debe quedar por debajo de 45 s. Justo antes de pagar cada voz, vuelve a leer serie/registro.md. Al entregar cada video, agrega su línea al registro con >>. Si un comando dice ALTO, detente. No dejes nada corriendo en segundo plano. Al terminar responde con una tabla de id, título y duración, las fuentes de cada idea y los nombres que Saúl debe escuchar.

Los renders hacen fila solos con `./lista`, uno a la vez. Si la computadora es chica (8 GB o menos), usa 2 ayudantes en vez de 4.

Cuando acabe cada tanda, actualiza este archivo: terminados, faltan y con qué id sigue cada bloque.
