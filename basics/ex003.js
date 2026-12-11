import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const somar = (n1, n2) => n1 + n2;
const subtrair = (n1, n2) => n1 - n2;
const multiplicar = (n1, n2) => n1 * n2;

const dividir = (n1, n2) => {
    if (n2 != 0) {
        return n1 / n2;
    } else {
        return "Erro! houve divisao por zero";
    }
};

const resultado = async () => {
    while (true) {
        const op = Number(
            await rl.question(
                "\nQual operacao voce quer fazer?\n1 - soma\n2 - subtracao\n3 - multiplicacao\n4 - divisao\n5 - sair\nOpcao: "
            )
        );

        if (op < 1 || op > 5 || Number.isNaN(op)) {
            console.log("\nEntrada invalida!");
            continue;
        }

        if (op === 5) {
            console.log("\nSaindo do programa...");
            break;
        }

        const n1 = Number(await rl.question("\nEntre com o primeiro numero: "));
        const n2 = Number(await rl.question("\nEntre com o segundo numero: "));

        switch (op) {
            case 1: console.log(`\nResultado da soma eh: ${somar(n1, n2)}`); break;
            case 2: console.log(`\nResultado da subtracao eh: ${subtrair(n1, n2)}`); break;
            case 3: console.log(`\nResultado da multiplicacao eh: ${multiplicar(n1, n2)}`); break;
            case 4: console.log(`\nResultado da divisao eh: ${dividir(n1, n2)}`); break;
        }
    }
    rl.close();
};

resultado();
