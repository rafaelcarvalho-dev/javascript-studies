const ehPrimo = (num) => {
    if (num <= 1) {
        return false;
    } else {
        for (let index = 2; index <= Math.sqrt(num); index++) {
            if (num % index === 0) {
                return false;
            }
        }
    }
    return true;
};

const listarPrimos = (limite) => {
    const primos = [];

    for (let index = 0; index < limite; index++) {
        if (ehPrimo(index)) {
            primos.push(index);
        }
    }

    return primos;
};

console.log(listarPrimos(20));
