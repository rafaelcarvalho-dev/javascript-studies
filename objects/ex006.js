// funcao para extrair e limpar os dados do objeto json ficticio
// limparDados()

// funcao para analisar e retornar um array com 3 regras de verificacao
// 1 - tamanho do titulo menor que 10 / 2 - descricao nula ou vazia
// 3 - total de linhas maior que 300
// TEM QUE RETORNAR UM ARRAY DE ALERTAS
// tratarRegras()

// funcao para exibir relatorio com as informacoes geradas das funcoes
// exibirRelatorio()

// funcao para chamar as outras funcoes
// main()

// funcao mockada que retorna um objeto (estilo json)
const buscarDados = () => {
    const pullRequest = {
        user: {
            login: "dev_lucas",
        },
        title: "fix",
        body: null,
        size: 460,
        additions: 250,
        deletions: 100,
    };
    return pullRequest;
};

// funcao tem responsabilidade de pegar o objeto mockado e limpar os dados
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

// funcao responsavel por avaliar o PR e retornar
// um array de alertas
const avaliarPR = (pr) => {
    const alertas = [];

    if (pr.titulo.length < 10) {
        alertas.push("Titulo muito pequeno");
    }
    if (pr.descricao === null) {
        alertas.push("PR nao possui descricao");
    } else if (pr.descricao.length === 0) {
        alertas.push("Descricao do PR esta vazia");
    }
    if (pr.totalLinhas > 300) {
        alertas.push("PR esta muito grande");
    }
    return alertas;
};

// funcao responsavel por exibir o relatorio final do PR para o usuario
const exibirRelatorio = (pr, alertas) => {
    console.log(`\nPR de: ${pr.autor} | Titulo: ${pr.titulo} | Linhas: ${pr.totalLinhas}`);

    if (alertas.length === 0) {
        console.log(`\nNenhum problema encontrado! PR pronto para revisao`);
    } else {
        console.log(`\nProblemas encontrados (${alertas.length}):\n`);
        for (const alerta of alertas) {
            console.log(`- ${alerta}`);
        }
    }
};

const main = () => {
    const busca = buscarDados();
    const prLimpo = limparDados(busca);
    const alertas = avaliarPR(prLimpo);
    exibirRelatorio(prLimpo, alertas);
};

main();
