class Personagens {
    #vida

    constructor(nome) {
        this.nome = nome;
        this.poderDeAtaque() = false;
    }

    receberDano() {
        this.poderDeAtaque() = true;
        return `${this.nome} está recebendo dano`;
    }
}

// Criando uma instãncia da class personagens - Objeto
const personagem = new Personagens ('lorax');

console.log('-----------');
console.log(personagem.receberDano());
console.log(`Esta sendo atacado? ${personagem.poderDeAtaque ? 'sim' : 'não'}`);


//Encapsulamento
