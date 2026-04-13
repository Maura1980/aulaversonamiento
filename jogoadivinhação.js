// Desenvolver um Jogo de adivinhação em JavaScrip com node.js.
//Ojetivo: fortalecer os fundamentos de programação em NodeJS.
//Expandindo conceitos que foram vistos no modulo antero.

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numeroAleatorio = Math.floor(Math.random() * 200) + 1;
let numeroUsuario = 0;
let tentativa = 1;

adivinhacao();

function adivinhacao() {

    rl.question("Digite um número de 1 a 200: ", input => {
        numeroUsuario = parseInt(input);

        if (numeroUsuario === numeroAleatorio) {
            console.log(`Você acertou em ${tentativa} tentativa(s)!`);
            rl.close();
        } else {
            console.log(`Tente novamente, tentativa: ${tentativa}`);
            tentativa++;
            adivinhacao();
        }
    });

}