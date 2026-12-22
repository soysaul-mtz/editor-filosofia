"""Voz de un video de lista: una toma por punto (se guarda en tomas/ y se reutiliza) y el armado de la voz completa con sus tiempos.
    python3 motor/voz.py videos/<id>            genera las tomas que falten (gasta créditos de ElevenLabs SOLO en las nuevas) y arma voz/voz_final.wav + voz/tiempos.json
    python3 motor/voz.py videos/<id> --boceto   no gasta nada: calcula los tiempos por el largo del texto, para ver la hoja antes de pagar la voz
    python3 motor/voz.py videos/<id> --cuanto   dice cuántas tomas nuevas y cuántos caracteres gastaría
La voz se elige en motor/voz.json. La llave: variable ELEVENLABS_API_KEY, o la que guardó ./llave.sh (nunca se escribe en el chat ni dentro de esta carpeta)."""
import base64, hashlib, json, os, re, subprocess, sys, urllib.request, urllib.error
from pathlib import Path
MOTOR = Path(__file__).resolve().parent; RAIZ = MOTOR.parent
CFG = json.loads((MOTOR / "voz.json").read_text())
PRON = json.loads((MOTOR / "pronunciacion.json").read_text())
TOMAS = RAIZ / "tomas" / CFG["voice_id"]
HUECO = CFG.get("hueco", 0.12)         # silencio entre un punto y el siguiente
PAUSA = CFG.get("pausa", 0.11)         # pausa máxima dentro de un punto (la voz hace pausas largas después del nombre; se aprietan)
CPS = CFG.get("letras_por_segundo", 19)   # solo para --boceto

def clave():
    k = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if k: return k
    f = Path.home() / ".config/videos-lista/elevenlabs"
    if f.exists() and f.read_text().strip(): return f.read_text().strip()
    if sys.platform == "darwin":
        for s in ("videos-lista.elevenlabs", "videos-voz-ia.elevenlabs"):   # en la Mac de Saúl la llave vive en videos-voz-ia
            r = subprocess.run(["security", "find-generic-password", "-s", s, "-w"], capture_output=True, text=True)
            if r.returncode == 0 and r.stdout.strip(): return r.stdout.strip()
    sys.exit("Falta la llave de ElevenLabs. Claude: corre «sh instalar.sh llave» (Mac) o «powershell -ExecutionPolicy Bypass -File instalar.ps1 llave» (Windows): sale una ventanita donde la persona la pega. Nunca en el chat.")

def dicho(s, extra=None):
    """Cómo se le manda el texto a la voz: cambia nombres que la voz diría mal (Nietzsche → Niche), sin cambiar lo que se ve."""
    for k, v in {**PRON, **(extra or {})}.items(): s = s.replace(k, v)
    return s

def huella(texto):
    return hashlib.sha1(json.dumps([texto, CFG["voice_id"], CFG["modelo"], CFG.get("ajustes")], sort_keys=True).encode()).hexdigest()[:10]

