"""Gera as entradas autônomas do balcão e do professor, inclusive o kit de execução."""
import base64
import json
from pathlib import Path
from gerar_avaliacao import dados_da_avaliacao
from gerar_kit import montar_kit

ROOT = Path(__file__).resolve().parents[1]
TPL = ROOT/'ferramentas'/'site'

def ler(nome):
    return (TPL/nome).read_text(encoding='utf-8')

def gerar_paginas():
    kit, ambientes = montar_kit()
    info = dados_da_avaliacao(); info['portabilidade'] = ambientes
    dados = json.dumps(info, ensure_ascii=False, separators=(',', ':')).replace('<','\\u003c')
    docente = ler('avaliacao.html.in')+'\n'+ler('execucao.html.in')
    pagina = ler('pagina.html.in').replace('@@PROFESSOR@@',docente)
    telas = ler('professor.js')+'\n'+ler('externo.js')
    for marca,valor in [('@@CSS@@',ler('estilo.css')),('@@DADOS@@',dados),('@@APP@@',ler('balcao.js')),('@@PAINEIS@@',telas),('@@KIT@@',base64.b64encode(kit).decode('ascii'))]:
        assert pagina.count(marca)==1, marca
        pagina=pagina.replace(marca,valor)
    for marca,arquivo in [('@@PDF@@','Relatorio_Pista_Certa.pdf'),('@@WORD@@','Relatorio_Pista_Certa.docx'),('@@FICHA@@','docs/Ficha_de_verificacao.pdf')]:
        assert pagina.count(marca)==1, marca
        pagina=pagina.replace(marca,base64.b64encode((ROOT/arquivo).read_bytes()).decode('ascii'))
    pasta=ROOT/'docs'; pasta.mkdir(exist_ok=True)
    for nome,entrada,titulo in [('index.html','inicio','Achados e perdidos do campus'),('avaliacao.html','professor','Para o professor')]:
        html=pagina.replace('@@ENTRADA@@',entrada).replace('@@TITULO@@',titulo)
        assert '@@' not in html
        (pasta/nome).write_text(html,encoding='utf-8')
    (pasta/'.nojekyll').touch()
    print('Balcão, área do professor e kit gerados. Downloads incorporados também funcionam offline.')

if __name__=='__main__': gerar_paginas()
