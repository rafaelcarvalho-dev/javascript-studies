const esperar = (segundos) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("tempo esgotado!");
        }, segundos * 1000);
    });
};

const executar = async (seg) => {
    console.log(`aguardando a espera de ${seg} segundos...`);
    const mensagem = await esperar(seg);
    console.log(mensagem);
};

executar(5);
