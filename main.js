class Animal {
    constructor(nome, especie) {
        this.nome = nome;
        this.especie = especie;
    }
}

class AnimalTerrestre extends Animal {
    constructor(nome, especie, cor) {
        super(nome, especie);
        this.cor = cor;
    }
}

class AnimalAquatico extends Animal {
    constructor(nome, especie, tamanho) {
        super(nome, especie);
        this.tamanho = tamanho;
    }
}

const animal1 = new AnimalTerrestre("Fred", "gato", "pelagem preta");
const animal2 = new AnimalAquatico("Nemo", "peixe palhaço", "14cm de comprimento");
const animal3 = new AnimalTerrestre("Gertrudes", "galinha", "penas brancas");

function imprimirAnimal(animal) {
    console.log(`
Nome: ${animal.nome}
Especie: ${animal.especie}
Característica: ${animal.cor || animal.tamanho}
---------------------------------------`);
}

imprimirAnimal(animal1);
imprimirAnimal(animal2);
imprimirAnimal(animal3);