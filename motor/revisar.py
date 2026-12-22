"""Revisión de un video terminado: duración, volumen, pausas quietas y, si hay Whisper, que la voz diga el guion completo.
    python3 motor/revisar.py videos/<id>              revisa
    python3 motor/revisar.py videos/<id> --entregar   revisa y, si no hay nada grave, copia el video a la carpeta de entrega (config.json)
Esto no sustituye mirar la hoja de contacto: los ojos los pone quien hace el video."""
import json, re, shutil, subprocess, sys, unicodedata
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(RAIZ / "motor"))
from oir import oir
proy = Path(sys.argv[1]).resolve(); lista = json.loads((proy / "lista.json").read_text()); cfg = json.loads((RAIZ / "config.json").read_text())
video = proy / "salida" / (lista.get("archivo") or proy.name + ".mp4")
if not video.exists(): sys.exit(f"Todavía no existe {video}. Corre  ./lista video {proy.name}")
graves, avisos = [], []
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True).stdout)
tope = cfg.get("maximo_s", 45)
print(f"Duración: {dur:.1f} s (máximo {tope})")
if dur > tope + 0.05: graves.append(f"Dura {dur:.1f} s y el máximo es {tope} s.")
e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(video), "-af", "ebur128", "-vf", "freezedetect=n=0.0008:d=0.5", "-f", "null", "-"], capture_output=True, text=True).stderr
I = re.findall(r"I:\s+(-?[\d.]+) LUFS", e)
if I:
    print(f"Volumen: {I[-1]} LUFS (debe quedar cerca de −16)")
    if abs(float(I[-1]) + 16) > 1.5: avisos.append(f"El volumen quedó en {I[-1]} LUFS.")
q = [(float(a), float(b)) for a, b in zip(re.findall(r"freeze_start: ([\d.]+)", e), re.findall(r"freeze_duration: ([\d.]+)", e))]
q = [(a, d) for a, d in q if a < dur - 1.4]        # el botón «Seguir» del final sí se queda quieto
print("Pausas quietas de más de 0.5 s:", "ninguna" if not q else ", ".join(f"{d:.1f} s en el segundo {a:.1f}" for a, d in q))
if q: avisos.append("Hay tramos donde no se mueve nada: mira esos segundos con  ./lista cuadros  y dale vida al gráfico (o confirma que se ve bien).")
# lo que dice la voz contra el guion
norm = lambda s: re.sub(r"[^a-z0-9ñ ]", " ", "".join(c for c in unicodedata.normalize("NFD", s.lower().replace("ñ", "\0")) if unicodedata.category(c) != "Mn").replace("\0", "ñ")).split()
guion = ([lista["intro"]] if lista.get("intro") else []) + [f for p in lista["puntos"] for f in p["voz"]]
voz = proy / "voz/voz_final.wav"; txt = oir(voz) if voz.exists() else None
if txt is None: print("Voz: no hay Whisper en esta computadora, no se comprobó lo que dice (./instalar.sh replicas  lo instala).")
else:
    dichas = set(norm(txt)); pal = [w for w in norm(" ".join(guion)) if len(w) > 3 and not w.isdigit()]; faltan = [w for w in pal if w not in dichas]
    pc = 100 * (1 - len(faltan) / max(1, len(pal)))
    print(f"Voz: se entiende el {pc:.0f} % de las palabras del guion." + (f" No se oyeron: {', '.join(dict.fromkeys(faltan))} (los nombres propios suelen salir escritos distinto; revisa el resto)." if faltan else ""))
    (proy / "salida/voz_oida.txt").write_text(txt + "\n")
    if pc < 85: avisos.append("La voz dice algo distinto del guion: lee salida/voz_oida.txt.")
for a in avisos: print("AVISO:", a)
for g in graves: print("GRAVE:", g)
if not graves and not avisos: print("Sin avisos.")
if "--entregar" in sys.argv:
    if graves: sys.exit("No se entrega: arregla lo marcado como GRAVE.")
    d = Path(cfg.get("entrega", "~/Videos de lista/Por subir")).expanduser(); d.mkdir(parents=True, exist_ok=True); shutil.copy2(video, d / video.name)
    print(f"Entregado: {d / video.name}")
