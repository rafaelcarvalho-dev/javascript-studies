const aluno = {
    nome: "John",
    notas: [8, 6, 7],
};


// funcao guarda como resultado a media do aluno
const calcularMedia = (nota1, nota2, nota3) => {
    const media = (nota1 + nota2 + nota3) / 3;
    return media;
};

// funcao guarda como resultado um novo objeto com
// informacoes personalizadas do aluno
const retornarRelatorio = (nome, media) => {
    const dadosAluno = {
        nome: nome,
        media: media,
    };
    if (media >= 7) {
        dadosAluno.aprovado = "Aprovado";
    } else {
        dadosAluno.aprovado = "Reprovado";
    }
    return dadosAluno;
};

const exibirDados = (relatorio) => {
    return `Aluno: ${relatorio.nome} | Media: ${relatorio.media} | Status: ${relatorio.aprovado}`
};

const media = calcularMedia(aluno.notas[0], aluno.notas[1], aluno.notas[2]);

const relatorio = retornarRelatorio(aluno.nome, media);

console.log(exibirDados(relatorio));
