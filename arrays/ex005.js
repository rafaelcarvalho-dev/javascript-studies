import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const contarTarefas = async () => {
    const quantidade = Number(
        await rl.question("\nEntre com a quantidade de tarefas a ser adicionadas: ")
    );
    return quantidade;
};

const guardarTarefas = async (qntdTarefa) => {
    const listaTarefas = [];
    let contador = 0;
    while (contador < qntdTarefa) {
        const tarefa = {};
        tarefa.tarefa = await rl.question("\nEntre com a tarefa a ser adicionada: ");
        tarefa.descricao = await rl.question("\nInsira uma descricao para a tarefa: ");
        tarefa.horario = Number(
            await rl.question("\nInsira o horario que voce pretende executar essa tarefa: ")
        );
        listaTarefas.push(tarefa);
        contador++;
    }
    rl.close();
    return listaTarefas;
};

const numerarTarefas = (tarefas) => {
    const numeracaoTarefas = tarefas.map((tarefa, index) => {
        return {
            id: index + 1,
            tarefa: tarefa.tarefa,
            descricao: tarefa.descricao,
            horario: tarefa.horario,
        };
    });
    return numeracaoTarefas;
};

const exibirLista = (tarefas) => {
    for (const tarefa of tarefas) {
        console.log(
            `\n${tarefa.id}. ${tarefa.tarefa}\nDescricao: ${tarefa.descricao}\nHorario: ${tarefa.horario}h`
        );
    }
};

const main = async () => {
    const quantidade = await contarTarefas();
    const listagem = await guardarTarefas(quantidade);
    const numeracao = numerarTarefas(listagem);
    exibirLista(numeracao);
};

main();
