# Editor de videos de filosofía

Con este editor se hacen los videos de la página de Facebook de filosofía de Saúl. Son verticales de 35 a 45 segundos, con un titular grande y una lista numerada que se va llenando. Cada punto lleva un gráfico animado en blanco y negro, con voz de IA, subtítulos y efectos de sonido, y sin música.

Funciona en **Windows 10/11** y en **Mac con chip Apple**. Todo se instala dentro de la carpeta: sin permisos de administrador, **sin Ubuntu, sin WSL** y sin programas en el sistema. Baja unos 800 MB: ffmpeg, Node, Python y el modelo que revisa la voz.

## Para instalarlo en otra compu

Abre Claude Code en la compu nueva y pégale esto:

```
Lee https://raw.githubusercontent.com/soysaul-mtz/editor-filosofia/main/INSTALAR.md y sigue sus instrucciones al pie de la letra.
```

Claude instala todo. Te pide agregar la voz y te abre una ventanita para pegar **tu llave de ElevenLabs**, porque cada compu usa su propia cuenta. Luego hace una prueba que no gasta créditos. Al final le dices cuántos videos quieres.

## Lo que necesitas tener

- Windows 10 u 11 de 64 bits, o una Mac con chip Apple.
- Una cuenta de ElevenLabs con créditos y la voz **Martin Osborne - Polished and Expressive** agregada a «Mis voces» desde la Biblioteca de voces. Su id es `erKgR0s8Y67t4iiHuA9R`. Cada video gasta unos 800 créditos.

## Qué hay adentro

| Archivo | Para qué |
|---|---|
| `INSTALAR.md` | Instalación, paso a paso para Claude |
| `SERIE-FILOSOFIA.md` | Reglas permanentes: cómo son estos videos |
| `PENDIENTES.md` | Regla temporal: qué falta ahorita (196 videos) y por dónde seguir |
| `CLAUDE.md` y `docs/` | Cómo se hace un video de punta a punta |
| `serie/registro.md` | Todos los videos hechos, para no repetir temas |
| `lista` / `lista.cmd` | Los comandos del editor (Mac / Windows) |

No trae llaves, música ni los videos terminados (esos los tiene Saúl).
