# Pista Certa — triagem de achados e perdidos no campus

Projeto de Lógica de Programação · UFTM

## Comece aqui

- **Relatorio_Pista_Certa.docx**: relatório editável, com os sete tópicos do enunciado, o código integral das três versões e as capturas de saída.
- **Relatorio_Pista_Certa.pdf**: cópia para leitura e impressão. Depois de alterar o Word, exporte um novo PDF.
- **codigos/**: arquivos independentes `.por`, `.c` e `.py`. Cada um implementa o programa inteiro.
- **testes/entradas/**: seis roteiros de entrada. Um valor por linha; cada arquivo corresponde a uma execução nova.
- **testes/saidas/**: saídas completas, sem edição, separadas por linguagem. Quando se redireciona um arquivo para a entrada, o terminal não repete as teclas digitadas.
- **testes/capturas/**: prints do terminal para cada um dos seis testes em cada linguagem. `resumo.png` reúne apenas as linhas de resultado; as imagens T01–T06 mantêm também os menus.
- **testes/conferir.py**: verificador opcional. Não faz parte do programa entregue como solução em Python.

## Como executar

**Portugol Studio**: abra `codigos/pista_certa.por` e clique em **Executar**. Digite os valores pedidos, um por vez. O código usa o dialeto do **Portugol Studio** (não a sintaxe do VisuAlg). Os testes foram executados no console oficial da versão 2.7.5. O console e a IDE podem acrescentar mensagens próprias de término; elas não fazem parte da saída do algoritmo.

**C**: na pasta do projeto, com o GCC instalado, compile com:

```sh
gcc -std=c11 -Wall -Wextra -pedantic codigos/pista_certa.c -o pista_certa
```

Execute `./pista_certa` (Linux/macOS) ou `.\pista_certa.exe` (PowerShell no Windows; se necessário use `-o pista_certa.exe` na compilação). Use um terminal em UTF-8 para os acentos.

**Python 3**: execute `python3 codigos/pista_certa.py`. No Windows, pode-se usar `py -3 codigos\pista_certa.py`. Não há bibliotecas externas.

## Demonstração de dois minutos: T02

Abra uma execução nova. No menu, `1` cadastra, `2` busca e `0` sai. Na tabela, cada número representa **uma linha** de entrada. Os grupos servem apenas para facilitar a leitura; não digite barras nem vírgulas.

| Ação | Números, na ordem | O que representam |
|---|---|---|
| Cadastrar #1 | `1 / 1 / 1 / 2` | Garrafa, azul, quadra |
| Cadastrar #2 | `1 / 1 / 1 / 1` | Garrafa, azul, biblioteca |
| Cadastrar #3 | `1 / 2 / 1 / 1` | Casaco, azul, biblioteca |
| Buscar | `2 / 1 / 1 / 1` | Garrafa, azul, biblioteca |
| Sair | `0` | Encerra a sessão |

Devem aparecer `FORTE #2` e `POSSÍVEL #1`, nessa ordem. O casaco #3 não deve aparecer. Pergunta útil para a apresentação: **por que o casaco não ganha dois pontos?** Porque o tipo é um filtro obrigatório, aplicado antes das duas pistas.

## Repetir os testes

Na IDE, abra cada arquivo em `testes/entradas/` e informe suas linhas na ordem. No terminal Linux/macOS, é possível redirecionar um arquivo:

```sh
./pista_certa < testes/entradas/T02_prioridade.txt
python3 codigos/pista_certa.py < testes/entradas/T02_prioridade.txt
```

No PowerShell, use por exemplo `Get-Content testes/entradas/T02_prioridade.txt | py -3 codigos/pista_certa.py`.

Se quiser verificar os seis casos de uma só vez, na raiz do projeto:

```sh
python3 testes/conferir.py ./pista_certa
python3 testes/conferir.py python3 codigos/pista_certa.py
```

No Windows: `py -3 testes/conferir.py py -3 codigos/pista_certa.py` e `py -3 testes/conferir.py .\pista_certa.exe`.

O verificador lê as seis entradas, executa o comando informado e compara todas as linhas com a saída de referência já validada (apenas a convenção de quebra de linha pode mudar). No Linux, também é possível usá-lo com o console oficial de Portugol: informe um comando que execute o `.por` com `-no-wait`, para não acrescentar mensagens da IDE. O atalho `portugol-console` nas capturas chama o arquivo `portugol-console.jar` da instalação; ele não é um quarto programa do projeto.

## O que revisar como grupo antes da entrega

1. Confiram os nomes do trio na primeira página. As matrículas ficam apenas no relatório privado para o professor; não publiquem essa cópia no repositório. Confirmem com o professor se o dialeto Portugol Studio é o aceito; o exemplo `escreval` mencionado na orientação é típico do VisuAlg.
2. Refaçam pelo menos a demonstração T02 nas três linguagens e confiram os demais testes. Se alterarem opções, critérios ou mensagens, atualizem código, saídas e relatório juntos.
3. Para estudar em trio, uma pessoa pode seguir o cadastro pelos vetores; outra, explicar o filtro de tipo; e a terceira, testar empates e entradas inválidas. Troquem os papéis para que todos consigam explicar o caminho completo de uma consulta.
4. A parte técnica da conclusão já está escrita. No espaço reservado, registrem a divisão real das tarefas, uma dificuldade concreta, como ela foi resolvida e o que mudou no entendimento do grupo. Não atribuam experiências ou contribuições que não aconteceram.
5. Salvem o Word revisado e gerem o PDF final. Não é necessário enviar executáveis nem instalar nada além do ambiente correspondente a cada linguagem.
