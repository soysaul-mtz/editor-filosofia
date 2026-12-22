# 2 · El guion (`lista.json`)

Un video es un solo archivo: `videos/<id>/lista.json`. Créalo con `./lista nuevo <id>` (el `<id>` en minúsculas y con guiones, por ejemplo `09-7-habitos-de-gente-rica`).

## Paso 1 · Sacar lo que dice el original

```
# (solo para réplicas; en la serie de filosofía no se usa y esta copia no trae referencia.sh)
herramientas/referencia.sh "https://www.instagram.com/reel/XXXX/"
```

Deja en `referencias/<nombre>/` el video, una hoja con un cuadro por segundo y la transcripción.

- Lee la **transcripción** y compárala con el **texto que sale en pantalla** (abre la hoja con Read; si no se lee, saca cuadros grandes con el comando que imprime al final). Whisper se equivoca con nombres propios: el texto en pantalla manda.
- Cuenta los puntos de verdad. Hay reels que dicen «6 filosofías» y mencionan 5.
- Si la liga pide iniciar sesión, no la fuerces ni uses la cuenta de nadie: pídele a Saúl el video o el texto.
- El video del otro creador es solo para estudiar. No se reusa ni un cuadro.

## Paso 2 · Qué se copia y qué se cambia

Saúl lo dijo así: «literal quiero que diga lo mismo que menciona en el video, pero que se vea como los que hemos armado».

**Se copia tal cual:** el orden de los puntos, cada frase, el título si la voz lo dice y los números si los dice («Uno… Dos…»).

**Los únicos cambios permitidos**, y todos se le avisan en el mensaje de entrega:

| Cambio | Ejemplo |
|---|---|
| Español de otro país → «tú» neutro | «Odiabas el colegio» en vez del voseo argentino |
| Nombres mal dichos o mal escritos en el original | Betteridge, Carlson, Hutber, Goodhart |
| Datos equivocados | La ley de Moore estaba mal explicada: se corrigió |
| El llamado a la acción del otro creador se quita | «Comenta RETO», «sígueme para más»: el cierre es el botón «Seguir» |
| Una cita mal atribuida | Se usa la frase real del autor si existe, o se deja y **se le avisa** que la atribución es la popular, no la comprobada |

**Lo que no haces sin preguntar:** resumir, cambiar el gancho, agregar puntos, cambiar el orden o quitar puntos para que quepa. Si lo literal pasa de 45 s, dile cuánto dura y qué quitarías tú.

**Cuando Saúl pide una apertura distinta** (por ejemplo «empieza diciendo: si te falta X, estudia…»), esa instrucción manda sobre lo literal, solo en lo que pidió.

**Si el guion no es réplica** (tema nuevo), escríbelo primero en el chat, con los datos confirmados en su fuente, y espera su sí antes de gastar voz.

En cualquier caso: nada de «lo que casi nadie sabe» ni frases hechas, nada contra los empleados, sin promesas de dinero.

## Paso 3 · Llenar el archivo

```json
{
 "titulo": ["Las 9 leyes", "que NO conoces"],
 "referencia": "https://www.instagram.com/reel/DfQGcPbufmr/",
 "archivo": "1 - Las 9 leyes que NO conoces.mp4",
 "puntos": [
  {"grafico": "peter", "nombre": "Principio de Peter", "voz": ["Principio de Peter: la gente asciende hasta un puesto en el que ya no sabe hacer bien su trabajo, y ahí se queda."]},
  {"grafico": "hick", "nombre": "Ley de Hick", "voz": ["Ley de Hick: cuantas más opciones, más lento tomas las decisiones.", "Recorta el menú y decidirás más rápido."]}
 ]
}
```

### Datos del video

| Clave | Qué es |
|---|---|
| `titulo` | Dos renglones: el primero sale grueso, el segundo en cursiva. Un tercero solo se ve en la portada. Escríbelo corto y con el número («Las 9 leyes», «que NO conoces»). |
| `referencia` | La liga del reel original. |
| `archivo` | Nombre del video final. En la serie de filosofía: «NNN - Título completo.mp4» (ver SERIE-FILOSOFIA.md). |
| `intro` | Opcional. Texto que la voz dice **antes** del primer punto: el título hablado, cuando el original lo dice. |
| `autor_al_final` | Opcional, `true`. Para citas: el nombre entra a la lista cuando la voz lo dice, no antes. |
| `etiqueta` | Opcional. Palabra de la pastilla de portada mientras no se revela el nombre (por defecto «Frase»). |
| `tempo` | Opcional. Aceleración final de la voz (por defecto 1.06). Súbela solo para ganar un segundo o dos, hasta 1.12. |
| `dice` | Opcional. Pronunciaciones solo de este video: `{"Hick": "Jik"}`. |
| `usuario` | Opcional. Otro usuario para el botón «Seguir» (por defecto el de `config.json`). |

### Datos de cada punto

| Clave | Qué es |
|---|---|
| `grafico` | El nombre de su gráfico (`G.<nombre>` en `graficos/`). Si ya existe uno que sirve, úsalo; si no, hay que dibujarlo (`docs/3-GRAFICOS.md`). |
| `nombre` | Lo que se lee en la lista. Corto: es una etiqueta, no la frase. |
| `voz` | Una o dos frases, tal como se ven en los subtítulos. La división en dos importa: el segundo en que empieza la segunda frase (`m`) lo usan el gráfico y los efectos para su remate. |
| `falta` | Variante «lo que te falta»: la palabra que va antes de la flecha («calma»). |
| `revela` | Palabra de la primera frase que, al decirse, hace entrar el nombre a la lista («estoicismo»). |
| `sub_desde` | Cuántas frases del principio no salen en subtítulos. `1` cuando la primera frase es solo el número («Uno.»). |
| `pausa_m` | Pausa en segundos antes de la segunda frase. `0.2` en las citas, para que el autor caiga con peso. |

## Paso 4 · Pronunciación

La voz es española y lee mal los nombres en otros idiomas. `motor/pronunciacion.json` cambia cómo se le **manda** la palabra a la voz, sin cambiar lo que se ve: `"Nietzsche": "Niche"`, `"Jung": "Yung"`, `"80/20": "ochenta veinte"`.

- Agrega ahí cada nombre extranjero nuevo, escrito como suena en español y con su acento («Dáning Krúguer»).
- Los números van en cifra en `voz` (así salen en subtítulos); si la voz los lee raro, agrégalos aquí.
- Ojo: cambiar la pronunciación de una palabra cambia el texto que se manda, así que esa toma se vuelve a pagar.
- No puedes oírla. `./lista revisar` la transcribe y te dice qué palabras no se entendieron; aun así, en el mensaje de entrega pídele a Saúl que escuche los nombres raros.

## Paso 5 · Ver cuánto dura antes de pagar

```
./lista boceto <id>      duración calculada, gratis
./lista cuanto <id>      cuántos créditos costaría la voz
```

El boceto queda 1 o 2 segundos arriba o abajo de la voz real. Si marca más de 43 s, ya estás en riesgo: resuélvelo antes.

Para caber, en este orden:

1. Quita lo que el original repite o lo que no es un punto de la lista (saludos, «sígueme»).
2. Si aun así no cabe, **pregunta** qué puntos quitar y propón cuáles (los más flojos, o los que ya salieron en otro video). Así las listas de 11 leyes quedaron en 9.
3. Como último ajuste, `tempo` hasta 1.12.

Nunca recortes palabras a media frase para ganar tiempo: se nota y deja de ser literal.
