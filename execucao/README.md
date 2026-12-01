# Executar em outro ambiente

**Para avaliar:** baixe o [kit com os fontes e os seis testes](../docs/Kit_Pista_Certa.zip) ou use a [página de execução](https://thomfiuza.github.io/pista-certa/avaliacao.html#executar). Extraia o ZIP. O [guia do kit](COMECE_AQUI.txt) explica onde colocar o **código** e onde colocar a **entrada**. Cada programa funciona sozinho; o compilador não precisa conhecer o repositório. Os arquivos de código são os mesmos do relatório e das capturas, sem adaptação entre ensaios.

## O que foi realmente executado

Foram **10 configurações**, não 10 linguagens nem 10 compiladores distintos. Em cada configuração rodaram os **seis casos funcionais** e os **três lotes**: nove processos/sessões independentes, totalizando 729 pares por configuração nos lotes. A referência dos lotes foi conferida com a tabela-verdade em `testes/auditar.py`; ela testa classe, ID, ordem e total de uma consulta. As execuções usaram o mesmo texto de entrada e a mesma revisão dos fontes.

- **Portugol:** Studio 2.7.5, o IDE [Webstudio](https://portugol.dev/) no Chromium e o executor Node da implementação independente [Portugol Web](https://github.com/erickweil/portugolweb/tree/4f150fb9ef58fef7e93ef8ceb8b932093f47f5c5). Webstudio e Portugol Web não são o mesmo produto.
- **C:** GCC 14.2.0 nos modos C99 e C11, Clang 19.1.7 em C11, TinyCC 0.9.27 e MinGW-w64 GCC para Windows x86-64 em C11. O `.exe` do MinGW foi **executado em Wine 10.0**, não em uma instalação nativa do Windows.
- **Python:** CPython 3.13.18 e PyPy 7.3.19 (linguagem Python 3.11.11). São implementações diferentes, ambas sem pacotes de terceiros no programa.

**Limites:** verificar um compilador não verifica todos os sites que o utilizam. Selecione o dialeto correto, habilite stdin, use UTF-8 e termine a sequência com `0`. Não foram homologados VisuAlg, Python 2, C90, MSVC, macOS/Windows nativos nem todos os serviços web. Não atribua o teste do Webstudio a um serviço de C ou Python online.

## Como inspecionar a evidência

- [`ensaios.json`](ensaios.json): ambiente, versão, modo, comando/procedimento, revisão dos fontes e SHA-256 de cada entrada, console observado e saída conferida. [Fontes públicos usados](https://github.com/thomfiuza/pista-certa/tree/388e1db5fdbf1000834e243f54a7d023f72fb331/codigos).
- [`consoles.zip`](consoles.zip): **90 transcrições** efetivamente obtidas, em pastas por configuração. Não contém executáveis. O ZIP do professor inclui uma síntese, sem exigir que ele examine as 90 transcrições.
- Em console comum foi admitido apenas CRLF em lugar de LF. O executor Node acrescenta uma quebra final identificada. No Webstudio, foi conferido **cada eco exatamente após a pergunta correspondente**, preservando as cinco respostas inválidas de T05. Conferido o texto integral do programa, separou-se somente a mensagem final de duração da IDE.
- Para revalidar os registros e reconstruir o kit sem rede: na raiz, `python3 ferramentas/gerar_kit.py` (Python 3.10+ para a ferramenta, não para o programa entregue). Isso **não reexecuta** os compiladores. `python3 ferramentas/gerar_site.py` também verifica o acervo e gera o kit antes de montar as páginas.
- Para **reexecutar** um console convencional, use `python3 testes/auditar.py --executar python -- python3 codigos/pista_certa.py` ou, após compilar C, `python3 testes/auditar.py --executar c -- ./pista_certa`. Não use `--gravar` para uma simples conferência. Para o Webstudio, use o arquivo `.por` sem alterações, execute cada caso e compare o console pelo roteiro.
