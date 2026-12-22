"""Instalador del Editor de filosofía: el mismo para Windows 10/11 y Mac (chip Apple). Todo queda DENTRO de esta carpeta
(herramientas/ y .venv/): no pide contraseña de administrador, no instala programas en el sistema y NO usa Ubuntu ni WSL.
Mismo formato que el Editor Sinergéticos.

No se corre directo. Se lanza con:   Windows:  powershell -ExecutionPolicy Bypass -File instalar.ps1 [llave | verificar]
                                     Mac:      sh instalar.sh [llave | verificar]
  (sin nada)    instala lo que falte (≈800 MB, la mitad es el modelo que escucha la voz); se puede repetir si se cortó el internet
  llave         abre una ventanita para pegar la llave de ElevenLabs (nunca va en el chat ni en esta carpeta)
  verificar     revisa la instalación y arma el video de prueba (f001, con la voz ya guardada: no gasta créditos)
"""
import os, sys, re, json, shutil, platform, subprocess, tarfile, zipfile, urllib.request

RAIZ = os.path.dirname(os.path.abspath(__file__)); os.chdir(RAIZ)
HB = os.path.join(RAIZ, "herramientas"); BIN = os.path.join(HB, "bin"); os.makedirs(BIN, exist_ok=True)
WIN, MAC = sys.platform == "win32", sys.platform == "darwin"
EXE = ".exe" if WIN else ""
PYV = os.path.join(RAIZ, ".venv", "Scripts", "python.exe") if WIN else os.path.join(RAIZ, ".venv", "bin", "python")
UV = os.path.join(BIN, "uv" + EXE)
NODE = os.path.join(HB, "node", "node.exe") if WIN else os.path.join(HB, "node", "bin", "node")
NPM = os.path.join(HB, "node", "node_modules" if WIN else os.path.join("lib", "node_modules"), "npm", "bin", "npm-cli.js")
LLAVE_ARCHIVO = os.path.join(os.path.expanduser("~"), ".config", "videos-lista", "elevenlabs")   # Windows: en tu carpeta de usuario, fuera del editor
ARGS = sys.argv[1:]
os.environ["PATH"] = os.pathsep.join([BIN, os.path.dirname(NODE), os.environ.get("PATH", "")])
os.environ["UV_PYTHON_INSTALL_DIR"] = os.path.join(HB, "python"); os.environ["PYTHONUTF8"] = "1"
for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass
if WIN: os.system("")   # activa los colores en la consola de Windows
ok = lambda t: print(f"\033[32m✓\033[0m {t}", flush=True)
paso = lambda t: print(f"\n\033[36m▸ {t}\033[0m", flush=True)
aviso = lambda t: print(f"\033[33m⚠ {t}\033[0m", flush=True)
def alto(t): print(f"\033[31m✗ {t}\033[0m", flush=True); sys.exit(1)
def sale(cmd, **k): return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **k)


def baja(url, destino):
    """Descarga con reintento; escribe primero a .parte para no dejar un archivo a medias."""
    for intento in (1, 2, 3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "editor-filosofia"}), timeout=60) as r, open(destino + ".parte", "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            os.replace(destino + ".parte", destino); return destino
        except Exception as e:
            if intento == 3: alto(f"no pude descargar {url} ({e}). Revisa el internet y vuelve a correr el instalador: sigue donde se quedó.")


def texto(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "editor-filosofia"}), timeout=30) as r: return r.read().decode()


def saca(archivo, destino, quitar_raiz=False, solo=None):
    """Descomprime zip / tar.gz. quitar_raiz: sin la carpeta de arriba. solo: nombres de archivo que se quieren (sueltos en destino)."""
    os.makedirs(destino, exist_ok=True); base = os.path.realpath(destino)
    es_zip = archivo.endswith(".zip"); A = zipfile.ZipFile(archivo) if es_zip else tarfile.open(archivo)
    for m in (A.infolist() if es_zip else A.getmembers()):
        nombre = m.filename if es_zip else m.name
        if (m.is_dir() if es_zip else not (m.isfile() or m.issym())): continue
        rel = os.path.basename(nombre) if solo else ("/".join(nombre.split("/")[1:]) if quitar_raiz else nombre)
        if not rel or (solo and os.path.basename(nombre) not in solo): continue
        out = os.path.realpath(os.path.join(base, rel))
        if not out.startswith(base + os.sep): continue   # nunca escribir fuera de la carpeta
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if not es_zip and m.issym():
            if os.path.lexists(out): os.remove(out)
            os.symlink(m.linkname, out); continue
        with (A.open(m) if es_zip else A.extractfile(m)) as src, open(out, "wb") as f: shutil.copyfileobj(src, f, 1 << 20)
        modo = (m.external_attr >> 16) if es_zip else m.mode
        if not WIN and modo & 0o111: os.chmod(out, 0o755)
    A.close()


