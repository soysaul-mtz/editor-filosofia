---
name: editor-filosofia
description: Hace los videos de la página de Facebook de filosofía de Saúl (lista numerada + un gráfico animado por punto, blanco y negro, voz Martin Osborne de ElevenLabs, sin música). Úsala cuando Saúl pida videos de filosofía, «haz N videos», «sigue con los que faltan», rehacer o corregir uno, o pregunte cuántos faltan.
---

# Editor de filosofía

1. Lee en este orden, desde la carpeta del editor: `SERIE-FILOSOFIA.md` (reglas permanentes), `PENDIENTES.md` (qué falta ahorita), `CLAUDE.md` y los cuatro `docs/`.
2. Pregúntale a Saúl cuántos videos quiere si no lo dijo. Háblale en español, corto.
3. Todo se hace con `./lista …` (en PowerShell de Windows: `.\lista …`) desde la carpeta del editor. Primero boceto y gráficos, luego voz (gasta créditos de ElevenLabs).
4. Al entregar cada video: su línea en `serie/registro.md` y, si trae nombres raros, en `serie/para-saul.md`. Al terminar la tanda, actualiza `PENDIENTES.md`.
