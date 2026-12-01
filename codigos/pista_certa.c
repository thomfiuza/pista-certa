#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LIMITE 10
static const char *acoes[] = {"Sair", "Cadastrar", "Buscar"};
static const char *nome_tipo[] = {"", "Garrafa", "Casaco", "Caderno"};
static const char *nome_cor[] = {"", "Azul", "Preta", "Verde"};
static const char *nome_local[] = {"", "Biblioteca", "Quadra", "Laboratório"};
static const char *grau[] = {"", "POSSÍVEL", "FORTE"};
static int tipos[LIMITE], cores[LIMITE], locais[LIMITE];
static int total = 0;

static int escolher(const char *titulo, const char *opcoes[], int menor, int maior) {
    const char *digitos[] = {"0", "1", "2", "3"};
    char entrada[64];
    for (;;) {
        printf("%s", titulo);
        for (int i = menor; i <= maior; i++) printf("  %d=%s", i, opcoes[i]);
        putchar('\n');
        if (fgets(entrada, sizeof entrada, stdin) == NULL) exit(0);
        if (!strchr(entrada, '\n') && !feof(stdin)) {
            // Descarta o restante de uma linha longa, sem afetar o próximo campo.
            int c;
            while ((c = getchar()) != '\n' && c != EOF) { }
        } else {
            entrada[strcspn(entrada, "\r\n")] = '\0';
            for (int i = menor; i <= maior; i++) {
                if (strcmp(entrada, digitos[i]) == 0) return i;
            }
        }
        puts("Opção inválida. Tente novamente.");
    }
}

static void cadastrar(void) {
    if (total == LIMITE) {
        printf("Cadastro cheio. Limite: %d objetos.\n", LIMITE);
        return;
    }
    tipos[total] = escolher("Tipo:", nome_tipo, 1, 3);
    cores[total] = escolher("Cor:", nome_cor, 1, 3);
    locais[total] = escolher("Local:", nome_local, 1, 3);
    total++;
    printf("Objeto cadastrado: #%d\n", total);
}

static int pontuar(int i, int tipo, int cor, int lugar) {
    if (tipos[i] != tipo) return 0;
    int pontos = 0;
    if (cores[i] == cor) pontos++;
    if (locais[i] == lugar) pontos++;
    return pontos;
}

static void buscar(void) {
    if (total == 0) {
        puts("Nenhum objeto cadastrado.");
        return;
    }
    int tipo = escolher("Tipo:", nome_tipo, 1, 3);
    int cor = escolher("Cor:", nome_cor, 1, 3);
    int lugar = escolher("Local:", nome_local, 1, 3);
    int exibidos = 0;
    // Primeiro os fortes; dentro de cada grupo, o menor ID vem antes.
    for (int nivel = 2; nivel >= 1; nivel--) {
        for (int i = 0; i < total; i++) {
            if (pontuar(i, tipo, cor, lugar) == nivel) {
                printf("%s #%d | %s | %s | %s\n", grau[nivel], i + 1,
                       nome_tipo[tipos[i]], nome_cor[cores[i]], nome_local[locais[i]]);
                exibidos++;
            }
        }
    }
    if (exibidos == 0) puts("Nenhum candidato encontrado.");
    else printf("Total de candidatos: %d\n", exibidos);
}

int main(void) {
    puts("PISTA CERTA | Achados e perdidos");
    int acao = escolher("Menu:", acoes, 0, 2);
    while (acao != 0) {
        if (acao == 1) cadastrar();
        else buscar();
        acao = escolher("Menu:", acoes, 0, 2);
    }
    puts("Triagem encerrada.");
    return 0;
}
