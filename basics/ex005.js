const fibonacci = (qntd) => {
    const listarFibonacci = [];

    let anterior = 0;
    let atual = 1;

    for (let index = 0; index < qntd; index++) {
        listarFibonacci.push(anterior);

        let proximo = anterior + atual;
        anterior = atual;
        atual = proximo;
    }
    return listarFibonacci;
};

console.log(fibonacci(10));