def toma(frases, pausa_m=None, boceto=False):
    """frases = lo que dice la voz en este punto, ya con la pronunciación cambiada. Devuelve (mp3, tramos, duración, m, tiempos de cada letra)."""
    texto = " ".join(frases); h = huella(texto); f = TOMAS / f"{h}.json"; mp3 = TOMAS / f"{h}.mp3"
    if not (f.exists() and mp3.exists()):
        if boceto:      # tiempos calculados: sirve para ver el video sin voz
            dur = len(texto) / CPS + 0.15; car, pos = [], 0
            for fr in frases: car.append([(pos + k) / CPS for k in range(len(fr))]); pos += len(fr) + 1
            return None, [(0, dur)], dur, (len(frases[0]) + 1) / CPS if len(frases) > 1 else None, car
        TOMAS.mkdir(parents=True, exist_ok=True)
        pet = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{CFG['voice_id']}/with-timestamps?output_format=mp3_44100_128", method="POST",
            data=json.dumps({"text": texto, "model_id": CFG["modelo"], "voice_settings": CFG.get("ajustes", {})}).encode(), headers={"xi-api-key": clave(), "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(pet, timeout=300) as r: resp = json.load(r)
        except urllib.error.HTTPError as e:
            cuerpo = e.read().decode()[:500]
            if "voice" in cuerpo.lower() and ("not_found" in cuerpo or "not found" in cuerpo.lower()):
                sys.exit(f"ElevenLabs no encuentra la voz {CFG['voice_id']} en esta cuenta. Agrégala desde la Biblioteca de voces («{CFG.get('nombre', '')}») o cambia voice_id en motor/voz.json.\n{cuerpo}")
            sys.exit(f"ElevenLabs contestó {e.code}: {cuerpo}")
        mp3.write_bytes(base64.b64decode(resp["audio_base64"]))
        f.write_text(json.dumps({"texto": texto, "alignment": resp["alignment"]}, ensure_ascii=False))
        print(f"  toma nueva ({len(texto)} letras): {texto[:60]}")
    al = json.loads(f.read_text())["alignment"]; ini = al["character_start_times_seconds"]; ch = al["characters"]
    m = None
    if len(frases) > 1:
        k = len(frases[0]) + 1                      # primera letra de la segunda frase
        while k < len(ch) and not ch[k].strip(): k += 1
        m = ini[k]
    # tramos con sonido: toda pausa de más de PAUSA se aprieta a PAUSA
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)], capture_output=True, text=True).stdout)
    sil = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp3), "-af", "silencedetect=n=-36dB:d=0.10", "-f", "null", "-"], capture_output=True, text=True).stderr
    S = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", sil)]; E = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", sil)]
    if len(E) < len(S): E.append(dur)
    tramos, a = [], 0.0
    for s0, e0 in zip(S, E):
        s0 = max(0, s0)
        if s0 <= 0.02: a = max(0, e0 - 0.03); continue            # silencio al inicio
        if e0 >= dur - 0.02: tramos.append((a, s0 + 0.07)); a = None; break   # silencio al final
        pa = pausa_m if pausa_m and m is not None and s0 - 0.05 <= m <= e0 + 0.12 else PAUSA   # pausa propia antes de la segunda frase (el autor de una cita)
        if e0 - s0 > pa: tramos.append((a, s0 + pa / 2)); a = e0 - pa / 2
    if a is not None: tramos.append((a, dur))
    def mapa(t):
        ac = 0.0
        for x, y in tramos:
            if t <= y: return ac + max(0, t - x)
            ac += y - x
        return ac
    car, pos = [], 0
    for fr in frases:
        car.append([mapa(ini[min(k, len(ini) - 1)]) for k in range(pos, pos + len(fr))]); pos += len(fr) + 1
    return mp3, tramos, sum(y - x for x, y in tramos), (mapa(m) if m is not None else None), car

SUELTAS = set("a al con de del el en es la las le lo los me más mi no o por para que se su sus te tu tus un una y ya muy tan cada casi sin como cuando".split())
def trozos(frase, largo=20):
    """Parte una frase en pedazos cortos para subtítulos: corta en la puntuación o al pasar de `largo` letras. Devuelve [(texto, posición relativa 0-1)]."""
    out, act, ini_, pos = [], [], 0, 0
    for w in frase.split():
        if not act: ini_ = pos
        act.append(w); pos += len(w) + 1
        n = len(" ".join(act)); suelta = w.lower() in SUELTAS      # no cortar dejando colgada una palabrita («te lo», «más de lo», «su»)
        if w[-1] in ",:;." or (n >= largo and not suelta) or n >= 32: out.append((" ".join(act), ini_ / max(1, len(frase)))); act = []
    if act:
        if out and len(" ".join(act)) < 9: out[-1] = (out[-1][0] + " " + " ".join(act), out[-1][1])
        else: out.append((" ".join(act), ini_ / max(1, len(frase))))
    if len(out) > 1 and len(out[-1][0]) < 9 and len(out[-2][0]) + len(out[-1][0]) < 34: out[-2:] = [(out[-2][0] + " " + out[-1][0], out[-2][1])]   # la última palabrita no se queda sola
    return out

def piezas_de(lista):
    """[(punto o None para la intro, frases dichas)] en el orden en que suenan."""
    extra = lista.get("dice")
    P = [(None, [dicho(lista["intro"], extra)])] if lista.get("intro") else []      # `intro`: la voz dice primero el título (réplica literal)
    return P + [(p, [dicho(f, extra) for f in p["voz"]]) for p in lista["puntos"]]

