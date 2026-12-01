# Verificação complementar da classificação

**Pergunta:** para cada descrição possível, os três programas mostram os objetos corretos, com os rótulos e na ordem previstos pela regra?

O vocabulário tem 3 tipos, 3 cores e 3 locais. Há, portanto, 27 fichas possíveis de achado e 27 relatos de perda, totalizando **729 pares diferentes por linguagem**. Não são 729 processos nem 729 cenários de interface. Cada versão roda **3 sessões**. Uma sessão cadastra nove objetos de um tipo (as nove combinações de cor e local) e realiza as 27 consultas. Isso respeita a capacidade de dez fichas, que continua inalterada.

## O que há em cada lote

- `entradas/lote1.txt`, `lote2.txt`, `lote3.txt`: entradas completas. Lote 1 = garrafas; 2 = casacos; 3 = cadernos. Os IDs recomeçam em #1 quando a sessão começa.
- `portugol/`, `c/`, `python/`: saídas reais não filtradas de cada sessão; `fonte.json` identifica ambiente e SHA-256 do fonte em UTF-8, com quebras de linha LF.
- O programa de teste `../auditar.py` é **externo** à solução. Não importa funções das versões entregues. Gera uma previsão por **tabela-verdade** e ordena por classe e ID; depois compara com as linhas efetivamente produzidas pelos executáveis. Assegura que também sejam corretos os totais, os casos sem candidatos e a ordem dos empates.
- Na página `docs/avaliacao.html` (ou `/avaliacao.html` no Pages), os controles selecionam a saída de uma consulta real nesses registros. A página **não recompila** os três programas. O CSV contém uma linha por par e por linguagem, incluindo a ordem exibida; vazio significa que o objeto não foi sugerido.

**Resultado por linguagem:** 27 fortes, 108 possíveis, 594 não exibidos. A cobertura é completa **para essa regra sobre o catálogo fixo**. Não é uma prova sobre todas as sequências de uso do programa. Entradas inválidas, limite de capacidade e cadastro vazio são cobertos à parte por T01–T06. As três versões também passaram nesses seis testes com os mesmos gabaritos de negócio.

## Conferir sem repetir a execução

Na raiz do projeto, com Python 3.10 ou posterior, rode `python3 testes/auditar.py`. Esse modo apenas lê o acervo salvo, verifica as entradas, os hashes dos fontes e as saídas contra a especificação. No Windows: `py -3 testes/auditar.py`. Nada precisa ser instalado para consultar os resultados já apresentados no site.

## Repetir os testes de verdade (opcional)

Na raiz do projeto, para Python:

```sh
python3 testes/auditar.py --executar python -- python3 codigos/pista_certa.py
```

Para C (Linux/macOS com GCC):

```sh
gcc -std=c11 -Wall -Wextra -pedantic codigos/pista_certa.c -o pista_certa
python3 testes/auditar.py --executar c -- ./pista_certa
```

Para Portugol, use o **console oficial do Portugol Studio 2.7.5**, não o VisuAlg. Por exemplo, no Linux, iniciando **na pasta do projeto** e com o Studio em `/usr/local/portugol-studio`:

```sh
Projeto="$PWD"
cd /usr/local/portugol-studio
LC_ALL=C.UTF-8 python3 "$Projeto/testes/auditar.py" --executar portugol -- \
  ./java/java-linux/bin/java -Dfile.encoding=UTF-8 -jar aplicacao/portugol-console.jar \
  "$Projeto/codigos/pista_certa.por" -no-wait
```

Cada comando executa os seis casos funcionais e as três sessões da matriz. Em caso de divergência, o verificador termina com erro e localiza o caso ou o lote. Para manutenção, `--gravar --ambiente 'descrição do ambiente'`, **antes de `--`**, permite renovar os registros de lote somente depois de validados. Mudanças nas regras ou no vocabulário exigem revisar a especificação, os gabaritos, a ficha técnica, o mapa de linhas e a documentação.

## Explicação para a apresentação

Fixe um objeto. Entre os 27 relatos possíveis, **um** tem o mesmo tipo, a mesma cor e o mesmo local. **Quatro** têm o mesmo tipo e exatamente uma pista: duas outras cores ou dois outros locais. Restam **22** sem sugestão. Multiplique por 27 objetos: 27 fortes, 108 possíveis e 594 descartes. Esta contagem por si só não bastaria: o teste também confere cada ID e sua posição na lista.
