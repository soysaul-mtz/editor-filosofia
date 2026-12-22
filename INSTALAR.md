# Instalar el editor de filosofía (instrucciones para Claude)

Eres el Claude de otra computadora. Saúl te pasó este repositorio para que sigas haciendo los videos de su página de Facebook de filosofía. **Saúl solo entiende español:** háblale en español, con mensajes cortos, un paso a la vez.

Sigue estos pasos en orden. No te saltes la prueba.

## 1 · Revisa la computadora

- Funciona en **Mac** y en **Linux**.
- **En Windows no está probado.** Los comandos son de bash. Si la computadora es Windows, díselo a Saúl antes de instalar nada y no uses WSL ni Ubuntu sin que él lo autorice.
- Necesita Node 18 o más nuevo, Python 3, ffmpeg y git. `./instalar.sh` dice qué falta y con qué comando se instala. En Mac, por ejemplo: `brew install node ffmpeg`.
- Necesita unos 2 GB libres: el motor, Whisper y el modelo de Whisper. Cada video terminado pesa de 10 a 20 MB.

## 2 · Baja el repositorio

```bash
git clone https://github.com/soysaul-mtz/editor-filosofia.git ~/editor-filosofia
cd ~/editor-filosofia
```

## 3 · Instala

```bash
./instalar.sh replicas
```

`replicas` instala además Whisper en `.venv/`. Hace falta porque la revisión de cada video escucha la voz para encontrar nombres mal dichos. Si algo sale con ✗, instala lo que indica y vuelve a correrlo.

## 4 · Prueba sin gastar créditos

```bash
./verificar.sh
```

Arma completo el video f001 «Las 7 paradojas que NO conoces» con la voz que ya viene guardada en `tomas/`. Tiene que terminar con **«TODO FUNCIONA»**. Abre con Read `videos/f001-7-paradojas/salida/hoja.jpg` y revisa que se vea bien: fondo negro, líneas blancas y un gráfico por punto.

## 5 · La llave de ElevenLabs (de Saúl, no tuya)

Las voces nuevas se pagan con **la cuenta de ElevenLabs de esta computadora**, no con la de la Mac de Saúl. Así que esta computadora necesita su propia llave.

1. Saúl (o quien tenga la cuenta) entra a ElevenLabs y busca en la **Biblioteca de voces (Voice Library)** la voz **«Martin Osborne - Polished and Expressive»**, con id `erKgR0s8Y67t4iiHuA9R`. La agrega a **«Mis voces»**. Sin ese paso la cuenta no puede usar la voz.
2. Saca su llave de API en ElevenLabs, en Developers → API Keys.
3. **Él mismo** la guarda: abre la app Terminal, entra a la carpeta y corre `./llave.sh`. La llave se escribe escondida. **Nunca le pidas la llave en el chat** ni la escribas en un archivo de esta carpeta.
   - En Mac se guarda en el Llavero, con el nombre `videos-lista.elevenlabs`. En Linux queda en `~/.config/videos-lista/elevenlabs`.
   - Otra opción: la variable de entorno `ELEVENLABS_API_KEY`.
4. Comprueba que funciona con `./lista cuanto f177-6-verdades-de-tus-emociones`. No gasta: solo dice cuántos créditos costaría.

Cuánto cuesta:

- La voz usa el modelo `eleven_multilingual_v2` con los ajustes de `motor/voz.json`. **No los cambies.**
- Cada video gasta unos 800 créditos.
- Los 196 que faltan son unos 160,000 créditos. El plan Creator de ElevenLabs trae 100,000 al mes y el Pro 500,000. Si un error dice que no hay créditos, para y avísale a Saúl.

## 6 · La carpeta de entrega

En `config.json`, `entrega` es la carpeta donde se copian los videos terminados. Viene con `~/Filosofia/Editados`. Pregúntale a Saúl si la quiere ahí o en otro lado, por ejemplo un disco externo. Si la pone en un disco externo y el disco se desconecta, `./lista` dice ALTO y se para.

## 7 · Listo: dile a Saúl

Mándale un mensaje corto. Dile:

- que quedó instalado y la prueba salió bien;
- dónde quedan los videos;
- que faltan 196, y que se empieza por los 14 que estaban a medias;
- y pregúntale **cuántos videos quiere** en esta tanda.

Antes de hacer el primero, lee en este orden `SERIE-FILOSOFIA.md`, `PENDIENTES.md`, `CLAUDE.md` y los cuatro `docs/`.

## Actualizar

Si Saúl cambia algo en su Mac y lo sube, corre `git pull` en la carpeta. Los videos que hagas aquí no se suben a GitHub: se quedan en la carpeta de entrega.
