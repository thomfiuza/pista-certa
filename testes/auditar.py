"""Auditoria do Pista Certa. Sem argumentos: confere os registros salvos (Python 3.10+).
Para repetir em um executável, consulte testes/matriz/LEIA-ME.md. Não importa o programa testado.
"""
from pathlib import Path
from itertools import product
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys

PASTA = Path(__file__).resolve().parent
RAIZ = PASTA.parent
MATRIZ = PASTA / 'matriz'
LINGUAS = {'portugol': 'por', 'c': 'c', 'python': 'py'}
TIPOS = ('', 'Garrafa', 'Casaco', 'Caderno')
CORES = ('', 'Azul', 'Preta', 'Verde')
LOCAIS = ('', 'Biblioteca', 'Quadra', 'Laboratório')
COD = (1, 2, 3)
RELATOS = tuple(product(COD, repeat=3))
CAB = 'PISTA CERTA | Achados e perdidos'
MENU = 'Menu:  0=Sair  1=Cadastrar  2=Buscar'
PERGUNTAS = ['Tipo:  1=Garrafa  2=Casaco  3=Caderno', 'Cor:  1=Azul  2=Preta  3=Verde',
             'Local:  1=Biblioteca  2=Quadra  3=Laboratório']
FIM = 'Triagem encerrada.'
ERRO = 'Opção inválida. Tente novamente.'
CAD = 'Objeto cadastrado: #'
# Gabaritos definidos pela especificação, não pela saída de outra implementação.
CASOS = {
    'T01_vazio': ['Nenhum objeto cadastrado.', FIM],
    'T02_prioridade': [CAD+'1', CAD+'2', CAD+'3', 'FORTE #2 | Garrafa | Azul | Biblioteca',
                       'POSSÍVEL #1 | Garrafa | Azul | Quadra', 'Total de candidatos: 2', FIM],
    'T03_sem_candidato': [CAD+'1', CAD+'2', 'Nenhum candidato encontrado.', FIM],
    'T04_empate': [CAD+'1', CAD+'2', 'POSSÍVEL #1 | Garrafa | Preta | Biblioteca',
                   'POSSÍVEL #2 | Garrafa | Azul | Quadra', 'Total de candidatos: 2', FIM],
    'T05_validacao': [ERRO]*5 + [CAD+'1', 'FORTE #1 | Garrafa | Azul | Biblioteca',
                                  'Total de candidatos: 1', FIM],
    'T06_limite': [CAD+str(i) for i in range(1, 11)] + ['Cadastro cheio. Limite: 10 objetos.',
                   'FORTE #10 | Caderno | Verde | Laboratório', 'Total de candidatos: 1', FIM]
}
# Tabela-verdade independente: só estas três combinações aparecem na saída.
TABELA = {(True, True, True): 2, (True, False, True): 1, (True, True, False): 1}
ROTULO = {1: 'POSSÍVEL', 2: 'FORTE'}


def exigir(teste, mensagem):
    if not teste:
        raise ValueError(mensagem)


def ler(p):
    return p.read_text(encoding='utf-8')


def fonte_sha(lingua):
    arquivo = RAIZ / 'codigos' / ('pista_certa.' + LINGUAS[lingua])
    # Atributos como core.autocrlf não devem invalidar um arquivo de texto equivalente.
    return hashlib.sha256(ler(arquivo).encode('utf-8')).hexdigest()


def objetos(lote):
    return [(lote, c, l) for c, l in product(COD, repeat=2)]


def entrada(lote):
    comandos = [(1, *o) for o in objetos(lote)] + [(2, *r) for r in RELATOS] + [(0,)]
    return ''.join(str(v)+'\n' for comando in comandos for v in comando)


def gabarito(lote, relato):
    candidatos = []
    for id_, obj in enumerate(objetos(lote), 1):
        coincidencias = tuple(a == b for a, b in zip(obj, relato))
        pontos = TABELA.get(coincidencias, 0)
        if pontos:
            t, c, l = obj
            linha = f'{ROTULO[pontos]} #{id_} | {TIPOS[t]} | {CORES[c]} | {LOCAIS[l]}'
            candidatos.append((-pontos, id_, linha))
    resposta = [c[2] for c in sorted(candidatos)]
    return resposta + ([f'Total de candidatos: {len(candidatos)}'] if candidatos
                       else ['Nenhum candidato encontrado.'])


def negocio(txt):
    return [s for s in txt.splitlines() if s not in [CAB, MENU, *PERGUNTAS]]


def validar_caso(nome, txt):
    exigir(txt.splitlines()[0:1] == [CAB] and negocio(txt) == CASOS[nome],
           f'{nome}: o resultado não corresponde ao gabarito.')


def detalhar_lote(lote, txt):
    # Divide pelas ações REAIS do menu, para não atribuir a saída de uma busca à seguinte.
    blocos = txt.split(MENU+'\n')
    exigir(len(blocos) == 38 and blocos[0] == CAB+'\n' and blocos[-1].splitlines() == [FIM],
           f'Lote {lote}: abertura, quantidade de ações ou encerramento inesperado.')
    for id_ in range(1, 10):
        exigir(blocos[id_].splitlines() == PERGUNTAS+[CAD+str(id_)], f'Lote {lote}: cadastro #{id_}.')
    registro = {}
    for relato, bloco in zip(RELATOS, blocos[10:-1]):
        linhas = bloco.splitlines()
        esperado = gabarito(lote, relato)
        exigir(linhas == PERGUNTAS+esperado, f'Lote {lote}, busca {relato}: esperado {esperado}, obtido {linhas[3:]}.')
        registro[''.join(map(str, relato))] = linhas[len(PERGUNTAS):]
    return registro


