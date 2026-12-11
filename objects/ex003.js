// objeto candidato
const candidato = {
    nome: "Rafael",
    idade: 19,
    experienciaAnos: 1,
    cidade: "Aparecida",
    email: "rf@gmail.com",
};

// um parametro provavelmente nao vai ser dado de imediato
const filtrarCandidato = (candidato) => {
    const candidatoFiltrado = {
        nome: candidato.nome,
        experienciaAnos: candidato.experienciaAnos,
    };
    return candidatoFiltrado;
};

const avaliarCandidato = (experiencia) => {
    if (experiencia >= 5) {
        return "Sênior";
    } else if (experiencia >= 2) {
        return "Pleno";
    } else {
        return "Junior";
    }
};

const exibirDados = (candidato, experiencia) => {
    return `Candidato: ${candidato} | Nivel: ${experiencia}`;
};

/* passa o objeto candidato como parametro e guarda o
resultado objeto dentro da variavel para conseguir acessar as
propriedades */
const filtro = filtrarCandidato(candidato);

/* passa como parametro a propriedade experienciaAnos do objeto
que esta guardado dentro da variavel filtro */
avaliarCandidato(filtro.experienciaAnos);

/* a funcao precisa receber como parametro tanto o nome do objeto candidato quanto
os anos de experiencia, mas os anos devem representar o nivel, entao usa a funcao 
avaliarCandidato que retorna o nivel de acordo com os anos de experiencia */
console.log(exibirDados(filtro.nome, avaliarCandidato(filtro.experienciaAnos)));
