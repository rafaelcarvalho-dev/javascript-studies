// funcao para obter o numero
// obterNumero

// funcao para calcular o dobro do numero
// calcularDobro

// funcao para controlar tudo (main)
// main

import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// funcao guarda o numero obtido atraves do terminal
const obterNumero = async () => {
    const numero = Number(await rl.question("\nEntre com um valor: "));
    rl.close();
    return numero;
};

// funcao guarda o valor do dobro do numero 
const calcularDobro = (numero) => {
    const dobro = numero * 2;
    return dobro;
};

const main = async () => {
    const numero = await obterNumero();
    const resultadoCalculo = calcularDobro(numero);
    return console.log(`O dobro eh: ${resultadoCalculo}`);
}

await main();