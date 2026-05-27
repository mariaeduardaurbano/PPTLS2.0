const finalWinner = document.getElementById("finalWinner");

const finalPlayerScore = document.getElementById("finalPlayerScore");

const finalBotScore = document.getElementById("finalBotScore");

const playAgainButton = document.getElementById("playAgainButton");

const exitButton = document.getElementById("exitButton");

// DADOS

finalWinner.textContent = localStorage.getItem("winner");

finalPlayerScore.textContent = localStorage.getItem("finalPlayerScore");

finalBotScore.textContent = localStorage.getItem("finalBotScore");

// JOGAR NOVAMENTE

playAgainButton.addEventListener("click", () => {
  window.location.href = "game.html";
});

// SAIR

exitButton.addEventListener("click", () => {
  window.location.href = "index.html";
});
