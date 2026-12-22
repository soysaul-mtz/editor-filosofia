"""Videos de lista · comandos (Windows y Mac). Se usa con  ./lista <comando> <id>  (Mac o Git Bash)  o  .\\lista <comando> <id>  (PowerShell / cmd).
Los que dibujan hacen fila: un solo render a la vez y con prioridad baja.
  todos                   qué videos hay y en qué van
  nuevo <id>              crea videos/<id>/lista.json con la plantilla
  cuanto <id>             cuántos créditos de voz gastaría (no gasta)
  boceto <id>             tiempos calculados SIN gastar voz, para dibujar y ver la hoja
  voz <id>                genera la voz que falte (gasta créditos de ElevenLabs) y arma los tiempos
  hoja <id> [cada=1.5]    hoja de contacto → videos/<id>/salida/hoja.jpg
  cuadros <id> 3.2,10.5   cuadros sueltos a tamaño completo → videos/<id>/salida/cuadro_*.jpg
  video <id>              render + sonido + revisión → videos/<id>/salida/<archivo>.mp4
  revisar <id>            duración, volumen, pausas quietas y lo que dice la voz (Whisper)
  entregar <id>           copia el video terminado a la carpeta de entrega (config.json)
"""
import os, sys, json, time, shutil, subprocess, tempfile, atexit
from pathlib import Path

RAIZ = Path(__file__).resolve().parent; os.chdir(RAIZ)
WIN, MAC = sys.platform == "win32", sys.platform == "darwin"
HB = RAIZ / "herramientas"
os.environ["PATH"] = os.pathsep.join([str(HB / "bin"), str(HB / "node" if WIN else HB / "node" / "bin"), os.environ.get("PATH", "")])
os.environ["PYTHONUTF8"] = "1"
if not os.environ.get("CHROME") and (HB / "chrome.txt").exists(): os.environ["CHROME"] = (HB / "chrome.txt").read_text(encoding="utf-8").strip()
for s in (sys.stdout, sys.stderr):
    try: s.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass
PY = sys.executable
NODE = shutil.which("node") or "node"


def ayuda(): print(__doc__.split("\n", 2)[2]); sys.exit(1)


def correr(cmd, pesado=True):
    """Corre un paso. Los pesados con prioridad baja (y por la fila compartida de la Mac de Saúl si existe)."""
    k = {}
    if pesado:
        fp = Path.home() / ".local/bin/fila-pesada"
        if not WIN and fp.exists(): cmd = [str(fp), *cmd]
        elif not WIN: cmd = ["nice", "-n", "10", *cmd]
        else: k["creationflags"] = subprocess.BELOW_NORMAL_PRIORITY_CLASS
    r = subprocess.run(cmd, **k)
    if r.returncode: sys.exit(r.returncode)


def disco():
    """Si el disco de la entrega o el de esta carpeta se queda sin espacio (o la entrega está en un disco externo desconectado), se para todo."""
    try: e = Path(json.loads((RAIZ / "config.json").read_text(encoding="utf-8")).get("entrega", "")).expanduser()
    except Exception: e = None
    if e and not e.exists():
        ancla = Path(e.anchor) if WIN else (Path(*e.parts[:3]) if str(e).startswith("/Volumes/") else None)
        if ancla and not ancla.exists(): print(f"ALTO: no está conectado el disco {ancla} (carpeta de entrega de config.json). Paro todo.", file=sys.stderr); sys.exit(3)
    for d in (e, RAIZ):
        if not d: continue
        while not d.exists(): d = d.parent
        gb = shutil.disk_usage(d).free / 2**30
        if gb < 20: print(f"ALTO: disco casi lleno ({d}: {gb:.0f} GB libres). Paro todo; no sigas con más videos.", file=sys.stderr); sys.exit(3)


def memoria_libre():
    if MAC:
        r = subprocess.run(["memory_pressure"], capture_output=True, text=True)
        for l in r.stdout.splitlines():
            if "free percentage" in l: return int(l.split(":")[1].strip().rstrip("%"))
    if WIN:
        import ctypes
        class M(ctypes.Structure): _fields_ = [("l", ctypes.c_ulong), ("carga", ctypes.c_ulong)] + [(n, ctypes.c_ulonglong) for n in ("t", "a", "tp", "ap", "tv", "av", "ae")]
        m = M(); m.l = ctypes.sizeof(M); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)); return 100 - m.carga
    return None


