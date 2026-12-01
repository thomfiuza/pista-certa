"""Gera docs/avaliacao.html, sem rede. A ficha PDF é um anexo editorial independente."""
import base64
import csv
import io
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'testes'))
import auditar as a

REV = '8a7ad24a90a29ebf5f6b1644c829ff38866d4cc7'  # Revisão pública dos três programas conferidos.
BASE = 'https://github.com/thomfiuza/pista-certa/blob/'+REV+'/'
# Cada intervalo é inclusivo e corresponde ao arquivo original, sem renumerar trechos.
REQUISITOS = [
 {'nome':'Leitura e saída de dados', 'curto':'Entrada e saída', 'funcao':'escolher', 'caso':'T05',
  'ideia':'O usuário escolhe um dígito do menu. A função lê texto, verifica se a escolha existe e mostra um aviso se precisar repetir o campo. Digitar x não equivale a escolher 0.',
  'blocos':[('Ler a escolha e tratar erro', (17,28),(17,33),(11,20))]},
 {'nome':'Estruturas de decisão', 'curto':'Decisão', 'funcao':'pontuar', 'caso':'T03',
  'ideia':'Antes de somar pistas, o programa compara os tipos. Se forem diferentes, retorna zero. Por isso um casaco não aparece entre garrafas, mesmo quando a cor e o local coincidem.',
  'blocos':[('O retorno que elimina o tipo errado',(44,50),(48,54),(33,41))]},
 {'nome':'Estruturas de repetição', 'curto':'Repetição', 'funcao':'buscar', 'caso':'T04',
  'ideia':'O laço externo tem só dois níveis (2 e 1), e o interno percorre os IDs em ordem. Para n objetos, são 2n chamadas de pontuar: o custo da busca é linear, não quadrático. Nenhum vetor extra de candidatos é necessário.',
  'blocos':[('Duas passagens sobre o cadastro',(61,70),(65,74),(52,58))]},
 {'nome':'Armazenamento em vetores ou registros', 'curto':'Vetores', 'funcao':'cadastrar', 'caso':'T06',
  'ideia':'Tipo, cor e local ficam em três vetores paralelos (listas em Python). O mesmo índice identifica as três características. A condição de limite é avaliada antes de gravar, preservando o objeto #10.',
  'blocos':[('Estruturas de armazenamento',(8,9),(11,12),(7,7)),('Limite, escrita e identificador',(32,42),(36,46),(23,30))]},
 {'nome':'Funções', 'curto':'Funções', 'funcao':'buscar chama pontuar', 'caso':'T02',
  'ideia':'Pontuar calcula um valor; buscar decide o que exibir. A chamada recebe o índice do objeto e a descrição da perda. A função de pontuação não imprime resultados nem altera o cadastro.',
  'blocos':[('Definição de pontuar',(44,50),(48,54),(33,41)),('Chamada dentro de buscar',(62,67),(66,71),(53,58))]}
]
TITULOS = ['Cadastro vazio','Prioridade e filtro de tipo','Nenhum candidato','Empate entre pistas','Entrada inválida','Limite de capacidade']

def gerar():
    basicos, consultas, linhas = a.validar_acervo()
    textos = {k: a.ler(ROOT/'codigos'/('pista_certa.'+ext)) for k,ext in a.LINGUAS.items()}
    req=[]
    for r in REQUISITOS:
        blocos=[]
        for nome,*spans in r['blocos']:
            registros={}
            for lingua,(ini,fim) in zip(a.LINGUAS,spans):
                fs=textos[lingua].splitlines(); a.exigir(1<=ini<=fim<=len(fs),'Intervalo inválido')
                registros[lingua]={'ini':ini,'fim':fim,'texto':'\n'.join(fs[ini-1:fim]),
                    'url':BASE+'codigos/pista_certa.'+a.LINGUAS[lingua]+f'#L{ini}-L{fim}'}
            blocos.append({'nome':nome,'registros':registros})
        req.append({**r,'blocos':blocos})
    for i,(nome,caso) in enumerate(zip(a.CASOS,basicos.values())):
        caso['titulo']=TITULOS[i];caso['arquivo']=nome
        caso['observado']={k:a.negocio(txt) for k,txt in caso['logs'].items()}
    s=io.StringIO(); w=csv.writer(s,delimiter=';',lineterminator='\n')
    w.writerow(['linguagem','lote','ID','tipo_do_achado','cor_do_achado','local_do_achado','tipo_procurado','cor_procurada','local_procurado','classe_esperada','classe_observada','ordem_exibida'])
    contagens={}
    for k,rs in linhas.items():
        contagens[k]={x:sum(r[-2]==x for r in rs) for x in ['FORTE','POSSÍVEL','NÃO EXIBIDO']}
        for lote,id_,ta,ca,la,tq,cq,lq,esp,obs,ordem in rs:
            w.writerow([k,lote,id_,a.TIPOS[ta],a.CORES[ca],a.LOCAIS[la],a.TIPOS[tq],a.CORES[cq],a.LOCAIS[lq],esp,obs,ordem])
    base=ROOT/'testes'/'matriz'; docs=ROOT/'docs'; tpl=ROOT/'ferramentas'/'site'/'avaliacao.html.in'
    info={'req':req,'basicos':basicos,'consultas':consultas,'contagens':contagens,'tipos':a.TIPOS,'cores':a.CORES,'locais':a.LOCAIS,
          'csv':s.getvalue(),'entradasLote':{str(i):a.entrada(i) for i in a.COD},'base':BASE,
          'stdout':{k:{str(i):a.ler(base/k/f'lote{i}.txt') for i in a.COD} for k in a.LINGUAS},
          'meta':{k:json.loads(a.ler(base/k/'fonte.json')) for k in a.LINGUAS}}
    guia=tpl.read_text(encoding='utf-8').replace('@@AUDITORIA@@',json.dumps(info,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
    guia=guia.replace('@@FICHA@@',base64.b64encode((docs/'Ficha_de_verificacao.pdf').read_bytes()).decode('ascii'))
    assert '@@' not in guia
    (docs/'avaliacao.html').write_text(guia,encoding='utf-8'); print('Guia gerado com dados de 18 testes funcionais e 9 execuções complementares.')

if __name__=='__main__': gerar()
