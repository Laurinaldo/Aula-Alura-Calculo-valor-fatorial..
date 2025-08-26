// Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.

let numero = Number(prompt('Digite um número para calcular a sua fatorial!'));
let numeroFatorial = numero;

function fatorial(numeroFatorial) {
    if (numeroFatorial === 0 || numeroFatorial ===1) {
        return 1;
    }
    return numeroFatorial * fatorial(numeroFatorial - 1);
}

alert(`O fatorial de ${numeroFatorial} é = ` + fatorial(numeroFatorial));
