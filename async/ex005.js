import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// funcao assincrono pois precisa de espera de uma resposta do usuario
const entrar = async () => {
    const entradaUsuario = await rl.question("\nEntre com o usuario: ");
    const entradaSenha = await rl.question(`\nEntre com a senha do usuario ${entradaUsuario}: `);
    return { entradaUsuario, entradaSenha };
};

/* funcao verifica se todos os campos foram preenchidos
enquanto as duas entradas nao forem validadas nao continua
*/
const temCamposValidos = async (usuario, senha) => {
    while (usuario.length == 0 || senha.length == 0) {
        console.log(`\nErro: Preencha todos os campos`);
        const tentativaValidar = await entrar();
        usuario = tentativaValidar.entradaUsuario;
        senha = tentativaValidar.entradaSenha;
    }
    return { usuario, senha };
};

const autenticar = async (usuario, senha) => {
    while (usuario.toLowerCase() !== "admin" || senha.toLowerCase() !== "1234") {
        console.log(`\nErro: Usuario ou senha invalidos`);
        const tentativaAutenticar = await entrar();
        usuario = tentativaAutenticar.entradaUsuario;
        senha = tentativaAutenticar.entradaSenha;
    }
    return "\nAcesso liberado!";
};

const entradas = await entrar();

const validacao = await temCamposValidos(entradas.entradaUsuario, entradas.entradaSenha);

const autenticacao = await autenticar(validacao.usuario, validacao.senha);

console.log(autenticacao);

// fecha permanentemente o readline
rl.close();
