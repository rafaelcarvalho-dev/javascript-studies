const esperar = (segundos) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("tempo esgotado!"), segundos * 1000);
    });
};

const timer = async (seg) => {
    try {
        console.log("analisando tempo de execucao...");
        console.time("timer");
        await esperar(seg);
        await esperar(seg);
        console.timeEnd("timer");
    } catch (error) {
        console.error(error.message);
    }
};

timer(5);
