LIMITE = 10
ACOES = ["Sair", "Cadastrar", "Buscar"]
NOME_TIPO = ["", "Garrafa", "Casaco", "Caderno"]
NOME_COR = ["", "Azul", "Preta", "Verde"]
NOME_LOCAL = ["", "Biblioteca", "Quadra", "Laboratório"]
GRAU = ["", "POSSÍVEL", "FORTE"]
tipos, cores, locais = [], [], []


def escolher(titulo, opcoes, menor, maior):
    while True:
        print(titulo, end="")
        for i in range(menor, maior + 1):
            print(f"  {i}={opcoes[i]}", end="")
        print()
        entrada = input()
        for i in range(menor, maior + 1):
            if entrada == str(i):
                return i
        print("Opção inválida. Tente novamente.")


def cadastrar():
    if len(tipos) == LIMITE:
        print(f"Cadastro cheio. Limite: {LIMITE} objetos.")
        return
    tipos.append(escolher("Tipo:", NOME_TIPO, 1, 3))
    cores.append(escolher("Cor:", NOME_COR, 1, 3))
    locais.append(escolher("Local:", NOME_LOCAL, 1, 3))
    print(f"Objeto cadastrado: #{len(tipos)}")


def pontuar(i, tipo, cor, lugar):
    if tipos[i] != tipo:
        return 0
    pontos = 0
    if cores[i] == cor:
        pontos += 1
    if locais[i] == lugar:
        pontos += 1
    return pontos


def buscar():
    if not tipos:
        print("Nenhum objeto cadastrado.")
        return
    tipo = escolher("Tipo:", NOME_TIPO, 1, 3)
    cor = escolher("Cor:", NOME_COR, 1, 3)
    lugar = escolher("Local:", NOME_LOCAL, 1, 3)
    exibidos = 0
    # Primeiro os fortes; dentro de cada grupo, o menor ID vem antes.
    for nivel in (2, 1):
        for i in range(len(tipos)):
            if pontuar(i, tipo, cor, lugar) == nivel:
                print(f"{GRAU[nivel]} #{i + 1} | {NOME_TIPO[tipos[i]]}"
                      f" | {NOME_COR[cores[i]]} | {NOME_LOCAL[locais[i]]}")
                exibidos += 1
    if exibidos == 0:
        print("Nenhum candidato encontrado.")
    else:
        print(f"Total de candidatos: {exibidos}")


def inicio():
    print("PISTA CERTA | Achados e perdidos")
    acao = escolher("Menu:", ACOES, 0, 2)
    while acao != 0:
        if acao == 1:
            cadastrar()
        else:
            buscar()
        acao = escolher("Menu:", ACOES, 0, 2)
    print("Triagem encerrada.")


if __name__ == "__main__":
    try:
        inicio()
    except EOFError:
        pass  # A entrada redirecionada pode ser encerrada pelo terminal.
