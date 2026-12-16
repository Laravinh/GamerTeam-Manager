const prompt = require("prompt-sync")();

let jogadores = [
    {
        nome: "Fallen",
        pontuacao: 2500
    },
    {
        nome: "Coldzera",
        pontuacao: 1800
    },
    {
        nome: "Fer",
        pontuacao: 1200
    }
];

// Função para cadastrar jogadores
function cadastrarJogador() {
    console.log("\n--- CADASTRO DE JOGADOR ---");

    let nome = prompt("Digite o nome do jogador: ");

    let novoJogador = {
        nome: nome,
        pontuacao: 0
    };

    jogadores.push(novoJogador);

    console.log(`Jogador ${nome} cadastrado com sucesso!`);
}

// Função para listar jogadores
function listarJogadores() {
    console.log("\n--- LISTA DE JOGADORES ---");

    for (let i = 0; i < jogadores.length; i++) {
        console.log(`${jogadores[i].nome}: ${jogadores[i].pontuacao} pontos`);
    }
}

// Função para buscar jogadores
function buscarJogador() {
    console.log("\n--- BUSCA DE JOGADOR ---");

    let nomeBusca = prompt("Qual jogador deseja buscar? ");

    let encontrado = false;

    for (let i = 0; i < jogadores.length; i++) {
        let jogadorAtual = jogadores[i];

        if (jogadorAtual.nome.toLowerCase() === nomeBusca.toLowerCase()) {
            console.log(`Jogador encontrado: ${jogadorAtual.nome}`);
            console.log(`Pontuação: ${jogadorAtual.pontuacao} pontos`);

            encontrado = true;
            break;
        }
    }

    if (encontrado === false) {
        console.log("ERRO! Jogador não encontrado.");
    }
}

// Função para atualizar a pontuação
function atualizarPontuacao() {
    console.log("\n--- ATUALIZAÇÃO DE RANKING ---");

    let nomeJogador = prompt("Qual jogador deseja atualizar? ");

    let encontrado = false;

    for (let i = 0; i < jogadores.length; i++) {
        let jogadorAtual = jogadores[i];

        if (jogadorAtual.nome.toLowerCase() === nomeJogador.toLowerCase()) {
            let pontosNovos = Number(prompt("Quantos pontos ele ganhou hoje? "));

            if (isNaN(pontosNovos) || pontosNovos <= 0) {
                console.log("ERRO! Digite uma quantidade de pontos válida.");
                encontrado = true;
                break;
            }

            jogadorAtual.pontuacao += pontosNovos;

            console.log(`SUCESSO! A pontuação de ${jogadorAtual.nome} subiu para ${jogadorAtual.pontuacao} pontos!`);

            encontrado = true;
            break;
        }
    }

    if (encontrado === false) {
        console.log("ERRO! Jogador não encontrado.");
    }
}

// Menu principal
let opcao;

do {
    console.log("\n===== GAMERTEAM MANAGER =====");
    console.log("1 - Cadastrar jogador");
    console.log("2 - Listar jogadores");
    console.log("3 - Buscar jogador");
    console.log("5 - Atualizar pontos");
    console.log("0 - Sair");

    opcao = Number(prompt("Escolha uma opção: "));

    switch (opcao) {
        case 1:
            cadastrarJogador();
            break;

        case 2:
            listarJogadores();
            break;

        case 3:
            buscarJogador();
            break;

        case 5:
            atualizarPontuacao();
            break;

        case 0:
            console.log("Encerrando o programa...");
            break;

        default:
            console.log("Opção inválida!");
    }

} while (opcao !== 0);