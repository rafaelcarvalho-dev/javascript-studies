/* funcao receber preco e quantidade como parametros
calcula o total a partir dos parametros recebidos e
o retorno dela é o total
*/
const calcularTotalItens = (preco, quantidade) => {
    const total = preco * quantidade;
    return total;
};

/* funcao recebe um valor base como parametro e
calcula a partir desse parametro recebido, o imposto
a ser pago
*/
const aplicarImposto = (valorBase) => {
    const imposto = valorBase * 1.1;
    return imposto;
};

const gerarRecibo = (nomeProduto, valorFinal) => {
    return console.log(`Produto: ${nomeProduto} | Total com impostos: R$${valorFinal}`);
};

const subtotal = calcularTotalItens(20, 5);
const totalComImposto = aplicarImposto(subtotal);
gerarRecibo("Café", totalComImposto);