def armar(proy, boceto=False):
    lista = json.loads((proy / "lista.json").read_text()); (proy / "voz").mkdir(parents=True, exist_ok=True)
    TEMPO = lista.get("tempo", CFG.get("tempo", 1.0)); extra = lista.get("dice")
    ent, fc, T, t, hay_boceto = [], "", [], 0.0, False; piezas = piezas_de(lista)
    for i, (p, frases) in enumerate(piezas):
        mp3, tramos, dur, m, car = toma(frases, (p or {}).get("pausa_m"), boceto)
        if mp3 is None: hay_boceto = True
        else:
            ent += ["-i", str(mp3)]; j0 = len(ent) // 2 - 1
            fc += "".join(f"[{j0}:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={y - x - 0.02:.3f}:d=0.02[t{i}_{j}];" for j, (x, y) in enumerate(tramos))
            fc += "".join(f"[t{i}_{j}]" for j in range(len(tramos))) + f"concat=n={len(tramos)}:v=0:a=1,aresample=48000,apad=pad_dur={HUECO}[s{i}];"
        if p is None: t += dur + HUECO; continue
        subs = []
        for frase, tc in list(zip(p["voz"], car))[p.get("sub_desde", 0):]:      # sub_desde: frases del principio que no salen en subtítulos (el número de la lista)
            for txt, f in trozos(frase): subs.append([txt.rstrip(",:;."), round((t + tc[min(len(tc) - 1, int(f * len(tc)))]) / TEMPO, 3)])
        n = None      # `revela`: segundo en que la voz dice el nombre (para que entre a la lista justo ahí)
        if p.get("revela"):
            k = frases[0].lower().find(dicho(p["revela"], extra).lower()); n = round((t + car[0][k]) / TEMPO, 3) if k >= 0 else None
            if k < 0: print(f"  ojo: «{p['revela']}» no aparece en la primera frase de «{p['nombre']}»")
        T.append({"grafico": p["grafico"], "a": round(t / TEMPO, 3), "m": round((t + m) / TEMPO, 3) if m is not None else None, "b": round((t + dur) / TEMPO, 3), "subs": subs, **({"n": n} if n is not None else {})})
        t += dur + HUECO
    for x in T:
        if x["m"] is None: x["m"] = x["b"]
    wav = proy / "voz/voz_final.wav"
    if hay_boceto: wav.unlink(missing_ok=True)
    else:
        fc += "".join(f"[s{i}]" for i in range(len(piezas))) + f"concat=n={len(piezas)}:v=0:a=1,atempo={TEMPO}[a]"
        subprocess.run(["ffmpeg", "-y", "-v", "error", *ent, "-filter_complex", fc, "-map", "[a]", str(wav)], check=True)
    (proy / "voz/tiempos.json").write_text(json.dumps({"boceto": hay_boceto, "voz_s": T[-1]["b"], "puntos": T}, ensure_ascii=False, indent=1))
    total = T[-1]["b"] + 1.35; tope = json.loads((RAIZ / "config.json").read_text()).get("maximo_s", 45)
    print(f"{proy.name}: {T[-1]['b']:.1f} s de voz → el video dura {total:.1f} s" + (" (BOCETO: tiempos calculados, todavía sin voz)" if hay_boceto else ""))
    if total > tope: print(f"  SE PASA: el máximo es {tope} s. Recorta puntos o texto (avísale a la persona qué quitarías) o sube un poco \"tempo\" en lista.json (hasta 1.12).")

def cuanto(proy):
    lista = json.loads((proy / "lista.json").read_text()); n = c = 0
    for _, frases in piezas_de(lista):
        texto = " ".join(frases); h = huella(texto)
        if not ((TOMAS / f"{h}.json").exists() and (TOMAS / f"{h}.mp3").exists()): n += 1; c += len(texto)
    print(f"{proy.name}: {n} tomas nuevas, {c} caracteres (≈ {c} créditos de ElevenLabs)" if n else f"{proy.name}: todas las tomas ya existen, no gasta nada")

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args: sys.exit(__doc__)
    proy = Path(args[0]).resolve()
    if not (proy / "lista.json").exists(): sys.exit(f"No existe {proy}/lista.json")
    if "--cuanto" in sys.argv: cuanto(proy)
    else: armar(proy, boceto="--boceto" in sys.argv)
