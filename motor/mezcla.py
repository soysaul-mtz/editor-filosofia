"""Mezcla final: video mudo + voz (a −16 LUFS) + efectos de sonido (+ música solo si el video trae su musica.mp3).
Uso: python3 motor/mezcla.py videos/<id>
Lee salida/sfx.json (lo deja render.mjs) y sfx/<nombre>.mp3. Serie filosofía: SIN música (van a Facebook); "con_musica": true la activa."""
import json, math, re, subprocess, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
proy = Path(sys.argv[1]).resolve(); sal = proy / "salida"
info = json.loads((sal / "sfx.json").read_text()); dur = info["dur"]
lista = json.loads((proy / "lista.json").read_text())
voz = proy / "voz/voz_final.wav"; musica = proy / "musica.mp3"
# Serie filosofía (Saúl, 12 dic 2026): SIN música porque van a Facebook. Solo si un video pide "con_musica": true usa musica/base.wav (Dark Moonlight Sonata desde 0:39)
if not musica.exists() and lista.get("con_musica"): musica = RAIZ / "musica/base.wav"
if not voz.exists(): sys.exit("Falta voz/voz_final.wav: corre  ./lista voz <id>")
MUS_DB = lista.get("musica_db", -13)           # qué tan abajo de la voz va la música (medirla ya agachada: con −24 no se oía)
SFX_PICO = lista.get("sfx_pico_db", -16)       # pico de un efecto con volumen 0.5
NIV = RAIZ / "sfx/niveles.json"; niveles = json.loads(NIV.read_text()) if NIV.exists() else {}
def pico(n):
    if n not in niveles:
        r = subprocess.run(["ffmpeg", "-i", str(RAIZ / "sfx" / f"{n}.mp3"), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
        niveles[n] = float(re.search(r"max_volume: (-?[\d.]+)", r.stderr).group(1)); NIV.write_text(json.dumps(niveles, indent=1))
    return niveles[n]
fx = [(n, t, v) for n, t, v in info["sfx"] if 0 <= t < dur and (RAIZ / "sfx" / f"{n}.mp3").exists()]
faltan = sorted({n for n, _, _ in info["sfx"] if not (RAIZ / "sfx" / f"{n}.mp3").exists()})
if faltan: print("  faltan efectos:", ", ".join(faltan))
ent = ["-i", str(sal / "video_mudo.mp4"), "-ss", "0.0", "-t", str(dur), "-i", str(voz)]
fc = f"[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=7,apad,atrim=0:{dur},asplit=2[v][vs];"
mz = ["[v]"]; k = 2
if musica.exists():
    ent += ["-ss", str(lista.get("musica_inicio", 0)), "-i", str(musica)]
    fc += (f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{dur},loudnorm=I=-18:TP=-2,volume={MUS_DB + 18}dB,"
           f"afade=t=in:st=0:d=0.4,afade=t=out:st={max(0, dur - 1.2)}:d=1.2[m0];[m0][vs]sidechaincompress=threshold=0.015:ratio=6:attack=15:release=350[m];")
    mz.append("[m]"); k += 1
else:
    fc += "[vs]anullsink;"
for i, (n, t, v) in enumerate(fx):
    ent += ["-i", str(RAIZ / "sfx" / f"{n}.mp3")]; ms = max(0, round(t * 1000))
    fc += f"[{k + i}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st=1.6:d=0.3,adelay={ms}|{ms},volume={SFX_PICO - pico(n) + 20 * math.log10(v / 0.5):.2f}dB[f{i}];"; mz.append(f"[f{i}]")
fc += f"{''.join(mz)}amix=inputs={len(mz)}:normalize=0:duration=first,atrim=0:{dur},alimiter=limit=0.84:level=0[a]"
out = sal / (lista.get("archivo") or (proy.name + ".mp4"))
subprocess.run(["ffmpeg", "-y", "-v", "error", *ent, "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", str(dur), str(out)], check=True)
print(f"  listo: {out}  ({len(fx)} efectos{', con música' if musica.exists() else ', sin música'})")