def navegador():
    if WIN:   # Edge ya viene en todo Windows 10/11: no hace falta bajar nada
        pf = [os.environ.get(k, "") for k in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA")]
        c = [os.path.join(p, r) for r in (r"Google\Chrome\Application\chrome.exe", r"Microsoft\Edge\Application\msedge.exe") for p in pf if p]
    else: c = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium"]
    guardado = os.path.join(HB, "chrome.txt")
    if os.path.exists(guardado): c.insert(0, open(guardado, encoding="utf-8").read().strip())
    return next((x for x in c if x and os.path.exists(x)), None)


def hay_llave():
    if os.environ.get("ELEVENLABS_API_KEY"): return True
    if os.path.exists(LLAVE_ARCHIVO) and open(LLAVE_ARCHIVO, encoding="utf-8").read().strip(): return True
    return MAC and sale(["security", "find-generic-password", "-s", "videos-lista.elevenlabs", "-w"]).returncode == 0


VENTANA_WIN = r"""
Add-Type -AssemblyName System.Windows.Forms; Add-Type -AssemblyName System.Drawing
$f = New-Object Windows.Forms.Form; $f.Text = 'Editor de filosofia'; $f.Size = New-Object Drawing.Size(460,170); $f.StartPosition = 'CenterScreen'; $f.TopMost = $true
$l = New-Object Windows.Forms.Label; $l.Text = 'Pega aqui tu llave de ElevenLabs (API key) y da Aceptar. No se ve lo que escribes.'; $l.SetBounds(12,12,420,32); $f.Controls.Add($l)
$t = New-Object Windows.Forms.TextBox; $t.UseSystemPasswordChar = $true; $t.SetBounds(12,48,420,24); $f.Controls.Add($t)
$b = New-Object Windows.Forms.Button; $b.Text = 'Aceptar'; $b.SetBounds(337,84,95,28); $b.DialogResult = 'OK'; $f.AcceptButton = $b; $f.Controls.Add($b)
if ($f.ShowDialog() -eq 'OK') { [Console]::Out.Write($t.Text) }
"""


def llave():
    """Ventanita para que la persona pegue SU llave de ElevenLabs. Mac: queda en el Llavero. Windows: en su carpeta de usuario. Nunca en el chat ni aquí."""
    if MAC:
        r = sale(["osascript", "-e", 'text returned of (display dialog "Pega aquí tu llave de ElevenLabs (la API key) y da Aceptar. No se va a ver lo que escribes." default answer "" with hidden answer with title "Editor de filosofía" buttons {"Cancelar", "Aceptar"} default button "Aceptar")'])
    else:
        r = sale(["powershell", "-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-Command", VENTANA_WIN])
    k = (r.stdout or "").strip()
    if not k: alto("se canceló o quedó vacía: no se guardó ninguna llave. Repite «llave» cuando la tengas copiada.")
    if MAC:
        if sale(["security", "add-generic-password", "-U", "-s", "videos-lista.elevenlabs", "-a", os.environ.get("USER", "editor"), "-w", k]).returncode: alto("no pude guardarla en el Llavero.")
        ok("llave guardada en el Llavero de la Mac")
    else:
        os.makedirs(os.path.dirname(LLAVE_ARCHIVO), exist_ok=True)
        with open(LLAVE_ARCHIVO, "w", encoding="utf-8") as f: f.write(k)
        ok("llave guardada en tu carpeta de usuario (" + LLAVE_ARCHIVO + "), fuera del editor")


def revisa_equipo():
    if MAC:
        if platform.machine() != "arm64": alto("Esta Mac no tiene chip Apple (M1, M2, M3…): este editor necesita uno.")
        if int(platform.mac_ver()[0].split(".")[0] or 0) < 13: alto("Hace falta macOS 13 o más nuevo.")
        sale(["xattr", "-dr", "com.apple.quarantine", RAIZ])
    elif WIN:
        if any(ord(ch) > 127 for ch in RAIZ): alto(f"La carpeta del editor tiene acentos o «ñ» ({RAIZ}) y en Windows eso da problemas. Muévela a una ruta simple, por ejemplo C:\\editor-filosofia, y repite.")
        if platform.machine().upper() not in ("AMD64", "X86_64"): aviso(f"Procesador {platform.machine()}: el editor está hecho para Windows de 64 bits (Intel o AMD). En otros puede fallar.")
    else: alto("Este editor es para Windows 10/11 o Mac con chip Apple.")
    libre = shutil.disk_usage(RAIZ).free / 1e9
    if libre < 5: aviso(f"Quedan {libre:.0f} GB libres en el disco: se recomiendan 5 o más (cada video terminado pesa 10–20 MB).")


def instala():
    revisa_equipo()
    D = os.path.join(HB, "descargas"); os.makedirs(D, exist_ok=True)

    paso("1/6 ffmpeg (video y audio)")
    if not (os.path.exists(os.path.join(BIN, "ffmpeg" + EXE)) and os.path.exists(os.path.join(BIN, "ffprobe" + EXE))):
        if MAC:
            for p in ("ffmpeg", "ffprobe"):
                saca(baja(f"https://ffmpeg.martin-riedl.de/redirect/latest/macos/arm64/release/{p}.zip", os.path.join(D, p + ".zip")), BIN, solo=[p])
                os.chmod(os.path.join(BIN, p), 0o755)
            sale(["xattr", "-dr", "com.apple.quarantine", BIN])
        else:   # Windows: compilación estática de BtbN (la misma que usa el Editor Sinergéticos); solo se guardan ffmpeg.exe y ffprobe.exe
            nombre = "ffmpeg-master-latest-win64-gpl.zip"
            try:
                ns = [x["name"] for x in json.loads(texto("https://api.github.com/repos/BtbN/FFmpeg-Builds/releases/latest"))["assets"]]
                ns = sorted((n for n in ns if re.fullmatch(r"ffmpeg-n\d+\.\d+-latest-win64-gpl-\d+\.\d+\.zip", n)), key=lambda n: [int(x) for x in re.findall(r"\d+", n)[:2]])
                if ns: nombre = ns[-1]
            except Exception: pass
            saca(baja(f"https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/{nombre}", os.path.join(D, "ffmpeg.zip")), BIN, solo=["ffmpeg.exe", "ffprobe.exe"])
    v = sale([os.path.join(BIN, "ffmpeg" + EXE), "-version"]).stdout.split("\n")[0]
    if "version" not in v: alto("ffmpeg no arranca. Si un antivirus lo bloqueó, permite la carpeta del editor y repite.")
    ok(" ".join(v.split()[:3]))

    paso("2/6 Node (motor que dibuja el video)")
    if not os.path.exists(NODE):
        np_ = "win-x64.zip" if WIN else "darwin-arm64.tar.gz"
        m = re.search(rf"node-v[0-9.]+-{re.escape(np_)}", texto("https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt"))
        if not m: alto("no encontré la descarga de Node. Repite en unos minutos.")
        saca(baja(f"https://nodejs.org/dist/latest-v22.x/{m.group(0)}", os.path.join(D, "node." + ("zip" if WIN else "tar.gz"))), os.path.join(HB, "node"), quitar_raiz=True)
    ok("node " + sale([NODE, "-v"]).stdout.strip())
    if not os.path.isdir(os.path.join("node_modules", "puppeteer-core")):
        r = sale([NODE, NPM, "install", "--no-audit", "--no-fund"], cwd=RAIZ)
        if r.returncode: alto("no se pudo instalar el motor de render:\n" + (r.stderr or r.stdout)[-800:])
    ok("motor de render")

    paso("3/6 Python y oído (comprueba que la voz diga bien cada palabra, en tu compu)")
    if not os.path.exists(PYV) or sale([PYV, "-c", "pass"]).returncode:   # falta, o la carpeta se movió y el entorno quedó apuntando a la ruta vieja
        r = sale([UV, "venv", "-q", "--clear", "--python", "3.12", ".venv"])
        if r.returncode: alto("no se pudo crear el entorno de Python:\n" + r.stderr[-800:])
    r = sale([UV, "pip", "install", "-q", "--python", PYV, "-r", "requirements.txt"])
    if r.returncode: alto("no se pudieron instalar los paquetes de Python:\n" + r.stderr[-1200:])
    if sale([PYV, "-c", "import faster_whisper, numpy"]).returncode: alto("los paquetes de Python no cargan. Repite el instalador.")
    ok("paquetes de Python listos")
    print("   bajando el modelo que escucha la voz (≈480 MB, solo la primera vez)…", flush=True)
    r = sale([PYV, "-c", "from faster_whisper import WhisperModel as W; W('small', device='cpu', compute_type='int8')"])
    ok("modelo de voz listo") if not r.returncode else aviso("el modelo no se bajó ahora (revisa el internet); se baja solo la primera vez que se revise un video")

    paso("4/6 Navegador para dibujar el video")
    c = navegador()
    if not c and MAC:   # Mac sin Chrome: uno propio dentro de herramientas/ (en Windows siempre está Edge)
        r = sale([NODE, os.path.join(os.path.dirname(NPM), "npx-cli.js"), "-y", "@puppeteer/browsers", "install", "chrome-headless-shell@stable", "--path", os.path.join(HB, "chrome")])
        m = re.search(r"chrome-headless-shell@\S+ (.+)", r.stdout or ""); c = m.group(1).strip() if m and os.path.exists(m.group(1).strip()) else None
        if c: sale(["xattr", "-dr", "com.apple.quarantine", os.path.join(HB, "chrome")])
    if not c: alto("no encontré Google Chrome" + (" ni Microsoft Edge" if WIN else " ni pude bajar uno") + ". Instala Google Chrome (google.com/chrome) y repite el instalador.")
    open(os.path.join(HB, "chrome.txt"), "w", encoding="utf-8").write(c); ok(os.path.basename(c))

    paso("5/6 Llave de ElevenLabs (la voz)")
    ok("llave de ElevenLabs guardada") if hay_llave() else aviso("todavía no hay llave de ElevenLabs. Claude: corre el instalador con «llave» (sale una ventanita donde la persona la pega; INSTALAR.md, paso 4)")

    paso("6/6 Skill de Claude (para que cualquier conversación nueva sepa hacer los videos)")
    skills = os.environ.get("SKILLS_DIR") or os.path.join(os.path.expanduser("~"), ".claude", "skills")
    sk = os.path.join(skills, "editor-filosofia"); os.makedirs(sk, exist_ok=True)
    L = ".\\lista" if WIN else "./lista"
    nota = f"\n> Carpeta del editor: `{RAIZ}`. Todos los comandos se corren desde ahí: `{L} <comando> <id>`.\n"
    open(os.path.join(sk, "SKILL.md"), "w", encoding="utf-8").write(open(os.path.join("skill", "SKILL.md"), encoding="utf-8").read() + nota); ok("skill en " + sk)
    shutil.rmtree(D, ignore_errors=True)   # las descargas ya se descomprimieron
    print("\n\033[32mListo.\033[0m Sigue con la llave y la prueba:  " + ("powershell -ExecutionPolicy Bypass -File instalar.ps1 llave  /  … verificar" if WIN else "sh instalar.sh llave  /  sh instalar.sh verificar"))


def verifica():
    mal = []
    def chk(titulo, bien, arreglo="repite el instalador"):
        print(f"\033[32m✓\033[0m {titulo}" if bien else f"\033[31m✗\033[0m {titulo}  →  {arreglo}", flush=True)
        if not bien: mal.append(titulo)
    chk("ffmpeg", os.path.exists(os.path.join(BIN, "ffmpeg" + EXE)) and os.path.exists(os.path.join(BIN, "ffprobe" + EXE)))
    chk("Node", os.path.exists(NODE) and sale([NODE, "-v"]).returncode == 0)
    chk("Motor de render", os.path.isdir(os.path.join("node_modules", "puppeteer-core")))
    chk("Navegador", bool(navegador()), "instala Google Chrome y repite el instalador")
    chk("Python y oído", os.path.exists(PYV) and sale([PYV, "-c", "import faster_whisper, numpy"]).returncode == 0)
    chk("Llave de ElevenLabs", hay_llave(), "Claude: corre el instalador con «llave» (INSTALAR.md, paso 4)")
    if any(m != "Llave de ElevenLabs" for m in mal): sys.exit(1)
    print("\n\033[36mVideo de prueba: f001 «Las 7 paradojas que NO conoces» (voz ya guardada, no gasta créditos; tarda unos minutos)…\033[0m", flush=True)
    V = "f001-7-paradojas"
    for cmd in (["voz", V], ["video", V]):
        if subprocess.run([PYV, os.path.join(RAIZ, "lista.py"), *cmd]).returncode: alto(f"falló «./lista {' '.join(cmd)}» (lee el error de arriba)")
    out = os.path.join(RAIZ, "videos", V, "salida", "1 - Las 7 paradojas que NO conoces.mp4")
    if not os.path.exists(out): alto("el video de prueba no se armó (lee el error de arriba)")
    print(f"\n\033[32m✓ Todo funciona:\033[0m {out}"); sys.exit(1 if mal else 0)


if __name__ == "__main__":
    if not os.path.exists(UV): alto("lanza el instalador con instalar.ps1 (Windows) o sh instalar.sh (Mac): ellos preparan lo necesario")
    verifica() if "verificar" in ARGS else llave() if "llave" in ARGS else instala()
