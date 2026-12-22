"""Pasa un audio a texto con Whisper, si está instalado (faster-whisper o el comando `whisper`). Sirve para comprobar lo que dice la voz y para transcribir el reel de referencia.
    python3 motor/oir.py audio.wav [modelo]      imprime el texto (sale con código 3 si no hay Whisper)"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent

def modelo_defecto():
    try: m = json.loads((RAIZ / "config.json").read_text()).get("whisper_modelo")
    except Exception: m = None
    return os.environ.get("LISTA_WHISPER") or m or "small"

def oir(audio, modelo=None, idioma="es"):
    """Devuelve el texto, o None si no hay con qué transcribir."""
    modelo = modelo or modelo_defecto()
    try:
        from faster_whisper import WhisperModel
        import numpy as np
        # el audio lo decodifica ffmpeg (no la librería de faster-whisper, que falla con algunas versiones de PyAV)
        crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(audio), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
        segs, _ = WhisperModel(modelo, device="cpu", compute_type="int8").transcribe(np.frombuffer(crudo, np.float32), language=idioma)
        return " ".join(s.text.strip() for s in segs)
    except ImportError: pass
    except Exception as e: print(f"faster-whisper falló ({type(e).__name__}: {str(e)[:200]}); pruebo con el comando whisper.", file=sys.stderr)
    exe = shutil.which("whisper") or (str(RAIZ / ".venv/bin/whisper") if (RAIZ / ".venv/bin/whisper").exists() else None)
    if exe:
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([exe, str(audio), "--model", modelo, "--language", idioma, "--output_format", "txt", "--output_dir", tmp, "--fp16", "False"], capture_output=True, text=True)
            f = list(Path(tmp).glob("*.txt"))
            if f: return " ".join(f[0].read_text().split())
            print("Whisper falló:", r.stderr[-300:], file=sys.stderr)
    return None

if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    t = oir(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
    if t is None: sys.exit(3)
    print(t)
