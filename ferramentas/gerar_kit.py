"""Verifica os registros de portabilidade e empacota os originais. Não executa os programas."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import json
import re
import sys

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ/'testes'))
import auditar as a


def digest(b):
    return sha256(b).hexdigest()


def texto(nome):
    # Funciona também em checkouts que converteram finais de linha ao abrir no Windows.
    return (RAIZ/nome).read_text(encoding='utf-8').encode('utf-8')


def montar_kit():
    info = json.loads(texto('execucao/ensaios.json'))
    arquivos = {'COMECE_AQUI.txt': texto('execucao/COMECE_AQUI.txt')}
    for ext in a.LINGUAS.values():
        f = 'codigos/pista_certa.' + ext
        arquivos[f] = texto(f)
    for nome in a.CASOS:
        arquivos['entradas/'+nome+'.txt'] = texto('testes/entradas/'+nome+'.txt')
        arquivos['saidas/'+nome+'.txt'] = texto('testes/saidas/python/'+nome+'.txt')
    cenarios = list(a.CASOS) + ['lote1','lote2','lote3']
    resumo, dados_ui, conferidos = [], [], set()
    with ZipFile(RAIZ/'execucao/consoles.zip') as z:
        for env in info['ambientes']:
            k, ident = env['linguagem'], env['id']
            a.exigir(digest(arquivos['codigos/pista_certa.'+a.LINGUAS[k]]) == env['sha256_fonte'], 'O fonte mudou: '+ident)
            a.exigir(set(env['execucoes']) == set(cenarios), 'Faltam execuções: '+ident)
            for nome in cenarios:
                chave = ident+'/'+nome+'.txt'
                a.exigir(chave not in conferidos, 'Execução repetida: '+chave)
                conferidos.add(chave)
                bruto = z.read(chave)
                if nome in a.CASOS:
                    inp = arquivos['entradas/'+nome+'.txt']
                    ref = texto('testes/saidas/'+k+'/'+nome+'.txt')
                    a.exigir(ref == arquivos['saidas/'+nome+'.txt'], 'As referências diferem: '+nome)
                    a.validar_caso(nome,ref.decode())
                else:
                    inp = texto('testes/matriz/entradas/'+nome+'.txt')
                    ref = texto('testes/matriz/'+k+'/'+nome+'.txt')
                    lote = int(nome[-1]); a.exigir(inp.decode() == a.entrada(lote),'Entrada do lote diverge')
                    a.detalhar_lote(lote,ref.decode())
                hashes = env['execucoes'][nome]
                a.exigir([digest(v) for v in (inp,bruto,ref)] == [hashes[h] for h in ('sha256_entrada','sha256_console','sha256_saida_conferida')], 'Hash divergente: '+chave)
                modelo, real, esperado = env['formato_do_console'], bruto.decode().replace('\r\n','\n'), ref.decode()
                if modelo == 'texto':
                    ok = real == esperado
                elif modelo == 'mobile':
                    ok = real == esperado+'\n'
                elif modelo == 'webstudio':
                    entradas = iter(inp.decode().splitlines())
                    eco = ''.join(l+'\n'+(next(entradas)+'\n' if l in [a.MENU,*a.PERGUNTAS] else '') for l in esperado.splitlines())
                    ok = next(entradas,None) is None and real.startswith(eco) and re.fullmatch(r'\s*Programa finalizado\. Tempo de execução: [^\n]+\s*',real[len(eco):])
                else:
                    raise ValueError('Console desconhecido: '+modelo)
                a.exigir(ok,'Transcrição não reproduz a referência integral: '+chave)
            resumo.append(env['ambiente']+' | '+env['alvo']+' | T01–T06: 6/6 | Lotes: 3/3 (729 pares)')
            dados_ui.append({'linguagem':k,'ambiente':env['ambiente'],'alvo':env['alvo']})
        a.exigir(len(z.infolist())==len(conferidos) and set(z.namelist())==conferidos, 'Registros extras no ZIP')
    arquivos['CONFERENCIA.txt'] = ('PISTA CERTA | EXECUÇÕES CONFERIDAS\n\nRevisão pública dos fontes: '+info['revisao_publica_dos_fontes']+'\n\n'+'\n'.join(resumo)+'\n\nCada configuração executou os mesmos seis testes funcionais e três lotes.\nNo Webstudio, o eco das entradas e o rodapé da IDE foram identificados;\nnos outros consoles, conferir LF/CRLF e a quebra adicional do executor Node.\nEsses resultados não são garantia para outros dialetos, plataformas ou versões.\n').encode()
    arquivos['SHA256.txt'] = ''.join(digest(b)+'  '+p+'\n' for p,b in sorted(arquivos.items())).encode()
    mem = BytesIO()
    with ZipFile(mem,'w') as z:
        for p,b in arquivos.items():
            item = ZipInfo('Pista_Certa_Fontes/'+p,date_time=(1980,1,1,0,0,0)); item.compress_type=ZIP_DEFLATED
            item.create_system=3; item.external_attr=0o100644<<16; z.writestr(item,b,compresslevel=9)
    conteudo = mem.getvalue(); (RAIZ/'docs').mkdir(exist_ok=True); (RAIZ/'docs/Kit_Pista_Certa.zip').write_bytes(conteudo)
    return conteudo,dados_ui


if __name__=='__main__':
    kit,envs=montar_kit();print(f'Kit gerado: {len(kit)} bytes; {len(envs)} configurações conferidas nos registros salvos.')
