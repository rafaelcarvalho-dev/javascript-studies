// informacoes sobre a carga
const dadosCarga = {
    largura: 7,
    altura: 10,
    profundidade: 10,
    peso: 30,
};

// essa funcao precisa de algum parametro p fazer oq ela tem q fazer?
const calcularVolume = (largura, altura, profundidade) => {
    const volume = largura * altura * profundidade;
    return volume;
};

const alertarRegras = (peso, volume) => {
    const alertas = [];

    if (peso > 30) {
        alertas.push("Excesso de peso");
    }
    if (volume > 1000) {
        alertas.push("Caixa muito grande");
    }
    return alertas;
};

const exibirRelatorioCarga = (peso, volume, alerta) => {
    if (alerta.length === 0) {
        return `Peso: ${peso} | Volume: ${volume}cm3\nAviso: A carga atende as regras estabelecidas`;
    } else {
        return `Peso: ${peso} | Volume: ${volume}cm3\nAlerta: ${alerta}`;
    }
};

// passsando os parametros do objeto para a funcao de calcular volume e exibindo
const volumeCarga = calcularVolume(dadosCarga.largura, dadosCarga.altura, dadosCarga.profundidade);

const alertas = alertarRegras(dadosCarga.peso, volumeCarga);

console.log(exibirRelatorioCarga(dadosCarga.peso, volumeCarga, alertas));