def validar_acervo():
    basicos = {}
    for nome, esperado in CASOS.items():
        logs = {k: ler(PASTA/'saidas'/k/(nome+'.txt')) for k in LINGUAS}
        for txt in logs.values():
            validar_caso(nome, txt)
        exigir(len(set(logs.values())) == 1, f'{nome}: os consoles diferem.')
        basicos[nome[:3]] = {'esperado': esperado, 'logs': logs, 'entrada': ler(PASTA/'entradas'/(nome+'.txt'))}
    saidas, comparacoes = {k: {} for k in LINGUAS}, {k: [] for k in LINGUAS}
    for lingua in LINGUAS:
        meta = json.loads(ler(MATRIZ/lingua/'fonte.json'))
        exigir(meta['sha256_texto_utf8_lf'] == fonte_sha(lingua), f'Código {lingua} mudou: repita o ensaio.')
    for lote in COD:
        exigir(ler(MATRIZ/'entradas'/f'lote{lote}.txt') == entrada(lote), f'Entrada do lote {lote} alterada.')
        logs = []
        for lingua in LINGUAS:
            txt = ler(MATRIZ/lingua/f'lote{lote}.txt')
            dados = detalhar_lote(lote, txt); logs.append(txt); saidas[lingua][str(lote)] = dados
            for relato in RELATOS:
                chave = ''.join(map(str, relato)); linhas = dados[chave]
                obs = {int(m.group(2)):(m.group(1), ordem) for ordem, linha in enumerate(linhas,1)
                       if (m := re.match(r'^(FORTE|POSSÍVEL) #(\d+) \| ', linha))}
                for id_, obj in enumerate(objetos(lote), 1):
                    pontos=TABELA.get(tuple(a == b for a,b in zip(obj,relato)), 0)
                    esperado = ROTULO.get(pontos, 'NÃO EXIBIDO')
                    rotulo, ordem = obs.get(id_, ('NÃO EXIBIDO', ''))
                    exigir(esperado == rotulo, f'{lingua}/{lote}/{chave}/#{id_}: classe inesperada')
                    comparacoes[lingua].append([lote,id_,*obj,*relato,esperado,rotulo,ordem])
        exigir(len(set(logs)) == 1, f'Lote {lote}: divergência entre linguagens.')
    return basicos, saidas, comparacoes


def executar(lingua, cmd, gravar, ambiente):
    if not cmd:
        raise ValueError('Informe -- e o comando que executa a versão escolhida.')
    def rodar(dados):
        r = subprocess.run(cmd, input=dados.encode('utf-8'), capture_output=True, timeout=45,
                           env={**os.environ, 'PYTHONIOENCODING':'utf-8'})
        exigir(not r.returncode and not r.stderr, r.stderr.decode('utf-8', errors='replace') or 'Falha no programa.')
        return r.stdout.decode('utf-8').replace('\r\n','\n')
    for nome in CASOS:
        txt = rodar(ler(PASTA/'entradas'/(nome+'.txt'))); validar_caso(nome, txt)
        exigir(txt == ler(PASTA/'saidas'/lingua/(nome+'.txt')), f'{nome}: não confere com a execução original.')
    lotes = {lote: rodar(entrada(lote)) for lote in COD}
    for lote, txt in lotes.items():
        detalhar_lote(lote, txt)
        if not gravar:
            exigir(txt == ler(MATRIZ/lingua/f'lote{lote}.txt'), f'Lote {lote}: difere do registro publicado.')
    if gravar:
        d=MATRIZ/lingua; d.mkdir(parents=True,exist_ok=True); (MATRIZ/'entradas').mkdir(exist_ok=True)
        for lote,txt in lotes.items():
            (d/f'lote{lote}.txt').write_text(txt,encoding='utf-8',newline='\n')
            (MATRIZ/'entradas'/f'lote{lote}.txt').write_text(entrada(lote),encoding='utf-8',newline='\n')
        meta={'ambiente':ambiente,'arquivo':'codigos/pista_certa.'+LINGUAS[lingua], 'sha256_texto_utf8_lf':fonte_sha(lingua)}
        (d/'fonte.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{lingua}: T01–T06 OK. 3 lotes × 27 consultas × 9 itens = 729 pares; classes, IDs, ordem e totais corretos.')


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--executar',choices=LINGUAS)
    cli.add_argument('--gravar',action='store_true',help='Guarda saídas reais depois da validação; para manutenção.')
    cli.add_argument('--ambiente',default='Ambiente não informado')
    cli.add_argument('comando',nargs=argparse.REMAINDER);args=cli.parse_args()
    if args.executar:
        cmd=args.comando[1:] if args.comando[:1]==['--'] else args.comando
        executar(args.executar,cmd,args.gravar,args.ambiente)
    else:
        if args.comando or args.gravar:cli.error('Para executar um programa, use --executar.')
        _,_,comparacoes=validar_acervo()
        for lang,linhas in comparacoes.items():
            totais={x:sum(r[-2]==x for r in linhas) for x in ['FORTE','POSSÍVEL','NÃO EXIBIDO']}
            print(f'{lang}: {len(linhas)} pares; {totais}')
        print('T01–T06 e os nove registros de lote conferem. Modo de leitura: nenhum programa foi reexecutado.')


if __name__=='__main__':
    try: main()
    except (ValueError,OSError,subprocess.SubprocessError) as exc: raise SystemExit(str(exc))
