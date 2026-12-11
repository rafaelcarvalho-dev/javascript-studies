import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const lerCarros = async () => {
    const listaCarros = [];
    let contador = 0;

    while (contador < 3) {
        const carro = {};
        carro.modelo = await rl.question("\nEntre com o modelo do carro: ");
        carro.marca = await rl.question("\nEntre com a marca do carro: ");
        carro.anoLancamento = Number(
            await rl.question("\nEntre com o ano de lancamento do carro: ")
        );
        listaCarros.push(carro);
        contador++;
    }

    rl.close();
    return listaCarros;
};

const filtrarLancamento = (carros) => {
    const filtro = carros.filter((carro) => {
        return carro.anoLancamento >= 2026;
    });

    const formatacao = filtro.map((carro) => {
        return carro.modelo.toUpperCase();
    });

    return formatacao;
};

const exibirCarros = (carrosNovos) => {
    for (const carro of carrosNovos) {
        console.log(`O modelo ${carro} esta disponivel na versao 2026 ou superior!`);
    }
};

const main = async () => {
    const entrada = await lerCarros();
    const filtro = filtrarLancamento(entrada);
    exibirCarros(filtro);
};

main();
