"""Ferramenta opcional de teste. Uso: python3 testes/conferir.py COMANDO [ARGUMENTOS]."""
from pathlib import Path
import difflib
import os
import subprocess
import sys


pasta = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    raise SystemExit("Uso: python3 testes/conferir.py COMANDO [ARGUMENTOS]")

falhas = 0
arquivos = sorted((pasta / "entradas").glob("T*.txt"))
for caso in arquivos:
    referencia = (pasta / "saidas" / "python" / caso.name).read_text(encoding="utf-8")
    try:
        p = subprocess.run(sys.argv[1:], input=caso.read_bytes(), capture_output=True,
                           timeout=30, env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    except FileNotFoundError as erro:
        raise SystemExit(f"Comando não encontrado: {erro.filename}")
    except subprocess.TimeoutExpired:
        print(f"{caso.stem}: FALHOU (execução excedeu 30 s)")
        falhas += 1
        continue
    resultado = p.stdout.decode("utf-8", errors="replace").splitlines()
    esperado = referencia.splitlines()
    if p.returncode == 0 and not p.stderr and resultado == esperado:
        print(f"{caso.stem}: OK")
    else:
        falhas += 1
        print(f"{caso.stem}: FALHOU (código de saída {p.returncode})")
        if p.stderr:
            print(p.stderr.decode("utf-8", errors="replace"))
        print("\n".join(difflib.unified_diff(esperado, resultado,
                                              fromfile="referência", tofile="sua execução",
                                              lineterm="")))
print(f"{len(arquivos) - falhas}/{len(arquivos)} cenários conferem.")
raise SystemExit(1 if falhas else 0)
