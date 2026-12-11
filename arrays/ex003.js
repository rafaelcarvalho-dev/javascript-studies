const arquivos = [
    { arquivo: "index.js", linhas: 40, temConsoleLog: false },
    { arquivo: "auth.js", linhas: 180, temConsoleLog: true },
    { arquivo: "api.js", linhas: 95, temConsoleLog: false },
];

const temConsoleLog = arquivos.some((arq) => {
    return arq.temConsoleLog === true;
});
console.log(temConsoleLog);

const arquivoLinhas = arquivos.find((arq) => {
    return arq.linhas > 100;
});
console.log(arquivoLinhas);

const exibir = (alerta, infoArquivo) => {
    console.log(
        `\nContém console.log? ${alerta}\nMaior arquivo encontrado: ${infoArquivo.arquivo} (${infoArquivo.linhas} linhas)`
    );
};

exibir(temConsoleLog, arquivoLinhas);
