// let cars = {
//     name: "porsche",
//     price: 7000000
// };

// cars.isCar = true;

// console.log(cars.name);
// console.log(cars.price);
// console.log(cars);

// class PilotoDeFormula1 {

//     nome = "";
//     idade = "";
//     equipe  = "";
//     correr()    {
//         console.log("Vruuum!!");
//     }
// }

// const corredor1 = new PilotoDeFormula1();
// console.log(corredor1);
// corredor1.correr();

class PilotoDeFormula1 {
    constructor(nome, idade, equipe) {
        this.nome = nome;
        this.idade = idade;
        this.equipe = equipe;
    }

    correr() {
        console.log("Vruum!!!");
    }
}

const corredor1 = new PilotoDeFormula1("Ayrton Senna", 29, "Mclaren");

console.log(corredor1);
corredor1.correr();