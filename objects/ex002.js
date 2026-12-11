const perfil = {
    nome: "rafael",
    linguagemFavorita: "JavaScript",
    diasEstudados: "4",
};

console.log(`A linguagem de programacao favorita do ${perfil.nome} eh ${perfil.linguagemFavorita}
     e ele esta estudando essa linguagem a ${perfil.diasEstudados} dias`);

perfil.diasEstudados = "5";
perfil.ativo = true;

console.log(perfil);