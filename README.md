# Pista Certa

**Triagem de achados e perdidos no campus** · Projeto de Lógica de Programação · UFTM

Uma estudante perdeu uma garrafa azul na biblioteca. Na portaria há duas garrafas e um casaco azul. Quais itens vale a pena mostrar a ela? O Pista Certa cadastra os objetos encontrados e classifica candidatos sem confundir coincidência com prova de propriedade.

## Equipe do projeto

- **Renato Luiz Carlucci** · [@renatocarlucci-sys](https://github.com/renatocarlucci-sys)
- **Cristyan Ribeiro** · [@cristyanreis](https://github.com/cristyanreis)
- **Thomaz Fiuza** · [@thomfiuza](https://github.com/thomfiuza)

## Para o professor e para a apresentação

**[Abrir o balcão interativo](https://thomfiuza.github.io/pista-certa/)** · **[Roteiro de avaliação](https://thomfiuza.github.io/pista-certa/avaliacao.html)** · **[Ficha de verificação em PDF (1 página)](docs/Ficha_de_verificacao.pdf)**

**Quer rodar o programa original?** [Executar no meu compilador](https://thomfiuza.github.io/pista-certa/avaliacao.html#executar) permite copiar ou baixar o arquivo completo, copiar a entrada e comparar sua saída. O [kit para baixar](docs/Kit_Pista_Certa.zip) contém os três fontes, seis entradas, saídas integrais e instruções para console e editores online. Não precisa de Git nem de conta no site. [Ambientes efetivamente testados, registros e limites](execucao/README.md).

O roteiro vincula os cinco requisitos do enunciado a trechos dos três programas e aos testes T01–T06. Permite comparar gabarito e saída real e inspecionar uma verificação complementar: as 27 fichas possíveis foram confrontadas com os 27 relatos, em lotes de nove objetos para respeitar o limite do cadastro. Em cada linguagem foram conferidos **729 pares de classificação** (27 fortes, 108 possíveis e 594 não exibidos), além dos IDs, da ordem e dos totais. [Método, entradas, registros e como repetir](testes/matriz/LEIA-ME.md).

Para usar a versão offline, abra [`docs/index.html`](docs/index.html) em um navegador. Na primeira tela, **Perdi um objeto** abre a busca; **Encontrei um objeto** cadastra um achado. O balcão começa com três fichas de exemplo e não envia dados à portaria. A confirmação de cadastro permite procurar o próprio objeto em seguida. Quem quiser só uma demonstração pode escolher **Ver um exemplo: a garrafa azul** e trocar o local de Biblioteca para Quadra. Esse exemplo não modifica as fichas da sessão.

O link **Para o professor** separa os materiais em **Executar no meu compilador**, **Código e requisitos**, **Testes e resultados** e **Relatório e ficha de avaliação**. A matriz complementar fica dentro de Testes. Os dois endereços anteriores continuam válidos e as telas funcionam sem rede; apenas os links externos (como GitHub e Portugol Webstudio) exigem internet. O balcão é uma simulação em JavaScript; os painéis de avaliação exibem os fontes e as saídas reais das três implementações.

Para publicar o site, se o plano e a visibilidade do repositório permitirem, selecione **Settings → Pages → Deploy from a branch → main → /docs**. Não há processo de build no GitHub: a página já está pronta. A cópia pública identifica a equipe pelos nomes e perfis autorizados, sem matrículas. Preencham as matrículas apenas na cópia privada entregue ao professor.

Manutenção: `python3 ferramentas/gerar_site.py` recria o balcão e o roteiro a partir dos fontes, registros, relatórios e arquivos em `ferramentas/site/`. Para revisar a ficha impressa, abra `ferramentas/site/ficha.html` no navegador e salve como `docs/Ficha_de_verificacao.pdf` (A4, sem cabeçalho/rodapé do navegador) antes de gerar o site. Os documentos são incorporados às páginas: ao gerar o site, usem sempre as cópias públicas, sem matrículas, e-mails ou outros dados privados.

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
- O relatório contém os sete tópicos do enunciado. Antes da entrega, confiram a identificação do trio e, no relatório privado, registrem a divisão real das tarefas, uma dificuldade e o que aprenderam. Não enviem a versão com matrículas ao GitHub.
