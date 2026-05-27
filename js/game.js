// =======================================
// VARIÁVEIS
// =======================================

const cards = document.querySelectorAll(".game-card");

const roundResult = document.getElementById("roundResult");

const effectText = document.getElementById("effectText");

const roundNumber = document.getElementById("roundNumber");

const playerScoreText = document.getElementById("playerScore");

const botScoreText = document.getElementById("botScore");

const playerPlayedImage = document.getElementById("playerPlayedImage");

const botPlayedImage = document.getElementById("botPlayedImage");

const playerAvatarEl =
  document.getElementById("playerAvatar");

const playerNameEl =
  document.getElementById("playerName");

// =======================================
// SISTEMA
// =======================================

let currentRound = 1;

let playerScore = 0;

let botScore = 0;

let gameOver = false;

// DADOS DO JOGADOR

const savedAvatar =
  localStorage.getItem("playerAvatar");

const savedName =
  localStorage.getItem("playerName");

playerAvatarEl.src =
  savedAvatar;

playerNameEl.textContent =
  savedName;

const choices = ["pedra", "papel", "tesoura", "lagarto", "spock"];

// =======================================
// CLIQUE NAS CARTAS
// =======================================

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (gameOver) return;

    const playerChoice = card.dataset.choice;

    const botChoice = choices[Math.floor(Math.random() * choices.length)];

    jogarRodada(playerChoice, botChoice);
  });
});

// =======================================
// FUNÇÃO PRINCIPAL
// =======================================

function jogarRodada(player, bot) {
  mostrarCartas(player, bot);

  const resultado = verificarResultado(player, bot);

  aplicarResultado(resultado);

  setTimeout(() => {
    currentRound++;

    roundNumber.textContent = currentRound;

    if (currentRound > 4) {
      gameOver = true;
      finalizarPartida();
    }
  }, 1500);
}

// =======================================
// MOSTRAR CARTAS
// =======================================

function mostrarCartas(player, bot) {
  playerPlayedImage.src = `./images/${pegarImagem(player)}`;

  botPlayedImage.src = `./images/${pegarImagem(bot)}`;
}

// =======================================
// PEGAR IMAGENS
// =======================================

function pegarImagem(choice) {
  switch (choice) {
    case "pedra":
      return "icon-rock.svg";

    case "papel":
      return "icon-paper.svg";

    case "tesoura":
      return "icon-scissors.svg";

    case "lagarto":
      return "lagarto.png";

    case "spock":
      return "spock.png";
  }
}

// =======================================
// VERIFICAR RESULTADO
// =======================================

function verificarResultado(player, bot) {
  if (player === bot) {
    return "empate";
  }

  if (
    (player === "tesoura" && (bot === "papel" || bot === "lagarto")) ||
    (player === "papel" && (bot === "pedra" || bot === "spock")) ||
    (player === "pedra" && (bot === "lagarto" || bot === "tesoura")) ||
    (player === "lagarto" && (bot === "spock" || bot === "papel")) ||
    (player === "spock" && (bot === "tesoura" || bot === "pedra"))
  ) {
    return "vitoria";
  }

  return "derrota";
}

// =======================================
// APLICAR RESULTADO
// =======================================

function aplicarResultado(resultado) {
  if (resultado === "vitoria") {
    roundResult.textContent = "Você venceu a rodada 😎";

    effectText.textContent = "+10 pontos adicionados";

    playerScore += 10;
  } else if (resultado === "derrota") {
    roundResult.textContent = "O robô venceu 🤖";

    effectText.textContent = "Bot pontuou +10";

    botScore += 10;
  } else {
    roundResult.textContent = "Empate 😐";

    effectText.textContent = "Ninguém pontuou";
  }

  playerScoreText.textContent = playerScore;

  botScoreText.textContent = botScore;
}

// =======================================
// FINALIZAR PARTIDA
// =======================================

function finalizarPartida() {
  localStorage.setItem("finalPlayerScore", playerScore);

  localStorage.setItem("finalBotScore", botScore);

  if (playerScore > botScore) {
    localStorage.setItem("winner", `${savedName} venceu! 🎉`);
  } else if (botScore > playerScore) {
    localStorage.setItem("winner", "O bot venceu 🤖");
  } else {
    localStorage.setItem("winner", "Empate geral 😐");
  }

  window.location.href = "endgame.html";
}