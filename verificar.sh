#!/usr/bin/env bash
# Prueba real con f001 «Las 7 paradojas que NO conoces», que ya trae su voz pagada en tomas/ (no gasta créditos): arma la voz, dibuja la hoja y hace el video completo con sonido.
#   ./verificar.sh           prueba completa (unos minutos)      ./verificar.sh rapido    solo voz y hoja
cd "$(dirname "$0")" || exit 1; V=f001-7-paradojas; S="videos/$V/salida"; A="1 - Las 7 paradojas que NO conoces.mp4"
cp "$S/hoja.jpg" "${TMPDIR:-/tmp}/hoja-original-f001.jpg" 2>/dev/null
echo "1/3 · Voz y tiempos (de las tomas guardadas)"; ./lista voz $V || exit 1
echo "2/3 · Hoja de contacto";   ./lista hoja $V | tail -3; [[ -s "$S/hoja.jpg" ]] || { echo "No salió la hoja"; exit 1; }
if [[ "$1" == "rapido" ]]; then echo; echo "Verificación rápida correcta. Mira $S/hoja.jpg"; exit 0; fi
echo "3/3 · Video completo con sonido (tarda unos minutos)"; ./lista video $V || exit 1; [[ -s "$S/$A" ]] || { echo "No salió el video final"; exit 1; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$S/$A")
echo; echo "TODO FUNCIONA. Video de prueba: $S/$A (${d%.*} s; el que se publicó dura unos 40 s). Mira $S/hoja.jpg"
