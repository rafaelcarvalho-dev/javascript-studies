const carros = [
    { modelo: "bmw", ano: 2025, preco: 120000 },
    { modelo: "ferrari", ano: 2021, preco: 1120000 },
    { modelo: "porsche", ano: 2026, preco: 1200000 },
    { modelo: "mercedes", ano: 2020, preco: 320000 },
];

// map tranforma o meu array de acordo com oq eu preciso
const modelos = carros.map((carro) => carro.modelo);
console.log(modelos);

// filter retorna um array menor ou igual ao que eu tinha porem
// com o filtro que eu pedir
const novos = carros.filter((carro) => {
    return carro.preco >= 1000000;
});
console.log(novos);

// procura o primeiro valor que atenta a minha condicao
// se nao achar retorna undefined
const porsche = carros.find((carro) => {
    return carro.modelo === "porsche";
});
console.log(porsche);

// some me ajuda a saber se existe algum valor que atende
// a minha condicao (true / false)
const temCarroNovo = carros.some((carro) => {
    return carro.ano >= 2026;
});
console.log(temCarroNovo);

// se eu quiser reduzir o array que eu tenho em uma unica informacao
// ex: o total de preco dos carros ---> uma unica informacao
// o reduce usa acumulador para acumular o resultado que eu preciso mostrar
const valorTotal = carros.reduce((acumulador, carro) => {
    return acumulador + carro.preco;
}, 0);
console.log(valorTotal);

// usa em arrays e strings | percorre cada item dentro de uma lista
// permite fazer break e continue
for (const carro of carros) {
    if (carro.ano >= 2026) continue;
    console.log(carro.modelo);
}

// usa em objetos para percorrer as suas chaves e valores
// nao recomendado para usar em arrays
const ferrari = { modelo: "ferrari", ano: 2021, preco: 1120000 };

for (const chave in ferrari) {
    console.log(`${chave} --> ${ferrari[chave]}`);
}