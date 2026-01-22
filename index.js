// desafio de gerar um código que irá armazenar o nome e quantidade de xp do herói
//nome e xp são variáveis
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o nome do herói: ", function (nome) {
  rl.question("Digite a quantidade de XP: ", function (xp) {
    xp = Number(xp); // converte para número
    let nivel;

    if (xp >= 10001) {
      nivel = "Radiante";
    } else if (xp >= 10000) {
      nivel = "Imortal";
    } else if (xp >= 9000) {
      nivel = "Ascendente";
    } else if (xp >= 8000) {
      nivel = "Platina";
    } else if (xp >= 7000) {
      nivel = "Ouro";
    } else if (xp >= 5000) {
      nivel = "Prata";
    } else if (xp >= 2000) {
      nivel = "Bronze";
    } else {
      nivel = "Ferro";
    }

    console.log(`O Herói de nome ${nome} está no nível de ${nivel}.`);

    rl.close();
  });
});
