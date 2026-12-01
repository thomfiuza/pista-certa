# Pista Certa

**Triagem de achados e perdidos no campus** · Projeto de Lógica de Programação · UFTM

Uma estudante perdeu uma garrafa azul na biblioteca. Na portaria há duas garrafas e um casaco azul. Quais itens vale a pena mostrar a ela? O Pista Certa cadastra os objetos encontrados e classifica candidatos sem confundir coincidência com prova de propriedade.

## Para o professor e para a apresentação

**[Abrir o balcão interativo](https://thomfiuza.github.io/pista-certa/)** · **[Roteiro de avaliação](https://thomfiuza.github.io/pista-certa/avaliacao.html)** · **[Ficha de verificação em PDF (1 página)](docs/Ficha_de_verificacao.pdf)**

O roteiro vincula os cinco requisitos do enunciado a trechos dos três programas e aos testes T01–T06. Permite comparar gabarito e saída real e inspecionar uma verificação complementar: as 27 fichas possíveis foram confrontadas com os 27 relatos, em lotes de nove objetos para respeitar o limite do cadastro. Em cada linguagem foram conferidos **729 pares de classificação** (27 fortes, 108 possíveis e 594 não exibidos), além dos IDs, da ordem e dos totais. [Método, entradas, registros e como repetir](testes/matriz/LEIA-ME.md).

Para usar a versão offline, abra [`docs/index.html`](docs/index.html) em um navegador. A página funciona mesmo offline, sem instalar nada. No balcão, a consulta começa com o caso T02 carregado: troque o local de **Biblioteca** para **Quadra** e observe os IDs mudarem de posição. Abra o **teste de mesa** para explicar o motivo. As abas de código e de testes mostram os fontes e as saídas reais das três implementações; a demonstração visual usa JavaScript, não um compilador embutido.

Para publicar o site, se o plano e a visibilidade do repositório permitirem, selecione **Settings → Pages → Deploy from a branch → main → /docs**. Não há processo de build no GitHub: a página já está pronta. Mantenha as versões com nomes e matrículas fora de qualquer site ou repositório público. A página inclui as cópias do relatório com os campos de identificação em branco.

Manutenção: `python3 ferramentas/gerar_site.py` recria o balcão e o roteiro a partir dos fontes, registros, relatórios e arquivos em `ferramentas/site/`. Para revisar a ficha impressa, abra `ferramentas/site/ficha.html` no navegador e salve como `docs/Ficha_de_verificacao.pdf` (A4, sem cabeçalho/rodapé do navegador) antes de gerar o site. Se o grupo personalizar o relatório para a entrega, mantenha uma cópia sem dados pessoais ao gerar as páginas.

## As três implementações

| Linguagem | Arquivo | Executar |
|---|---|---|
| Portugol Studio | [pista_certa.por](codigos/pista_certa.por) | Abrir no Portugol Studio e clicar em **Executar**. |
| C11 | [pista_certa.c](codigos/pista_certa.c) | `gcc -std=c11 -Wall -Wextra -pedantic codigos/pista_certa.c -o pista_certa` e depois `./pista_certa`. |
| Python 3 | [pista_certa.py](codigos/pista_certa.py) | `python3 codigos/pista_certa.py` ou `py -3 codigos/pista_certa.py` no Windows. |

[Relatório em PDF](Relatorio_Pista_Certa.pdf) · [Relatório editável em Word](Relatorio_Pista_Certa.docx) · [Guia de execução e apresentação](LEIA-ME.md)

## Como a triagem decide

O programa lê tipo, cor e local. Um tipo diferente elimina o item imediatamente. Para itens do tipo correto, cor e local valem um ponto cada: **dois pontos** dão um candidato forte; **um ponto**, um possível; **zero**, nenhuma sugestão. Os fortes aparecem primeiro e os empates seguem a ordem de cadastro. O catálogo guarda até dez objetos e só existe enquanto o programa está em execução.

No [teste T02](testes/entradas/T02_prioridade.txt), a saída para a consulta da garrafa é:

```text
FORTE #2 | Garrafa | Azul | Biblioteca
POSSÍVEL #1 | Garrafa | Azul | Quadra
Total de candidatos: 2
```

O casaco não aparece, embora a cor e o local coincidam. O atendente ainda precisa conferir o item antes da devolução.

## Testes e evidências

Os seis cenários verificam cadastro vazio, prioridade e filtro de tipo, ausência de candidato, empate, entrada inválida e limite do cadastro. As três implementações foram executadas com as mesmas entradas e retornaram saídas idênticas nos seis casos.

- [Entradas dos seis testes](testes/entradas/) · [saídas integrais](testes/saidas/) · [capturas reais de terminal](testes/capturas/).
- Exemplo de conferência automática: `python3 testes/conferir.py python3 codigos/pista_certa.py`.
- O relatório contém os sete tópicos do enunciado. Antes da entrega, o grupo deve preencher os nomes, as matrículas e a reflexão sobre a sua experiência real no desenvolvimento.
