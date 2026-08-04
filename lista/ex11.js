
const readline = require("readline-sync");

function podeVotar(idade) {
    return idade >= 16;
}

let idade = readline.questionInt("Digite sua idade:\n");

if (podeVotar(idade)) {
    console.log("Pode votar.");
} else {
    console.log("Não pode votar.");
}