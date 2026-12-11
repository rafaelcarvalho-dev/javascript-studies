const buscarTarefa = async () => {
    const busca = await fetch("https://jsonplaceholder.typicode.com/users/1/todos");

    if (!busca.ok) {
        throw new Error(`erro: ${busca.status}`);
    }

    const resposta = await busca.json();
    return resposta;
};

const filtrarTarefas = (tarefas) => {
    return tarefas
        .filter((tarefa) => {
            return tarefa.completed;
        })
        .map((tarefa) => {
            return tarefa.title.toUpperCase();
        });
};

const exibirTarefas = (lista) => {
    console.log(`\nTarefas concluidas (${lista.length}):\n`);
    for (const tarefa of lista) {
        console.log(`- ${tarefa}`);
    }
};

const main = async () => {
    try {
        const listaTarefas = await buscarTarefa();
        const filtro = filtrarTarefas(listaTarefas);
        exibirTarefas(filtro);
    } catch (error) {
        console.error(error.message);
    }
};

main();
