function isToggle(className) {
  const gameButtonElement = document.querySelector(className);
  if (gameButtonElement.classList.contains("is-toogled")) {
    gameButtonElement.classList.remove("is-toogled");
  } else {
    previousButton();
    gameButtonElement.classList.add("is-toogled");
  }
}

function previousButton() {
  const perious = document.querySelector(".is-toogled");
  if (perious) {
    perious.classList.remove("is-toogled");
  }
}
