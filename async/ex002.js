const jogarMoeda = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(Math.random());
        }, 1000);
    });
};

const partida = async () => {
    try {
        console.log("rodando...");
        const resultado = await jogarMoeda();

        if (resultado < 0.5) {
            throw new Error("deu coroa!");
        }

        console.log("deu cara!");
    } catch (error) {
        console.log(error.message);
    }
};

partida();
