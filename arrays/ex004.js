import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const entrar = async () => {
    const carrinhoCompras = [];
    let contador = 0;

    while (contador < 3) {
        const itemComprado = {};

        itemComprado.item = await rl.question("\nEntre com o nome do item: ");
        itemComprado.preco = Number(await rl.question("\nEnttre com o preco do produto: "));
        itemComprado.qntd = Number(await rl.question("\nEntre com a quantidade: "));
        carrinhoCompras.push(itemComprado);
        contador++;
    }
    rl.close();
    return carrinhoCompras;
};

const calcularValor = (carrinho) => {
    const listaTotalPorUnidade = [];

    for (const item of carrinho) {
        listaTotalPorUnidade.push(item.preco * item.qntd);
    }
    return listaTotalPorUnidade;
};

const exibirTotalCompra = (carrinho) => {
    const total = carrinho.reduce((acumulador, item) => {
        return acumulador + item;
    }, 0);
    console.log(`Total do carrinho: R$ ${total}`);
};

const main = async () => {
    const entrada = await entrar();
    const calculo = calcularValor(entrada);
    exibirTotalCompra(calculo);
};

main();
