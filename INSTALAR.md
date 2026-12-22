# Instalar el Editor de filosofía · instrucciones para Claude

Vas a instalar el editor de los videos de filosofía de Saúl en otra compu. Saúl solo entiende español. Háblale simple y corto («estoy bajando las herramientas, son unos minutos») y avísale antes de cada ventana que le vaya a salir. **No le pidas que abra la Terminal ni que edite archivos.**

Todo se instala **dentro de la carpeta del editor**. No hace falta contraseña de administrador y no se instala nada en el sistema. **En Windows no hace falta Ubuntu ni WSL: no los instales ni los propongas.**

## 1. Revisa la compu

| | Windows | Mac |
|---|---|---|
| Equipo | 64 bits (Intel o AMD) | Chip Apple: `uname -m` da `arm64` |
| Sistema | Windows 10 u 11 | macOS 13 o más nuevo |
| Disco | 5 GB libres | 5 GB libres |
| Navegador | Edge (ya viene en Windows) o Chrome | Chrome. Si falta, el instalador baja uno propio |

Si no cumple, por ejemplo Windows de 32 bits o una Mac con Intel, díselo claro y detente.

## 2. Baja el editor

**Windows** (PowerShell). Si la carpeta de usuario tiene acentos, «ñ» u otros símbolos, usa `C:\editor-filosofia` en vez de `$env:USERPROFILE\editor-filosofia`.
```
$d = "$env:USERPROFILE\editor-filosofia"; New-Item -ItemType Directory -Force $d | Out-Null
curl.exe -L https://github.com/soysaul-mtz/editor-filosofia/archive/refs/heads/main.tar.gz -o "$env:TEMP\editor-filosofia.tar.gz"
tar -xzf "$env:TEMP\editor-filosofia.tar.gz" --strip-components 1 -C $d
```

**Mac**
```
mkdir -p ~/editor-filosofia && curl -L https://github.com/soysaul-mtz/editor-filosofia/archive/refs/heads/main.tar.gz | tar -xz --strip-components 1 -C ~/editor-filosofia
```

Si la carpeta ya existe y tiene videos hechos, **no la bajes encima**: eso pisaría `serie/registro.md` y `PENDIENTES.md`. Para actualizar, primero pregúntale a Saúl.

## 3. Instala

Desde la carpeta del editor:

- **Windows:** `powershell -ExecutionPolicy Bypass -File instalar.ps1`
- **Mac:** `sh instalar.sh`

Qué hace:

- Tarda de 5 a 10 minutos y baja unos 800 MB. Son solo cuatro cosas:
  - ffmpeg, para armar el video;
  - Node, que dibuja las animaciones con el navegador;
  - Python;
  - el modelo que escucha la voz (unos 480 MB), para revisar que diga bien cada nombre.
- Nada más.
- Córrelo **en segundo plano** y avísale a Saúl que puede seguir usando su compu.
- Son 6 pasos y cada uno termina con ✓. Si se corta el internet, córrelo otra vez: sigue donde se quedó. Si un paso marca ✗, lee el mensaje, que dice qué hacer.

## 4. La voz: su propia llave de ElevenLabs

Las voces nuevas se pagan con **la cuenta de ElevenLabs de Saúl en esta compu**. Pídele estas dos cosas en un solo mensaje, con palabras simples:

1. Que entre a ElevenLabs y, en la **Biblioteca de voces (Voice Library)**, busque **«Martin Osborne - Polished and Expressive»** y la agregue a **«Mis voces»**. Sin esto la voz no funciona en su cuenta. Su id es `erKgR0s8Y67t4iiHuA9R`.
2. Que copie su llave en Developers → API Keys.

Cuando la tenga copiada, avísale: «te va a salir una ventanita, pega ahí tu llave y da Aceptar». Luego corre:

- **Windows:** `powershell -ExecutionPolicy Bypass -File instalar.ps1 llave`
- **Mac:** `sh instalar.sh llave`

Dónde queda la llave:

- En Windows queda en su carpeta de usuario (`.config\videos-lista\elevenlabs`). En Mac queda en el Llavero. Nunca se guarda dentro del editor.
- **Nunca le pidas la llave en el chat** ni la escribas en un archivo.
- Para comprobarla sin gastar: `.\lista cuanto f177-6-verdades-de-tus-emociones` en Windows o `./lista cuanto …` en Mac.

**Créditos:** cada video gasta unos 800, así que los 196 que faltan son unos 160 mil. Si ElevenLabs contesta que no hay créditos, para y avísale.

**No cambies la voz** ni sus ajustes de `motor/voz.json`: modelo `eleven_multilingual_v2`.

## 5. Dónde quedan los videos

En `config.json`, `entrega` es la carpeta a donde se copia cada video terminado. Viene `~/Filosofia/Editados`, que es la carpeta `Filosofia\Editados` dentro de su carpeta de usuario.

Pregúntale a Saúl si la quiere ahí o en otro lado, por ejemplo un disco externo como `D:/Filosofia/Editados`. Si elige un disco externo y se desconecta, `lista` dice ALTO y se para todo.

## 6. Prueba

- **Windows:** `powershell -ExecutionPolicy Bypass -File instalar.ps1 verificar`
- **Mac:** `sh instalar.sh verificar`

Revisa cada pieza y arma completo el video f001 «Las 7 paradojas que NO conoces» con la voz que ya viene guardada, así que no gasta créditos. Tarda unos minutos.

Cuando diga «Todo funciona», ábrele el video a Saúl. Está en `videos/f001-7-paradojas/salida/1 - Las 7 paradojas que NO conoces.mp4`: en Windows se abre con `start ""` y en Mac con `open`.

## 7. Cierra

El instalador dejó la skill `editor-filosofia` en `~/.claude/skills/`, así que cualquier conversación nueva sabe hacer estos videos. Dile a Saúl, corto:

- que ya quedó instalado y dónde quedan los videos;
- cómo se usa: «Haz 10 videos de filosofía» (o los que quiera);
- que faltan 196 para llegar a 300 y que se empieza por los 14 que quedaron a medias.

Antes de hacer el primero, lee en este orden `SERIE-FILOSOFIA.md`, `PENDIENTES.md`, `CLAUDE.md` y los cuatro `docs/`.

**Los comandos del editor:**

- En Windows, desde PowerShell, se escriben `.\lista <comando> <id>`. Desde Git Bash, `./lista`.
- En Mac, `./lista <comando> <id>`.
- Las guías escriben `./lista`: en PowerShell es lo mismo con `.\`.