def vivo(pid):
    if WIN:
        import ctypes
        h = ctypes.windll.kernel32.OpenProcess(0x1000, False, pid)
        if not h: return False
        codigo = ctypes.c_ulong(); ctypes.windll.kernel32.GetExitCodeProcess(h, ctypes.byref(codigo)); ctypes.windll.kernel32.CloseHandle(h)
        return codigo.value == 259   # STILL_ACTIVE
    try: os.kill(pid, 0); return True
    except OSError: return False


def fila():
    """Un solo render a la vez en toda la computadora, y espera si queda poca memoria."""
    disco()
    while (f := memoria_libre()) is not None and f < 15:
        print(f"  memoria libre {f}%: espero 60 s antes de armar", file=sys.stderr); time.sleep(60)
    cand = Path(tempfile.gettempdir()) / "videos-lista.candado"; n = 0
    while True:
        try: cand.mkdir(); break
        except FileExistsError:
            try: pid = int((cand / "pid").read_text())
            except Exception: pid = None
            if pid and not vivo(pid): shutil.rmtree(cand, ignore_errors=True); continue
            time.sleep(2); n += 1
            if n > 2700: print(f"La fila lleva 90 min: revisa {cand}"); sys.exit(1)
    (cand / "pid").write_text(str(os.getpid())); atexit.register(lambda: shutil.rmtree(cand, ignore_errors=True))


def main():
    a = sys.argv[1:]
    if not a: ayuda()
    cmd = a[0]
    if cmd == "todos":
        for d in sorted((RAIZ / "videos").iterdir()):
            if not d.is_dir(): continue
            t = d / "voz" / "tiempos.json"; e = "sin voz"
            if t.exists(): e = "boceto" if '"boceto": true' in t.read_text(encoding="utf-8") else "con voz"
            try: arch = json.loads((d / "lista.json").read_text(encoding="utf-8")).get("archivo", "")
            except Exception: arch = ""
            if arch and (d / "salida" / arch).exists(): e = "terminado"
            print(f"  {d.name:<48} {e}")
        return
    if len(a) < 2: ayuda()
    vid = a[1].rstrip("/\\").replace("\\", "/").removeprefix("videos/"); P = RAIZ / "videos" / vid
    if cmd == "nuevo":
        if P.exists(): sys.exit(f"Ya existe {P}")
        P.mkdir(parents=True); (P / "lista.json").write_text((RAIZ / "motor/plantilla.json").read_text(encoding="utf-8").replace("__ID__", vid), encoding="utf-8")
        print(f"Creado videos/{vid}/lista.json. Llénalo siguiendo docs/2-GUION.md y dibuja sus gráficos en graficos/ (docs/3-GRAFICOS.md)."); return
    if not (P / "lista.json").exists(): sys.exit(f"No existe videos/{vid}/lista.json  (./lista todos  enseña los que hay)")
    p = str(P)
    if cmd == "cuanto": correr([PY, "motor/voz.py", p, "--cuanto"], pesado=False)
    elif cmd == "boceto": correr([PY, "motor/voz.py", p, "--boceto"], pesado=False)
    elif cmd == "voz": disco(); correr([PY, "motor/voz.py", p], pesado=False)
    elif cmd == "hoja": fila(); correr([NODE, "motor/render.mjs", p, "--hoja", a[2] if len(a) > 2 else "1.5"])
    elif cmd == "cuadros":
        if len(a) < 3: ayuda()
        fila(); correr([NODE, "motor/render.mjs", p, "--tiempos", a[2]])
    elif cmd == "video": fila(); correr([NODE, "motor/render.mjs", p]); correr([PY, "motor/mezcla.py", p]); correr([PY, "motor/revisar.py", p])
    elif cmd == "revisar": correr([PY, "motor/revisar.py", p])
    elif cmd == "entregar": disco(); correr([PY, "motor/revisar.py", p, "--entregar"])
    else: ayuda()


if __name__ == "__main__": main()
