const contarLetras = (mensagem, callback) => {
    let contador = 0;

    for (let i = 0; i < mensagem.length; i++) {
        if (callback(mensagem[i])) {
            contador++;
        }
    }
    return { totalCaracteres: mensagem.length, totalLetras: contador };
};

const contarVogal = (letra) => {
    if (letra == "a" || letra == "e" || letra == "i" || letra == "o" || letra == "u") {
        return true;
    }
};

console.log(contarLetras("ola mundo", contarVogal));
