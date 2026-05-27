const avatars = document.querySelectorAll(".avatar-option");

let selectedAvatar = "./images/avatar1.png";

// SELEÇÃO DE AVATAR

avatars.forEach((avatar) => {
  avatar.addEventListener("click", () => {
    document
      .querySelector(".avatar-option.selected")
      .classList.remove("selected");

    avatar.classList.add("selected");

    selectedAvatar = avatar.querySelector("img").src;
  });
});

// BOTÃO INICIAR PARTIDA

const startMatchButton = document.getElementById("startMatchButton");

startMatchButton.addEventListener("click", () => {
  const nickname = document.getElementById("nickname").value.trim();

  // VALIDAÇÃO

  if (nickname === "") {
    alert("Digite um nome para jogar!");

    return;
  }

  // SALVAR DADOS

  localStorage.setItem("playerName", nickname);

  localStorage.setItem("playerAvatar", selectedAvatar);

  // IR PARA O JOGO

  window.location.href = "game.html";
});
