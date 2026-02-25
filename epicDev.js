class Personagem {
    #vida;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = Number(poderDeAtaque);
        this.#vida = 160;
    }

    receberDano(valor) {
        this.#vida -= valor;

        if (this.#vida <= 0) {
            this.#vida = 0;
            return `${this.nome} recebeu ${valor} de dano e foi derrotado. Vida: ${this.#vida}`;
        }

        return `${this.nome} perdeu ${valor} de vida. Vida atual: ${this.#vida}`;
    }

    exibirStatus() {
        if (this.#vida <= 0) {
            return `${this.nome} está fora da batalha. Vida: ${this.#vida}`;
        }

        return `${this.nome} segue lutando. Vida: ${this.#vida}`;
    }
}

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;
        const resultado = alvo.receberDano(dano);
        return `${this.nome} atacou com sua lâmina e causou ${dano} de dano.\n${resultado}`;
    }
}

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + (this.poderMagico * 2);
        const resultado = alvo.receberDano(dano);
        return `${this.nome} lançou um feitiço e causou ${dano} de dano.\n${resultado}`;
    }
}

const guerreiro1 = new Guerreiro('Marcelo', 30, 28);
const mago1 = new Mago('Judite', 38, 26);

console.log('=== INÍCIO ===');
console.log(guerreiro1.exibirStatus());
console.log(mago1.exibirStatus());
console.log('');

console.log('=== ATAQUE 1 ===');
console.log(guerreiro1.atacar(mago1));
console.log('');

console.log('=== ATAQUE 2 ===');
console.log(mago1.atacar(guerreiro1));
console.log('');

console.log('=== ENCERRAMENTO ===');
console.log(guerreiro1.exibirStatus());
console.log(mago1.exibirStatus());