@echo off
rem Editor de filosofia - comandos en Windows (PowerShell o cmd):  .\lista voz <id>   El trabajo lo hace lista.py.
set PYTHONUTF8=1
"%~dp0.venv\Scripts\python.exe" "%~dp0lista.py" %*
