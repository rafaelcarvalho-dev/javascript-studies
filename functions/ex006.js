// funcao para receber os dados preliminares
// deve ler os dados e colocar em um objeto e retornar em Objeto

// receberDados()

// funcao APENAS para calcular o IMC do paciente
// deve fazer a conta e o retorno deve ser o resultado do IMC Numero

// calcularIMC()

// funcao APENAS para classificar o resultado do IMC
// deve usar as condicoes para dizer a classificacao
//  retornar a classificacao em String

// classificarIMC()

// funcao APENAS para exibir o relatorio de resultado do IMC
// a funcao deve usar do console.log() para exibir a msg em String
// com os valores e classificacoes

// exibirRelatorioIMC()

// funcao apenas para controlar as chamadas das funcoes e organizar o codigo
// permitindo que o codigo fique legivel e dividido
// OBS: a funcao nao deve guardar a funcao de exibir dentro de uma variavel
// apenas chama-la

// orquestrador()

import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// funcao responsavel por pegar as entradas dos usuarios e montar o objeto
// DUVIDA: eu deveria ter dividido em duas funcoes? uma para pegar as entradas
// e outra para transformar em objeto
const receberDados = async () => {
    const usuario = {};
    const nome = await rl.question("\nEntre com seu nome: ");
    const peso = Number(await rl.question("\nEntre com seu peso: "));
    const altura = Number(await rl.question("\nEntre com sua altura: "));
    rl.close();
    usuario.nome = nome;
    usuario.peso = peso;
    usuario.altura = altura;
    return usuario;
};

// funcao responsavel por fazer o calculo do imc
const calcularIMC = (peso, altura) => {
    const imc = peso / (altura * altura);
    return imc;
};

// funcao responsavel por classificar o imc de acordo
// com as condicoes
const classificarIMC = (imc) => {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Normal";
    } else {
        return "Sobrepeso";
    }
};

// funcao responsavel apenas por exibir o resultado
const exibirRelatorioIMC = (nome, imc, classificacao) => {
    console.log(`\nPaciente: ${nome} | IMC: ${imc.toFixed(2)} | Classificacao: ${classificacao}`);
};

// funcao responsavel por chamar as funcoes
const orquestrador = async () => {
    const dados = await receberDados();
    const calculo = calcularIMC(dados.peso, dados.altura);
    const classificacao = classificarIMC(calculo);
    exibirRelatorioIMC(dados.nome, calculo, classificacao);
}

await orquestrador();