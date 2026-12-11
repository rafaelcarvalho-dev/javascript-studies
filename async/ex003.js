function randomAge() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(Math.floor(Math.random() * 30));
        }, 3000);
    });
}

const verifyAge = async () => {
    try {
        console.log("verificando idade...");
        const age = await randomAge();

        if (age <= 18) {
            throw new Error("acesso negado para menores!");
        } else {
            console.log("acesso liberado!");
        }
    } catch (error) {
        console.error(error.message);
    }
};

verifyAge();
