programa {
    const inteiro LIMITE = 10
    cadeia acoes[3] = {"Sair", "Cadastrar", "Buscar"}
    cadeia nome_tipo[4] = {"", "Garrafa", "Casaco", "Caderno"}
    cadeia nome_cor[4] = {"", "Azul", "Preta", "Verde"}
    cadeia nome_local[4] = {"", "Biblioteca", "Quadra", "Laboratório"}
    cadeia grau[3] = {"", "POSSÍVEL", "FORTE"}
    inteiro tipos[LIMITE], cores[LIMITE], locais[LIMITE]
    inteiro total = 0

    // Só aceita um dos dígitos exibidos; texto inválido não vira zero.
    funcao inteiro escolher(cadeia titulo, cadeia opcoes[],
                            inteiro menor, inteiro maior) {
        cadeia digitos[4] = {"0", "1", "2", "3"}
        cadeia entrada
        inteiro resposta = -1
        enquanto (resposta == -1) {
            escreva(titulo)
            para (inteiro i = menor; i <= maior; i++) {
                escreva("  ", i, "=", opcoes[i])
            }
            escreva("\n")
            leia(entrada)
            para (inteiro i = menor; i <= maior; i++) {
                se (entrada == digitos[i]) { resposta = i }
            }
            se (resposta == -1) { escreva("Opção inválida. Tente novamente.\n") }
        }
        retorne resposta
    }

    funcao cadastrar() {
        se (total == LIMITE) {
            escreva("Cadastro cheio. Limite: ", LIMITE, " objetos.\n")
            retorne
        }
        tipos[total] = escolher("Tipo:", nome_tipo, 1, 3)
        cores[total] = escolher("Cor:", nome_cor, 1, 3)
        locais[total] = escolher("Local:", nome_local, 1, 3)
        total++
        escreva("Objeto cadastrado: #", total, "\n")
    }

    funcao inteiro pontuar(inteiro i, inteiro tipo, inteiro cor, inteiro lugar) {
        se (tipos[i] != tipo) { retorne 0 }
        inteiro pontos = 0
        se (cores[i] == cor) { pontos++ }
        se (locais[i] == lugar) { pontos++ }
        retorne pontos
    }

    funcao buscar() {
        se (total == 0) {
            escreva("Nenhum objeto cadastrado.\n")
            retorne
        }
        inteiro tipo = escolher("Tipo:", nome_tipo, 1, 3)
        inteiro cor = escolher("Cor:", nome_cor, 1, 3)
        inteiro lugar = escolher("Local:", nome_local, 1, 3)
        inteiro exibidos = 0
        // Primeiro os fortes; dentro de cada grupo, o menor ID vem antes.
        para (inteiro nivel = 2; nivel >= 1; nivel--) {
            para (inteiro i = 0; i < total; i++) {
                se (pontuar(i, tipo, cor, lugar) == nivel) {
                    escreva(grau[nivel], " #", i + 1, " | ", nome_tipo[tipos[i]],
                            " | ", nome_cor[cores[i]], " | ", nome_local[locais[i]], "\n")
                    exibidos++
                }
            }
        }
        se (exibidos == 0) { escreva("Nenhum candidato encontrado.\n") }
        senao { escreva("Total de candidatos: ", exibidos, "\n") }
    }

    funcao inicio() {
        escreva("PISTA CERTA | Achados e perdidos\n")
        inteiro acao = escolher("Menu:", acoes, 0, 2)
        enquanto (acao != 0) {
            se (acao == 1) { cadastrar() }
            senao { buscar() }
            acao = escolher("Menu:", acoes, 0, 2)
        }
        escreva("Triagem encerrada.\n")
    }
}
