#!/usr/bin/env bash
# Revisa e instala lo que el motor necesita. Se puede correr las veces que haga falta.
#   ./instalar.sh             lo necesario para hacer videos
#   ./instalar.sh replicas    además: yt-dlp y Whisper (bajar y transcribir un reel de referencia, y comprobar lo que dice la voz)
cd "$(dirname "$0")" || exit 1; falta=0
ok() { echo "  ✓ $1"; }; no() { echo "  ✗ $1"; falta=1; }; nota() { echo "  · $1"; }
echo "Revisando la computadora…"
if command -v node >/dev/null; then v=$(node -p "process.versions.node.split('.')[0]"); [[ $v -ge 18 ]] && ok "Node $(node -v)" || no "Node $(node -v) es viejo: hace falta la versión 18 o más nueva"; else no "Falta Node.js 18 o más nuevo  ·  Linux: sudo apt-get install -y nodejs npm  (o https://nodejs.org)  ·  Mac: brew install node"; fi
command -v python3 >/dev/null && ok "Python $(python3 -V 2>&1 | cut -d' ' -f2)" || no "Falta Python 3  ·  Linux: sudo apt-get install -y python3 python3-venv"
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && ok "ffmpeg" || no "Falta ffmpeg  ·  Linux: sudo apt-get install -y ffmpeg  ·  Mac: brew install ffmpeg"
[[ $falta -eq 1 ]] && { echo; echo "Instala lo marcado con ✗ y vuelve a correr ./instalar.sh"; exit 1; }
echo "Instalando piezas de Node…"; npm install --no-audit --no-fund --loglevel=error || { echo "Falló npm install"; exit 1; }
# navegador para dibujar
buscar_nav() {
  for f in "$CHROME" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "/Applications/Chromium.app/Contents/MacOS/Chromium" /usr/bin/google-chrome /usr/bin/google-chrome-stable /usr/bin/chromium /usr/bin/chromium-browser /snap/bin/chromium; do [[ -n "$f" && -x "$f" ]] && { echo "$f"; return; }; done
  for d in .navegador "$HOME/.cache/ms-playwright" "$HOME/.cache/puppeteer"; do [[ -d "$d" ]] || continue
    f=$(find "$d" -maxdepth 8 -type f \( -name chrome-headless-shell -o -name headless_shell -o -name chrome -o -name "Google Chrome for Testing" -o -name chromium \) 2>/dev/null | head -1); [[ -n "$f" ]] && { echo "$f"; return; }; done
}
nav=$(buscar_nav)
if [[ -z "$nav" ]]; then
  echo "No hay Chrome ni Chromium: bajo uno propio (unos 100 MB)…"
  case "$(uname -s)-$(uname -m)" in
    Linux-aarch64|Linux-arm64) ;;      # para Linux con procesador ARM esa descarga no existe: se usa la de Playwright, abajo
    *) npx --yes @puppeteer/browsers install chrome-headless-shell@stable --path .navegador >/dev/null 2>&1 ;;
  esac
  nav=$(buscar_nav)
  if [[ -z "$nav" ]]; then npx --yes playwright install chromium-headless-shell >/dev/null 2>&1; nav=$(buscar_nav); fi      # queda en ~/.cache/ms-playwright
fi
if [[ -z "$nav" ]]; then no "No pude conseguir un navegador. Instala uno (Linux: sudo apt-get install -y chromium  ·  o Google Chrome) o di dónde está: export CHROME=/ruta"
else
  if "$nav" --headless --no-sandbox --disable-gpu --dump-dom about:blank >/dev/null 2>"${TMPDIR:-/tmp}/lista-nav.txt"; then ok "Navegador: $nav"
  else no "El navegador está ($nav) pero no abre:"; grep -m3 -i "error\|cannot\|not found" "${TMPDIR:-/tmp}/lista-nav.txt" | sed 's/^/      /'
    echo "      En Linux casi siempre faltan librerías. Corre una de estas y vuelve a intentar:"
    echo "        sudo npx --yes playwright install-deps chromium"
    echo "        sudo apt-get install -y libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libpango-1.0-0 libcairo2 libasound2  (en Ubuntu 24: libasound2t64)"
  fi
fi
# extras para réplicas
if [[ "$1" == "replicas" ]]; then
  echo "Instalando yt-dlp y Whisper en .venv/ (tarda unos minutos)…"
  python3 -m venv .venv 2>/dev/null || { no "No pude crear .venv  ·  Linux: sudo apt-get install -y python3-venv"; }
  [[ -x .venv/bin/pip ]] && .venv/bin/pip install -q --upgrade pip yt-dlp faster-whisper 2>&1 | tail -2
fi
YT=""; [[ -x .venv/bin/yt-dlp ]] && YT=.venv/bin/yt-dlp || YT=$(command -v yt-dlp)
[[ -n "$YT" ]] && ok "yt-dlp (bajar el reel de referencia)" || nota "Sin yt-dlp: para bajar reels de referencia corre  ./instalar.sh replicas"
PY=python3; [[ -x .venv/bin/python ]] && PY=.venv/bin/python
if $PY -c "import faster_whisper" 2>/dev/null || command -v whisper >/dev/null; then ok "Whisper (transcribir y comprobar la voz)"; else nota "Sin Whisper: para transcribir reels y comprobar la voz corre  ./instalar.sh replicas"; fi
# llave de la voz
if [[ -n "$ELEVENLABS_API_KEY" || -s "$HOME/.config/videos-lista/elevenlabs" ]] || { [[ "$(uname)" == "Darwin" ]] && security find-generic-password -s videos-lista.elevenlabs -w >/dev/null 2>&1; }; then ok "Llave de ElevenLabs"; else nota "Sin llave de ElevenLabs todavía (hace falta para voces NUEVAS; los videos hechos ya traen su voz en tomas/): la persona corre ./llave.sh"; fi
[[ $falta -eq 1 ]] && exit 1; echo; echo "Instalado. Ahora corre ./verificar.sh"
