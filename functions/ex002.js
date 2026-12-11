const saudacao = (nome, periodo = "dia") => {
    return `bom ${periodo}, ${nome}`;
};

console.log(saudacao("rafael"));
