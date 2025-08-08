function rollDice() {
  const randomNumber = Math.floor(Math.random() * 6) + 1; // 1 to 6
  const dice = document.getElementById("dice");

  // First clear the number so it looks empty while spinning
  dice.textContent = "";

  // Restart animation
  dice.classList.remove("rotate");
  void dice.offsetWidth; // reflow trick
  dice.classList.add("rotate");

  // After rotation ends, show the number
  dice.addEventListener("animationend", function showNumber() {
    dice.textContent = randomNumber;
    dice.removeEventListener("animationend", showNumber);
  });
}
