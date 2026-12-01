"""Reconstrói a página estática a partir dos mesmos códigos e saídas do relatório."""
from pathlib import Path
import base64
import json

raiz = Path(__file__).resolve().parents[1]
fonte = Path(__file__).resolve().parent / 'site'
nomes = {'por': 'portugol', 'c': 'c', 'py': 'python'}
codigos = {k: (raiz / 'codigos' / f'pista_certa.{k}').read_text(encoding='utf-8') for k in nomes}
funcoes = {}
for k, texto in codigos.items():
    if k == 'por':
        trecho = texto.split('    funcao inteiro pontuar(', 1)[1].split('\n    funcao buscar', 1)[0]
        funcoes[k] = '\n'.join(l[4:] if l.startswith('    ') else l for l in ('    funcao inteiro pontuar(' + trecho).rstrip().splitlines())
    elif k == 'c':
        funcoes[k] = 'static int pontuar(' + texto.split('static int pontuar(', 1)[1].split('\nstatic void buscar', 1)[0].rstrip()
    else:
        funcoes[k] = 'def pontuar(' + texto.split('def pontuar(', 1)[1].split('\ndef buscar', 1)[0].rstrip()
casos = {}
for caminho in sorted((raiz / 'testes' / 'entradas').glob('T*.txt')):
    casos[caminho.stem[:3]] = {
        'entrada': caminho.read_text(encoding='utf-8'),
        'saida': {k: (raiz / 'testes' / 'saidas' / pasta / caminho.name).read_text(encoding='utf-8') for k, pasta in nomes.items()}
    }
assert len(casos) == 6 and all(len(set(c['saida'].values())) == 1 for c in casos.values())
modelo = (fonte / 'pagina.html.in').read_text(encoding='utf-8')
dados = json.dumps({'codigos': codigos, 'funcoes': funcoes, 'casos': casos}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
for marca, valor in [('@@ESTILO@@', (fonte / 'estilo.css').read_text(encoding='utf-8')), ('@@DADOS@@', dados), ('@@APP@@', (fonte / 'balcao.js').read_text(encoding='utf-8'))]:
    assert modelo.count(marca) == 1
    modelo = modelo.replace(marca, valor)
for ext in ['pdf', 'docx']:
    marca = '@@' + ext.upper() + '@@'
    assert modelo.count(marca) == 1
    modelo = modelo.replace(marca, base64.b64encode((raiz / f'Relatorio_Pista_Certa.{ext}').read_bytes()).decode('ascii'))
pasta = raiz / 'docs'
pasta.mkdir(exist_ok=True)
(pasta / 'index.html').write_text(modelo, encoding='utf-8')
(pasta / '.nojekyll').touch()
print('Página gerada: docs/index.html — código, testes e relatórios incorporados.')
# O roteiro técnico expõe apenas evidências validadas e não modifica o relatório do grupo.
from gerar_avaliacao import gerar as gerar_roteiro
gerar_roteiro()
