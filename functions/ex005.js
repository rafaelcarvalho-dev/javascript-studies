// funcao para entrar com os dados
// 1 - reais / 2 - cotacao do dolar
// inserirDados()

// funcao para fazer a conversao da moeda
// pegue o reais e a cotacao e faca a conta
// calcularCotacao()

// funcao para exibir a cotacao
// executar cada funcao e exibir o resultado
// main()

import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// funcao guarda um objeto com as propriedades quantidade de dinheiro do usuario e
// valor atual da cotacao do dolar
const lerDados = async () => {
    const dinheiro = Number(await rl.question("\nEntre com a quantidade de dinheiro em Reais: "));
    const valorCotacao = Number(
        await rl.question("\nEntre com o valor atual da cotacao do Dolar: ")
    );
    rl.close();
    return { dinheiro, valorCotacao };
};

// funcao recebe dinheiro e cotacao como parametros pois precisa dessas infos.
// para fazer o que ela precisa (calcular a cotacao atual --> dinheiro / cotacao)
const calcularCotacao = (dinheiro, cotacao) => {
    const cotacaoAtual = (dinheiro / cotacao).toFixed(2);
    return cotacaoAtual;
};

// funcao responsavel apenas pela exibicao do resultado ao usuario

// OBS: se a unica responsabilidade da funcao eh exibir algo na tela
// n precisa de return
const exibirSaldo = (valorReal, saldoDolar) => {
    console.log(`\nValor em reais: R$ ${valorReal}\nSaldo convertido: US$ ${saldoDolar}`);
};

// funcao que faz as chamadas das outras funcoes, permite que nao tenha
// variaveis em escopo global e organiza melhor o codigo

// OBS: a main que chama a funcao que tem a responsabilidade apenas de mostrar na tela
// tbm nao precisa guardar a funcao dentro de uma variavel, apenas executa-la
const main = async () => {
    const leitura = await lerDados();
    const resultadoCotacao = calcularCotacao(leitura.dinheiro, leitura.valorCotacao);
    exibirSaldo(leitura.dinheiro, resultadoCotacao);
};

await main();
