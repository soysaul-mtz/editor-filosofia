#!/usr/bin/env bash
# Guarda la llave de ElevenLabs FUERA de esta carpeta. La escribe la persona aquí, escondida: nunca en el chat ni en un archivo del proyecto.
#   Mac: en el Llavero (videos-lista.elevenlabs)      Linux: en ~/.config/videos-lista/elevenlabs, que solo puede leer tu usuario
read -r -s -p "Pega tu llave de ElevenLabs y oprime Enter (no se va a ver): " K; echo
[[ -z "$K" ]] && { echo "No escribiste nada."; exit 1; }
if [[ "$(uname)" == "Darwin" ]]; then security add-generic-password -U -s "videos-lista.elevenlabs" -a "$USER" -w "$K" && echo "Listo: llave guardada en el Llavero."
else mkdir -p "$HOME/.config/videos-lista" && chmod 700 "$HOME/.config/videos-lista" && ( umask 177; printf '%s' "$K" > "$HOME/.config/videos-lista/elevenlabs" ) && echo "Listo: llave guardada en ~/.config/videos-lista/elevenlabs (solo la lee tu usuario)."; fi
