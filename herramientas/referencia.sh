#!/usr/bin/env bash
# Baja un reel de referencia SIN iniciar sesión, saca su hoja de cuadros y lo transcribe. Es material de estudio: no se publica ni se reusa su video.
#   herramientas/referencia.sh <liga> [nombre]   → referencias/<nombre>/ref.mp4, hoja.jpg (un cuadro por segundo) y transcripcion.txt
# Regla: nunca con la sesión ni las cookies de nadie. Si la liga pide iniciar sesión, se avisa a la persona y no se fuerza.
cd "$(dirname "$0")/.." || exit 1; U="$1"; [[ -z "$U" ]] && { sed -n '2,4p' "$0"; exit 1; }
N="${2:-$(echo "$U" | sed -E 's#.*/(reel|p|v|reels)/([^/?]+).*#\2#; s#[^A-Za-z0-9_-]#_#g' | cut -c1-40)}"; D="referencias/$N"; mkdir -p "$D"
YT=""; [[ -x .venv/bin/yt-dlp ]] && YT=.venv/bin/yt-dlp || YT=$(command -v yt-dlp); [[ -z "$YT" ]] && { echo "Falta yt-dlp: corre ./instalar.sh replicas"; exit 1; }
PY=python3; [[ -x .venv/bin/python ]] && PY=.venv/bin/python
"$YT" --no-cookies --no-playlist -q -f "bv*+ba/b" --merge-output-format mp4 -o "$D/ref.%(ext)s" "$U" || { echo "No se pudo bajar sin iniciar sesión. Pídele a la persona el video o que pegue el texto: no uses la sesión de nadie."; exit 1; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/ref.mp4"); n=$(python3 -c "import math; print(max(1, math.ceil(float('$d'))))")
cols=8; filas=$(( (n + cols - 1) / cols ))
ffmpeg -y -v error -i "$D/ref.mp4" -vf "fps=1,scale=270:-2,tile=${cols}x${filas}" -frames:v 1 -q:v 3 "$D/hoja.jpg"
ffmpeg -y -v error -i "$D/ref.mp4" -vn -ac 1 -ar 16000 "$D/audio.wav"
$PY motor/oir.py "$D/audio.wav" > "$D/transcripcion.txt" 2> "$D/whisper.log"; r=$?
if [[ $r -eq 0 && -s "$D/transcripcion.txt" ]]; then echo "Transcripción: $D/transcripcion.txt"; rm -f "$D/whisper.log"
elif [[ $r -eq 3 ]]; then rm -f "$D/transcripcion.txt" "$D/whisper.log"; echo "No hay Whisper instalado: sin transcripción (./instalar.sh replicas). Lee los subtítulos en la hoja."
else rm -f "$D/transcripcion.txt"; echo "Whisper falló (mira $D/whisper.log). Lee los subtítulos en la hoja."; fi
echo "Listo: $D/ref.mp4 (${d%.*} s) y $D/hoja.jpg. Para leer el texto en pantalla saca cuadros grandes:  ffmpeg -i $D/ref.mp4 -vf fps=2 $D/c_%03d.jpg"
